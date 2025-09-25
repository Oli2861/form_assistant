import FormService from "@/app/api/service/FormService"
import { getConversationId } from "../conversation/route"
import Form from "@/app/model/form/Form"
import { ProposalResponse } from "@/app/model/ProposalResponse"
import FormRequest from "@/app/model/FormRequest"

export async function GET(request: Request) {
    const conversationIdOrResponse = getConversationId(request)
    if (conversationIdOrResponse instanceof Response)
        return conversationIdOrResponse

    const service = new FormService()
    const form: Form | null = await service.getForm(conversationIdOrResponse)
    if (form === null)
        return new Response(
            "No form for conversation " + conversationIdOrResponse,
            {
                status: 404,
                headers: {
                    "Content-Type": "text/plain"
                }
            }
        )
    else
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
    const parsed = ProposalResponse.validate(body)
    const service = new FormService()
    const form = await service.handleProposalUpdate(parsed.conversationId, parsed.question, parsed.isAccepted)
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

export async function POST(request: Request) {
    const body = await request.json()
    const parsed = FormRequest.validate(body)
    const service = new FormService()
    const form = await service.createForm(parsed.conversationId, parsed.form)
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
