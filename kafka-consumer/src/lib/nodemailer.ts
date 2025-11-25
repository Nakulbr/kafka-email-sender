import { createTransport } from "nodemailer";
import { nodemailerConfig } from "../config/nodemailer.config";

export const transport = createTransport(nodemailerConfig); 