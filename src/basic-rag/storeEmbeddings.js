import { QdrantClient } from "@qdrant/js-client-rest";
import { randomUUID } from "node:crypto";
import "dotenv/config";

const COLLECTION_NAME = "people";

const qdrant = new QdrantClient({
    url: process.env.QDRANT_Host,
    apiKey: process.env.QDRANT_API_KEY,
});

const { exists } = await qdrant.collectionExists(COLLECTION_NAME);
if (!exists) {
    await qdrant.createCollection(COLLECTION_NAME, {
        vectors: { size: 1536, distance: "Cosine" },
    });
}

export async function storeEmbeddings(filePath, chunks, embeddings) {
    const points = chunks.map((chunk, index) => ({
        // Qdrant ids must be a number or a UUID; a UUID also keeps chunks
        // from different files from overwriting each other
        id: randomUUID(),
        vector: embeddings[index],
        payload: { text: chunk  , filePath : filePath, paragraphIndex : index},

    }));

    await qdrant.upsert(COLLECTION_NAME, {points});
}
