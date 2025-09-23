import { relations } from "drizzle-orm";
import { integer, pgTable, boolean, varchar, json, uuid } from "drizzle-orm/pg-core";

export const conversationTable = pgTable(
    "conversation",
    {
        id: integer().primaryKey().generatedAlwaysAsIdentity(),
        inputAllowed: boolean()
    }
)

export const conversationRealtions = relations(
    conversationTable,
    ({ one, many }) => ({
        messages: many(messageTable),
        questions: many(questionTable)
    })
)

export const messageTable = pgTable(
    "message",
    {
        id: integer().primaryKey().generatedAlwaysAsIdentity(),
        role: varchar({ length: 256 }).notNull(),
        content: varchar({ length: 5120 }).notNull(),
        conversationId: integer().notNull().references(() => conversationTable.id, { onDelete: "cascade" })
    }
)
export const messageTableRelations = relations(
    messageTable,
    ({ one, many }) => ({
        conversation: one(
            conversationTable,
            {
                fields: [messageTable.conversationId],
                references: [conversationTable.id]
            }
        )
    })
)

export const questionTable = pgTable(
    "question",
    {
        id: uuid().primaryKey().defaultRandom(),
        conversationId: integer().notNull().references(() => conversationTable.id, { onDelete: "cascade" }),
        questionJson: json().notNull()
    }
)
export const questionTableRelations = relations(
    questionTable,
    ({ one, many }) => ({
        conversation: one(
            conversationTable,
            {
                fields: [questionTable.conversationId],
                references: [conversationTable.id]
            }
        )
    })
)
