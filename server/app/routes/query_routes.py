from fastapi import APIRouter

from app.services.embedding_service import (
    generate_embedding
)

from app.services.faiss_service import (
    search_similar,
    stored_chunks
)

router = APIRouter()


@router.get("/search")
def search(query: str):

    if len(stored_chunks) == 0:

        return {
            "message": "No embeddings stored yet. Please login again first."
        }

    query_embedding = generate_embedding(query)

    results = search_similar(query_embedding)

    formatted_results = []

    for idx, chunk in enumerate(results):

        formatted_results.append({

            "id": idx + 1,

            "chunk": chunk,

            "score": "High Match"

        })

    return formatted_results