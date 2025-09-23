import Conversation from "@/app/model/conversation/Conversation";
import ConversationService from "../service/ConversationService";

export function getConversationId(request: Request): number | Response {
    const url = new URL(request.url)
    const conversationIdStr = url.searchParams.get("conversationId")
    if (conversationIdStr === null)
        return new Response(
            "No conversationId in request params",
            {
                headers: { "Content-Type": "text/plain" }
            }
        )

    try {
        return Number(conversationIdStr)
    } catch (error) {
        console.error(error)
        console.error(conversationIdStr)
        return new Response(
            "Failed to parse number",
            {
                status: 400,
                headers: {
                    "Content-Type": "text/plain"
                }
            }
        )
    }
}

export async function GET(request: Request) {
    const conversationIdOrResponse = getConversationId(request)
    if (conversationIdOrResponse instanceof Response)
        return conversationIdOrResponse

    const conversationService = new ConversationService()
    const result: Conversation | null = await conversationService.getById(conversationIdOrResponse)
    if (result === null)
        return new Response(
            ("No conversation found for id " + conversationIdOrResponse),
            {
                status: 404,
                headers: {
                    "Content-Type": "text/plain"
                }
            }
        )
    else
        return new Response(
            JSON.stringify(result),
            {
                status: 200,
                headers: {
                    "Content-Type": "application/json"
                }
            }
        )

}
