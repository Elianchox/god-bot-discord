import { ILogger } from "../../domain/interfaces/ILogger";

export class ConsoleLogger implements ILogger {
  log(message: string): void {
    console.log(message);
  }

  error(message: string): void {
    console.error(message);
  }
}
