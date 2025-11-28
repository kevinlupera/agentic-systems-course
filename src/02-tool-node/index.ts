import { tool } from "@langchain/core/tools";
import { ToolNode } from "@langchain/langgraph/prebuilt";
import { z } from "zod";
import { END, MessagesAnnotation, START, StateGraph } from "@langchain/langgraph";
import { ChatOpenAI } from "@langchain/openai";

export const handler = async (
    messages: {
        role: "user";
        content: string;
    }[]
) => {
    const getWeather = tool((input: any) => {
        if (["sf", "san francisco"].includes(input.location.toLowerCase())) {
            return "It's 60 degrees and foggy.";
        } else {
            return "It's 90 degrees and sunny.";
        }
    }, {
        name: "get_weather",
        description: "Call to get the current weather.",
        schema: z.object({
            location: z.string().describe("Location to get the weather for."),
        }),
    });

    const model = new ChatOpenAI({
        model: "gpt-4o-mini",
        apiKey: process.env.OPENAI_API_KEY,
    }).bindTools([getWeather]);


    // STATE
    const stateSchema = MessagesAnnotation

    // NODES
    // Node A: Validar si es un país
    const nodeA = async (state: typeof stateSchema.State) => {
        console.log("Init node A")
        const { messages } = state;


        const response = await model.invoke(messages);
        return {
            messages: [
                response
            ],
        }
    }

    const toolNode = new ToolNode([getWeather]);

    const routerValidator = (state: typeof stateSchema.State) => {
        const { messages } = state;
        const lastMessage = messages[messages.length - 1];

        if ("tool_calls" in lastMessage &&
            Array.isArray(lastMessage.tool_calls) &&
            lastMessage.tool_calls.length > 0
        ) {
            return ["tool"];
        }
        return END;
    }


    const graph = new StateGraph(stateSchema)
        .addNode("agent", nodeA)
        .addNode("tool", toolNode)
        .addEdge(START, "agent")
        .addConditionalEdges("agent", routerValidator, ["tool", END])
        .addEdge("tool", END)
        .compile()

    const result = await graph.invoke({ messages });
    console.log(result);

}
