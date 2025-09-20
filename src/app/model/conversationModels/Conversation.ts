import * as z from "zod";

export default class Conversation {

    public static schema = z.object({
        conversationId: z.number()
    })

    constructor(
        public conversationId: number
    ) { }

    public static validate(obj: any) {
        const parsed = this.schema.parse(obj)
        return new Conversation(parsed.conversationId)
    }
}
