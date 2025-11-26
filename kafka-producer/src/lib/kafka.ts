import { Kafka } from "kafkajs";
import { kafkaConfig, kafkaProducerConfig } from "../config/kafka.config";
import { customLogger } from "./logger";

const kafkaClient = new Kafka(kafkaConfig);

const logger = customLogger("KAFKA")

const producer = kafkaClient.producer(kafkaProducerConfig);

logger.info("Kafka producer instance created with configuration.");

async function connectKafka() {
    try {
        logger.info("Attempting to connect Kafka producer to broker...");
        await producer.connect();
        logger.info("✅ Kafka Producer Client connection established successfully.")
    } catch (error) {
        logger.error("❌ Failed to connect Kafka producer to Kafka broker.", error);
        throw error;
    }
}

async function disconnectKafka() {
    try {
        logger.info("Attempting to disconnect Kafka producer from broker...");
        await producer.disconnect();
        logger.info("✅ Kafka Producer Client disconnected successfully.")
    } catch (error) {
        logger.error("❌ Failed to disconnect Kafka producer from Kafka broker.", error);
        throw error;
    }
}

export {
    producer,
    connectKafka,
    disconnectKafka
};