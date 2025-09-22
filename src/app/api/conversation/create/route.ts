import ConversationService from "../../service/ConversationService";
import FormService from "../../service/FormService";

export async function GET(request: Request) {
    const service = new ConversationService(new FormService())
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
