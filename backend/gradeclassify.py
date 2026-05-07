import joblib
import pandas as pd
from sklearn.preprocessing import LabelEncoder
from config import MODEL_PATH

model = joblib.load(MODEL_PATH)

label_cols = ['Gender', 'Diet_Quality', 'parental_education_level', 'internet_quality']

FEATURE_ORDER = [
    'Age', 'Gender', 'StudyHoursPerDay', 'SocialMediaHours', 'PassiveEntertainmentHrs',
    'PoR', 'AttendancePercentage', 'SleepHoursPerNight', 'Diet_Quality',
    'Exercise_frequency', 'parental_education_level', 'internet_quality',
    'mental_health_rating', 'extracurricular_participation', 'ProductivityScore',
    'SleepDebt', 'TotalScreenTime'
]

def preprocess(data):
    df = pd.DataFrame([data])
    le = LabelEncoder()
    for col in label_cols:
        df[col] = le.fit_transform(df[col])
    df = df[FEATURE_ORDER]
    return df

def predict_grade(data):
    df = preprocess(data)
    prediction = model.predict(df)[0]
    return round(float(prediction), 1)