import { Client } from "discord.js";

export interface INotificationService {
  notifyAdmin(client: Client, message: string): Promise<void>;
}
