
import BooleanQuestion from "@/app/model/form/BooleanQuestion";
import ChooserQuestion from "@/app/model/form/ChooserQuestion";
import Form from "@/app/model/form/Form";
import FreeTextQuestion from "@/app/model/form/FreeTextQuestion";
import MultipleChoiceQuestion from "@/app/model/form/MultipleChoiceQuestion";
import Question from "@/app/model/form/Question";
import { FunctionTool } from "openai/resources/responses/responses.mjs";

export class MyTools implements FunctionTool {
    constructor(
        public name: string,
        public description: string,
        public parameters: { [key: string]: unknown } | null,
        public funtionReference: Function,
        public strict: boolean | null = true,
        public type: "function" = "function",

    ) { }

    get schema(): FunctionTool {
        return {
            name: this.name,
            type: "function",
            description: this.description,
            strict: true,
            parameters: {
                type: "object",
                properties: this.parameters,
                required: Object.keys(this.parameters || {}),
                additionalProperties: false
            }
        }
    }
}

function fieldIdenitification(id: string, form: Form) {
    const fields = form.questions.filter((q) => q.id === id)
    if (fields.length != 1)
        return `The id ${id} does not uniquely idenitfy a question of the form. Options are: ${form.questions.map((q) => q.id)}`
    return fields[0]
}

function proposeStateForBooleanQuestion(id: string, newProposedState: boolean, form: Form) {
    const field: string | Question = fieldIdenitification(id, form)
    if (typeof field === "string")
        return field
    if (!(field instanceof BooleanQuestion))
        return `proposeStateForBooleanQuestion cannot be used for questions that are non-boolean. field instanceof BooleanQuestion: ${field instanceof BooleanQuestion}`
    field.proposedState = newProposedState
    return `Successfully updated the proposed state to '${newProposedState}' for the question ${JSON.stringify(field)}`
}
export const proposeStateForBooleanQuestionTool: MyTools = new MyTools(
    "proposeStateForBooleanQuestion",
    "Updates the proposedState of the question with the given id for a BooleanQuestion.",
    {
        id: {
            type: "string",
            description: "The identifier of the question"
        },
        newProposedState: {
            type: "string",
            description: "The new proposed state for the question."
        }
    },
    proposeStateForBooleanQuestion
)
function proposeStateForMultipleChoiceQuestion(id: string, idOfOption: string, newProposedState: boolean, form: Form) {
    const field = fieldIdenitification(id, form)
    if (typeof field === "string")
        return field
    if (!(field instanceof MultipleChoiceQuestion))
        return `proposeStateForMultipleChoiceQuestion cannot be used for questions that are not multiple choice questions. field instanceof MultipleChoiceQuestion: ${field instanceof MultipleChoiceQuestion}`
    const subQuestions = field.state.filter((q) => q.id === idOfOption)
    if (subQuestions.length != 1)
        return `The idOfOption ${idOfOption} does not uniquely idenitfy a option of the MultipleChoiceQuestion with id ${id}. Options are: ${field.state.map((q) => q.id)}`
    const relevantChoice = subQuestions[0]
    relevantChoice.proposedState = newProposedState
    return `Successfully updated the proposed state to '${newProposedState}' for the question ${JSON.stringify(field)}`
}
export const proposeStateForMultipleChoiceQuestionTool: MyTools = new MyTools(
    "proposeStateForMultipleChoiceQuestion",
    "Updates the proposedState of the question with the given id for a MultipleChoiceQuestion.",
    {
        id: {
            type: "string",
            description: "The identifier of the question"
        },
        idOfOption: {
            type: "string",
            description: "The identifier of the option, for which the proposed state should be updated."
        },
        newProposedState: {
            type: "string",
            description: "The new proposed state for the question."
        }
    },
    proposeStateForMultipleChoiceQuestion
)
function proposeStateForChooserQuestion(id: string, newProposedState: string, form: Form) {
    const field = fieldIdenitification(id, form)
    if (typeof field === "string")
        return field
    if (!(field instanceof ChooserQuestion))
        return `proposeStateForChooserQuestion cannot be used for questions that are not chooser questions. field instanceof ChooserQuestion: ${field instanceof ChooserQuestion}`
    field.proposedState = newProposedState
    return `Successfully updated the proposed state to '${newProposedState}' for the question ${JSON.stringify(field)}`
}
export const proposeStateForChooserQuestionTool: MyTools = new MyTools(
    "proposeStateForChooserQuestion",
    "Updates the proposedState of the question with the given id for a ChooserQuestion.",
    {
        id: {
            type: "string",
            description: "The identifier of the question"
        },
        newProposedState: {
            type: "string",
            description: "The new proposed state for the question."
        }
    },
    proposeStateForChooserQuestion
)
function proposeStateForFreetextQuestion(id: string, newProposedState: string, form: Form) {
    const field = fieldIdenitification(id, form)
    if (typeof field === "string")
        return field
    if (!(field instanceof FreeTextQuestion))
        return `proposeStateForFreetextQuestion cannot be used for questions that are not free text questions. field instanceof FreeTextQuestion: ${field instanceof FreeTextQuestion}`
    field.proposedState = newProposedState
    return `Successfully updated the proposed state to '${newProposedState}' for the question ${JSON.stringify(field)}`
}
export const proposeStateForFreetextQuestionTool: MyTools = new MyTools(
    "proposeStateForFreetextQuestion",
    "Updates the proposedState of the question with the given id for a FreeTextQuestion.",
    {
        id: {
            type: "string",
            description: "The identifier of the question"
        },
        newProposedState: {
            type: "string",
            description: "The new proposed state for the question."
        }
    },
    proposeStateForFreetextQuestion
)
