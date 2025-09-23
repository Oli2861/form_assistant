import * as z from "zod";

export default class Conversation {

    public static schema = z.object({
        id: z.number().nullable(),
        inputAllowed: z.boolean()
    })

    constructor(
        public id: number | null,
        public inputAllowed: boolean,
    ) { }

    public static validate(obj: any) {
        const parsed = this.schema.parse(obj)
        return new Conversation(parsed.id, parsed.inputAllowed)
    }
}
