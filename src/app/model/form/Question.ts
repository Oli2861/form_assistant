export default abstract class Question {

    constructor(
        public id: string | null,
        public text: string,
        public state: any,
        public isGenerated: boolean,
        public serializationInfo: string,
        public position: number,
        public proposedState: any | null = null,
    ) { }

    abstract getUpdatedCopy(...args: any[]): Question;
    abstract getUpdatedCopyTextChange(text: string): Question;
    abstract handleProposal(isAccepted: boolean): void

    equals(other: Question) {
        return this.id === other.id && this.text === other.text && this.isGenerated === other.isGenerated
    }

}

export function isQuestion(obj: any): obj is Question {
    return obj.id !== undefined && obj.text !== undefined && obj.state !== undefined && obj.isGenerated !== undefined
}

