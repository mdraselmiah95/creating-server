import { Server } from "http";
import app from "./app";

const PORT = 8080;

let server: Server;

async function bootstrap() {
  server = app.listen(PORT, () => {
    console.log(`app is listening on port ${PORT}`);
  });
}

bootstrap();
