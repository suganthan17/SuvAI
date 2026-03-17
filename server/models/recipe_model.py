from database import get_connection
import json


def save_recipe(user_id, title, ingredients, steps):
    conn = get_connection()
    cursor = conn.cursor()

    ingredients_json = json.dumps(ingredients, ensure_ascii=False)
    steps_json = json.dumps(steps, ensure_ascii=False)

    query = """
    INSERT INTO recipes (user_id, title, ingredients, instructions)
    VALUES (%s, %s, %s, %s)
    """

    cursor.execute(query, (user_id, title, ingredients_json, steps_json))
    conn.commit()
    recipe_id = cursor.lastrowid
    cursor.close()
    conn.close()
    return recipe_id


def get_user_recipes(user_id):
    conn = get_connection()
    cursor = conn.cursor()

    query = "SELECT * FROM recipes WHERE user_id = %s ORDER BY id DESC"
    cursor.execute(query, (user_id,))
    rows = cursor.fetchall()

    cursor.close()
    conn.close()

    recipes = []
    for row in rows:
        if isinstance(row, dict):
            raw_ingredients = row.get("ingredients", "[]")
            raw_instructions = row.get("instructions", "[]")
            title = row.get("title", "")
            row_id = row.get("id")
            row_user = row.get("user_id")
            created = str(row.get("created_at", ""))
        else:
            row_id = row[0]
            row_user = row[1]
            title = row[2]
            raw_ingredients = row[3]
            raw_instructions = row[4]
            created = str(row[5])

        try:
            ingredients = json.loads(raw_ingredients) if isinstance(raw_ingredients, str) else raw_ingredients
        except:
            ingredients = []

        try:
            instructions = json.loads(raw_instructions) if isinstance(raw_instructions, str) else raw_instructions
        except:
            instructions = []

        recipes.append({
            "id": row_id,
            "user_id": row_user,
            "title": title,
            "ingredients": ingredients,
            "instructions": instructions,
            "created_at": created
        })

    return recipes


def delete_recipe(recipe_id):
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("DELETE FROM recipes WHERE id = %s", (recipe_id,))
    conn.commit()
    cursor.close()
    conn.close()