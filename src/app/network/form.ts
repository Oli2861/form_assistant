import Form from "../model/form_models/Form"

export async function fetchForm(): Promise<Form> {
    const response = await fetch(
        "http://localhost:3000/api/form",
        {
            method: "GET",
            "headers": { "Content-Type": "application/json" }
        }
    )
    if (!response.ok)
        throw Error(`Error while getting response ${response.status}, ${await response.json()}`)
    const body = await response.json()
    const parsed = Form.validate(body)
    return parsed
}
