import { Command } from "commander";
import { createConnection } from "net";
import chalk from "chalk";

function checkPort(host, port) {
  return new Promise((resolve) => {
    const socket = createConnection({ host, port, timeout: 1000 });
    socket.on("connect", () => { socket.destroy(); resolve(true); });
    socket.on("error", () => resolve(false));
    socket.on("timeout", () => { socket.destroy(); resolve(false); });
  });
}

export const portCmd = new Command("port")
  .description("Port utilities")
  .addCommand(
    new Command("check")
      .description("Check if a port is open")
      .argument("<host>")
      .argument("<port>")
      .action(async (host, port) => {
        const open = await checkPort(host, parseInt(port));
        if (open) {
          console.log(chalk.green(`✓ ${host}:${port} is OPEN`));
        } else {
          console.log(chalk.red(`✗ ${host}:${port} is CLOSED`));
        }
      })
  )
  .addCommand(
    new Command("scan")
      .description("Scan common ports on a host")
      .argument("<host>")
      .action(async (host) => {
        const common = [21, 22, 23, 25, 53, 80, 443, 3000, 3306, 5432, 6379, 8080, 8443, 27017];
        console.log(chalk.yellow(`Scanning ${host}...`));
        for (const port of common) {
          const open = await checkPort(host, port);
          const status = open ? chalk.green("OPEN  ") : chalk.gray("closed");
          console.log(`  ${status} ${port}`);
        }
      })
  );
