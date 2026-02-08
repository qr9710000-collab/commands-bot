import { SlashCommandBuilder } from "discord.js";
import fetch from "node-fetch";
import { API_URL } from "../../config.js";

export default {
  data: new SlashCommandBuilder()
    .setName("archive-ticket")
    .setDescription("Archiver le ticket"),

  async execute(interaction) {
    await fetch(`${API_URL}/tickets/archive`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ channelId: interaction.channel.id })
    });

    await interaction.reply("📦 Ticket archivé.");
  }
};
