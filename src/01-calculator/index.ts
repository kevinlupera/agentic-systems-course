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
    // Define tools
    const add = tool((input: any) => {
        return (input.a + input.b).toString();
    }, {
        name: "add",
        description: "Add two numbers",
        schema: z.object({
            a: z.number().describe("First number"),
            b: z.number().describe("Second number"),
        }),
    });

    const subtract = tool((input: any) => {
        return (input.a - input.b).toString();
    }, {
        name: "subtract",
        description: "Subtract two numbers",
        schema: z.object({
            a: z.number().describe("First number"),
            b: z.number().describe("Second number"),
        }),
    });

    const multiply = tool((input: any) => {
        return (input.a * input.b).toString();
    }, {
        name: "multiply",
        description: "Multiply two numbers",
        schema: z.object({
            a: z.number().describe("First number"),
            b: z.number().describe("Second number"),
        }),
    });

    const divide = tool((input: any) => {
        if (input.b === 0) return "Cannot divide by zero";
        return (input.a / input.b).toString();
    }, {
        name: "divide",
        description: "Divide two numbers",
        schema: z.object({
            a: z.number().describe("First number"),
            b: z.number().describe("Second number"),
        }),
    });

    const tools = [add, subtract, multiply, divide];

    const model = new ChatOpenAI({
        model: "gpt-4o-mini",
        apiKey: process.env.OPENAI_API_KEY,
    }).bindTools(tools);


    // STATE
    const stateSchema = MessagesAnnotation;

    // NODES
    const agentNode = async (state: typeof stateSchema.State) => {
        console.log("Init agent node");
        const { messages } = state;
        const response = await model.invoke(messages);
        return {
            messages: [response],
        };
    };

    const toolNode = new ToolNode(tools);

    const routerValidator = (state: typeof stateSchema.State) => {
        const { messages } = state;
        const lastMessage = messages[messages.length - 1];

        if ("tool_calls" in lastMessage &&
            Array.isArray(lastMessage.tool_calls) &&
            lastMessage.tool_calls.length > 0
        ) {
            return "tool";
        }
        return END;
    };


    const graph = new StateGraph(stateSchema)
        .addNode("agent", agentNode)
        .addNode("tool", toolNode)
        .addEdge(START, "agent")
        .addConditionalEdges("agent", routerValidator, ["tool", END])
        .addEdge("tool", "agent") // Loop back to agent to generate final response
        .compile();

    const result = await graph.invoke({ messages });

    // Log the final response
    const lastMessage = result.messages[result.messages.length - 1];
    console.log("Final Answer:", lastMessage.content);
    // console.log(JSON.stringify(result, null, 2));
};
