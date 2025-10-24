import dotenv from 'dotenv';
import { Telegraf } from 'telegraf';

dotenv.config();

const botToken = process.env.BOT_TOKEN;
if (!botToken) {
  console.error('Missing BOT_TOKEN in environment. Add it to .env');
  process.exit(1);
}

const bot = new Telegraf(botToken);

// Basic commands
bot.start((ctx) => ctx.reply('Halo! Bot siap membantu. Ketik /help untuk bantuan.'));
bot.help((ctx) => ctx.reply('Perintah yang tersedia:\n/start - Mulai bot\n/help - Bantuan\n/ping - Tes respons bot'));
bot.command('ping', (ctx) => ctx.reply('pong 🏓'));

// Echo on text
bot.on('text', (ctx) => {
  const text = ctx.message.text.trim();
  if (/^hi|halo|hai/i.test(text)) {
    return ctx.reply('Halo juga! 👋');
  }
  return ctx.reply(`Kamu bilang: ${text}`);
});

// Graceful stop
process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));

bot
  .launch()
  .then(() => console.log('Telegram bot berjalan...'))
  .catch((err) => {
    console.error('Gagal menjalankan bot:', err);
    process.exit(1);
  });
