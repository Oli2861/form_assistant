import ConversationService from "../../service/ConversationService";

export async function GET(request: Request) {
    const service = new ConversationService()
    const conv = service.createConversation()
    return new Response(
        JSON.stringify(conv),
        {
            status: 200,
            headers: {
                "Content-Type": "application/json"
            }
        }
    )
}
