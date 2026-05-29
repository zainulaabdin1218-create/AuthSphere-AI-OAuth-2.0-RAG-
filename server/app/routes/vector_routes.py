from fastapi import APIRouter

from app.services.faiss_service import (
    index,
    stored_chunks
)

router = APIRouter()


@router.get("/vector/data")
async def vector_data():

    total_vectors = index.ntotal

    vectors = []

    limit = min(10, total_vectors)

    for i in range(limit):

        vector = index.reconstruct(i)

        vectors.append({

            "id": i,

            "chunk": stored_chunks[i][:200],

            "vector": vector.tolist()[:20]
        })

    return {

        "total_vectors": total_vectors,

        "dimension": index.d,

        "vectors": vectors
    }