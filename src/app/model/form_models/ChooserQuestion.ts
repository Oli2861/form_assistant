import Question, { isQuestion } from "./Question";

export default class ChooserQuestion extends Question {
    constructor(
        public id: string,
        public text: string,
        public state: string,
        public options: Array<string>,
        public isGenerated: boolean = true
    ) {
        super(id, text, state, isGenerated)
    }

    getUpdatedCopy(newState: string): ChooserQuestion {
        return new ChooserQuestion(this.id, this.text, newState, this.options, this.isGenerated)
    }
}

export function isChooserQuestion(obj: any): obj is ChooserQuestion {
    return obj.state !== undefined && typeof obj.state === "string" && obj.options !== undefined && Array.isArray(obj.options) && isQuestion(obj)
}
