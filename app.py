
from flask import Flask, request, jsonify, send_from_directory
from analyzer import analyze_career

app = Flask(__name__, static_folder="../frontend", static_url_path="")

@app.route("/")
def home():
    return send_from_directory("../frontend", "index.html")

@app.route("/analyze", methods=["POST"])
def analyze():
    data = request.json
    name = data.get("name", "").strip()
    skills = data.get("skills", "").strip()

    if not name or not skills:
        return jsonify({"error": "Please enter your name and skills"}), 400

    results = analyze_career(skills)

    return jsonify({
        "name": name,
        "recommendations": results
    })

if __name__ == "__main__":
    app.run(debug=True)
