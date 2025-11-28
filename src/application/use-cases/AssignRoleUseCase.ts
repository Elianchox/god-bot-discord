import { DiscordAPIError, GuildMember } from "discord.js";
import { ILogger } from "../../domain/interfaces/ILogger";
import { INotificationService } from "../../domain/interfaces/INotificationService";
import { IChannelService } from "../../domain/interfaces/IChannelService";
import { config } from "../../infrastructure/config/config";
import { messages } from "../../infrastructure/config/messages";

export class AssignRoleUseCase {
  constructor(
    private logger: ILogger,
    private notificationService: INotificationService,
    private channelService: IChannelService
  ) {}

  async execute(member: GuildMember): Promise<void> {
    const roleId = config.primaryRoleId;
    const role = member.guild.roles.cache.get(roleId);

    if (!role) {
      this.logger.error(messages.errors.roleNotFound(roleId));
      return;
    }

    try {
      await member.roles.add(role);

      const channelId = config.generalChanelId;
      const sent = await this.channelService.sendToTextChannel({
        guild: member.guild,
        channelId,
        message: messages.welcome(member.user.username),
        contentFile: config.welcomeImage
      });

      if (!sent) {
        this.logger.error(messages.errors.channelNotFound(channelId));
      }

    } catch (error) {
      const errorDetails = error instanceof DiscordAPIError ? error.message : 'Unknown error';
      const errorMessage = messages.errors.roleAssignmentFailed(
        role.name,
        member.user.username,
        errorDetails
      );

      this.logger.error(errorMessage);
      await this.notificationService.notifyAdmin(member.client, errorMessage);
    }
  }
}
