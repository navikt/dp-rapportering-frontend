import { createRequestHandler } from "@react-router/express";
import compression from "compression";
import express from "express";
import morgan from "morgan";

import * as build from "./build/server/index.js";

const app = express();
app.set("trust proxy", 1);
app.use(compression());

// http://expressjs.com/en/advanced/best-practice-security.html#at-a-minimum-disable-x-powered-by-header
app.disable("x-powered-by");

const publicPath = process.env.PUBLIC_PATH ?? "";
app.get(`${publicPath}/internal/isAlive`, (_, res) => res.sendStatus(200));
app.get(`${publicPath}/internal/isReady`, (_, res) => res.sendStatus(200));

app.use(morgan("tiny"));
app.use(express.static("build/client"));
app.use(createRequestHandler({ build }));

app.listen(process.env.PORT ?? 3000);
