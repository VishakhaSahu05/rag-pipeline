import { chunkDocument } from "./chunkDocument.js";
import { createEmbeddings } from "./createEmbeddings.js";
import { loadDocuments } from "./loadDocument.js";
import { storeEmbeddings } from "./storeEmbeddings.js";

const filePath = "./src/docs/sam.txt";
const data = await loadDocuments(filePath);

//chunking
const chunks = chunkDocument(data);

//embeddings
const embeddings = await createEmbeddings(chunks);

//store in vector db
await storeEmbeddings(filePath, chunks, embeddings);
