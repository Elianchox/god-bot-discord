
import App from "./app";
import { config } from "./infrastructure/config/config";

const app = new App(config.discordToken)
app.start()

