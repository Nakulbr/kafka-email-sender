const INFO = "\x1b[36;1m";
const WARN = "\x1b[33;1m";
const ERROR = "\x1b[31;1m";
const DEBUG = "\x1b[35;1m";
const GREEN = "\x1b[32;1m"
const RESET = "\x1b[0m"

function prettyTime() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
        d.getDate()
    ).padStart(2, "0")} ${String(d.getHours()).padStart(2, "0")}:${String(
        d.getMinutes()
    ).padStart(2, "0")}:${String(d.getSeconds()).padStart(2, "0")}`;
}


export const customLogger = (service: string) => {
    const serviceString = `${GREEN}[${service}]${RESET}`.padEnd(20)

    return {
        info(message: any, ...args: any[]) {
            console.log(`[${prettyTime()}]`, `${INFO}[INFO]${RESET}`, serviceString, message, ...args);
        },

        warn(message: any, ...args: any[]) {
            console.warn(`[${prettyTime()}]`, `${WARN}[WARN]${RESET}`, serviceString, message, ...args);
        },

        error(message: any, ...args: any[]) {
            console.error(`[${prettyTime()}]`, `${ERROR}[ERROR]${RESET}`, serviceString, message, ...args);
        },

        debug(message: any, ...args: any[]) {
            console.debug(`[${prettyTime()}]`, `${DEBUG}[DEBUG]${RESET}`, serviceString, message, ...args);
        },
    };
}