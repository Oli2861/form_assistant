import FormService from "@/app/api/service/FormService"
import { getConversationId } from "../conversation/route"

export async function GET(request: Request) {
    const conversationIdOrResponse = getConversationId(request)
    if (conversationIdOrResponse instanceof Response)
        return conversationIdOrResponse

    const service = new FormService()
    const form = service.getForm(conversationIdOrResponse)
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
