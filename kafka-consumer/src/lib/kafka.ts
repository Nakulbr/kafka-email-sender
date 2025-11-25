import { Kafka } from "kafkajs";
import { kafkaConfig, kafkaConsumerConfig } from "../config/kafka.config";
import { customLogger } from "./logger";
import { env } from "./env";

const kafkaClient = new Kafka(kafkaConfig);

const logger = customLogger("KAFKA")

const consumer = kafkaClient.consumer(kafkaConsumerConfig);

async function connectKafka() {
    try {
        await consumer.connect();
        logger.info("✅ Kafka Consumer Client connection establised.")
        await consumer.subscribe({ topic: env.KAFKA_TOPIC, fromBeginning: false })
        logger.info(`✅ Kafka Consumer listening to topic ${env.KAFKA_TOPIC}`)
    } catch (error) {
        logger.error(error);
    }
}

async function disconnectKafka() {
    try {
        await consumer.disconnect();
        logger.info("✅ Kafka Consumer Client disconnected successfully.")
    } catch (error) {
        logger.error(error);
    }
}

export {
    consumer,
    connectKafka,
    disconnectKafka
};