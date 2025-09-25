
import * as z from "zod";
import BooleanQuestion from "./form/BooleanQuestion";
import MultipleChoiceQuestion from "./form/MultipleChoiceQuestion";
import ChooserQuestion from "./form/ChooserQuestion";
import FreeTextQuestion from "./form/FreeTextQuestion";
import Question from "./form/Question";
import { validateQuestion } from "./form/utility";

export default class QuestionRequest {
    public static schema = z.object({
        conversationId: z.number(),
        question: z.union([BooleanQuestion.schema, MultipleChoiceQuestion.schema, ChooserQuestion.schema, FreeTextQuestion.schema])
    })

    constructor(
        public conversationId: number,
        public question: Question
    ) { }

    public static validate(obj: any) {
        const parsed = this.schema.parse(obj)
        return new QuestionRequest(parsed.conversationId, validateQuestion(parsed.question))
    }
}
