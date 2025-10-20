import Conversation from "@/app/model/conversation/Conversation";
import { Message } from "@/app/model/conversation/Message";
import { ResponseModel } from "@/app/model/Response";
import { Agent } from "../ai/Agent";
import { ConversationRepository } from "../repository/ConversationRepository";
import { MessageRepository } from "../repository/MessageRepository";
import Form from "@/app/model/form/Form";
import FormService from "./FormService";

export default class ConversationService {

    private readonly formService: FormService
    private readonly agent: Agent
    private readonly conversationRepository: ConversationRepository
    private readonly messageRepository: MessageRepository

    constructor() {
        this.formService = new FormService()
        this.agent = new Agent(this.formService)
        this.conversationRepository = new ConversationRepository()
        this.messageRepository = new MessageRepository()
    }


    public async createConversation(): Promise<Conversation> {
        console.log("ConversationService.createConversation: Createing a new conversation")
        const conversation = new Conversation(null, true)
        const id = await this.conversationRepository.add(conversation)
        conversation.id = id
        return conversation
    }
    public async getById(id: number): Promise<Conversation | null> {
        console.log(`ConversationService.getById: Reading a conversation with id=${id}`)
        return await this.conversationRepository.get(id)
    }

    public async addMessage(id: number, message: Message): Promise<number> {
        return await this.messageRepository.add(id, message)
    }
    public async addMessageAndGetResponse(id: number, message: Message, form: Form): Promise<ResponseModel> {
        form = await this.formService.updateForm(id, form)
        console.log("ConversationService.addMessageAndGetResponse: Updated form using form service.")
        const conv = await this.getById(id)

        if (conv === null)
            throw Error("Conversation not found")

        const messages = await this.messageRepository.addMessageAndGetHistory(id, message)
        if (messages === null)
            throw Error("No messages found")

        if (message.content.trimStart().startsWith("!createForm")) {
            const form = await this.agent.generateForm(messages, id)
            return new ResponseModel(conv, [], form)
        } else {
            const [newHistory, form] = await this.agent.respond(messages, id)
            const newMessages = newHistory
                .filter((m) => m.id === null)

            for (const m of newMessages)
                await this.addMessage(id, m)

            return new ResponseModel(
                conv,
                newMessages,
                form
            )
        }

    }

    public async getMessages(id: number): Promise<Array<Message>> {
        return await this.messageRepository.get(id)
    }

}
