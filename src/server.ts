import app from './app';
import { initDB } from './config/db';
import { env } from './config/env';

const startServer = async () => {
  await initDB();

  app.listen(env.port, () => {
    console.log(`eventHive server running on port ${env.port}`);
  });
};

startServer().catch((err) => {
  console.error('failed to start server:', err);
  process.exit(1);
});
