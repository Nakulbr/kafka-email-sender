import { env } from "./lib/env";
import { connectKafka, consumer, disconnectKafka } from "./lib/kafka";
import { customLogger } from "./lib/logger";
import { transport } from "./lib/nodemailer";

const logger = customLogger("APP");

async function bootStrap() {
    logger.info("🚀 Starting Kafka email consumer service...");

    await connectKafka();
    logger.info("📡 Kafka consumer connected. Starting message processing loop...");

    await consumer.run({
        autoCommit: false,
        eachMessage: async (payload) => {
            logger.info("📨 New message received from Kafka topic.");

            const { heartbeat, message, partition, topic } = payload;

            let hb: NodeJS.Timeout | undefined;

            try {
                hb = setInterval(async () => {
                    await heartbeat();
                }, 3000);

                const rawValue = message.value?.toString();
                logger.info("🔍 Parsing message payload: " + rawValue);

                const data = JSON.parse(rawValue || "{}") as {
                    to: string;
                    cc?: string[];
                    subject: string;
                    body: string;
                };

                logger.info(`✉️ Sending email to recipient: ${data.to}`);

                await transport.sendMail({
                    from: env.NODEMAILER_EMAIL,
                    to: data.to,
                    cc: data.cc,
                    subject: data.subject,
                    text: data.body,
                });

                logger.info("✅ Email sent successfully.");

                clearInterval(hb);
                hb = undefined;

                await consumer.commitOffsets([{
                    topic,
                    partition,
                    offset: (Number(message.offset) + 1).toString()
                }]);

                logger.info(`📌 Message offset committed: ${message.offset}`);

            } catch (err) {
                if (hb) {
                    clearInterval(hb);
                    hb = undefined;
                }
                logger.error("❌ Failed to process email message:", err);
            }
        }
    });

    logger.info("🔥 Consumer loop started and running indefinitely.");
}

async function gracefullShutdown() {
    console.log("\n");
    logger.info("⏰ Initiating graceful shutdown...");

    logger.info("🧹 Disconnecting Kafka consumer...")
    await disconnectKafka();

    logger.info("✅ Server shutdown completed successfully.")
    process.exit(0);
}

bootStrap()
    .catch(err => logger.error("❌ Failed to bootstrap consumer service:", err))

process.on("SIGTERM", gracefullShutdown)
process.on("SIGINT", gracefullShutdown)
process.on("uncaughtException", gracefullShutdown)