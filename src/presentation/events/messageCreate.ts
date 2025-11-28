import { Message } from "discord.js";
import { HandleMessageUseCase } from "../../application/use-cases/HandleMessageUseCase";

export const messageCreateHandler = (handleMessageUseCase: HandleMessageUseCase) => {
  return async (message: Message) => {
    await handleMessageUseCase.execute(message);
  };
};
