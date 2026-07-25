from email import encoders

import joblib
import pandas as pd
from sklearn.preprocessing import LabelEncoder, StandardScaler
from sklearn.model_selection import train_test_split


def preprocess_data(): 
    df = pd.read_csv(r"C:\Shruti\Datasets\Employee performance prediction.csv")
    #print(df.head())

    # Drop unnecessary columns
    df.drop(
        columns=["EmployeeCount", "EmployeeNumber", "Over18", "StandardHours"],
        inplace=True
    )
    #print(df.shape)

    X = df[
    [
        "Age",
        "JobRole",
        "MonthlyIncome",
        "TotalWorkingYears",
        "JobSatisfaction",
        "WorkLifeBalance",
        "EnvironmentSatisfaction",
        "OverTime"
    ]
]
    y = df["PerformanceRating"]

    #print(X.shape)
    #print(y.shape)

    encoders = {}

    for column in X.select_dtypes(include="object").columns:
        encoder = LabelEncoder()
        X[column] = encoder.fit_transform(X[column])
        encoders[column] = encoder

    scaler = StandardScaler()
    X = scaler.fit_transform(X)
    #print(X[:5])

    X_train, X_test, y_train, y_test = train_test_split(
        X,
        y,
        test_size=0.2,
        random_state=42
    )
    #print(X_train.shape)
    #print(X_test.shape)
    #print(y_train.shape)
    #print(y_test.shape)

    joblib.dump(scaler, "models/scaler.pkl")
    joblib.dump(encoders, "models/encoders.pkl")
    return X_train, X_test, y_train, y_test

if __name__ == "__main__":
    X_train, X_test, y_train, y_test = preprocess_data()
    print("Preprocessing completed successfully!")