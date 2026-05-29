import faiss
import numpy as np

dimension = 384

index = faiss.IndexFlatL2(dimension)

stored_chunks = []


def store_embedding(embedding, chunk):

    global stored_chunks

    vector = np.array(
        [embedding],
        dtype="float32"
    )

    index.add(vector)

    stored_chunks.append(chunk)

    if len(stored_chunks) % 100 == 0:

     print(f"\nTOTAL STORED CHUNKS: {len(stored_chunks)}\n")


def search_similar(query_embedding):

    global stored_chunks

    vector = np.array(
        [query_embedding],
        dtype="float32"
    )

    distances, indices = index.search(
        vector,
        3
    )

    print("\nFAISS INDICES:\n")

    print(indices)

    print("\nTOTAL CHUNKS AVAILABLE:\n")

    print(len(stored_chunks))

    results = []

    for idx in indices[0]:

        if idx == -1:

            continue

        if idx < len(stored_chunks):

            results.append(
                stored_chunks[idx]
            )

    return results