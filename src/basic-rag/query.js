import { createEmbeddings } from "./createEmbeddings.js";
import { retriveChunks } from "./retriveChunks.js";
import { buildContext } from "./buildContext.js";
import { generateResponse } from "./generateResponse.js";

const query = "When and where Sam Altman was born?";
const [embeddings] = await createEmbeddings([query]);
const relevantChunks = await retriveChunks(embeddings);
const context = buildContext(relevantChunks);
const response = await generateResponse(query , context);
console.log(response);

// show which chunks the [S1], [S2], ... citations point to
console.log("\nSources:");
relevantChunks.forEach((chunk, index) => {
    console.log(`[S${index + 1}] ${chunk.payload?.filePath} - Paragraph ${chunk.payload?.paragraphIndex} (score: ${chunk.score.toFixed(3)})`);
});