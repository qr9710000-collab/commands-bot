import { SlashCommandBuilder, ChannelType, PermissionFlagsBits } from "discord.js";
import fetch from "node-fetch";
import { API_URL, TICKET_CATEGORY_ID } from "../../config.js";

export default {
  data: new SlashCommandBuilder()
    .setName("add-ticket")
    .setDescription("Créer un ticket")
    .addStringOption(o =>
      o.setName("type").setDescription("Type").setRequired(true)
        .addChoices(
          { name: "Support", value: "support" },
          { name: "RP", value: "rp" },
          { name: "Police", value: "police" },
          { name: "Bug", value: "bug" }
        )
    )
    .addStringOption(o =>
      o.setName("titre").setDescription("Titre").setRequired(true)
    )
    .addStringOption(o =>
      o.setName("description").setDescription("Description").setRequired(true)
    ),

  async execute(interaction) {
    const { user, guild } = interaction;
    const type = interaction.options.getString("type");
    const titre = interaction.options.getString("titre");
    const description = interaction.options.getString("description");

    const channel = await guild.channels.create({
      name: `ticket-${user.username}`,
      type: ChannelType.GuildText,
      parent: TICKET_CATEGORY_ID,
      permissionOverwrites: [
        { id: guild.id, deny: [PermissionFlagsBits.ViewChannel] },
        { id: user.id, allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages] }
      ]
    });

    await fetch(`${API_URL}/tickets`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        channelId: channel.id,
        userId: user.id,
        type,
        titre,
        description,
        status: "open"
      })
    });

    await interaction.reply({ content: "🎫 Ticket créé", ephemeral: true });

    channel.send(`🎫 **${titre}**\nType : **${type}**\n\n${description}`);
  }
};
