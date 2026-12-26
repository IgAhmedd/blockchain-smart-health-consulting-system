from flask import Flask, jsonify
from flask_cors import CORS
from flask_jwt_extended import JWTManager
from .config import Config
from .database.database import init_database
from .routes.auth_routes import auth_bp
from .routes.patient_routes import patient_bp
from .routes.doctor_routes import doctor_bp
from .routes.appointment_routes import appointment_bp
from .routes.consultation_routes import consultation_bp
from .routes.blockchain_routes import blockchain_bp

def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)

    # Enable CORS for all frontend clients
    CORS(app, resources={r"/api/*": {"origins": "*"}})

    # Initialize JWT
    JWTManager(app)

    # Initialize SQLite Database & seed data
    init_database()

    # Register Blueprints
    app.register_blueprint(auth_bp, url_prefix="/api/auth")
    app.register_blueprint(patient_bp, url_prefix="/api/patients")
    app.register_blueprint(doctor_bp, url_prefix="/api/doctors")
    app.register_blueprint(appointment_bp, url_prefix="/api/appointments")
    app.register_blueprint(consultation_bp, url_prefix="/api/consultations")
    app.register_blueprint(blockchain_bp, url_prefix="/api/blockchain")

    @app.route("/api/health")
    def health():
        return jsonify({
            "status": "healthy",
            "project": "Blockchain-Based Smart Health Consulting Online System",
            "framework": "Flask 3.0 + Python 3.11",
            "blockchain": "Active SHA-256 Proof-of-Work Node"
        })

    return app

if __name__ == "__main__":
    app = create_app()
    print("Starting Smart Health Blockchain Flask Server on http://127.0.0.1:5000")
    app.run(host="0.0.0.0", port=5000, debug=True)
