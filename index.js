const TelegramBot = require('node-telegram-bot-api');

// PASTE YOUR NEW TOKEN HERE
const token = '
‎9124000650:AAExTktk0GlFp1_71ACgM9LfTs8h1QCTtV8';

const bot = new TelegramBot(token, { polling: true });

console.log('Bot is running...');

bot.onText(/\/start/, (msg) => {
  bot.sendMessage(msg.chat.id, "Hello! I'm Maj-bot 🤖\nSend me /help to see what I can do.\nOr just chat with me, I'm AI now!");
});

bot.onText(/\/help/, (msg) => {
  bot.sendMessage(msg.chat.id, "Commands:\n/start - Start bot\n/help - Show help\nJust send any message and I will reply like AI!");
});

// AI CHAT - replies to any message
bot.on('message', async (msg) => {
  if (!msg.text) return;
  if (msg.text.startsWith('/')) return; // ignore commands

  const chatId = msg.chat.id;
  bot.sendChatAction(chatId, 'typing');

  try {
    const prompt = encodeURIComponent(msg.text);
    const res = await fetch(`https://text.pollinations.ai/${prompt}?model=openai`);
    const reply = await res.text();

    bot.sendMessage(chatId, reply || "Sorry, I couldn't think of anything!");
  } catch (e) {
    console.log(e);
    bot.sendMessage(chatId, "AI is sleeping right now, try again in a bit!");
  }
});
