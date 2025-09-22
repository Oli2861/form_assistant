import { Message } from "../model/conversation/Message"
import Conversation from "./../model/conversation/Conversation"
import { z } from "zod";

export async function postMessage(conversationId: number, message: Message): Promise<boolean> {
    const response = await fetch(
        `http://localhost:3000/api/conversation/message&conversationId=${conversationId}`,
        {
            body: JSON.stringify(message),
            method: "POST",
            "headers": {
                "Accept": "application/json",
                "Content-Type": "application/json"
            }
        }
    )
    if (!response.ok)
        throw Error(`Error while getting response ${response.status}, ${await response.json()}`)
    return response.ok
}

export async function getMessagegs(conversationId: number): Promise<Array<Message>> {
    const response = await fetch(
        `http://localhost:3000/api/conversation/message&conversationId=${conversationId}`,
        {
            method: "GET",
            "headers": {
                "Accept": "application/json"
            }
        }
    )
    if (!response.ok)
        throw Error(`Error while getting response ${response.status}, ${await response.json()}`)

    const body = response.json()
    const schema = z.array(Message.schema)
    const messages = schema.parse(body)
    return messages.map((m) => Message.validate(m))
}

export async function createConversation(): Promise<Conversation> {
    const response = await fetch(
        "http://localhost:3000/api/conversation/create",
        {
            method: "GET",
            "headers": {
                "Content-Type": "application/json",
                "Accept": "application/json"
            }
        }
    )
    if (!response.ok)
        throw Error(`Error while getting response ${response.status}, ${await response.json()}`)
    const body = await response.json()
    return Conversation.validate(body)
}

export async function getConversation(conversationId: number) {
    const response = await fetch(
        `http://localhost:3000/api/conversation?conversationId=${conversationId}`,
        {
            method: "GET",
            "headers": { "Accept": "application/json" }
        }
    )
    if (!response.ok)
        throw Error(`Error while getting response ${response.status}, ${await response.json()}`)
    const body = await response.json()
    return Conversation.validate(body)
}
