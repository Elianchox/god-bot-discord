import { ILogger } from "../../domain/interfaces/ILogger";
import { messages } from "../../infrastructure/config/messages";

export const readyHandler = (logger: ILogger) => {
  return () => {
    logger.log(messages.bot.connected);
  };
};
