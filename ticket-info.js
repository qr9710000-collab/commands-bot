import { SlashCommandBuilder } from "discord.js";
import fetch from "node-fetch";
import { API_URL } from "../../config.js";

export default {
  data: new SlashCommandBuilder()
    .setName("ticket-info")
    .setDescription("Infos du ticket"),

  async execute(interaction) {
    const res = await fetch(`${API_URL}/tickets/${interaction.channel.id}`);
    const t = await res.json();

    await interaction.reply({
      embeds: [{
        title: `🎫 Ticket ${t.id}`,
        fields: [
          { name: "Type", value: t.type, inline: true },
          { name: "Statut", value: t.status, inline: true },
          { name: "Créateur", value: `<@${t.userId}>` }
        ]
      }]
    });
  }
};
