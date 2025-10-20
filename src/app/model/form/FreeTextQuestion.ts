import Question, { isQuestion } from '@/app/model/form/Question';
import { z } from "zod";

export default class FreeTextQuestion extends Question {
    public static schema = z.object({
        id: z.string().nullable(),
        text: z.string(),
        position: z.number(),
        state: z.string(),
        proposedState: z.string().nullable().default(null),
        isGenerated: z.boolean().default(false),
        serializationInfo: z.string().default("FreeTextQuestion")
    })
    public static schemaForGeneration = z.object({
        text: z.string(),
        state: z.string(),
    })

    constructor(
        public id: string | null,
        public text: string,
        public position: number,
        public state: string,
        public proposedState: string | null = null,
        public isGenerated: boolean = false,
        public serializationInfo: string = "FreeTextQuestion"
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

    public static validate(obj: any): FreeTextQuestion {
        const parsed = FreeTextQuestion.schema.parse(obj)
        return new FreeTextQuestion(parsed.id, parsed.text, parsed.position, parsed.state, parsed.proposedState, parsed.isGenerated, parsed.serializationInfo)
    }
    static validateFromGeneration(obj: any, position: number): FreeTextQuestion {
        const parsed = FreeTextQuestion.schemaForGeneration.parse(obj)
        return new FreeTextQuestion(
            null,
            parsed.text,
            position,
            parsed.state,
            null,
            true
        )
    }

    getUpdatedCopy(newState: string): FreeTextQuestion {
        return new FreeTextQuestion(this.id, this.text, this.position, newState, this.proposedState, this.isGenerated)
    }

    getUpdatedCopyTextChange(newState: string): FreeTextQuestion {
        return new FreeTextQuestion(this.id, newState, this.position, this.state, this.proposedState, this.isGenerated)
    }

    static fromQuestion(other: Question): Question {
        return new FreeTextQuestion(other.id, other.text, other.position, "", null, other.isGenerated)
    }
}

export function isFreeTextQuestion(obj: any): obj is FreeTextQuestion {
    return isQuestion(obj) && obj.state !== undefined && typeof obj.state === "string"

}
