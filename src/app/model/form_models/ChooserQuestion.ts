import Question, { isQuestion } from "./Question";

export default class ChooserQuestion extends Question {
    constructor(
        public id: string,
        public text: string,
        public state: string,
        public options: Array<string>,
        public isGenerated: boolean = false
    ) {
        super(id, text, state, isGenerated)
    }

    getUpdatedCopy(newState: string): ChooserQuestion {
        return new ChooserQuestion(this.id, this.text, newState, this.options, this.isGenerated)
    }

    getUpdatedCopyTextChange(text: string): Question {
        return new ChooserQuestion(this.id, text, this.state, this.options, this.isGenerated)
    }

    getUpdatedCopyChildChange(option: string, index: number): ChooserQuestion {
        const newOptions = this.options.map((item: string, idx: number) => idx === index ? option : item)
        return new ChooserQuestion(this.id, this.text, this.state, newOptions, this.isGenerated)
    }

    getUpdatedCopyChildRemoval(index: number): ChooserQuestion {
        const newOptions = this.options.filter((_, idx) => idx !== index)
        return new ChooserQuestion(this.id, this.text, this.state, newOptions, this.isGenerated)
    }

    getUpdatedCopyChildAdd(): ChooserQuestion {
        return new ChooserQuestion(this.id, this.text, this.state, [...this.options, ""], this.isGenerated)
    }


    static fromQuestion(other: Question): Question {
        return new ChooserQuestion(other.id, other.text, "", [], other.isGenerated)
    }
}

export function isChooserQuestion(obj: any): obj is ChooserQuestion {
    return obj.state !== undefined && typeof obj.state === "string" && obj.options !== undefined && Array.isArray(obj.options) && isQuestion(obj)
}
