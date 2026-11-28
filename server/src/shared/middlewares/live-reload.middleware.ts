
import type { Express } from 'express';
import livereload from 'livereload';
import connectLivereload from 'connect-livereload';
import path from 'node:path';

export default function liveReloadMiddleware(app: Express) {
  if (process.env.NODE_ENV !== 'development') return;

  const liveReloadServer = livereload.createServer({
    port: 35729,
    delay: 50,
  });

  liveReloadServer.watch(path.resolve(process.cwd(), 'public'));

  app.use(connectLivereload());
}
