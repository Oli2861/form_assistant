import Question, { isQuestion } from '@/app/model/form_models/Question';

export default class FreeTextQuestion extends Question {
    constructor(
        public id: string,
        public text: string,
        public state: string,
        public isGenerated: boolean = false
    ) {
        super(id, text, state, isGenerated)
    }

    getUpdatedCopy(newState: string): FreeTextQuestion{
        return new FreeTextQuestion(this.id, this.text, newState, this.isGenerated)
    }

    getUpdatedCopyTextChange(newState: string): FreeTextQuestion{
        return new FreeTextQuestion(this.id, newState, this.state, this.isGenerated)
    }

    static fromQuestion(other: Question): Question {
        return new FreeTextQuestion(other.id, other.text, "", other.isGenerated)
    }
}

export function isFreeTextQuestion(obj: any): obj is FreeTextQuestion {
    return isQuestion(obj) && obj.state !== undefined && typeof obj.state === "string"

}
