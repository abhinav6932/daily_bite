import nodemailer from "nodemailer";
import dotenv from "dotenv";
dotenv.config();

const transporter = nodemailer.createTransport({
    host: process.env.AUTH_EMAIL_HOST,
    port: Number(process.env.AUTH_EMAIL_PORT),
    secure: process.env.AUTH_EMAIL_PORT == "465",
    auth: {
        user: process.env.AUTH_EMAIL_USER,
        pass: process.env.AUTH_EMAIL_PASS,
    },
});

async function run() {
    console.log("Testing SMTP connection to:", process.env.AUTH_EMAIL_HOST, process.env.AUTH_EMAIL_PORT);
    try {
        const success = await transporter.verify();
        console.log("Connection successful:", success);
    } catch (err) {
        console.error("SMTP Error Details:", err);
    }
}

run();
