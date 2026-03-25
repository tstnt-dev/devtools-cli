import { Command } from "commander";
import { randomUUID } from "crypto";
import chalk from "chalk";

export const uuidCmd = new Command("uuid")
  .description("Generate UUID(s)")
  .option("-n, --count <n>", "How many", "1")
  .action((opts) => {
    for (let i = 0; i < parseInt(opts.count); i++) {
      console.log(chalk.magenta(randomUUID()));
    }
  });
