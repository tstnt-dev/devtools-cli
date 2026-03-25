import { Command } from "commander";
import chalk from "chalk";

export const encodeCmd = new Command("encode")
  .description("Encode / decode utilities")
  .addCommand(
    new Command("b64")
      .description("Base64 encode")
      .argument("<text>")
      .action((text) => console.log(chalk.cyan(Buffer.from(text).toString("base64"))))
  )
  .addCommand(
    new Command("b64d")
      .description("Base64 decode")
      .argument("<text>")
      .action((text) => console.log(chalk.cyan(Buffer.from(text, "base64").toString("utf-8"))))
  )
  .addCommand(
    new Command("url")
      .description("URL encode")
      .argument("<text>")
      .action((text) => console.log(chalk.cyan(encodeURIComponent(text))))
  )
  .addCommand(
    new Command("urld")
      .description("URL decode")
      .argument("<text>")
      .action((text) => console.log(chalk.cyan(decodeURIComponent(text))))
  )
  .addCommand(
    new Command("hex")
      .description("String to hex")
      .argument("<text>")
      .action((text) => console.log(chalk.cyan(Buffer.from(text).toString("hex"))))
  );
