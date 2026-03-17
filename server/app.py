from flask import Flask
from flask_cors import CORS
from dotenv import load_dotenv
from routes.auth_routes import auth_bp
from routes.recipe_routes import recipe_bp

load_dotenv()

app = Flask(__name__)

CORS(app, resources={r"/*": {"origins": "http://localhost:5173"}}, supports_credentials=True)

app.register_blueprint(auth_bp)
app.register_blueprint(recipe_bp)

if __name__ == "__main__":
    app.run(debug=True, host="0.0.0.0", port=5000)