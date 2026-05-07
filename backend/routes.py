from flask import request, jsonify
from app import app
from gradeclassify import predict_grade
import anthropic
from config import ANTHROPIC_API_KEY

client = anthropic.Anthropic(api_key=ANTHROPIC_API_KEY)

@app.route('/predict', methods=['POST'])
def predict():
    data = request.json
    grade = predict_grade(data)
    return jsonify({'grade': grade})

@app.route('/recommend', methods=['POST'])
def recommend():
    data = request.json
    grade = data['grade']
    features = data['features']

    features_text = '\n'.join([f"- {f['name']}: {f['value']}" for f in features])

    content = f"""You are a supportive academic advisor for IIT Bombay students.

A student has a predicted grade of {grade}/100.

All their habit indicators:
{features_text}

The top 5 factors that most influence academic grades (in order of importance) are:
1. Study Hours Per Day
2. Productivity Score
3. Mental Health Rating
4. Total Screen Time
5. Sleep Hours Per Night

Give a 2-3 sentence personalized recommendation. Follow these rules:
- Focus your advice primarily on the top 5 factors listed above
- If any other habit shows an extreme value (e.g. social media over 5 hours), mention it briefly
- If Sleep Hours/Night is less than 6, urgently recommend getting at least 6 hours as top priority
- Be encouraging and actionable
- Plain text only, no markdown, no asterisks"""

    message = client.messages.create(
        model="claude-haiku-4-5-20251001",
        max_tokens=300,
        messages=[
            {
                "role": "user",
                "content": content
            }
        ]
    )

    return jsonify({'recommendation': message.content[0].text})