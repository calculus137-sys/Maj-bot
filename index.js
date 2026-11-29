const TelegramBot = require('node-telegram-bot-api');
const token = '9124000650:AAEtisXGVnp9RvuaWP _H9KMt5nYFg4eoeXk';
const bot = new TelegramBot(token, {polling: true});

bot.onText(/\/start/, (msg) => {
  bot.sendMessage(msg.chat.id, "Hello! I'm Maj-bot 🤖 Send me /help to see what I can do!");
});

bot.onText(/\/help/, (msg) => {
  bot.sendMessage(msg.chat.id, "Commands:\n/start - Start\n/help - Help\n/hi - Say hi");
});

bot.onText(/\/hi/, (msg) => {
  bot.sendMessage(msg.chat.id, "Hi there! 👋 How are you?");
});

bot.on('message', (msg) => {
  if (msg.text && !msg.text.startsWith('/')) {
    bot.sendMessage(msg.chat.id, "You said: " + msg.text);
  }
});

console.log("Bot is running...");
