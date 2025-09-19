import Question, { isQuestion } from "./Question";
import * as z from "zod";

export default class ChooserQuestion extends Question {
    public static schema = z.object({
        id: z.string(),
        text: z.string(),
        state: z.string(),
        options: z.array(z.string()),
        isGenerated: z.boolean().default(false),
        serializationInfo: z.string().default("ChooserQuestion")
    })
    constructor(
        public id: string,
        public text: string,
        public state: string,
        public options: Array<string>,
        public isGenerated: boolean = false,
        public serializationInfo: string="ChooserQuestion"
    ) {
        super(id, text, state, isGenerated, serializationInfo)
    }

    static validate(obj: any): ChooserQuestion {
        const parsed = ChooserQuestion.schema.parse(obj)
        return new ChooserQuestion(parsed.id, parsed.text, parsed.state, parsed.options, parsed.isGenerated, parsed.serializationInfo)
    }

    getUpdatedCopy(newState: string): ChooserQuestion {
        return new ChooserQuestion(this.id, this.text, newState, this.options, this.isGenerated)
    }

    getUpdatedCopyTextChange(text: string): Question {
        return new ChooserQuestion(this.id, text, this.state, this.options, this.isGenerated)
    }

    getUpdatedCopyChildChange(option: string, index: number): ChooserQuestion {
        const newOptions = this.options.map((item: string, idx: number) => idx === index ? option : item)
        return new ChooserQuestion(this.id, this.text, this.state, newOptions, this.isGenerated)
    }

    getUpdatedCopyChildRemoval(index: number): ChooserQuestion {
        const newOptions = this.options.filter((_, idx) => idx !== index)
        return new ChooserQuestion(this.id, this.text, this.state, newOptions, this.isGenerated)
    }

    getUpdatedCopyChildAdd(): ChooserQuestion {
        return new ChooserQuestion(this.id, this.text, this.state, [...this.options, ""], this.isGenerated)
    }


    static fromQuestion(other: Question): Question {
        return new ChooserQuestion(other.id, other.text, "", [], other.isGenerated)
    }
}

export function isChooserQuestion(obj: any): obj is ChooserQuestion {
    return obj.state !== undefined && typeof obj.state === "string" && obj.options !== undefined && Array.isArray(obj.options) && isQuestion(obj)
}
