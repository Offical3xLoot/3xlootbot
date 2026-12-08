import { REST, Routes, SlashCommandBuilder } from "discord.js";

const DISCORD_TOKEN = (process.env.DISCORD_TOKEN ?? "").trim();
const DISCORD_CLIENT_ID = "1378819792357822464";
const GUILD_ID = "1579615087264669837";

if (!DISCORD_TOKEN) {
  console.error("Missing DISCORD_TOKEN");
  process.exit(1);
}

const commands = [
    new SlashCommandBuilder()
      .setName("xcheck")
      .setDescription("Check an Xbox gamertag's gamerscore against the configured threshold.")
      .addStringOption((opt) =>
        opt.setName("gamertag").setDescription("Xbox gamertag").setRequired(true)
      ),

    new SlashCommandBuilder()
      .setName("xinfo")
      .setDescription("Fetch detailed Xbox profile info. Only shows fields that are available.")
      .addStringOption((opt) =>
        opt.setName("gamertag").setDescription("Xbox gamertag").setRequired(true)
      ),

    new SlashCommandBuilder()
      .setName("xflagged")
      .setDescription("Show low-gamerscore gamertags saved by the bot.")
      .addStringOption((opt) =>
        opt.setName("scope")
          .setDescription("pending = since last digest; all = all-time saved")
          .addChoices(
            { name: "pending", value: "pending" },
            { name: "all", value: "all" }
          )
          .setRequired(false)
      ),

    new SlashCommandBuilder()
      .setName("xtrust")
      .setDescription("Manage trusted gamertags. You can add/remove multiple separated by commas.")
      .addStringOption((opt) =>
        opt.setName("action")
          .setDescription("add/remove/list")
          .addChoices(
            { name: "add", value: "add" },
            { name: "remove", value: "remove" },
            { name: "list", value: "list" }
          )
          .setRequired(true)
      )
      .addStringOption((opt) =>
        opt.setName("gamertag").setDescription("Gamertag(s).").setRequired(false)
      ),
  ].map((c) => c.toJSON());

async function main() {
  const rest = new REST({ version: "10" }).setToken(DISCORD_TOKEN);
  console.log("Deploying guild commands...");
  await rest.put(Routes.applicationGuildCommands(DISCORD_CLIENT_ID, GUILD_ID), {
    body: commands,
  });
  console.log("Done.");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
