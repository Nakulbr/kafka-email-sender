import { Kafka } from "kafkajs";
import { kafkaConfig, kafkaConsumerConfig } from "../config/kafka.config";
import { customLogger } from "./logger";
import { env } from "./env";

const kafkaClient = new Kafka(kafkaConfig);

const logger = customLogger("KAFKA")

const consumer = kafkaClient.consumer(kafkaConsumerConfig);

logger.info("Kafka consumer instance created with configuration.");

async function connectKafka() {
    try {
        logger.info("Attempting to connect Kafka consumer to broker...");
        await consumer.connect();
        logger.info("✅ Kafka Consumer Client connection established successfully.")
        await consumer.subscribe({ topic: env.KAFKA_TOPIC, fromBeginning: false })
        logger.info(`✅ Kafka Consumer subscribed to topic '${env.KAFKA_TOPIC}'`)
    } catch (error) {
        logger.error("❌ Failed to connect Kafka consumer:", error);
    }
}

async function disconnectKafka() {
    try {
        logger.info("Attempting to disconnect Kafka consumer from broker...");
        await consumer.disconnect();
        logger.info("✅ Kafka Consumer Client disconnected successfully.")
    } catch (error) {
        logger.error("❌ Failed to disconnect Kafka consumer:", error);
    }
}

export {
    consumer,
    connectKafka,
    disconnectKafka
};