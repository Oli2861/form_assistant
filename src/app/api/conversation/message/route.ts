import { Message } from "@/app/model/conversation/Message"
import ConversationService from "../../service/ConversationService"
import { getConversationId } from "../route"
import FormService from "../../service/FormService"
import { Agent } from "../../ai/Agent"

export async function GET(request: Request) {
    const conversationIdOrResponse = getConversationId(request)
    if (conversationIdOrResponse instanceof Response)
        return conversationIdOrResponse
    const service = new ConversationService(new Agent(new FormService()))
    const messages = await service.getMessages(conversationIdOrResponse)
    if (messages === null)
        return new Response(
            "No messages found for conversationId " + conversationIdOrResponse,
            {
                status: 404,
                headers: {
                    "Content-Type": "plain/text"
                }

            }
        )
    else
        return new Response(
            JSON.stringify(messages),
            {
                status: 200,
                headers: {
                    "Content-Type": "application/json"
                }

            }
        )

}

export async function POST(request: Request) {
    const conversationIdOrResponse = getConversationId(request)
    if (conversationIdOrResponse instanceof Response)
        return conversationIdOrResponse
    const body = await request.json()
    const parseRes = Message.schema.safeParse(body)
    if (parseRes.error) {
        console.error(parseRes.error.message)
        return new Response(
            ("Error: " + parseRes.error.message),
            {
                status: 400,
                headers: {
                    "Content-Type": "application/json"
                }
            }
        )
    }
    const validatedData = Message.validate(parseRes.data)
    const service = new ConversationService(new Agent(new FormService()))
    const response = await service.addMessageAndGetResponse(conversationIdOrResponse, validatedData)
    console.log(JSON.stringify(response, null, 4))
    return new Response(
        JSON.stringify(
            response
        ),
        {
            status: 201,
            headers: {
                "location": `/conversation/message?conversationId=${conversationIdOrResponse}`,
                "Content-Type": "application/json"
            }

        }
    )
    /*
     TODO: Might be better to move to async responses e.g. with SSE
    const success = service.addMessage(conversationIdOrResponse, validatedData)
    if (success)
        return new Response(
            JSON.stringify({
                "success": success
            }),
            {
                status: 201,
                headers: {
                    "location": `/conversation/message?conversationId=${conversationIdOrResponse}`,
                    "Content-Type": "application/json"
                }

            }
        )
    else
        return new Response(
            "Something went wrong",
            {
                status: 500,
                headers: {
                    "Content-Type": "plain/text"
                }

            }
        )
        */
}
