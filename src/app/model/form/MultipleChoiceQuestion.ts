import Question, { isQuestion } from '@/app/model/form/Question';
import BooleanQuestion from './BooleanQuestion';

import { z } from "zod";

export default class MultipleChoiceQuestion extends Question {
    public static schema = z.object({
        id: z.string().nullable(),
        text: z.string(),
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
        public state: Array<BooleanQuestion> = [],
        public isGenerated: boolean = false,
        public serializationInfo: string = "MultipleChoiceQuestion"
    ) {
        super(id, text, state, isGenerated, serializationInfo)
    }

    public static validate(obj: any): MultipleChoiceQuestion {
        const parsed = MultipleChoiceQuestion.schema.parse(obj)
        return new MultipleChoiceQuestion(
            parsed.id,
            parsed.text,
            parsed.state.map((c) => BooleanQuestion.validate(c)),
            parsed.isGenerated,
            parsed.serializationInfo
        )
    }

    static validateFromGeneration(obj: any): MultipleChoiceQuestion {
        const parsed = MultipleChoiceQuestion.schemaForGeneration.parse(obj)
        return new MultipleChoiceQuestion(
            null,
            parsed.text,
            parsed.state.map((c) => BooleanQuestion.validateFromGeneration(c)),
            true
        )
    }

    handleProposal(): void {
        throw Error("Cant accept proposal on MultipleChoiceQuestion-Level, only its sub-questions can hhave proposals")
    }

    getUpdatedCopy(newState: BooleanQuestion): MultipleChoiceQuestion {
        const newStateArr = this.state.map((question) => question.id === newState.id ? newState : question)
        return new MultipleChoiceQuestion(this.id, this.text, newStateArr, this.isGenerated)
    }

    getUpdatedCopyChildRemoval(toRemove: BooleanQuestion): MultipleChoiceQuestion {
        const newStateArr = this.state.filter((question) => question.id !== toRemove.id)
        return new MultipleChoiceQuestion(this.id, this.text, newStateArr, this.isGenerated)
    }
    getUpdatedCopyChildAdd(): MultipleChoiceQuestion {
        const newChild = new BooleanQuestion(null, "")
        return new MultipleChoiceQuestion(this.id, this.text, [...this.state, newChild], this.isGenerated)
    }

    getUpdatedCopyTextChange(text: string): Question {
        return new MultipleChoiceQuestion(this.id, text, this.state, this.isGenerated)
    }

    static fromQuestion(other: Question): Question {
        return new MultipleChoiceQuestion(other.id, other.text, [], other.isGenerated)
    }

}

export function isMultipleChoiceQuestion(obj: any): obj is MultipleChoiceQuestion {
    return isQuestion(obj) && Array.isArray(obj.state)
}
