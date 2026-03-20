import { MongoClient } from "mongodb";

let clientPromise: Promise<MongoClient> | null = null;

function getClientPromise() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI est requis dans les variables d'environnement.");
  }
  if (!clientPromise) {
    clientPromise = new MongoClient(uri).connect();
  }
  return clientPromise;
}

export async function getMongoDb() {
  const connectedClient = await getClientPromise();
  return connectedClient.db(process.env.MONGODB_DB_NAME || "ecommerce_microservices");
}
