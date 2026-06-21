import Redis from "ioredis";
import dotenv from "dotenv";

dotenv.config();

const getRedisConfig = () => {
    if (process.env.REDIS_URL) {
        return process.env.REDIS_URL;
    }
    return {
        host: process.env.REDIS_HOST || "127.0.0.1",
        port: process.env.REDIS_PORT || 6379,
        password: process.env.REDIS_PASSWORD || undefined,
    };
};

const redis = new Redis(getRedisConfig());

redis.on("connect", () => {
    console.log("Redis connected successfully");
});

redis.on("error", (error) => {
    console.warn("Redis connection error:", error.message);
    console.warn("Continuing without Redis (Performance may be degraded)");
});

export default redis;
