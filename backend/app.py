from flask import Flask, request, jsonify
from flask_cors import CORS
from predict import predict_performance
from flask import send_file
from utils.pdf_generator import generate_pdf

app = Flask(__name__)
CORS(app)

@app.route("/")
def home():
    return "Employee Performance Prediction API is Running!"

@app.route("/predict", methods=["POST"])
def predict():

    data = request.get_json()

    prediction = predict_performance(data["features"])

    return jsonify({
        "predicted_performance": prediction
    })

@app.route("/download-pdf", methods=["POST"])
def download_pdf():

    data = request.json

    employee_data = data["features"]
    prediction = data["prediction"]
    recommendations = data["recommendations"]

    pdf_path = generate_pdf(
        employee_data,
        prediction,
        recommendations
    )

    return send_file(
        pdf_path,
        as_attachment=True
    )

if __name__ == "__main__":
    app.run(debug=True)