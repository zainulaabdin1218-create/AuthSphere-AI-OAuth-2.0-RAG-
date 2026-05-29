import requests

from pypdf import PdfReader


def get_drive_files(access_token):

    headers = {
        "Authorization": f"Bearer {access_token}"
    }

    response = requests.get(
        "https://www.googleapis.com/drive/v3/files",
        headers=headers
    )

    return response.json()


def get_file_content(
    file_id,
    mime_type,
    access_token
):

    headers = {
        "Authorization": f"Bearer {access_token}"
    }

    # GOOGLE DOCS
    if mime_type == "application/vnd.google-apps.document":

        export_url = (
            f"https://www.googleapis.com/drive/v3/files/"
            f"{file_id}/export"
        )

        params = {
            "mimeType": "text/plain"
        }

        response = requests.get(
            export_url,
            headers=headers,
            params=params
        )

        return response.text

    # GOOGLE SHEETS
    elif mime_type == "application/vnd.google-apps.spreadsheet":

        export_url = (
            f"https://www.googleapis.com/drive/v3/files/"
            f"{file_id}/export"
        )

        params = {
            "mimeType": "text/csv"
        }

        response = requests.get(
            export_url,
            headers=headers,
            params=params
        )

        return response.text

    # PDF FILES
    elif mime_type == "application/pdf":

        download_url = (
            f"https://www.googleapis.com/drive/v3/files/"
            f"{file_id}?alt=media"
        )

        response = requests.get(
            download_url,
            headers=headers
        )

        # SAVE PDF
        with open("temp.pdf", "wb") as f:

            f.write(response.content)

        # READ PDF
        reader = PdfReader("temp.pdf")

        extracted_text = ""

        for page in reader.pages:

            text = page.extract_text()

            if text:

                extracted_text += text

        return extracted_text

    # NORMAL FILES
    else:

        download_url = (
            f"https://www.googleapis.com/drive/v3/files/"
            f"{file_id}?alt=media"
        )

        response = requests.get(
            download_url,
            headers=headers
        )

        return response.text