import redis from "../config/redis.js";

const RATE_LIMIT_WINDOW = 60; // 1 minute
const MAX_REQUESTS = 100; // 100 requests per minute

export const rateLimiter = async (req, res, next) => {
    const ip = req.ip || req.headers["x-forwarded-for"] || req.connection.remoteAddress;
    const key = `ratelimit:${ip}`;

    try {
        const requests = await redis.incr(key);

        if (requests === 1) {
            await redis.expire(key, RATE_LIMIT_WINDOW);
        }

        if (requests > MAX_REQUESTS) {
            return res.status(429).json({
                success: false,
                message: "Too many requests. Please try again later.",
            });
        }

        res.setHeader("X-RateLimit-Limit", MAX_REQUESTS);
        res.setHeader("X-RateLimit-Remaining", Math.max(0, MAX_REQUESTS - requests));

        next();
    } catch (error) {
        // If Redis is down, we allow the request to maintain availability (Degraded state)
        console.warn("Rate limiter failed (Redis error), allowing request:", error.message);
        next();
    }
};
