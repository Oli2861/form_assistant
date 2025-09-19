import BooleanQuestion from "@/app/model/form_models/BooleanQuestion";
import { Grid2 } from "@mui/material";
import BooleanQuestionComponent from "./BooleanComponent";
import { QuestionChildProps, QuestionProps } from "./QuestionProps";
import MultipleChoiceQuestion, { isMultipleChoiceQuestion } from "@/app/model/form_models/MultipleChoiceQuestion";
import Question from "@/app/model/form_models/Question";
import { useQuestionsStore } from "@/app/store";

export default function MultipleChoiceQuestionComponent(props: QuestionProps) {
    const { question, questionChildProps } = props
    const questionStore = useQuestionsStore()
    if (!isMultipleChoiceQuestion(question)) {
        throw TypeError()
    }

    const propsForChilds: QuestionChildProps = {
        handleStateChange: (childQuestion: Question) => {
            const questionUpdated: MultipleChoiceQuestion = question.getUpdatedCopy(childQuestion)
            if (questionChildProps === null)
                questionStore.update(questionUpdated)
            else
                questionChildProps.handleStateChange(questionUpdated)
        },
        onDismiss: () => { }
    }

    return <Grid2 container spacing={2}>
        {
            question.state.map((choice: BooleanQuestion, index: number) => {
                return (
                    <Grid2 size={4} key={index + choice.text}>
                        <BooleanQuestionComponent
                            question={choice}
                            isTopLevelQuestion={false}
                            questionChildProps={propsForChilds}
                        />
                    </Grid2>
                )
            })
        }
    </Grid2>
}
