import Conversation from "@/app/model/conversation/Conversation";
import { Message } from "@/app/model/conversation/Message";
import { ResponseModel } from "@/app/model/Response";
import { Agent } from "../ai/Agent";
import { ConversationRepository } from "../repository/ConversationRepository";
import { MessageRepository } from "../repository/MessageRepository";
import FormService from "./FormService";

export default class ConversationService {

    constructor(
        private readonly agent: Agent = new Agent(new FormService()),
        private readonly conversationRepository: ConversationRepository = new ConversationRepository(),
        private readonly messageRepository: MessageRepository = new MessageRepository()
    ) { }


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
    public async addMessageAndGetResponse(id: number, message: Message): Promise<ResponseModel> {
        const conv = await this.getById(id)
        const messages = await this.getMessages(id)
        if (conv === null)
            throw Error("Conversation not found")
        if (messages === null)
            throw Error("No messagegs found")
        this.addMessage(id, message)
        const [messagesNew, form] = await this.agent.respond([...messages, message], id)
        for (const m of messagesNew) {
            await this.addMessage(id, m)
        }
        return new ResponseModel(conv, messagesNew, form)
    }

    public async getMessages(id: number): Promise<Array<Message>> {
        return await this.messageRepository.get(id)
    }

}
