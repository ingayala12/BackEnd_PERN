import express from "express";
import { db } from "./config/db";
import colors from "colors";
import router from "./router";
import { CorsOptions } from "cors";
import cors from "cors";

const server = express();

//Leer los datos
server.use(express.json());

//Cors
const corsOptions: CorsOptions = {
  origin: (origin, callback) => {
    let whiteList = [process.env.FRONTEND];
    if (whiteList.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error("Error de Cors"));
    }
  },
};

server.use(cors(corsOptions));

//Conexion DB
const connectDB = async () => {
  try {
    await db.authenticate();
    await db.sync();
    // console.log(colors.cyan.bold("Conexion Exitosa a la BD"));
  } catch (error) {
    // console.log(colors.red.bold("Hubo un error al conectar a DB"));
  }
};
connectDB();

server.use("/", router);

export default server;
