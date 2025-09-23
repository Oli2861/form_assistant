import * as z from "zod";

export default class Conversation {

    public static schema = z.object({
        conversationId: z.number().nullable(),
        inputAllowed: z.boolean()
    })

    constructor(
        public conversationId: number | null,
        public inputAllowed: boolean,
    ) { }

    public static validate(obj: any) {
        const parsed = this.schema.parse(obj)
        return new Conversation(parsed.conversationId, parsed.inputAllowed)
    }
}
