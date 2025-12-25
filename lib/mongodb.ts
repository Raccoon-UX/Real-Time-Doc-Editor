import { MongoClient } from "mongodb"

const uri = process.env.MONGODB_URI || "mongodb://localhost:27017"
const options = {}

declare global {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  var __mongoClientPromise: Promise<MongoClient> | undefined
}

let client: MongoClient
let clientPromise: Promise<MongoClient>

if (!global.__mongoClientPromise) {
  client = new MongoClient(uri, options)
  global.__mongoClientPromise = client.connect()
}

clientPromise = global.__mongoClientPromise as Promise<MongoClient>

export default clientPromise
