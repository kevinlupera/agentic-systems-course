import "dotenv/config";
import { handler } from "./index";

(async () => {
    console.log("Running calculator test...");
    await handler([
        {
            role: "user",
            content: "What is 5 plus 3 multiplied by 2?",
        },
    ]);
})();
