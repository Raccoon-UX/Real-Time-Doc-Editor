import clientPromise from "@/lib/mongodb"
import { NextResponse } from "next/server"

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const client = await clientPromise
    const db = client.db(process.env.DB_NAME || "collab-docs")
    const col = db.collection("documents")
    const result = await col.insertOne({ ...body, createdAt: new Date() })
    return NextResponse.json({ ok: true, id: result.insertedId })
  } catch (err) {
    return NextResponse.json({ ok: false, error: String(err) }, { status: 500 })
  }
}

export async function GET() {
  try {
    const client = await clientPromise
    const db = client.db(process.env.DB_NAME || "collab-docs")
    const col = db.collection("documents")
    const docs = await col.find().sort({ createdAt: -1 }).limit(100).toArray()
    return NextResponse.json(docs)
  } catch (err) {
    return NextResponse.json({ ok: false, error: String(err) }, { status: 500 })
  }
}
