import Conversation from "./../model/conversationModels/Conversation"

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
