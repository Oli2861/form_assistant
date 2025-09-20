import Conversation from "@/app/model/conversationModels/Conversation";

export default class ConversationService {


    public createConversation(): Conversation {
        console.log("ConversationService.createConversation: Createing a new conversation")
        return new Conversation(1)
    }
    public getById(id: number): Conversation | null {
        console.log(`ConversationService.getById: Reading a conversation with id=${id}`)
        return new Conversation(1)
    }


}
