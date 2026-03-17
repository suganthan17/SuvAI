from flask import request, jsonify
from services.ai_service import generate_recipe
from models.recipe_model import save_recipe, get_user_recipes, delete_recipe

def generate():
    try:
        ingredients = request.json["ingredients"]
        recipe = generate_recipe(ingredients)
        return jsonify({"recipe": recipe})
    except Exception as e:
        print("Generate error:", e)
        return jsonify({"error": str(e)}), 500

def save():
    try:
        data = request.json
        print("Save payload received:", data)

        user_id = data.get("user_id")
        title = data.get("title")
        ingredients = data.get("ingredients")
        steps = data.get("steps")

        if not user_id:
            return jsonify({"error": "User not logged in"}), 401

        recipe_id = save_recipe(user_id, title, ingredients, steps)
        return jsonify({"message": "recipe saved", "id": recipe_id})
    except Exception as e:
        print("Save error:", e)
        return jsonify({"error": str(e)}), 500

def my_recipes():
    try:
        user_id = request.args.get("user_id")
        recipes = get_user_recipes(user_id)
        return jsonify(recipes)
    except Exception as e:
        print("My recipes error:", e)
        return jsonify({"error": str(e)}), 500

def delete():
    try:
        recipe_id = request.view_args.get("id")
        delete_recipe(recipe_id)
        return jsonify({"message": "recipe deleted"})
    except Exception as e:
        print("Delete error:", e)
        return jsonify({"error": str(e)}), 500