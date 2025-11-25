import { ConsumerConfig, KafkaConfig, logLevel } from "kafkajs";
import { env } from "../lib/env";

export const kafkaConfig: KafkaConfig = {

    // == BASE CONFIG == //
    clientId: env.KAFKA_CLIENT_ID,
    brokers: env.KAFKA_BROKERS,
    logLevel: logLevel.NOTHING,

    // == TIMIOUT CONFIG == //
    connectionTimeout: 10 * 1000, // Time in milliseconds to wait for a successful connection.
    requestTimeout: 5 * 1000, // Time in milliseconds to wait for a successful request.
    enforceRequestTimeout: true,

    // == RETRY CONFIG == //
    retry: {
        maxRetryTime: 30 * 1000, // Maximum wait time for a retry in milliseconds.
        initialRetryTime: 30 * 100, // Initial value used to calculate the retry in milliseconds.
        factor: 0.2,
        multiplier: 2,
        retries: 5,
    }
}

export const kafkaConsumerConfig: ConsumerConfig = {
    allowAutoTopicCreation: true,
    groupId: env.KAFKA_GROUP_ID,
}