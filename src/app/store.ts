import { create } from 'zustand'
import Question from './model/form/Question'
import { createEditQuestionSlice } from './store/EditQuestionSlice'
import { createQuestionListSlice } from './store/QuestionListSlice'
import { fetchForm } from './network/form'
import { createConversation, fetchMessages, postMessage } from './network/conversation'
import { createConversationSlice } from './store/ConversationSlice'
import Conversation from './model/conversation/Conversation'
import { Message } from './model/conversation/Message'
import { ResponseModel } from './model/Response'

export interface QuestionState {
    loadForm: (conversation: Conversation) => void
    questions: Array<Question>
    remove: (toBeRemoved: Question) => void
    update: (updatedQuestion: Question) => void
    proposedStateResponse: (conversation: Conversation, question: Question, accept: boolean) => void

    editQuestion: Question | null
    updateEditQuestion: (newEditQuestion: Question | null) => void
    saveAndDismiss: (updatedCopy: Question) => void

    conversation: Conversation | null
    createConv: () => void
    updateConversation: (conversation: null | Conversation) => void

    messageArr: Array<Message>
    addMessage: (message: Message) => void
    addUserMessage: (conversation: Conversation, message: Message) => void
    updateMessages: (messages: Array<Message>) => void
    addNewMessages: (messages: Array<Message>) => void
}

export const useQuestionStore = create<QuestionState>((set) => {
    const questionListSlice = createQuestionListSlice(set)
    const editQuestionSlice = createEditQuestionSlice(set)
    const conversationSlice = createConversationSlice(set)

    const createConv = async () => {
        const result = await createConversation()
        conversationSlice.updateConversation(result)
        loadMessages(result)
        loadForm(result)
    }

    const loadMessages = async (conversation: Conversation) => {
        if (conversation.id === null)
            throw Error("No conversation id present")
        const response = await fetchMessages(conversation.id)
        conversationSlice.updateMessages(response)
    }

    const loadForm = async (conversation: Conversation) => {
        if (conversation.id === null)
            throw Error("No conversation id present")
        const result = await fetchForm(conversation.id)
        questionListSlice.updateList(result.questions)
    }


    const addUserMessage = async (conversation: Conversation, message: Message) => {
        if (conversation.id === null)
            throw Error("No conversation id present")
        conversationSlice.addMessage(message)
        const response: ResponseModel = await postMessage(conversation.id, message)

        conversationSlice.addNewMessages(response.messages)
        conversationSlice.updateConversation(response.conversation)
        questionListSlice.updateList(response.form.questions)

    }

    return {
        form: null,
        loadForm: loadForm,
        addUserMessage: addUserMessage,
        createConv,
        ...questionListSlice,
        ...editQuestionSlice,
        ...conversationSlice,
        saveAndDismiss: (updatedCopy: Question) => {
            questionListSlice.update(updatedCopy)
            editQuestionSlice.updateEditQuestion(null)
        },
    }
})
