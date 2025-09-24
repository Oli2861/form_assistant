import BooleanQuestion from "@/app/model/form/BooleanQuestion";
import ChooserQuestion from "@/app/model/form/ChooserQuestion";
import Form from "@/app/model/form/Form";
import FreeTextQuestion from "@/app/model/form/FreeTextQuestion";
import MultipleChoiceQuestion from "@/app/model/form/MultipleChoiceQuestion";
import Question from "@/app/model/form/Question";
import { FormRepository } from "../repository/FormRepository";

const defaultQuestions: Array<Question> = [
    new BooleanQuestion("2", "Is the sky grey?", false),
    new ChooserQuestion("1", "Is the sky blue?", "A", ["A", "B", "C"]),
    new MultipleChoiceQuestion("3", "Is the sky black?", [new BooleanQuestion("3.1", "Frage 1", false), new BooleanQuestion("3.2", "Frage 2", true), new BooleanQuestion("3.3", "Lorem impsum ......................", false)]),
    new FreeTextQuestion("4", "Is the sky purple?", "")
]
export default class FormService {

    constructor(
        private readonly formRepository = new FormRepository()
    ) {
    }

    public async getForm(conversationId: number): Promise<Form | null> {
        console.log(`FormService.getForm: Reading a form for conversation with id=${conversationId}`)
        const read = await this.formRepository.get(conversationId)
        if (read.questions.length === 0)
            return await this.createForm(conversationId, new Form(defaultQuestions))
        return read
    }

    public async updateForm(conversationId: number, form: Form): Promise<Form> {
        console.log(`FormService.getForm: Reading a form for conversation with id=${conversationId}`)
        return this.formRepository.update(conversationId, form)
    }

    public async createForm(conversationId: number, form: Form): Promise<Form> {
        return this.formRepository.create(conversationId, form)
    }

    public async handleProposalUpdate(conversationId: number, question: Question, isAccepted: boolean): Promise<Form> {
        return this.formRepository.handleProposalUpdate(conversationId, question, isAccepted)
    }
}
