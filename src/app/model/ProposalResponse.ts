import * as z from "zod";
import BooleanQuestion from "./form/BooleanQuestion";
import MultipleChoiceQuestion from "./form/MultipleChoiceQuestion";
import ChooserQuestion from "./form/ChooserQuestion";
import FreeTextQuestion from "./form/FreeTextQuestion";
import Question from "./form/Question";
import { validateQuestion } from "./form/utility";

export class ProposalResponse {
    public static schema = z.object({
        question: z.union(
            [BooleanQuestion.schema, MultipleChoiceQuestion.schema, ChooserQuestion.schema, FreeTextQuestion.schema]
        ),
        isAccepted: z.boolean(),
        conversationId: z.number()
    })
    constructor(
        public question: Question,
        public isAccepted: boolean,
        public conversationId: number
    ) { }
    public static validate(obj: any) {
        const parsed = this.schema.parse(obj)
        return new ProposalResponse(validateQuestion(parsed.question), parsed.isAccepted, parsed.conversationId)
    }
}
