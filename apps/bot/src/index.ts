import { Client, Events, GatewayIntentBits } from "discord.js";

import { config } from "@config";

import { onInteractionCreate } from "./events/on-interaction-create";
import { onReady } from "./events/on-ready";

const client = new Client({ intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMembers] });

client.once(Events.ClientReady, (readyClient) => {
  void onReady(readyClient);
});
client.on(Events.InteractionCreate, (interaction) => {
  void onInteractionCreate(interaction);
});

await client.login(config.discordToken);
