import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import dbConnect from "./utils/db.js";
import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@as-integrations/express5";
import carTypesDef from "./graphql/cars/cars.typeDefs.js";
import carResolvers from "./graphql/cars/cars.resolvers.js";

dotenv.config();
const PORT = process.env.PORT || 3000;
const app = express();

const graphqlServer = new ApolloServer({
  typeDefs: [carTypesDef],
  resolvers: [carResolvers],
});

await graphqlServer.start();


app.use(cors());
app.use(express.json());

app.use("/cars", expressMiddleware(graphqlServer));

dbConnect().then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
  });
});
