import { Guild } from "discord.js";

export interface SendToChannelOptions {
  guild: Guild,
  channelId: string,
  message: string,
  contentFile?: string
}

export interface IChannelService {
  sendToTextChannel(options: SendToChannelOptions): Promise<boolean>;
}
