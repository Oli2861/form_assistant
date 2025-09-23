import Conversation from "../model/conversation/Conversation";
import { Message } from "../model/conversation/Message";
import { QuestionState } from "./store";

export const createConversationSlice = (set: any) => ({
    conversation: null,
    updateConversation: (conversation: null | Conversation) => set(
        (state: QuestionState) => ({
            conversation: conversation
        })
    ),

    messageArr: new Array<Message>(),
    addMessage: (message: Message) => set(
        (state: QuestionState) => ({
            messageArr: new Array(...state.messageArr, message)
        })
    ),
    updateMessages: (messages: Array<Message>) => set(
        (state: QuestionState) => ({
            messageArr: messages
        })
    ),
    addNewMessages: (messages: Array<Message>) => set(
        (state: QuestionState) => ({
            messageArr: new Array(...state.messageArr, ...messages)
        })
    )
})
