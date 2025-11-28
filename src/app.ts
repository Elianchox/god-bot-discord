import { Client, GatewayIntentBits } from 'discord.js';

import { ConsoleLogger } from './infrastructure/services/ConsoleLogger';
import { AdminNotificationService } from './infrastructure/services/AdminNotificationService';
import { ChannelService } from './infrastructure/services/ChannelService';
import { AssignRoleUseCase } from './application/use-cases/AssignRoleUseCase';
import { HandleMessageUseCase } from './application/use-cases/HandleMessageUseCase';
import { guildMemberAddHandler } from './presentation/events/guildMemberAdd';
import { messageCreateHandler } from './presentation/events/messageCreate';
import { readyHandler } from './presentation/events/ready';

class App {
  private client: Client;
  private token: string;
  private logger: ConsoleLogger;

  constructor(token: string) {
    this.client = new Client({
      intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildMembers
      ]
    });
    this.token = token;
    this.logger = new ConsoleLogger();
  }

  start() {
    this.initialize();
    this.client.login(this.token);
  }

  initialize() {
    const notificationService = new AdminNotificationService(this.logger);
    const channelService = new ChannelService();

    const assignRoleUseCase = new AssignRoleUseCase(
      this.logger,
      notificationService,
      channelService
    );
    const handleMessageUseCase = new HandleMessageUseCase(this.logger);

    this.client.on('clientReady', readyHandler(this.logger));
    this.client.on('guildMemberAdd', guildMemberAddHandler(assignRoleUseCase));
    this.client.on('messageCreate', messageCreateHandler(handleMessageUseCase));
  }
}

export default App;