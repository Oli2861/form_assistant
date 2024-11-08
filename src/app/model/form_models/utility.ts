import BooleanQuestion, { isBooleanQuestion } from "./BooleanQuestion";
import ChooserQuestion, { isChooserQuestion } from "./ChooserQuestion";
import FreeTextQuestion, { isFreeTextQuestion } from "./FreeTextQuestion";
import MultipleChoiceQuestion, { isMultipleChoiceQuestion } from "./MultipleChoiceQuestion";
import Question from "./Question";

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
