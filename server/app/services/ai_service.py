import os

from groq import Groq

client = Groq(
    api_key=os.getenv("GROQ_API_KEY")
)


def ask_ai(context, query):

    prompt = f"""
You are an advanced AI assistant for AuthSphere.

Answer ONLY using the provided document context.

If answer is not found inside context,
say:
"I could not find this information in the documents."

DOCUMENT CONTEXT:
{context}

USER QUESTION:
{query}
"""

    response = client.chat.completions.create(

        model="llama-3.3-70b-versatile",

        messages=[
            {
                "role": "user",
                "content": prompt
            }
        ],

        temperature=0.2

    )

    return response.choices[0].message.content