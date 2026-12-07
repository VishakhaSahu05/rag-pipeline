## BASIC RAG PROJECT

1. Create our knowledge base (some .txt files)
2. Document loading
3. Chunking
4. Create Embeddings
5. Store the embeddings into the vector Db
6. Create Query
7. Create Embeddings
8. Retrive relevant chunks from vector Db
9. Pass the chunks and query into LLM
10. Generate the final response for our query 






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