import z from "zod";

export const envSchema = z
    .object({

        // == NODE MAILER CONFIG == //
        NODEMAILER_EMAIL: z
            .email("NODEMAILER_EMAIL is required."),
        NODEMAILER_PASSWORD: z
            .string("NODEMAILER_PASSWORD is required.")
            .refine(v => v.split(" ").every(d => d.length === 4), "Invalid NODEMAILER_PASSWORD password.")
            .refine(v => v.split(" ").length === 4, "Invalid NODEMAILER_PASSWORD password."),
        NODEMAILER_SERVICE: z
            .string("NODEMAILER_SERVICE is required."),
        NODEMAILER_HOST: z
            .string("NODEMAILER_HOST is required."),
        NODEMAILER_PORT: z
            .coerce.number("NODEMAILER_PORT is required."),

        // == KAFKA CONFIG == //
        KAFKA_CLIENT_ID: z
            .string("KAFA_CLIENT_ID is a string.")
            .min(1, "KAFKA_CLIENT_ID is required."),
        KAFKA_BROKERS: z
            .string("KAFKA_BROKERS is a comma seperated string.")
            .refine(v => v.split(",").length > 0, "KAFKA_BROKERS is a comma seperated string.")
            .transform(v => v.split(",")),
        KAFKA_TOPIC: z
            .string("KAFKA_TOPIC is a string.")
            .min(1, "KAFKA_TOPIC is required."),
        KAFKA_GROUP_ID: z
            .string("KAFKA_GROUP_ID is a string.")
            .min(1, "KAFKA_GROUP_ID is required.")
    })