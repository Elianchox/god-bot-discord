import { ILogger } from "../../domain/interfaces/ILogger";
import { config } from "../config/config";

export class ConsoleLogger implements ILogger {
  log(message: string): void {
    if(config.env === 'dev') console.log(message);
  }

  error(message: string): void {
    if(config.env === 'dev') console.error(message);
  }
}
