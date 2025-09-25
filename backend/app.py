from flask import Flask, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route("/")
def home():
    return "Servidor Flask activo 🚀. Prueba en /api/mensaje"

@app.route("/api/mensaje")
def get_mensaje():
    return jsonify({"mensaje": "¡Hola mundo desde Flask 🚀!"})

if __name__ == "__main__":
    app.run(debug=True)
