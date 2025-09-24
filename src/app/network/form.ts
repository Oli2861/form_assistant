import Form from "../model/form/Form"
import Question from "../model/form/Question"
import { ProposalResponse } from "../model/ProposalResponse"

export async function fetchForm(conversationId: number): Promise<Form> {
    const response = await fetch(
        `http://localhost:3000/api/form?conversationId=${conversationId}`,
        {
            method: "GET",
            "headers": { "Accept": "application/json" }
        }
    )
    if (!response.ok)
        throw Error(`Error while getting response ${response.status}, ${await response.json()}`)
    const body = await response.json()
    const parsed = Form.validate(body)
    return parsed
}

export async function sendProposalResponse(conversationId: number, question: Question, accepted: boolean): Promise<Form> {
    const response = await fetch(
        `http://localhost:3000/api/form`,
        {
            method: "PUT",
            body: JSON.stringify(new ProposalResponse(question, accepted, conversationId)),
            "headers": {
                "Accept": "application/json",
                "Content-Type": "application/json"
            }
        }
    )
    if (!response.ok)
        throw Error(`Error while getting response ${response.status}, ${await response.json()}`)
    const body = await response.json()
    const parsed = Form.validate(body)
    return parsed
}
