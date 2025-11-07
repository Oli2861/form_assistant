import BooleanQuestion from "@/app/model/form/BooleanQuestion";
import { Grid } from "@mui/material";
import BooleanQuestionComponent from "./BooleanComponent";
import { QuestionChildProps, QuestionProps } from "./QuestionProps";
import MultipleChoiceQuestion, { isMultipleChoiceQuestion } from "@/app/model/form/MultipleChoiceQuestion";
import Question from "@/app/model/form/Question";
import { useQuestionStore } from "@/app/store";

export default function MultipleChoiceQuestionComponent(props: QuestionProps) {
    const { question, questionChildProps } = props
    const questionStore = useQuestionStore()
    if (!isMultipleChoiceQuestion(question)) {
        throw TypeError()
    }


    return <Grid container spacing={2}>
        {
            question.state.map((choice: BooleanQuestion, index: number) => {

                const propsForChilds: QuestionChildProps = {
                    handleStateChange: (childQuestion: Question) => {
                        const questionUpdated: MultipleChoiceQuestion = question.getUpdatedCopy(childQuestion, index)
                        if (questionChildProps === null) {
                            console.log("Top level question update for MultipleChoiceQuestion question. Updated child:", childQuestion.text)
                            questionStore.updateQuestion(questionUpdated)
                        } else {
                            console.log("Parent will update child question", childQuestion.text)
                            questionChildProps.handleStateChange(questionUpdated)
                        }
                    },
                    onDismiss: () => { },
                }
                return (
                    <Grid key={index + choice.text}>
                        <BooleanQuestionComponent
                            question={choice}
                            isTopLevelQuestion={false}
                            questionChildProps={propsForChilds}
                        />
                    </Grid>
                )
            })
        }
    </Grid>
}
