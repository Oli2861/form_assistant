import OpenAI from 'openai'
import { AzureOpenAI } from "openai/azure.js"
import { EasyInputMessage, ResponseFunctionToolCall, ResponseOutputItem, ResponseOutputRefusal, ResponseOutputText } from "openai/resources/responses/responses.mjs";
import { ResponseInputItem, Tool } from "openai/resources/responses/responses.js";
import { zodTextFormat } from 'openai/helpers/zod.mjs';
import { MyTools, proposeStateForBooleanQuestionTool, proposeStateForChooserQuestionTool, proposeStateForFreetextQuestionTool, proposeStateForMultipleChoiceQuestionTool } from './Tools';
import FormService from '../service/FormService';
import Form from '@/app/model/form/Form';
import { Message } from '@/app/model/conversation/Message';
import { ChatRole } from '@/app/model/conversation/ChatRole';
class AgentError extends Error {
}

export function getClient(): [OpenAI, string, string] {
    const modelName: string | undefined = process.env.OPENAI_MODEL_NAME
    const embeddingModelName: string | undefined = process.env.OPENAI_EMBEDDING_MODEL_NAME
    const apiKey = process.env.OPENAI_API_KEY

    console.log("Environment Variables (OAI):", {
        apiKey: "***" + apiKey?.slice(-4),
        modelName,
        embeddingModelName
    });
    if (!apiKey || !modelName || !embeddingModelName) {
        throw Error([
            'Missing or invalid environment variables:',
            !apiKey && '- OPENAI_API_KEY',
            !modelName && '- OPENAI_MODEL_NAME',
            !embeddingModelName && '- OPENAI_EMBEDDING_MODEL_NAME'
        ].filter(Boolean).join('\n'));
    }

    return [
        new OpenAI({ apiKey: apiKey }),
        modelName,
        embeddingModelName
    ]
}

export function getAzureClient(): [AzureOpenAI, string, string] {
    const modelName: string | undefined = process.env.AZURE_OPENAI_LLM_DEPLOYMENT_NAME_gpt_4o
    const embeddingModelName: string | undefined = process.env.OPENAI_EMBEDDING_MODEL_NAME
    const apiVersion = process.env.AZURE_OPENAI_VERSION
    const apiKey = process.env.AZURE_OPENAI_API_KEY
    const endpoint = process.env.AZURE_OPENAI_ENDPOINT
    console.log("Environment Variables (Azure OAI):", {
        apiVersion,
        apiKey: "***" + apiKey?.slice(-4),
        endpoint,
        modelName,
        embeddingModelName
    });

    if (!apiVersion || !apiKey || !endpoint || !modelName || !embeddingModelName) {
        throw Error([
            'Missing or invalid environment variables:',
            !apiVersion && '- AZURE_OPENAI_VERSION',
            !apiKey && '- AZURE_OPENAI_API_KEY',
            !endpoint && '- AZURE_OPENAI_ENDPOINT',
            !modelName && '- AZURE_OPENAI_LLM_DEPLOYMENT_NAME_gpt_4o',
            !embeddingModelName && '- OPENAI_EMBEDDING_MODEL_NAME'
        ].filter(Boolean).join('\n'));
    }
    return [
        new AzureOpenAI({
            apiVersion: "2024-02-15-preview",
            apiKey: apiKey,
            endpoint: endpoint
        }),
        modelName,
        embeddingModelName
    ]
}

export class Agent {

    private readonly client: OpenAI
    private readonly modelName: string
    private readonly tools: Array<MyTools>
    private readonly formModifyingToolNames: Array<string>
    private readonly toolSchemas: Array<Tool>

    constructor(
        private readonly formService: FormService
    ) {
        const [client, modelName, embeddingModelName] = process.env.USE_AZURE === "true" ? getAzureClient() : getClient()
        this.client = client as OpenAI
        this.modelName = modelName
        this.tools = [
            proposeStateForFreetextQuestionTool,
            proposeStateForChooserQuestionTool,
            proposeStateForMultipleChoiceQuestionTool,
            proposeStateForBooleanQuestionTool
        ];
        this.formModifyingToolNames = new Array(
            proposeStateForFreetextQuestionTool,
            proposeStateForChooserQuestionTool,
            proposeStateForMultipleChoiceQuestionTool,
            proposeStateForBooleanQuestionTool
        ).map((t: MyTools) => t.name)
        this.toolSchemas = new Array()
        this.tools.map((tool: MyTools) => tool.schema).forEach((toolSchema: Tool) => this.toolSchemas.push(toolSchema))
    }

    handleToolCall(toolCall: ResponseFunctionToolCall, form: Form): [ResponseInputItem.FunctionCallOutput, string, boolean, Form] {
        let isFormUpdate = false
        const toolName = toolCall.name
        const tool = this.tools.find(t => t.name === toolName);

        if (toolCall.id === undefined)
            throw new AgentError("Tool call id is undefined " + JSON.stringify(toolCall, null, 4));

        if (!tool) {
            console.error(`Tool ${toolName} not found`);
            throw new AgentError(`Tool ${toolName} not found`);
        }

        try {
            const args: any = JSON.parse(toolCall.arguments)

            if (this.formModifyingToolNames.indexOf(tool.name) > -1) {
                args.form = form
            }

            console.debug(`Executing tool ${toolName} with arguments:`, args);
            const result = tool.funtionReference(...Object.values(args));
            const resultIsFormObject = result && typeof result === "object" && "questions" in result

            let newForm: Form
            let resultString: string
            if (resultIsFormObject) {
                // Form update made through tool & tool retuned updated form
                result as Form
                newForm = result
                resultString = `Successfully executed ${toolName}. Updated form: ${JSON.stringify(newForm)}`
                isFormUpdate = true
            } else {
                // No form update made through tool
                newForm = form
                resultString = JSON.stringify(result, null, 4);
            }

            const responseMsg: ResponseInputItem.FunctionCallOutput = {
                call_id: toolCall.call_id,
                output: resultString,
                type: "function_call_output",
                id: null,
                status: "completed",
            };
            return [responseMsg, resultString, isFormUpdate, form];
        } catch (error) {
            console.error(`Error executing tool ${toolName}:`, error);
            throw new AgentError(`Error executing tool ${toolName}`);
        }
    }

    private async agentLoop(
        history: Array<ResponseInputItem>,
        messages: Array<Message>,
        conversationId: number
    ): Promise<[Array<Message>, Form]> {
        let form = await this.formService.getForm(conversationId)
        if (form === null)
            throw new AgentError("No form found")

        while (true) {

            const systemMessage: EasyInputMessage = {
                role: "developer",
                content: `Current form: ${JSON.stringify(form)}\n Task: Help the user in filling out a high-quality form! The user sees the form (including state and proposedState) along with your messages. Therefore, you do not need to recite the form to him. You can use the following tools to update the form based on the conversation with the user: ${this.tools.map((t) => t.name).join(", ")}. When you are ready to update the form, call the tool with the appropriate arguments. Updates will not be directly reflected but only be proposed to the user. Make sure to not propose changes that would belong in other fields of the form e.g. dont put the username in the description field if there is a username field (and no good reason to do so).`
            }
            history.push(systemMessage)

            console.debug("Current messages:", JSON.stringify(history, null, 4))
            const response = await this.client.responses.create({
                model: this.modelName,
                input: history,
                tools: this.toolSchemas,
            })
            const outputItems: ResponseOutputItem[] = response.output

            for (const [index, output] of outputItems.entries()) {
                if (output.type === "reasoning") {
                    console.log("Processing reasoning step:", JSON.stringify(output, null, 4))
                    const content = output.content?.map((item) => item.text).join("\n") || ""
                    const summaries = output.summary.join("\n")
                    const isContentPresent = content.trim().length > 0
                    const isSummaryPresent = summaries.trim().length > 0

                    const text = isContentPresent || isSummaryPresent ? `Reasoning Summary: ${summaries}\nDetailed Reasoning: ${content}` : "Thinking.."
                    messages.push(new Message(null, ChatRole.SYSTEM, `${text}`))
                    history.push(output)


                    if (output.status === "incomplete") {
                        if (response.incomplete_details?.reason === "max_output_tokens") {
                            const continueMessage = new Message(null, ChatRole.SYSTEM, `The previous reasoning step was incomplete due to max output tokens.`)
                            messages.push(continueMessage)
                            // Return with error to user
                            return [messages, form]
                        } else {
                            throw new AgentError(`Reasoning step incomplete for unexpected reason: ${response.incomplete_details?.reason}`);
                        }
                    } else if (output.status === "in_progress") {
                        console.log("Reasoning step still in progress, continuing the loop to get more output.");
                        continue
                    } else if (output.status === "completed") {
                        // Return to user
                        return [messages, form]
                    } else {
                        console.warn("Unexpected reasoning status:", JSON.stringify(output, null, 4));
                        if (index === outputItems.length - 1) {
                            throw new AgentError(`Unexpected reasoning status: ${output.status}`);
                        }
                        continue
                    }
                } else if (output.type === "message") {

                    const text: string = output
                        .content
                        .map((item: ResponseOutputText | ResponseOutputRefusal) => item.type === "output_text" ? item.text : `The model refused to answer: ${item.refusal}`)
                        .join("\n")

                    const newMessage = new Message(null, ChatRole.ASSISTANT, text)
                    messages.push(newMessage)

                    return [messages, form]


                } else if (output.type === "function_call") {

                    const [responseMsg, resultString, isFormUpdate, updatedForm] = this.handleToolCall(output, form)
                    console.log("Tool call result:", resultString)
                    console.log("Is form update:", isFormUpdate)

                    if (isFormUpdate) {
                        form = await this.formService.updateForm(conversationId, updatedForm)
                        console.log("Updated form state due to isFormUpdate", JSON.stringify(form, null, 4))
                    }

                    history.push(output) // Function call
                    history.push(responseMsg) // Function call result
                    continue
                } else {
                    console.error("Unexpected response type:", output.type);
                    throw new AgentError(`Unexpected response type: ${output.type}`);
                }
            }
        }
    }

    async respond(
        messages: Array<Message>,
        conversationId: number
    ): Promise<[Array<Message>, Form]> {
        const history: Array<any> = messages.map((msg: Message) => msg.forTextGeneration())
        return this.agentLoop(history, messages, conversationId);
    }

    async generateForm(
        messages: Array<Message>,
        conversationId: number
    ): Promise<Form> {
        const history: Array<any> = messages.map((msg: Message) => msg.forTextGeneration())
        const input = [
            ...history,
            {
                role: "developer",
                content: "Generate a form, which helps the user to edit valuable information together with you. Make sure to include questions into the form that match what the user described to you."
            }
        ]
        console.log("Prompt to generate form: " + JSON.stringify(input, null, 4))
        const response = await this.client.responses.parse({
            model: this.modelName,
            input: input,
            text: {
                format: zodTextFormat(Form.schemaForGeneration, "formSchema")
            }
        })
        const parsed = response.output_parsed
        if (parsed === null || parsed.questions === undefined) {
            console.error("Agent: Invalid response from AI for form generation:", response);
            throw new Error("Agent: Invalid response from AI for form generation");
        }
        const form = Form.validateFromGeneration(parsed)
        console.log("Generated form: " + JSON.stringify(form, null, 4))
        return this.formService.createForm(conversationId, form)
    }
}
