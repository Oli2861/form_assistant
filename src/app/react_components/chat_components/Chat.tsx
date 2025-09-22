import { Stack } from "@mui/material";
import { MessageList, ChatInputDisplay } from "./MessageList";

export default function Chat(
    {
        style
    }:
        {
            style: React.CSSProperties
        }
) {
    return (
        <Stack
            sx={{
                boxSizing: "border-box", // makes sure the height includes the padding
                overflow: "hidden",
                backgroundColor: "white",
                ...style
            }}
        >
            <MessageList style={{ flexGrow: 1 }} />
            <ChatInputDisplay style={{ flexShrink: 0 }} />
        </Stack>
    )
}
