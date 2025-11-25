import { treeifyError } from "zod";
import { envSchema } from "../config/env.config";

const envSource = typeof Bun !== 'undefined' ? Bun.env : process.env;

const parsedEnv = envSchema.safeParse(envSource);

if (!parsedEnv.success) {
    console.error("❌ Invalid environment variables:");

    const errorTree = treeifyError(parsedEnv.error);

    const maxLength = Math.max(...Object.keys(errorTree.properties!).map(key => key.length));

    for (const [key, value] of Object.entries(errorTree.properties!)) {
        console.error(` - ${key.padEnd(maxLength)} : ${value.errors.join(', ')}`);
    }

    process.exit(1);
}

export const env = parsedEnv.data;