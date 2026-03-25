#!/usr/bin/env node
import { program } from "commander";
import { jsonCmd } from "./commands/json.js";
import { encodeCmd } from "./commands/encode.js";
import { hashCmd } from "./commands/hash.js";
import { timeCmd } from "./commands/time.js";
import { uuidCmd } from "./commands/uuid.js";
import { portCmd } from "./commands/port.js";

program
  .name("dtx")
  .description("devtools-cli — swiss-army knife for developers")
  .version("1.0.0");

program.addCommand(jsonCmd);
program.addCommand(encodeCmd);
program.addCommand(hashCmd);
program.addCommand(timeCmd);
program.addCommand(uuidCmd);
program.addCommand(portCmd);

program.parse();
