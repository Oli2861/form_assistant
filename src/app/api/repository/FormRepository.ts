import Form from "@/app/model/form/Form";
import Question from "@/app/model/form/Question";
import { questionTable } from "@/db/schema";
import { createInsertSchema } from "drizzle-zod";
import { db, DB, DBTransaction } from "./databaseClient";
import { eq } from "drizzle-orm";
import { validateQuestion } from "@/app/model/form/utility";

export class FormRepository {
    private readonly db: DB

    constructor() {
        this.db = db
    }

    public async get(conversationId: number, tx: DBTransaction | null = null): Promise<Form> {
        const result = await (tx === null ? this.db : tx)
            .query
            .questionTable
            .findMany({
                where: eq(questionTable.conversationId, conversationId)
            })

        const questions = result.map((e: any) => {
            const validated = validateQuestion(e.questionJson)
            validated.id = e.id
            return validated
        })

        return new Form(questions)
    }

    public async update(conversationId: number, form: Form): Promise<Form> {
        return await db.transaction(async (tx: DBTransaction) => {

            const deleted = await this.deleteQuestionByConversationId(conversationId, tx)
            if (deleted !== form.questions.length)
                console.warn(`Didnt delete as many questions as were known: ${deleted} vs ${form.questions.length}`)

            for (const question of form.questions)
                await this.insertQuestion(conversationId, question, tx)

            return await this.get(conversationId, tx)
        })
    }

    public async create(conversationId: number, form: Form): Promise<Form> {
        return db.transaction(async (tx: DBTransaction) => {

            for (const q of form.questions) {
                await this.insertQuestion(conversationId, q, tx)

                if (q.id === null)
                    throw Error(`Didnt obtain an id for ${q}`)
            }

            return await this.get(conversationId, tx)
        })
    }

    private async insertQuestion(conversationId: number, question: Question, tx: DBTransaction | null = null): Promise<string> {
        const obj = {
            conversationId: conversationId,
            questionJson: JSON.stringify(question)
        }
        const parsed = createInsertSchema(questionTable).parse(obj)
        const inserted = await (tx === null ? this.db : tx)
            .insert(questionTable)
            .values(parsed)
            .returning()

        if (inserted.length !== 1)
            throw Error("Didnt insert the correct question " + JSON.stringify(inserted, null, 4))
        const id = inserted[0].id
        question.id = id
        return id
    }

    private async deleteQuestionByConversationId(conversationId: number, tx: DBTransaction): Promise<number> {
        const deleted = await tx
            .delete(questionTable)
            .where(eq(questionTable.conversationId, conversationId))
            .returning()
        return deleted.length
    }

    private async deleteQuestionById(id: string, tx: DBTransaction) {
        const deleted = await tx
            .delete(questionTable)
            .where(eq(questionTable.id, id))
            .returning()

        if (deleted.length !== 1)
            throw Error("Didnt delete the correct question " + JSON.stringify(deleted, null, 4))
    }

    public async updateQuestion(conversationId: number, question: Question) {
        return await this.db.transaction(async (tx: DBTransaction) => {
            if (question.id === null) {
                this.insertQuestion(conversationId, question, tx)
            } else {
                await this.deleteQuestionById(question.id, tx)
                await this.insertQuestion(conversationId, question, tx)
            }

            return await this.get(conversationId, tx)
        })
    }

}
