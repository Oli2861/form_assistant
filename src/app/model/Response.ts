import { z } from "zod";
import Conversation from "./conversation/Conversation";
import { Message } from "./conversation/Message";
import Form from "./form/Form";

export class ResponseModel {

    public static schema = z.object({
        conversation: Conversation.schema,
        messages: z.array(Message.schema),
        form: Form.schema
    })

    constructor(
        public conversation: Conversation,
        public messages: Array<Message>,
        public form: Form
    ) { }

    public static validate(obj: any) {
        const parsed = this.schema.parse(obj)
        return new ResponseModel(
            Conversation.validate(parsed.conversation),
            parsed.messages.map((m) => Message.validate(m)),
            Form.validate(parsed.form)
        )
    }

}
