
import chalk from "chalk";
import figlet from "figlet";
import boxen from "boxen";
import { input, select } from "@inquirer/prompts";
import process from "node:process";

// Display the Estrella logo
console.clear();

console.log(
    chalk.cyan(
        figlet.textSync("ESTRELLA", {
            font: "ANSI Shadow",
            horizontalLayout: "fitted"
        })
    )
);

// Display welcome message
console.log(
    boxen(
        chalk.white("AI Coding Assistant\n") +
        chalk.gray("Building intelligent systems"),
        {
            padding: 1,
            borderStyle: "round",
            borderColor: "cyan"
        }
    )
);

// Interactive menu
const action = await select({
    message: "What do you want to do?",
    choices: [
        { name: "Start coding", value: "dev" },
        { name: "Initialize project", value: "init" },
        { name: "Exit", value: "exit" }
    ]
});

if (action === "dev") {
    console.log(chalk.cyan("\nEstrella is ready to work!\n"));

    const message = await input({
        message: "What can I do for you?"
    });

    console.log(chalk.green("\nYou: ") + message);
}

if (action === "init") {
    console.log(chalk.yellow("Project initialization coming soon."));
}

if (action === "exit") {
    console.log(chalk.gray("Goodbye!"));
    process.exit(0);
}
