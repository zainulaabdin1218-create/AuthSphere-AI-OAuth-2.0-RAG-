from fastapi import Request
from fastapi.responses import RedirectResponse

from app.config.oauth import oauth

from app.services.google_drive_service import (
    get_drive_files,
    get_file_content
)

from app.services.chunking_service import chunk_text

from app.services.embedding_service import (
    generate_embedding
)

from app.services.faiss_service import (
    store_embedding
)

CURRENT_GOOGLE_TOKEN = None


async def google_login(request: Request):

    redirect_uri = "http://127.0.0.1:8000/auth/callback"

    return await oauth.google.authorize_redirect(
        request,
        redirect_uri
    )


async def google_callback(request: Request):

    global CURRENT_GOOGLE_TOKEN

    token = await oauth.google.authorize_access_token(
        request
    )

    CURRENT_GOOGLE_TOKEN = token["access_token"]

    print("\nTOKEN SAVED SUCCESSFULLY\n")

    drive_data = get_drive_files(
        CURRENT_GOOGLE_TOKEN
    )

    files = drive_data.get("files", [])

    print(f"\nTOTAL FILES FOUND: {len(files)}\n")

    supported_types = [

        "application/pdf",

        "text/plain",

        "application/vnd.google-apps.document",

        "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    ]

    processed_count = 0

    for file in files:

        mime_type = file.get("mimeType")

        if mime_type not in supported_types:
            continue

        file_id = file.get("id")
        file_name = file.get("name")

        print(f"\nPROCESSING FILE: {file_name}\n")

        try:

            content = get_file_content(
                file_id,
                mime_type,
                CURRENT_GOOGLE_TOKEN
            )

            if not content:
                continue

            chunks = chunk_text(content)

            for chunk in chunks:

                embedding = generate_embedding(chunk)

                store_embedding(
                    embedding,
                    chunk
                )

            processed_count += 1

            print(f"\nDONE: {file_name}\n")

        except Exception as e:

            print(f"\nFAILED: {file_name}\n")

            print(e)

    print(f"\nTOTAL DOCUMENTS PROCESSED: {processed_count}\n")

    return RedirectResponse(
        url="http://localhost:5173/drive-files"
    )