import BooleanQuestion, { isBooleanQuestion } from "./BooleanQuestion";
import ChooserQuestion, { isChooserQuestion } from "./ChooserQuestion";
import FreeTextQuestion, { isFreeTextQuestion } from "./FreeTextQuestion";
import MultipleChoiceQuestion, { isMultipleChoiceQuestion } from "./MultipleChoiceQuestion";
import Question from "./Question";

type QuestionWithValidationFunction = typeof BooleanQuestion | typeof MultipleChoiceQuestion | typeof ChooserQuestion | typeof FreeTextQuestion


const componentMap = new Map<string, QuestionWithValidationFunction>([
    ["BooleanQuestion", BooleanQuestion],
    ["MultipleChoiceQuestion", MultipleChoiceQuestion],
    ["ChooserQuestion", ChooserQuestion],
    ["FreeTextQuestion", FreeTextQuestion],
])

export function validateQuestion(obj: any) {
    const serializationInfo = obj.serializationInfo
    if (typeof serializationInfo === 'string') {
        const typeRead = componentMap.get(serializationInfo)
        if (typeRead === undefined)
            throw Error(`Unknown type: ${typeRead} ${JSON.stringify(obj)}`)
        return typeRead.validate(obj)
    } else {
        throw Error(`No type info found: ${JSON.stringify(obj)}`)
    }
}

export function resolveQuestionType(question: Question) {
    if (isBooleanQuestion(question))
        return BooleanQuestion
    else if (isMultipleChoiceQuestion(question))
        return MultipleChoiceQuestion
    else if (isChooserQuestion(question))
        return ChooserQuestion
    else if (isFreeTextQuestion(question))
        return FreeTextQuestion
    else
        throw TypeError("Unconsidered question type.")
}
