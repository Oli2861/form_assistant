import Conversation from "@/app/model/conversation/Conversation";
import { db, DB } from "./databaseClient";
import { eq } from "drizzle-orm";
import { conversationTable } from "@/db/schema";
import { createInsertSchema } from "drizzle-zod";

export class ConversationRepository {
    private readonly db: DB
    constructor() {
        this.db = db
    }
    public async add(conversation: Conversation): Promise<number> {
        const parsed = createInsertSchema(conversationTable).parse(conversation)
        const inserted = await this.db.insert(conversationTable).values(parsed).returning()
        return inserted[0].id
    }
    public async get(id: number): Promise<Conversation | null> {
        const result = await this.db.query.conversationTable.findFirst({
            where: eq(conversationTable.id, id),
        })
        if (result === undefined)
            return null
        console.log(result)
        return Conversation.validate(result)
    }
}
