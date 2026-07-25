import joblib
import pandas as pd
from tensorflow.keras.models import load_model

# Load trained model
model = load_model("models/employee_performance_ann.keras")

# Load scaler and encoders
scaler = joblib.load("models/scaler.pkl")
encoders = joblib.load("models/encoders.pkl")


def predict_performance(data):
    """
    data: dictionary received from frontend
    Example:
    {
        "Age": 35,
        "Gender": "Male",
        ...
    }
    """

    # Create dataframe from input
    df = pd.DataFrame([data])

    # Encode categorical columns
    for column, encoder in encoders.items():
        df[column] = encoder.transform(df[column])

    # Scale features
    X = scaler.transform(df)

    # Predict
    prediction = model.predict(X, verbose=0)

    # Convert prediction to nearest class
    rating = round(float(prediction[0][0]))

    # Keep rating within valid range
    rating = max(3, min(4, rating))

    return rating