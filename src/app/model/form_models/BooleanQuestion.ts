import Question, { isQuestion } from '@/app/model/form_models/Question';

export default class BooleanQuestion extends Question {
    constructor(
        public id: string, 
        public text: string,
        public state: boolean = false,
        public isGenerated: boolean = false
    ) {
        super(id, text, state, isGenerated)
    }

    getUpdatedCopy(newState: boolean): BooleanQuestion{
        return new BooleanQuestion(this.id, this.text, newState, this.isGenerated)
    }

    getUpdatedCopyTextChange(text: string): BooleanQuestion{
        return new BooleanQuestion(this.id, text, this.state, this.isGenerated)
    }

    static fromQuestion(other: Question): Question {
        return new BooleanQuestion(other.id, other.text, false, other.isGenerated)
    }
}

export function isBooleanQuestion(obj: any): obj is BooleanQuestion {
    return isQuestion(obj) && obj.state !== undefined && typeof obj.state === "boolean"
}
