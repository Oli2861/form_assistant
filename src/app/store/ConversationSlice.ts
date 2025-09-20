import Conversation from "../model/conversationModels/Conversation";
import { QuestionState } from "./store";

export const createConversationSlice = (set: any) => ({
    conversation: null,
    updateConversation: (conversation: null | Conversation) => set(
        (state: QuestionState) => ({
            conversation: conversation
        })
    )
})
