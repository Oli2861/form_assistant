import Question, { isQuestion } from '@/app/model/form_models/Question';

export default class FreeTextQuestion extends Question {
    constructor(
        public id: string,
        public text: string,
        public state: string,
        public isGenerated: boolean = true
    ) {
        super(id, text, state, isGenerated)
    }

    getUpdatedCopy(newState: string): FreeTextQuestion{
        return new FreeTextQuestion(this.id, this.text, newState, this.isGenerated)
    }
}

export function isFreeTextQuestion(obj: any): obj is FreeTextQuestion {
    return isQuestion(obj) && obj.state !== undefined && typeof obj.state === "string"
}
