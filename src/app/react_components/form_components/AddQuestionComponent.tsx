import { useQuestionStore } from "@/app/store";
import { IconButton, Stack } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import FreeTextQuestion from "@/app/model/form/FreeTextQuestion";

export function AddQuestionComponent() {
    const questionStore = useQuestionStore()

    return (
        <Stack>
            <IconButton
                onClick={() => questionStore.addQuestion(new FreeTextQuestion(null, "new Question", questionStore.questions.length, "", null, false))}
                sx={{ color: "primary.main" }}
            >
                <AddIcon />
            </IconButton>
        </Stack>
    )
}
