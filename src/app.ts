import fastify from "fastify";

export async function buildApp() {
    const app = fastify({
        logger: {
            transport: process.env.NODE_ENV !== 'production'
            ? {
                target: 'pino-pretty',
                options: {
                    translateTime: 'HH:MM:ss Z',
                    ignore: 'pid,hostname',
                },
             }
            : undefined,
        },
    });
    
    return app;
}