import { ObjectId } from "mongodb";

import { getMongoDb } from "@/lib/mongodb";

type UserDocument = {
  _id: ObjectId;
  name: string;
  email: string;
  passwordHash: string;
  createdAt: Date;
};

export async function findUserByEmail(email: string) {
  const db = await getMongoDb();
  return db.collection<UserDocument>("users").findOne({ email: email.toLowerCase() });
}

export async function createUser(input: {
  name: string;
  email: string;
  passwordHash: string;
}) {
  const db = await getMongoDb();
  const result = await db.collection("users").insertOne({
    name: input.name,
    email: input.email.toLowerCase(),
    passwordHash: input.passwordHash,
    createdAt: new Date(),
  });
  return result.insertedId.toString();
}
