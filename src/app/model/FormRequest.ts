
import * as z from "zod";
import Form from "./form/Form";
export default class FormRequest {
    public static schema = z.object({
        conversationId: z.number(),
        form: Form.schema
    })

    constructor(
        public conversationId: number,
        public form: Form
    ) { }

    public static validate(obj: any) {
        const parsed = this.schema.parse(obj)
        return new FormRequest(parsed.conversationId, Form.validate(parsed.form))
    }
}
