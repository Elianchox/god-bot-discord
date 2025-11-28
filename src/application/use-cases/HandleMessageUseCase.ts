import { Message, TextChannel } from "discord.js";
import { ILogger } from "../../domain/interfaces/ILogger";
import { config } from "../../infrastructure/config/config";
import { messages } from "../../infrastructure/config/messages";

export class HandleMessageUseCase {
  constructor(private logger: ILogger) {}

  async execute(message: Message): Promise<void> {
    if (message.author.bot) return;
    if(message.author.id === config.adminUserId) {
      this.logger.log(messages.bot.messageReceived(message.author.username, message.content));
      (message.channel as TextChannel).send({
        content: 'Hola',
        files: ['https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExMXJ2d2w4eHM0cWpkY3lyZXVqdjU2cDhjNW1yZnMwNzVzZ3V3c3RkMyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/YBJtKUwauvzPNaGWuI/giphy.gif']
      })
    }
  }
}
