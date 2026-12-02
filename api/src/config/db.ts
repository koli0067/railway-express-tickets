import dns from 'node:dns';
dns.setServers(['8.8.8.8', '1.1.1.1']);

import { MongoClient } from 'mongodb';
import 'dotenv/config';

const uri = `mongodb+srv://${process.env.DB_URL}:${process.env.DB_PASS}@cluster0.aeqv4oe.mongodb.net/`;
const client = new MongoClient(uri);

export async function connectToMongoDB() {
  try {
    await client.connect();
    console.log('You successfully connected to MongoDB!');
    return client;
  } catch (err) {
    console.dir(err);
    throw err;
  }
}

export const db = client.db('railwayDB')

// Call this only when your application terminates
export async function disconnectFromMongoDB() {
  await client.close();
}