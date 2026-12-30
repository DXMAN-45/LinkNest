import clientPromise from "@/lib/mongodb";


export async function POST(req) {
    const body = await req.json();
    const client = await clientPromise;
    const db = client.db("linknest");
    const collection = db.collection("links");

    //check if the handle already exists
    const existingHandle = await collection.findOne({ handle: body.handle });
    if (existingHandle) {
        return Response.json({success: false, message: "Handle already exists" });
    }

    const result = await collection.insertOne(body);

    return Response.json({success: true, message: "Data added successfully", result: result });
  }