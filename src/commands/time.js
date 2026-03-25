import { Command } from "commander";
import chalk from "chalk";

export const timeCmd = new Command("time")
  .description("Time & date utilities")
  .addCommand(
    new Command("now")
      .description("Current time in multiple formats")
      .action(() => {
        const now = new Date();
        console.log(chalk.cyan("ISO     ") + now.toISOString());
        console.log(chalk.cyan("Unix    ") + Math.floor(now.getTime() / 1000));
        console.log(chalk.cyan("UTC     ") + now.toUTCString());
        console.log(chalk.cyan("Local   ") + now.toLocaleString());
      })
  )
  .addCommand(
    new Command("from")
      .description("Parse unix timestamp")
      .argument("<ts>")
      .action((ts) => {
        const d = new Date(parseInt(ts) * 1000);
        console.log(chalk.green(d.toISOString()));
        console.log(chalk.green(d.toLocaleString()));
      })
  );
