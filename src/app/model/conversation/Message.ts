import { ChatRole } from "./ChatRole";
import { z } from "zod";

export class Message {
    public static schema = z.object({
        id: z.number().nullable(),
        role: z.nativeEnum(ChatRole),
        content: z.string(),
    })

    constructor(
        public id: number | null,
        public readonly role: ChatRole,
        public readonly content: string,
    ) {
    }

    forTextGeneration(): object {
        return {
            role: this.role,
            content: this.content
        };
    }

    static isMessage(obj: any): obj is Message {
        return (
            obj.role !== undefined &&
            obj.content !== undefined &&
            typeof obj.content === "string"
        );
    }

    equals(other: Message) {
        return (
            this.id === other.id
            && this.content === other.content
            && this.role === other.role
        )
    }

    static validate(obj: any): Message {
        const parsed = Message.schema.safeParse(obj);
        if (!parsed.success) {
            throw new Error(`Invalid Message format: ${parsed.error.message}`);
        }
        return new Message(parsed.data.id, parsed.data.role, parsed.data.content);
    }
}
