import { SlashCommandBuilder } from "discord.js";
import fetch from "node-fetch";
import { API_URL } from "../../config.js";

export default {
  data: new SlashCommandBuilder()
    .setName("reopen-ticket")
    .setDescription("Rouvrir un ticket"),

  async execute(interaction) {
    await fetch(`${API_URL}/tickets/reopen`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ channelId: interaction.channel.id })
    });

    await interaction.reply("🔓 Ticket rouvert.");
  }
};
