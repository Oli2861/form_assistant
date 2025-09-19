import BooleanQuestion from "@/app/model/form_models/BooleanQuestion";
import ChooserQuestion from "@/app/model/form_models/ChooserQuestion";
import Form from "@/app/model/form_models/Form";
import FreeTextQuestion from "@/app/model/form_models/FreeTextQuestion";
import MultipleChoiceQuestion from "@/app/model/form_models/MultipleChoiceQuestion";
import Question from "@/app/model/form_models/Question";

const defaultQuestions: Array<Question> = [
    new BooleanQuestion("2", "Is the sky grey?", false),
    new ChooserQuestion("1", "Is the sky blue?", "A", ["A", "B", "C"]),
    new MultipleChoiceQuestion("3", "Is the sky black?", [new BooleanQuestion("3.1", "Frage 1", false), new BooleanQuestion("3.2", "Frage 2", true), new BooleanQuestion("3.3", "Lorem impsum ......................", false)]),
    new FreeTextQuestion("4", "Is the sky purple?", "")
]
export async function GET(request: Request) {
    const form: Form = new Form(defaultQuestions)

    return new Response(
        JSON.stringify(form),
        {
            status: 200,
            headers: {
                "Content-Type": "application/json"
            }
        }
    )

}
