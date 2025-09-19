import Question, { isQuestion } from '@/app/model/form_models/Question';
import * as z from "zod";

export default class BooleanQuestion extends Question {
    public static schema = z.object({
        id: z.string(),
        text: z.string(),
        state: z.boolean().default(false),
        isGenerated: z.boolean().default(false),
        serializationInfo: z.string().default("BooleanQuestion"),
    })
    constructor(
        public id: string,
        public text: string,
        public state: boolean = false,
        public isGenerated: boolean = false,
        public serializationInfo: string = "BooleanQuestion"
    ) {
        super(id, text, state, isGenerated, serializationInfo)
    }

    getUpdatedCopy(newState: boolean): BooleanQuestion {
        return new BooleanQuestion(this.id, this.text, newState, this.isGenerated)
    }

    getUpdatedCopyTextChange(text: string): BooleanQuestion {
        return new BooleanQuestion(this.id, text, this.state, this.isGenerated)
    }

    static fromQuestion(other: Question): Question {
        return new BooleanQuestion(other.id, other.text, false, other.isGenerated)
    }

    static validate(obj: any): BooleanQuestion {
        const parsed = BooleanQuestion.schema.parse(obj)
        return new BooleanQuestion(parsed.id, parsed.text, parsed.state, parsed.isGenerated, parsed.serializationInfo)
    }
}

export function isBooleanQuestion(obj: any): obj is BooleanQuestion {
    return isQuestion(obj) && obj.state !== undefined && typeof obj.state === "boolean"
}
