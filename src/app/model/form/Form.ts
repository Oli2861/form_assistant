import * as z from "zod";
import BooleanQuestion from "./BooleanQuestion";
import MultipleChoiceQuestion from "./MultipleChoiceQuestion";
import ChooserQuestion from "./ChooserQuestion";
import FreeTextQuestion from "./FreeTextQuestion";
import Question from "./Question";
import { validateQuestion, validateQuestionForGenerated } from "./utility";

export default class Form {
    public static schema = z.object({
        questions: z.array(z.union(
            [BooleanQuestion.schema, MultipleChoiceQuestion.schema, ChooserQuestion.schema, FreeTextQuestion.schema]
        ))
    })
    public static schemaForGeneration = z.object({
        questions: z.array(z.union(
            [BooleanQuestion.schemaForGeneration, MultipleChoiceQuestion.schemaForGeneration, ChooserQuestion.schemaForGeneration, FreeTextQuestion.schemaForGeneration]
        ))
    })

    constructor(
        public questions: Array<Question>
    ) { }

    public static validate(obj: any) {
        const parsed = this.schema.parse(obj)
        return new Form(
            parsed.questions.map(
                (q) => validateQuestion(q)
            )
        )
    }
    public static validateFromGeneration(obj: any) {
        const parsed = this.schemaForGeneration.parse(obj)
        return new Form(
            parsed.questions.map(
                (q, idx) => validateQuestionForGenerated(q, idx)
            )
        )
    }
}
