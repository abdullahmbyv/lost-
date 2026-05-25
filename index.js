const { Client, GatewayIntentBits, PermissionsBitField } = require('discord.js');
const client = new Client({ 
    intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent] 
});

const TOKEN = process.env.TOKEN; // التوكن لا يزال في الـ Variables لأمان حسابك
const CHANNELS_ALLOWED = [
    "1492308898445656247",
    "1494626501834834042",
    "1494626582080524320",
    "1508082018259439647",
    "1508081393677238473",
    "1492312423435341927",
    "1492312201455734975"
];
const DIVIDER_IMAGE = "https://cdn.discordapp.com/attachments/1508098565367402577/1508259983001780324/IMG_3890.gif?ex=6a158cd2&is=6a143b52&hm=4e9dafee4356968b87a4630db8dc406449003bd5d09783e81303163c79a325a6";

client.on('ready', () => {
    console.log(`تم تشغيل البوت بنجاح: ${client.user.tag}`);
});

client.on('messageCreate', async (message) => {
    if (CHANNELS_ALLOWED.includes(message.channel.id) && !message.author.bot) {
        await message.channel.send({ files: [DIVIDER_IMAGE] });
    }

    if (!message.content.startsWith('!')) return;
    const args = message.content.slice(1).split(/ +/);
    const command = args.shift().toLowerCase();

    if (command === 'addrole') {
        if (!message.member.permissions.has(PermissionsBitField.Flags.ManageRoles)) return;
        const member = message.mentions.members.first();
        const role = message.mentions.roles.first();
        if (member && role) {
            await member.roles.add(role);
            message.reply(`✅ تم إضافة الرتبة ${role.name} للعضو ${member.displayName}`);
        }
    }

    if (command === 'createrole') {
        if (!message.member.permissions.has(PermissionsBitField.Flags.ManageRoles)) return;
        const roleName = args[0];
        const roleColor = args[1];
        const newRole = await message.guild.roles.create({
            name: roleName,
            color: roleColor,
        });
        message.reply(`✅ تم إنشاء الرتبة بنجاح: ${newRole.name}`);
    }
});

client.login(TOKEN);