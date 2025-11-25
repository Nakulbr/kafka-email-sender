import { env } from "./lib/env";
import { connectKafka, consumer, disconnectKafka } from "./lib/kafka";
import { customLogger } from "./lib/logger";
import { transport } from "./lib/nodemailer";

const logger = customLogger("APP");

async function bootStrap() {
    logger.info("🚀 Starting Kafka email consumer service...");

    await connectKafka();
    logger.info("📡 Kafka connected. Starting consumer loop...");

    await consumer.run({
        autoCommit: false,
        eachMessage: async (payload) => {
            logger.info("📨 Message received");

            const { heartbeat, message, partition, topic } = payload;

            try {
                const rawValue = message.value?.toString();
                logger.info("🔍 Raw message value: " + rawValue);

                const data = JSON.parse(rawValue || "{}") as {
                    to: string;
                    cc?: string[];
                    subject: string;
                    body: string;
                };

                logger.info(`✉️ Sending email to: ${data.to}`);

                await transport.sendMail({
                    from: env.NODEMAILER_EMAIL,
                    to: data.to,
                    cc: data.cc,
                    subject: data.subject,
                    text: data.body,
                });

                logger.info("✅ Email sent successfully.");

                await heartbeat();
                logger.info("❤️ Heartbeat sent.");

                await consumer.commitOffsets([{
                    topic,
                    partition,
                    offset: (Number(message.offset) + 1).toString()
                }]);

                logger.info(`📌 Offset committed: ${message.offset}`);

            } catch (err) {
                logger.error("❌ Error processing message", err);
            }
        }
    });

    logger.info("🔥 consumer.run() started (this should not exit).");
}

async function gracefullShutdown() {
    console.log("\n");
    logger.info("⏰ Sutting down server...");

    logger.info("🧹 Disconnecting Kafka consumer.")
    await disconnectKafka();

    logger.info("✅ Server shutdown successful.")
    process.exit(0);
}

bootStrap()
    .catch(err => logger.error(err))

process.on("SIGTERM", gracefullShutdown)
process.on("SIGINT", gracefullShutdown)
process.on("uncaughtException", gracefullShutdown)