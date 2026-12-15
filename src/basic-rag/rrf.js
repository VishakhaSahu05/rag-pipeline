// k = 60 is the usual RRF constant: it stops the top rank of one list from outweighing everything else
const K = 60;

export function rrf(rankedLists, limit = 3) {
    const fused = new Map();

    for (const list of rankedLists) {
        list.forEach((chunk, rank) => {
            // vector hits have UUID ids and BM25 hits have "file#paragraph" ids,
            // so match chunks by their source paragraph instead of by id
            const key = `${chunk.payload.filePath}#${chunk.payload.paragraphIndex}`;
            const entry = fused.get(key) ?? { ...chunk, score: 0 };
            entry.score += 1 / (K + rank + 1);
            fused.set(key, entry);
        });
    }

    return [...fused.values()]
        .sort((a, b) => b.score - a.score)
        .slice(0, limit);
}
