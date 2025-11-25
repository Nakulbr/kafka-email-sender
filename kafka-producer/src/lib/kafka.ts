import { Kafka } from "kafkajs";
import { kafkaConfig, kafkaProducerConfig } from "../config/kafka.config";
import { customLogger } from "./logger";

const kafkaClient = new Kafka(kafkaConfig);

const logger = customLogger("KAFKA")

const producer = kafkaClient.producer(kafkaProducerConfig);

async function connectKafka() {
    try {
        await producer.connect();
        logger.info("✅ Kafka Producer Client connection establised.")
    } catch (error) {
        logger.error(error);
    }
}

async function disconnectKafka() {
    try {
        await producer.disconnect();
        logger.info("✅ Kafka Producer Client disconnected successfully.")
    } catch (error) {
        logger.error(error);
    }
}

export {
    producer,
    connectKafka,
    disconnectKafka
};