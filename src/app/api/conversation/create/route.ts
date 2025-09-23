import Conversation from "@/app/model/conversation/Conversation";
import { Agent } from "../../ai/Agent";
import ConversationService from "../../service/ConversationService";
import FormService from "../../service/FormService";

export async function GET(request: Request) {
    const service = new ConversationService(new Agent(new FormService()))
    const conv: Conversation = await service.createConversation()
    return new Response(
        JSON.stringify(conv),
        {
            status: 201,
            headers: {
                "location": `/conversation?conversationId=${conv.conversationId}`,
                "Content-Type": "application/json"
            }
        }
    )
}
