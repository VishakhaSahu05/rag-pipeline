export function buildContext(chunks){
    return chunks
    .map((chunk , index) => {
        const { text , filePath , paragraphIndex} = chunk.payload;
        // label each source so the LLM can cite it as [S1], [S2], ...
        // ("S" keeps them apart from Wikipedia's own footnotes like [1] inside the text)
        return `[S${index + 1}] File: ${filePath} - Paragraph ${paragraphIndex}\n${text}`;

    })
    .join("\n\n");
}