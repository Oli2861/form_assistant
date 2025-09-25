import { Message } from "@/app/model/conversation/Message";
import { db, DB } from "./databaseClient";
import { messageTable } from "@/db/schema";
import { createInsertSchema } from "drizzle-zod";
import { eq } from "drizzle-orm";

export class MessageRepository {
    private readonly db: DB
    constructor() {
        this.db = db
    }
    public async add(conversationId: number, message: Message): Promise<number> {
        const parseResult = createInsertSchema(messageTable).parse({
            conversationId: conversationId,
            role: message.role,
            content: message.content,
        })
        const inserted = await this.db.insert(messageTable).values(parseResult).returning()
        const id = inserted[0].id
        message.id = id
        return id
    }
    public async get(conversationId: number): Promise<Array<Message>> {
        const result = await this.db.query.messageTable.findMany({
            where: eq(messageTable.conversationId, conversationId),
        })
        const messages = result.map((e) => Message.validate(e))
        return messages
    }
}
