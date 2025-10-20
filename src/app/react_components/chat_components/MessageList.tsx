import react from "react";
import { Box, Grid, List, ListItem, TextField } from "@mui/material";
import MuiMarkdown from 'mui-markdown';
import React from "react";
import { ChatRole } from "@/app/model/conversation/ChatRole";
import { Message } from "@/app/model/conversation/Message";
import { hideScrollbarStyle } from "@/app/utils/reactUtils";
import { useQuestionStore } from "@/app/store";

function resolveColor(authorId: string): string {
    switch (authorId) {
        case "assistant":
            return "secondary.main";
        case "system":
            return "secondary.dark";
        case "indicator":
            return "background.light";
        default:
            return "primary.light";
    }
}

export function MessageList(
    {
        style,
    }: {
        style: any,
    }
) {
    const store = useQuestionStore()
    const messages = store.messageArr
    const listRef = react.useRef<HTMLDivElement>(null);
    // Scroll to the bottom of the list whenever messages change
    react.useEffect(() => {
        if (listRef.current) {
            listRef.current.scrollTop = listRef.current.scrollHeight;
        }
    }, [messages.length]);

    const displayedChatMessages = [ChatRole.USER, ChatRole.ASSISTANT]

    return (
        <Box
            ref={listRef}
            marginY={1}
            sx={{
                overflowY: "scroll",
                ...hideScrollbarStyle,
                ...style
            }}
        >
            <List>
                {
                    messages
                        .filter((message: Message) =>
                            displayedChatMessages.indexOf(message.role) > -1
                        )
                        .map((message: Message, index: number) => (
                            <ListItem
                                key={`message_list_item_${index}`}
                                sx={{
                                    margin: "1vw",
                                    marginRight: message.role == ChatRole.USER ? "0vw" : "1vw",
                                    marginLeft: message.role == ChatRole.USER ? "1vw" : "0vw",
                                    float: message.role == ChatRole.USER ? "right" : "left",
                                    width: "50%",
                                    bgcolor: resolveColor(message.role),
                                    boxShadow: 2,
                                    borderRadius: 2
                                }}
                            >
                                <MessageDisplay message={message} />
                            </ListItem>
                        ))
                }
            </List >
        </ Box >
    )
}


function MessageDisplay({ message }: { message: Message }) {
    return (
        <Grid
            padding={1}
            container
            spacing={1}
        >
            <Grid >
                <MuiMarkdown>
                    {message.content}
                </MuiMarkdown>
            </Grid>
        </Grid>
    )
}

export function ChatInputDisplay(
    {
        style
    }: {
        style: any
    }
) {
    const store = useQuestionStore()
    const [text, setText] = react.useState<string>("")
    const onSend = () => {
        const newMsg = new Message(null, ChatRole.USER, text)
        if (store.conversation === null) {
            console.log("No conversation present")
            return
        }
        store.addUserMessage(store.conversation, newMsg, store.questions)
        setText("")
    }
    const onInputChange = (event: any) => {
        if (store.conversation?.inputAllowed)
            setText(event.target.value)
    }

    return (
        <Box
            sx={style}
        >
            <TextField
                id="outlined-multiline-flexible"
                label="Enter your message"
                variant="outlined"
                value={text}
                fullWidth
                onChange={onInputChange}
                onKeyDown={(event) => {
                    if (event.key === "Enter" && event.shiftKey) {
                        return
                    } else if (event.key === "Enter") {
                        if (text !== "") onSend()
                    }
                }}

            />
        </Box>
    )
}

