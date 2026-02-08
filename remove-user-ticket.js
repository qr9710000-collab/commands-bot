import { SlashCommandBuilder, PermissionFlagsBits } from "discord.js";

export default {
  data: new SlashCommandBuilder()
    .setName("remove-user-ticket")
    .setDescription("Retirer un utilisateur")
    .addUserOption(o => o.setName("membre").setRequired(true))
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageChannels),

  async execute(interaction) {
    const member = interaction.options.getUser("membre");
    await interaction.channel.permissionOverwrites.delete(member.id);
    await interaction.reply(`➖ ${member} retiré du ticket.`);
  }
};
