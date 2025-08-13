import { MongoClient } from 'mongodb'

const client = new MongoClient(process.env.MONGODB_URL!)

export async function connectToDatabase() {
    await client.connect()
    return client.db('hotdogs')
}


