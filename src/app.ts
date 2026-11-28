import express, {Application, Request, Response} from "express" ;
import carRoutes from './routes/cars'
import authRoutes from './routes/auth'
import cors from 'cors';


//import { authenticateKey } from "./middleware/auth.middleware";
import { logRequest } from "./middleware/logging.middleware";
import { swaggerSpec } from "./config/swagger";
import swaggerUi from 'swagger-ui-express';
import { errorHandler } from "./middleware/errors.middleware";
import {env} from "./config/env"
import cookieParser from "cookie-parser";



export const app: Application = express();

app.use(express.json());

console.log (env.clientOrigin)
app.use(cors( {origin: env.clientOrigin,   
    credentials: true}))

app.use(cookieParser());

app.use(
'/api-docs',
swaggerUi.serve,
swaggerUi.setup(swaggerSpec)
);


// Middleware to authenticate API key

//app.use(authenticateKey);

// The code below causes a 2 second delay. This is handy when
// testing how the front end handles loading
//app.use((_req, _res, next) => setTimeout(next, 2000));


app.get("/ping", async (_req : Request, res: Response) => {
    console.log("Received request to /ping");
    res.json({
    message: "hello from Una",
    });
});

app.get("/pong", (_req : Request, _res: Response) => {
    console.log("Received request to /pong");
    throw new Error("Simulated error in /pong route");
});

app.get("/pung", async (_req : Request, _res: Response) => {
    console.log("Received request to /pung");
     throw new Error("Simulated error in /pung route");
});

app.get('/bananas', logRequest, async (_req : Request, res: Response) => {
    res.json({
    message: "this is bananas",
    });
});

app.use('/api/v1/cars',  carRoutes);
app.use('/api/v1/auth', authRoutes);

app.get('/api-docs.json', (_req, res) => {
res.json(swaggerSpec);
});

app.use(errorHandler)
