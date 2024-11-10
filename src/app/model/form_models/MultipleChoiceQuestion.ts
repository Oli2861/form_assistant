import Question, { isQuestion } from '@/app/model/form_models/Question';
import BooleanQuestion from './BooleanQuestion';

export default class MultipleChoiceQuestion extends Question {
    constructor(
        public id: string,
        public text: string,
        public state: Array<BooleanQuestion> = [],
        public isGenerated: boolean = false,
    ) {
        super(id, text, state, isGenerated)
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
        const newChild = new BooleanQuestion(this.id + Math.random(), "")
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
