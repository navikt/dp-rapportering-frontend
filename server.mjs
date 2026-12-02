import { createRequestHandler } from "@react-router/express";
import compression from "compression";
import express from "express";
import morgan from "morgan";

import * as build from "./build/server/index.js";

const app = express();

app.use(compression());
app.use(morgan("tiny"));
app.use(express.static("build/client"));
app.use(createRequestHandler({ build }));

app.listen(process.env.PORT ?? 3000);
