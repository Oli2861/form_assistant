import * as z from "zod";
import Form from "./form/Form";
import { Message } from "./conversation/Message";

export default class AddMessageRequest {
    public static schema = z.object({
        conversationId: z.number(),
        form: Form.schema,
        message: Message.schema
    })

    constructor(
        public conversationId: number,
        public form: Form,
        public message: Message
    ) { }

    public static validate(obj: any) {
        const parsed = this.schema.parse(obj)
        return new AddMessageRequest(
            parsed.conversationId,
            Form.validate(parsed.form),
            Message.validate(parsed.message)
        )
    }
}
