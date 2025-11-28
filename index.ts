import { config } from "dotenv";
// import { handler as basicHandler } from "./src/05-parallel/index";
// import { handler as toolHandler } from "./src/04-tool-node/index";
import { handler as calculatorHandler } from "./src/01-calculator/index";

config();

// basicHandler("francia");
// toolHandler(
//     [
//         {
//             role: "user",
//             content: "What is the weather in San Francisco?"
//         }
//     ]
// );
calculatorHandler(
    [
        {
            role: "user",
            content: "What is 5 plus 3 multiplied by 2?"
        }
    ]
);
