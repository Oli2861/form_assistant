import Question, { isQuestion } from "./Question";
import * as z from "zod";

export default class ChooserQuestion extends Question {
    public static schema = z.object({
        id: z.string().nullable(),
        text: z.string(),
        position: z.number(),
        state: z.string(),
        proposedState: z.string().nullable().default(null),
        options: z.array(z.string()),
        isGenerated: z.boolean().default(false),
        serializationInfo: z.string().default("ChooserQuestion")
    })
    public static schemaForGeneration = z.object({
        text: z.string(),
        state: z.string(),
        options: z.array(z.string()),
    })
    constructor(
        public id: string | null,
        public text: string,
        public position: number,
        public state: string,
        public options: Array<string>,
        public proposedState: string | null = null,
        public isGenerated: boolean = false,
        public serializationInfo: string = "ChooserQuestion"
    ) {
        super(id, text, state, isGenerated, serializationInfo, position)
    }

    handleProposal(isAccepted: boolean): void {
        if (this.proposedState === null)
            throw Error("Unable to accept proposed state, proposedState is null")
        if (isAccepted)
            this.state = this.proposedState
        this.proposedState = null
    }

    static validate(obj: any): ChooserQuestion {
        const parsed = ChooserQuestion.schema.parse(obj)
        return new ChooserQuestion(parsed.id, parsed.text, parsed.position, parsed.state, parsed.options, parsed.proposedState, parsed.isGenerated, parsed.serializationInfo)
    }

    static validateFromGeneration(obj: any, position: number): ChooserQuestion {
        const parsed = ChooserQuestion.schemaForGeneration.parse(obj)
        return new ChooserQuestion(null, parsed.text, position, parsed.state, parsed.options, null, true)
    }

    getUpdatedCopy(newState: string): ChooserQuestion {
        return new ChooserQuestion(this.id, this.text, this.position, newState, this.options, this.proposedState, this.isGenerated)
    }

    getUpdatedCopyTextChange(text: string): Question {
        return new ChooserQuestion(this.id, text, this.position, this.state, this.options, this.proposedState, this.isGenerated)
    }

    getUpdatedCopyChildChange(option: string, index: number): ChooserQuestion {
        const newOptions = this.options.map((item: string, idx: number) => idx === index ? option : item)
        return new ChooserQuestion(this.id, this.text, this.position, this.state, newOptions, this.proposedState, this.isGenerated)
    }

    getUpdatedCopyChildRemoval(index: number): ChooserQuestion {
        const newOptions = this.options.filter((_, idx) => idx !== index)
        return new ChooserQuestion(this.id, this.text, this.position, this.state, newOptions, this.proposedState, this.isGenerated)
    }

    getUpdatedCopyChildAdd(): ChooserQuestion {
        return new ChooserQuestion(this.id, this.text, this.position, this.state, [...this.options, ""], this.proposedState, this.isGenerated)
    }


    static fromQuestion(other: Question): Question {
        return new ChooserQuestion(other.id, other.text, other.position, "", [], null, other.isGenerated)
    }
}

export function isChooserQuestion(obj: any): obj is ChooserQuestion {
    return obj.state !== undefined && typeof obj.state === "string" && obj.options !== undefined && Array.isArray(obj.options) && isQuestion(obj)
}
