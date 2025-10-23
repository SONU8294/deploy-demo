# backend/app.py
from flask import Flask, jsonify, request
app = Flask(__name__)

@app.route('/api/hello', methods=['GET'])
def hello():
    return jsonify({"message": "Hello from Flask backend!"})

@app.route('/api/echo', methods=['POST'])
def echo():
    data = request.json or {}
    return jsonify({"you_sent": data})

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)
