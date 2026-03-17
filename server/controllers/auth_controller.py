from flask import request, jsonify
from google.oauth2 import id_token
from google.auth.transport import requests
from models.user_model import create_user

def google_login():
    try:
        token = request.json["token"]

        idinfo = id_token.verify_oauth2_token(
            token,
            requests.Request()
        )

        google_id = idinfo["sub"]
        name = idinfo["name"]
        email = idinfo["email"]
        picture = idinfo["picture"]

        create_user(google_id, name, email, picture)

        return jsonify({
            "message": "login success",
            "user": {
                "google_id": google_id,
                "name": name,
                "email": email,
                "picture": picture
            }
        })

    except Exception as e:
        print("Google login error:", e)
        return jsonify({"error": str(e)}), 500