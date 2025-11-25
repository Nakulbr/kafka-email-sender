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
    const data = c.req.valid("json");

    http.info("All data is parsed.")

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

    http.info(`Email metadata pushed to Kafka to topic ${env.KAFKA_TOPIC}`)

    return c.json({
      message: `Mail added to Kafka queue for \`email_id\`: ${data.to}`,
    })
  }
)


async function bootStrap() {
  await connectKafka();

  logger.info(`🚀 Server is running on port ${env.PORT}`);

  serve({
    fetch: app.fetch,
    port: env.PORT,
    development: env.NODE_ENV === 'development'
  })
}

async function gracefullShutdown() {
  console.log("\n");
  logger.info("⏰ Sutting down server...");

  logger.info("🧹 Disconnecting Kafka producer.")
  await disconnectKafka();

  logger.info("✅ Server shutdown successful.")
  process.exit(0);
}

bootStrap().catch(err => logger.error(err))

process.on("SIGTERM", gracefullShutdown)
process.on("SIGINT", gracefullShutdown)
process.on("uncaughtException", gracefullShutdown)


