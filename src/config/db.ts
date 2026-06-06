import { Sequelize } from "sequelize-typescript";
import "dotenv/config";

export const db = new Sequelize(process.env.DATABASE_URL, {
  logging: false,
  models: [__dirname + "/../models/*"],
});
