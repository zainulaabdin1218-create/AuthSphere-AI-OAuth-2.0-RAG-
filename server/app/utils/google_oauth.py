from google.oauth2.credentials import Credentials


def get_current_user_credentials():

    return Credentials(
        token="token is env file"
    )