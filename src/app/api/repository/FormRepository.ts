import Form from "@/app/model/form/Form";
import Question from "@/app/model/form/Question";
import { questionTable } from "@/db/schema";
import { createInsertSchema } from "drizzle-zod";
import { db, DB } from "./databaseClient";
import { eq } from "drizzle-orm";
import { validateQuestion } from "@/app/model/form/utility";

export class FormRepository {
    private readonly db: DB

    constructor() {
        this.db = db
    }

    public async get(conversationId: number): Promise<Form> {
        const result = await this.db.query.questionTable.findMany({
            where: eq(questionTable.conversationId, conversationId)
        })
        const questions = result.map((e) => {
            const validated = validateQuestion(e.questionJson)
            validated.id = e.id
            return validated
        })
        return new Form(questions)
    }

    public async update(conversationId: number, form: Form): Promise<Form> {
        const deleted = await this.db.delete(questionTable)
            .where(eq(questionTable.conversationId, conversationId))
            .returning()
        if (deleted.length !== form.questions.length)
            throw Error(`Didnt delete as many questions as were known: ${deleted.length} vs ${form.questions.length}`)

        for (const question of form.questions) {
            await this.insertQuestion(conversationId, question);
        }

        return form;
    }

    public async create(conversationId: number, form: Form): Promise<Form> {
        for (const q of form.questions) {
            await this.insertQuestion(conversationId, q)
            if (q.id === null)
                throw Error(`Didnt obtain an id for ${q}`)
        }
        return form
    }

    private async insertQuestion(conversationId: number, question: Question): Promise<string> {
        const parsed = createInsertSchema(questionTable).parse({
            conversationId: conversationId,
            questionJson: JSON.stringify(question)
        })
        const inserted = await this.db.insert(questionTable).values(parsed).returning()
        const id = inserted[0].id
        question.id = id
        return id
    }

}
