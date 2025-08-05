
const { Client, GatewayIntentBits } = require("discord.js");
const { joinVoiceChannel } = require('@discordjs/voice'); // npm i @discordjs/voice

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildVoiceStates,
  ]
});

const prefix = "-"; // البرفكس

// ✅ الدخول التلقائي للروم الصوتي
client.on("ready", () => {
  console.log(`✅ Logged in as ${client.user.tag}`);

  const guild = client.guilds.cache.get("1400927650515783861"); // حط هنا ايدي السيرفر
  const channel = client.channels.cache.get("1402402753522958377"); // وحط هنا ايدي الروم الصوتي

  if (guild && channel) {
    joinVoiceChannel({
      channelId: channel.id,
      guildId: guild.id,
      adapterCreator: guild.voiceAdapterCreator,
    });
    console.log(`🎧 Joined voice channel: ${channel.name}`);
  } else {
    console.log("❌ Check your guild or channel ID");
  }
});

// ✅ أمر -join
client.on("messageCreate", async message => {
  if (!message.content.startsWith(prefix) || message.author.bot) return;

  const args = message.content.slice(prefix.length).trim().split(/ +/);
  const command = args.shift().toLowerCase();

  if (command === "join") {
    if (!message.member.permissions.has('Administrator'))
      return message.reply("❌ ليس لديك الصلاحيات لاستخدام هذا الأمر");

    const channel = client.channels.cache.get(args[0]);
    if (!channel) {
      return message.reply({
        content: "❌ تأكد من استخدام الأمر بشكل صحيح:\n`-join ID`",
        files: ['https://cdn.discordapp.com/attachments/968242267653570563/971781829747150848/unknown.png']
      });
    }

    joinVoiceChannel({
      channelId: channel.id,
      guildId: message.guild.id,
      adapterCreator: message.guild.voiceAdapterCreator,
    });

    message.reply(`✅ Joined voice channel:\n> **Name:** \`${channel.name}\`\n> **ID:** ${channel.id}`);
  }
});

client.login("MTQwMTMyNDIzNzk4NTE1MzA5Ng.G_sUPM.DPoe4cfrURg_Fv2nYMtS7JFV_5m2p0N_hl7nXo");
