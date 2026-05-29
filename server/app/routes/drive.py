from fastapi import APIRouter
import requests

import app.controllers.auth_controller as auth_controller

router = APIRouter()


@router.get("/drive/files")
async def get_drive_files():

    access_token = auth_controller.CURRENT_GOOGLE_TOKEN

    print("CURRENT TOKEN:", access_token)

    if not access_token:
        return []

    headers = {
        "Authorization": f"Bearer {access_token}"
    }

    response = requests.get(
        "https://www.googleapis.com/drive/v3/files",
        headers=headers,
        params={
            "pageSize": 100,
            "fields": "files(id,name,mimeType)"
        }
    )

    data = response.json()

    print("GOOGLE RESPONSE:")
    print(data)

    files = data.get("files", [])

    formatted_files = []

    for file in files:

        formatted_files.append({
            "id": file["id"],
            "name": file["name"],
            "type": file["mimeType"],
            "status": "Ready",
            "url": f"https://drive.google.com/file/d/{file['id']}/preview"
        })

    return formatted_files