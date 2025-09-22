import Conversation from "@/app/model/conversation/Conversation";
import { Message } from "@/app/model/conversation/Message";
import { ResponseModel } from "@/app/model/Response";
import FormService from "./FormService";
import { Agent } from "../Agent";

export default class ConversationService {

    constructor(
        private agent: Agent
    ) { }


    public createConversation(): Conversation {
        console.log("ConversationService.createConversation: Createing a new conversation")
        return new Conversation(1, true)
    }
    public getById(id: number): Conversation | null {
        console.log(`ConversationService.getById: Reading a conversation with id=${id}`)
        return new Conversation(1, true)
    }

    public addMessage(id: number, message: Message): ResponseModel {
        const form = this.formService.getForm(id)
        return true
    }
    public getMessages(id: number): Array<Message> | null {
        return null
    }

}
