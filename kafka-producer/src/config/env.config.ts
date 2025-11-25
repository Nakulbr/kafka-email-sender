import z from "zod";

const NODE_ENVS = [
    'development',
    'production',
    'test',
] as const;

export const envSchema = z
    .object({

        // == SERVER CONFIG == //
        PORT: z
            .coerce.number("PORT is a number."),
        NODE_ENV: z
            .enum(NODE_ENVS, "NODE_ENV is required and it should be on of ( 'development' | 'production' | 'test' )."),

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
            .min(1, "KAFKA_TOPIC is required.")
    });