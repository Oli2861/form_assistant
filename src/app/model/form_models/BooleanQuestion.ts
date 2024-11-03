import Question, { isQuestion } from '@/app/model/form_models/Question';

export default class BooleanQuestion extends Question {
    constructor(
        public id: string, 
        public text: string,
        public state: boolean,
        public isGenerated: boolean = true
    ) {
        super(id, text, state, isGenerated)
    }

    getUpdatedCopy(newState: boolean): BooleanQuestion{
        return new BooleanQuestion(this.id, this.text, newState, this.isGenerated)
    }
}

export function isBooleanQuestion(obj: any): obj is BooleanQuestion {
    return isQuestion(obj) && obj.state !== undefined && typeof obj.state === "boolean"
}
