import { SlashCommandBuilder } from "discord.js";
import fetch from "node-fetch";
import { API_URL } from "../../config.js";

export default {
  data: new SlashCommandBuilder()
    .setName("priority-ticket")
    .setDescription("Changer la priorité")
    .addStringOption(o =>
      o.setName("niveau").setRequired(true)
        .addChoices(
          { name: "Basse", value: "low" },
          { name: "Moyenne", value: "medium" },
          { name: "Haute", value: "high" }
        )
    ),

  async execute(interaction) {
    const level = interaction.options.getString("niveau");

    await fetch(`${API_URL}/tickets/priority`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ channelId: interaction.channel.id, level })
    });

    await interaction.reply(`🚨 Priorité : **${level}**`);
  }
};
