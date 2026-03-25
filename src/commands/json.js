import { Command } from "commander";
import chalk from "chalk";

export const jsonCmd = new Command("json")
  .description("JSON utilities")
  .addCommand(
    new Command("fmt")
      .description("Pretty print JSON")
      .argument("<input>", "JSON string or - for stdin")
      .option("-c, --compact", "Compact output")
      .action(async (input, opts) => {
        let raw = input === "-" ? await readStdin() : input;
        try {
          const parsed = JSON.parse(raw);
          const out = opts.compact
            ? JSON.stringify(parsed)
            : JSON.stringify(parsed, null, 2);
          console.log(chalk.green(out));
        } catch {
          console.error(chalk.red("Invalid JSON"));
          process.exit(1);
        }
      })
  )
  .addCommand(
    new Command("validate")
      .description("Validate JSON")
      .argument("<input>")
      .action((input) => {
        try {
          JSON.parse(input);
          console.log(chalk.green("✓ Valid JSON"));
        } catch (e) {
          console.log(chalk.red(`✗ Invalid: ${e.message}`));
        }
      })
  )
  .addCommand(
    new Command("keys")
      .description("List top-level keys")
      .argument("<input>")
      .action((input) => {
        try {
          const obj = JSON.parse(input);
          Object.keys(obj).forEach((k) => console.log(chalk.cyan(k)));
        } catch {
          console.error(chalk.red("Invalid JSON"));
        }
      })
  );

async function readStdin() {
  return new Promise((res) => {
    let data = "";
    process.stdin.on("data", (d) => (data += d));
    process.stdin.on("end", () => res(data.trim()));
  });
}
