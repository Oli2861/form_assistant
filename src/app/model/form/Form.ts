import * as z from "zod";
import BooleanQuestion from "./BooleanQuestion";
import MultipleChoiceQuestion from "./MultipleChoiceQuestion";
import ChooserQuestion from "./ChooserQuestion";
import FreeTextQuestion from "./FreeTextQuestion";
import Question from "./Question";
import { validateQuestion } from "./utility";

export default class Form {
    public static schema = z.object({
        questions: z.array(z.union(
            [BooleanQuestion.schema, MultipleChoiceQuestion.schema, ChooserQuestion.schema, FreeTextQuestion.schema]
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
}
