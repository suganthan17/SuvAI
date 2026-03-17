from groq import Groq
from config import GROQ_API_KEY

client = Groq(api_key=GROQ_API_KEY)

def generate_recipe(ingredients):

    prompt = f"""
    Create a recipe using these ingredients:
    {ingredients}

    Return:
    Title
    Ingredients
    Instructions
    """

    response = client.chat.completions.create(
        model="llama-3.1-8b-instant",
        messages=[{"role": "user", "content": prompt}]
    )

    return response.choices[0].message.content