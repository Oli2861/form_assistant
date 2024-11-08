import BooleanQuestion from "@/app/model/form_models/BooleanQuestion";
import { Grid2 } from "@mui/material";
import BooleanQuestionComponent from "./BooleanComponent";
import { QuestionProps } from "./QuestionProps";
import MultipleChoiceQuestion, { isMultipleChoiceQuestion } from "@/app/model/form_models/MultipleChoiceQuestion";
import Question from "@/app/model/form_models/Question";

export default function MultipleChoiceQuestionComponent(props: QuestionProps) {
    const { question, handleStateChange } = props
    if (!isMultipleChoiceQuestion(question)) {
        throw TypeError()
    }

    return <Grid2 container spacing={2}>
        {
            question.state.map((choice: BooleanQuestion, index: number) => {
                return (
                    <Grid2 size={4} key={index + choice.text}>
                        <BooleanQuestionComponent
                            question={choice}
                            handleStateChange={(question: Question) => {
                                const questionUpdated: MultipleChoiceQuestion = question.getUpdatedCopy(question)
                                handleStateChange(questionUpdated)
                            }
                            }
                            isTopLevelQuestion={false}
                            onDismiss={() => {} }
                        />
                    </Grid2>
                )
            })
        }
    </Grid2>
}
