import Conversation from "../model/conversationModels/Conversation";
import { Message } from "../model/conversationModels/Message";
import { QuestionState } from "./store";

export const createConversationSlice = (set: any) => ({
    conversation: null,
    updateConversation: (conversation: null | Conversation) => set(
        (state: QuestionState) => ({
            conversation: conversation
        })
    ),

    inputAllowed: true,

    messageArr: new Array<Message>(),
    addMessage: (message: Message) => set(
        (state: QuestionState) => ({
            messageArr: new Array(...state.messageArr, message)
        })
    ),
    addUserMessage: (message: Message) => set(
        (state: QuestionState) => ({
            messageArr: new Array(...state.messageArr, message)
        })
    )
})
