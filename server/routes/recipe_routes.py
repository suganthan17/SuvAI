from flask import Blueprint
from controllers.recipe_controller import generate, save, my_recipes, delete

recipe_bp = Blueprint("recipe", __name__)

recipe_bp.route("/generate-recipe", methods=["POST"])(generate)
recipe_bp.route("/save-recipe", methods=["POST"])(save)
recipe_bp.route("/my-recipes", methods=["GET"])(my_recipes)
recipe_bp.route("/delete-recipe/<int:id>", methods=["DELETE"])(delete)