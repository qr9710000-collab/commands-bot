import { SlashCommandBuilder, PermissionFlagsBits } from "discord.js";

export default {
  data: new SlashCommandBuilder()
    .setName("add-user-ticket")
    .setDescription("Ajouter un utilisateur")
    .addUserOption(o => o.setName("membre").setRequired(true))
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageChannels),

  async execute(interaction) {
    const member = interaction.options.getUser("membre");
    await interaction.channel.permissionOverwrites.create(member.id, {
      ViewChannel: true,
      SendMessages: true
    });

    await interaction.reply(`➕ ${member} ajouté au ticket.`);
  }
};
