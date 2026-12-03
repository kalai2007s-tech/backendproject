const { GoogleGenAI } =require( "@google/genai");
// const { Telegraf, Markup } = require('telegraf');
const { Telegraf, Markup } = require('telegraf');
let callai=async(query)=>{
    try{const ai = new GoogleGenAI({ apiKey:process.env.APIKEYSECE });
const interaction = await ai.interactions.create({
  model: "gemini-3.5-flash-lite",
  input:query,
  stream:true
});
for await(const event of stream){
    if(event.event_type === "step.delta"){
        if(event.delta.type==="text"){
            process.stdout.write(event.delta.text);
            text+=event.delta+text
        }
    }
}
return text
}
catch (error) {
    console.log(error.message) 
 }
}
module.exports = callai