import FormService from "../../service/FormService"
import QuestionRequest from "@/app/model/AddQuestionRequest"

export async function POST(request: Request) {
    const body = await request.json()
    const parsed = QuestionRequest.validate(body)
    const service = new FormService()
    const form = await service.addQuestionToForm(parsed.conversationId, parsed.question)
    return new Response(
        JSON.stringify(form),
        {
            status: 200,
            headers: {
                "Content-Type": "application/json"
            }
        }
    )
}

export async function PUT(request: Request) {
    const body = await request.json()
    const parsed = QuestionRequest.validate(body)
    const service = new FormService()
    const form = await service.updateQuestionOfForm(parsed.conversationId, parsed.question)
    return new Response(
        JSON.stringify(form),
        {
            status: 200,
            headers: {
                "Content-Type": "application/json"
            }
        }
    )

}
