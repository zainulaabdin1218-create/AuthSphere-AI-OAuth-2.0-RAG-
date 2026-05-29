from fastapi import APIRouter

from app.services.embedding_service import (
    generate_embedding
)

from app.services.faiss_service import (
    search_similar,
    stored_chunks
)

from app.services.ai_service import (
    ask_ai
)

router = APIRouter()


@router.post("/ai/chat")
async def ai_chat(data: dict):

    query = data.get("query")

    if not query:
        return {
            "message": "Query required"
        }

    if len(stored_chunks) == 0:
        return {
            "message": "No AI data available yet"
        }

    query_embedding = generate_embedding(query)

    similar_chunks = search_similar(
        query_embedding
    )

    context = "\n\n".join(similar_chunks)

    ai_response = ask_ai(
        context,
        query
    )

    return {
        "query": query,
        "response": ai_response,
        "context_chunks": similar_chunks
    }