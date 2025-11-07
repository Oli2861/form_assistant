import Question, { isQuestion } from '@/app/model/form/Question';
import BooleanQuestion from './BooleanQuestion';

import { z } from "zod";

export default class MultipleChoiceQuestion extends Question {
    public static schema = z.object({
        id: z.string().nullable(),
        text: z.string(),
        position: z.number(),
        state: z.array(BooleanQuestion.schema),
        isGenerated: z.boolean().default(false),
        serializationInfo: z.string().default("MultipleChoiceQuestion")
    })
    public static schemaForGeneration = z.object({
        text: z.string(),
        state: z.array(BooleanQuestion.schemaForGeneration),
    })

    constructor(
        public id: string | null,
        public text: string,
        public position: number,
        public state: Array<BooleanQuestion> = [],
        public isGenerated: boolean = false,
        public serializationInfo: string = "MultipleChoiceQuestion"
    ) {
        super(id, text, state, isGenerated, serializationInfo, position)
    }

    public static validate(obj: any): MultipleChoiceQuestion {
        const parsed = MultipleChoiceQuestion.schema.parse(obj)
        return new MultipleChoiceQuestion(
            parsed.id,
            parsed.text,
            parsed.position,
            parsed.state.map((c) => BooleanQuestion.validate(c)),
            parsed.isGenerated,
            parsed.serializationInfo
        )
    }

    static validateFromGeneration(obj: any, position: number): MultipleChoiceQuestion {
        const parsed = MultipleChoiceQuestion.schemaForGeneration.parse(obj)
        return new MultipleChoiceQuestion(
            null,
            parsed.text,
            position,
            parsed.state.map((c, idx) => BooleanQuestion.validateFromGeneration(c, idx)),
            true
        )
    }

    handleProposal(): void {
        throw Error("Cant accept proposal on MultipleChoiceQuestion-Level, only its sub-questions can hhave proposals")
    }

    getUpdatedCopy(newState: BooleanQuestion, index: number): MultipleChoiceQuestion {
        const newStateArr = this.state.map((question: BooleanQuestion, idx: number) => idx === index ? newState : question)
        return new MultipleChoiceQuestion(this.id, this.text, this.position, newStateArr, this.isGenerated)
    }

    getUpdatedCopyChildRemoval(index: number): MultipleChoiceQuestion {
        const newStateArr = this.state.filter((_: BooleanQuestion, idx: number) => idx !== index)
        return new MultipleChoiceQuestion(this.id, this.text, this.position, newStateArr, this.isGenerated)
    }
    getUpdatedCopyChildAdd(): MultipleChoiceQuestion {
        const newChild = new BooleanQuestion(null, "", this.state.length + 1)
        return new MultipleChoiceQuestion(this.id, this.text, this.position, [...this.state, newChild], this.isGenerated)
    }

    getUpdatedCopyTextChange(text: string): Question {
        return new MultipleChoiceQuestion(this.id, text, this.position, this.state, this.isGenerated)
    }

    static fromQuestion(other: Question): Question {
        return new MultipleChoiceQuestion(other.id, other.text, other.position, [], other.isGenerated)
    }

}

export function isMultipleChoiceQuestion(obj: any): obj is MultipleChoiceQuestion {
    return isQuestion(obj) && Array.isArray(obj.state)
}
