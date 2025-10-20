import BooleanQuestion from "@/app/model/form/BooleanQuestion";
import ChooserQuestion from "@/app/model/form/ChooserQuestion";
import Form from "@/app/model/form/Form";
import FreeTextQuestion from "@/app/model/form/FreeTextQuestion";
import MultipleChoiceQuestion from "@/app/model/form/MultipleChoiceQuestion";
import Question from "@/app/model/form/Question";
import { FormRepository } from "../repository/FormRepository";
import { Message } from "@/app/model/conversation/Message";
import { ChatRole } from "@/app/model/conversation/ChatRole";
import { MessageRepository } from "../repository/MessageRepository";

const defaultQuestions: Array<Question> = [
    new BooleanQuestion("2", "Is the sky grey?", 1, false),
    new ChooserQuestion("1", "Is the sky blue?", 2, "A", ["A", "B", "C"]),
    new MultipleChoiceQuestion("3", "Is the sky black?", 3, [new BooleanQuestion("3.1", "Frage 1", 1, false), new BooleanQuestion("3.2", "Frage 2", 2, true), new BooleanQuestion("3.3", "Lorem impsum ......................", 3, false)]),
    new FreeTextQuestion("4", "Is the sky purple?", 4, "")
]
export default class FormService {

    constructor(
        private readonly formRepository = new FormRepository(),
        private readonly messageRepository = new MessageRepository()
    ) {
    }

    public async getForm(conversationId: number): Promise<Form | null> {
        console.log(`FormService.getForm: Reading a form for conversation with id=${conversationId}`)
        const read = await this.formRepository.get(conversationId)
        return read
    }

    public async updateForm(conversationId: number, form: Form): Promise<Form> {
        console.log(`FormService.updateForm: Updating form for conversation: ${conversationId} - ${JSON.stringify(form, null, 4)}`)
        const update = await this.formRepository.update(conversationId, form)
        console.log(`FormService.updateForm: Updated form: ${JSON.stringify(update, null, 4)}`)
        return update
    }

    public async createForm(conversationId: number, form: Form): Promise<Form> {
        return this.formRepository.create(conversationId, form)
    }

    public async addQuestionToForm(conversationId: number, question: Question): Promise<Form> {
        throw new Error("Not implemented")
    }

    public async updateQuestionOfForm(conversationId: number, question: Question): Promise<Form> {
        const res = await this.formRepository.updateQuestion(conversationId, question)
        // console.log(`Updated question ${JSON.stringify(question)}. New form:${JSON.stringify(res)}`)
        return res
    }

    public async handleProposalUpdate(conversationId: number, question: Question, isAccepted: boolean): Promise<Form> {
        if (question.id === null)
            throw Error("Unable to handle proposal updates for questions without ids")

        question.handleProposal(isAccepted)
        const response = await this.formRepository.updateQuestion(conversationId, question)
        const msgText = isAccepted
            ? `The user accepted the assistants proposal '${question.proposedState}' of the question ${JSON.stringify(question)}`
            : `The user declined the assistants proposed state '${question.proposedState}' for the question ${JSON.stringify(question)}.`
        await this.messageRepository.add(conversationId, new Message(null, ChatRole.SYSTEM, msgText))
        return response
    }
}
