const MAX_CHUNK_CHARS = 2000;

export function chunkDocument(text){
    const paragraphs = text
    .replace(/\r\n/g, "\n") // normalize Windows (CRLF) line endings, otherwise "\n\n" never matches
    .trim()
    .split("\n\n")
    .map((chunk) => chunk.trim())
    .filter((chunk) => chunk.length > 0);

    // very long paragraphs (e.g. the References section) go over the embedding
    // model's token limit, so split them line by line into smaller chunks
    const chunks = [];
    for (const paragraph of paragraphs) {
        if (paragraph.length <= MAX_CHUNK_CHARS) {
            chunks.push(paragraph);
            continue;
        }
        let current = "";
        for (const line of paragraph.split("\n")) {
            if (current && current.length + line.length + 1 > MAX_CHUNK_CHARS) {
                chunks.push(current);
                current = "";
            }
            current = current ? `${current}\n${line}` : line;
        }
        if (current) chunks.push(current);
    }

    console.log(chunks);
    return chunks;
}
