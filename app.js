const {Telegraf} = require('telegraf')
const callai = require('./gemini')
let dotenv=require('dotenv')
const { message } = require('telegraf/filters')
dotenv.config()
let bot = new Telegraf(process.env.TOKEN)
bot.start((ctx)=>{
    ctx.reply('Hi,there im a SECE counseller bot')
})
bot.command('location',(ctx)=>{
    ctx.replyWithLocation(10.828 , 77.060)
})
bot.on('text',async(ctx)=>{
    let responce= await callai(ctx.message.text);
    ctx.reply(responce)
});
bot.launch();
console.log("bot started")