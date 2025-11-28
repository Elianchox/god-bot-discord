export const messages = {
  welcome: (username: string) => `Bienvenido picha muerta ${username}`,
  
  errors: {
    roleNotFound: (roleId: string) => `Role with ID ${roleId} not found.`,
    roleAssignmentFailed: (roleName: string, username: string, error: string) => 
      `Error al dar el rol ${roleName} a ${username}\nError: ${error}`,
    channelNotFound: (channelId: string) => `Canal general con ID ${channelId} no encontrado o no es un canal de texto.`,
    adminNotificationFailed: (error: unknown) => `Failed to notify admin: ${error}`
  },
  
  bot: {
    connected: 'Bot conectado',
    messageReceived: (username: string, content: string) => `Message from ${username}: ${content}`
  }
};
