import dotenv from 'dotenv';

dotenv.config();

export const config = {
  discordToken: process.env.DISCORD_TOKEN || '',
  primaryRoleId: process.env.PRIMARY_ROL || '',
  adminUserId: process.env.ADMIN_USER || '',
  generalChanelId: process.env.GENERAL_CHANNEL_ID || '',
  welcomeImage: process.env.WELCOME_IMAGE || '',
  env: process.env.ENV || 'PROD',
};
