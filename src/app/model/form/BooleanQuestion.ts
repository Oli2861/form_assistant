import Question, { isQuestion } from '@/app/model/form/Question';
import * as z from "zod";

export default class BooleanQuestion extends Question {
    public static schema = z.object({
        id: z.string().nullable(),
        text: z.string(),
        position: z.number(),
        state: z.boolean().default(false),
        proposedState: z.boolean().nullable().default(null),
        isGenerated: z.boolean().default(false),
        serializationInfo: z.string().default("BooleanQuestion"),
    })
    public static schemaForGeneration = z.object({
        text: z.string(),
        state: z.boolean(),
    })
    constructor(
        public id: string | null,
        public text: string,
        public position: number,
        public state: boolean = false,
        public proposedState: boolean | null = null,
        public isGenerated: boolean = false,
        public serializationInfo: string = "BooleanQuestion",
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

    getUpdatedCopy(newState: boolean): BooleanQuestion {
        return new BooleanQuestion(this.id, this.text, this.position, newState, this.proposedState, this.isGenerated)
    }

    getUpdatedCopyTextChange(text: string): BooleanQuestion {
        return new BooleanQuestion(this.id, text, this.position, this.state, this.proposedState, this.isGenerated)
    }

    static fromQuestion(other: Question): Question {
        return new BooleanQuestion(other.id, other.text, other.position, false, null, other.isGenerated)
    }

    static validate(obj: any): BooleanQuestion {
        const parsed = BooleanQuestion.schema.parse(obj)
        return new BooleanQuestion(parsed.id, parsed.text, parsed.position, parsed.state, parsed.proposedState, parsed.isGenerated, parsed.serializationInfo)
    }

    static validateFromGeneration(obj: any, position: number): BooleanQuestion {
        const parsed = BooleanQuestion.schemaForGeneration.parse(obj)
        return new BooleanQuestion(null, parsed.text, position, parsed.state)
    }
}

export function isBooleanQuestion(obj: any): obj is BooleanQuestion {
    return isQuestion(obj) && obj.state !== undefined && typeof obj.state === "boolean"
}
