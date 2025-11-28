import { TextChannel } from "discord.js";
import { IChannelService, SendToChannelOptions } from "../../domain/interfaces/IChannelService";

export class ChannelService implements IChannelService {
  async sendToTextChannel({ guild, channelId, message, contentFile = '' }: SendToChannelOptions): Promise<boolean> {
    const channel = guild.channels.cache.get(channelId);

    if (channel && channel.isTextBased()) {
      const textChannel = channel as TextChannel;
      await textChannel.send({ content: message, files: [contentFile] });
      return true;
    }

    return false;
  }
}
