import { chunkDocument } from "./chunkDocument.js";
import { createEmbeddings } from "./createEmbeddings.js";
import { loadDocuments } from "./loadDocument.js";
import { storeEmbeddings } from "./storeEmbeddings.js";

await indexDocuments("./src/docs/sam.txt");
await indexDocuments("./src/docs/musk.txt");
await indexDocuments("./src/docs/dario.txt");


async function indexDocuments(filePath) {
    const data = await loadDocuments(filePath);
    //chunking
    const chunks = chunkDocument(data);

    //embeddings
    const embeddings = await createEmbeddings(chunks);

    //store in vector db
    await storeEmbeddings(filePath, chunks, embeddings);

}

