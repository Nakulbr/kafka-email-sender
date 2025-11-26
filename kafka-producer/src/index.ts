import { serve } from 'bun'
import { Hono } from 'hono'
import { env } from './lib/env'
import { zValidator } from '@hono/zod-validator'
import { emailValidator } from './validators/email.validator'
import { customLogger } from './lib/logger'
import { connectKafka, disconnectKafka, producer } from './lib/kafka'

const app = new Hono()

const logger = customLogger("APP")
const http = customLogger("HTTP")

app.post(
  "/",
  zValidator("json", emailValidator),
  async (c) => {
    try {
      const data = c.req.valid("json");

      http.info("✅ Request body validated successfully.")

      try {
        http.info("⏰ Sending email metadata to Kafka topic.", data);

        await producer.send({
          topic: env.KAFKA_TOPIC,
          acks: -1,
          messages: [
            {
              value: JSON.stringify(data),
              partition: 0,
            }
          ]
        });

        http.info(`✅ Email metadata successfully sent to Kafka topic '${env.KAFKA_TOPIC}'`)
      } catch (error) {
        http.error("❌ Failed to send email job to Kafka:", error)
        throw error;
      }

      return c.json({
        message: `Mail added to Kafka queue for email: ${data.to}`,
      })
    } catch (error) {
      http.error("❌ Error processing email request: ", error)
      return c.json({
        error: "Internal Server Error"
      }, 500)
    }
  }
)


async function bootStrap() {
  await connectKafka();

  logger.info(`🚀 Server started and listening on port ${env.PORT}`);

  serve({
    fetch: app.fetch,
    port: env.PORT,
    development: env.NODE_ENV === 'development'
  })
}

async function gracefullShutdown() {
  console.log("\n");
  logger.info("⏰ Initiating graceful shutdown...");

  logger.info("🧹 Disconnecting Kafka producer...")
  await disconnectKafka();

  logger.info("✅ Server shutdown completed successfully.")
  process.exit(0);
}

bootStrap().catch(err => logger.error("❌ Failed to bootstrap server:", err))

process.on("SIGTERM", gracefullShutdown)
process.on("SIGINT", gracefullShutdown)
process.on("uncaughtException", gracefullShutdown)


