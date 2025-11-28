import { GuildMember } from "discord.js";
import { AssignRoleUseCase } from "../../application/use-cases/AssignRoleUseCase";

export const guildMemberAddHandler = (assignRoleUseCase: AssignRoleUseCase) => {
  return async (member: GuildMember) => {
    await assignRoleUseCase.execute(member);
  };
};
