import { Client } from "discord.js";
import { ILogger } from "../../domain/interfaces/ILogger";
import { INotificationService } from "../../domain/interfaces/INotificationService";
import { config } from "../config/config";
import { messages } from "../config/messages";

export class AdminNotificationService implements INotificationService {
  constructor(private logger: ILogger) {}

  async notifyAdmin(client: Client, message: string): Promise<void> {
    try {
      const adminUser = await client.users.fetch(config.adminUserId);
      if (adminUser) {
        await adminUser.send(message);
      }
    } catch (error) {
      this.logger.error(messages.errors.adminNotificationFailed(error));
    }
  }
}
