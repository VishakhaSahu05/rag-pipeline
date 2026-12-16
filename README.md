## BASIC RAG PROJECT

1. Create our knowledge base (some .txt files)
2. Document loading
3. Chunking
4. Create Embeddings
5. Store the embeddings into the vector Db
6. Create Query
7. Create Embeddings
8. Retrive relevant chunks from vector Db
9. Retrive relevant chunks with BM25 (keyword search)
10. Merge both results using RRF (Reciprocal Rank Fusion)
11. Pass the chunks and query into LLM
12. Generate the final response for our query 


## HYBRID SEARCH (BM25 + RRF)

- Vector search finds chunks with similar meaning, BM25 finds chunks that have the exact words of the query
- RRF merges both lists: every chunk gets 1 / (60 + rank) from each list it shows up in, then we sort by total score and keep the top 3
- Chunks are matched by file + paragraph index, because vector ids (UUID) and BM25 ids are different


## RUN

1. npm run rag - index sam.txt, musk.txt and dario.txt into Qdrant
2. npm run rag:query - ask the question and get the answer






1. Setup the Qdrant Account
2. create a cluster
3. Setup the project - empty project
4. npm init
5. Create .env file and paste Qdrant_API_KEY and Qdrant_Host here
6. git init and add a gitignore file
7. npm install @qdrant/js-client-rest
8. Connect to the qdrant cloud
9. npm i -D @types/node
10. Creating a collection which is named items
11. Add node types in tsconfig 
12. building points array out of data
13. Upsert points to the collection
14. npm install dotenv and add import "dotenv/config" into indexing.ts
15. Run the code and you should see the collection getting updated 