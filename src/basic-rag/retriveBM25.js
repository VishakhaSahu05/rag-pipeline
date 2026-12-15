import { chunkDocument } from "./chunkDocument.js";
import { loadDocuments } from "./loadDocument.js";

const FILE_PATHS = ["./src/docs/sam.txt", "./src/docs/musk.txt", "./src/docs/dario.txt"];

// standard BM25 parameters: K1 controls how quickly repeated terms stop adding score,
// B controls how much long chunks are penalised compared to the average chunk length
const K1 = 1.5;
const B = 0.75;

export async function retriveBM25(query, limit = 3) {

    //LoadDocuments + chunking
    // keep filePath and paragraphIndex so results look like the Qdrant points from retriveChunks
    const chunks = [];
    for (const filePath of FILE_PATHS) {
        const data = await loadDocuments(filePath);
        chunkDocument(data).forEach((text, paragraphIndex) => {
            chunks.push({ text, filePath, paragraphIndex });
        });
    }

    //tokenization   
    const chunkTokens = chunks.map((chunk) => tokenize(chunk.text));
    const termFreqs = chunkTokens.map(countTerms);
    const queryTerms = [...new Set(tokenize(query))];

    // document frequency: in how many chunks each query term appears
    const docFreq = new Map();
    for (const term of queryTerms) {
        docFreq.set(term, termFreqs.filter((tf) => tf.has(term)).length);
    }

    const totalChunks = chunks.length;
    const avgLength = chunkTokens.reduce((sum, tokens) => sum + tokens.length, 0) / totalChunks;

    //scoring
    const results = chunks.map((chunk, index) => {
        const tf = termFreqs[index];
        const length = chunkTokens[index].length;
        let score = 0;
        for (const term of queryTerms) {
            const freq = tf.get(term) ?? 0;
            if (freq === 0) continue;
            const df = docFreq.get(term);
            // rare terms (low df) are worth more than terms found in most chunks
            const idf = Math.log(1 + (totalChunks - df + 0.5) / (df + 0.5));
            score += idf * (freq * (K1 + 1)) / (freq + K1 * (1 - B + B * (length / avgLength)));
        }
        return { id: `${chunk.filePath}#${chunk.paragraphIndex}`, score, payload: chunk };
    });

    return results
        .filter((result) => result.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, limit);
}

// lowercase and split on anything that is not a letter or digit
function tokenize(text) {
    return text
        .toLowerCase()
        .split(/[^\p{L}\p{N}]+/u)
        .filter((token) => token.length > 0);
}

function countTerms(tokens) {
    const counts = new Map();
    for (const token of tokens) {
        counts.set(token, (counts.get(token) ?? 0) + 1);
    }
    return counts;
}
