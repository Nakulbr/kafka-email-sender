import SMTPPool from "nodemailer/lib/smtp-pool";
import { env } from "../lib/env";

export const nodemailerConfig: SMTPPool.Options = {
    service: env.NODEMAILER_SERVICE,
    host: env.NODEMAILER_HOST,
    port: env.NODEMAILER_PORT,
    auth: {
        user: env.NODEMAILER_EMAIL,
        pass: env.NODEMAILER_PASSWORD,
    },
    pool: true,
}