import { Command } from "commander";
import { createHash } from "crypto";
import chalk from "chalk";

export const hashCmd = new Command("hash")
  .description("Hash a string")
  .argument("<text>")
  .option("-a, --algo <algo>", "Algorithm: md5, sha1, sha256, sha512", "sha256")
  .action((text, opts) => {
    const hash = createHash(opts.algo).update(text).digest("hex");
    console.log(chalk.yellow(`[${opts.algo}]`) + " " + hash);
  });
