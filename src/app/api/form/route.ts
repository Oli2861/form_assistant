import FormService from "@/app/api/service/FormService"
import { getConversationId } from "../conversation/route"
import Form from "@/app/model/form/Form"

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
