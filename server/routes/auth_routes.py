from flask import Blueprint
from controllers.auth_controller import google_login

auth_bp = Blueprint("auth",__name__)

auth_bp.route("/auth/google-login",methods=["POST"])(google_login)