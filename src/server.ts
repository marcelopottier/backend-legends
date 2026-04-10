import { buildApp } from "./app";

async function start() {
    const app = await buildApp();

    try {
        await app.listen({ port: 3300, host: '0.0.0.0' });
        console.log('Server is running on port 3300');
    } catch (error) {
        app.log.error(error);
        process.exit(1);
    }
}

start();