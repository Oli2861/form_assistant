import { Message } from "@/app/model/conversation/Message";
import { db, DB, DBTransaction } from "./databaseClient";
import { messageTable } from "@/db/schema";
import { createInsertSchema } from "drizzle-zod";
import { eq } from "drizzle-orm";

export class MessageRepository {
    private readonly db: DB
    constructor() {
        this.db = db
    }
    public async add(
        conversationId: number,
        message: Message,
        tx: DBTransaction | null = null
    ): Promise<number> {
        const parseResult = createInsertSchema(messageTable).parse({
            conversationId: conversationId,
            role: message.role,
            content: message.content,
        })
        const inserted = await (tx === null ? this.db : tx)
            .insert(messageTable)
            .values(parseResult)
            .returning()
        const id = inserted[0].id
        message.id = id
        return id
    }
    public async get(
        conversationId: number,
        tx: DBTransaction | null = null
    ): Promise<Array<Message>> {
        const result = await (tx === null ? this.db : tx)
            .query
            .messageTable
            .findMany({
                where: eq(messageTable.conversationId, conversationId),
            })
        const messages = result.map((e) => Message.validate(e))
        return messages
    }

    public async addMessageAndGetHistory(conversationId: number, message: Message): Promise<Array<Message>> {
        return await db.transaction(async (tx: DBTransaction) => {
            await this.add(conversationId, message, tx)
            return this.get(conversationId, tx)
        })
    }
}
