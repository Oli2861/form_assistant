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

    public async updateQuestion(conversationId: number, question: Question) {
        if (question.id === null) {
            this.insertQuestion(conversationId, question)
        } else {
            const obj = {
                conversationId: conversationId,
                id: question.id,
                questionJson: JSON.stringify(question)
            }
            const parsed = createInsertSchema(questionTable).parse(obj)

            const deleted = await this.db
                .delete(questionTable)
                .where(eq(questionTable.id, question.id))
                .returning()

            if (deleted.length !== 1)
                throw Error("Didnt delete the correct question " + JSON.stringify(deleted, null, 4))

            const inserted = await this.db
                .insert(questionTable)
                .values(parsed)
                .returning()

            if (inserted.length !== 1)
                throw Error("Didnt insert the correct question " + JSON.stringify(inserted, null, 4))
        }

        // TODO: Writes / Updates arent immediately reflected!
        const form = await this.get(conversationId)
        return form
    }

    public async handleProposalUpdate(conversationId: number, question: Question, isAccepted: boolean): Promise<Form> {
        if (question.id === null)
            throw Error("Unable to handle proposal updates for questions without ids")

        question.handleProposal(isAccepted)
        return this.updateQuestion(conversationId, question)
    }
}
