import { SlashCommandBuilder } from "discord.js";
import fetch from "node-fetch";
import { API_URL } from "../../config.js";

export default {
  data: new SlashCommandBuilder()
    .setName("claim-ticket")
    .setDescription("Prendre le ticket"),

  async execute(interaction) {
    await fetch(`${API_URL}/tickets/claim`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        channelId: interaction.channel.id,
        staffId: interaction.user.id
      })
    });

    await interaction.reply(`👮 Ticket pris par ${interaction.user}`);
  }
};
