import { SlashCommandBuilder, PermissionFlagsBits } from "discord.js";
import fetch from "node-fetch";
import { API_URL } from "../../config.js";

export default {
  data: new SlashCommandBuilder()
    .setName("close-ticket")
    .setDescription("Fermer le ticket")
    .addStringOption(o =>
      o.setName("raison").setDescription("Raison").setRequired(true)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageChannels),

  async execute(interaction) {
    const reason = interaction.options.getString("raison");

    await fetch(`${API_URL}/tickets/close`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ channelId: interaction.channel.id, reason })
    });

    await interaction.channel.send(`🔒 Ticket fermé : **${reason}**`);
    setTimeout(() => interaction.channel.delete(), 5000);

    await interaction.reply({ content: "Ticket fermé.", ephemeral: true });
  }
};
