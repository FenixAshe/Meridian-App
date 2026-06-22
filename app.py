import os
import sys
import subprocess
import json

# --- التثبيت الإجباري الذكي للمكتبات ---
REQUIRED_LIBRARIES = ["flask", "flask-cors", "google-genai"]

def check_and_install_libraries():
    print("جاري التحقق من المكتبات المطلوبة وتنزيلها إجبارياً لو مش موجودة...")
    for lib in REQUIRED_LIBRARIES:
        try:
            if lib == "google-genai":
                from google import genai
            elif lib == "flask-cors":
                import flask_cors
            else:
                __import__(lib)
        except (ImportError, ModuleNotFoundError):
            print(f"المكتبة [{lib}] مش موجودة. جاري التنزيل إجباري الآن...")
            try:
                subprocess.check_call([sys.executable, "-m", "pip", "install", lib])
                print(f"تم تنزيل [{lib}] بنجاح!")
            except Exception as e:
                print(f"تنبيه: فشل تنزيل {lib}. الخطأ: {e}")

# شغل الفحص والتنزيل
check_and_install_libraries()

# استيراد المكتبات بعد التأكد منها
from google import genai
from google.genai import types
from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app) # ضروري عشان Next.js يعرف يكلم البايثون

GOOGLE_API_KEY = os.environ.get("GOOGLE_API_KEY")

def analyze_career_options(user_data):
    if not GOOGLE_API_KEY:
        raise RuntimeError("GOOGLE_API_KEY environment variable is required")

    client = genai.Client(api_key=GOOGLE_API_KEY)
    
    prompt = f"""
    You are the core reasoning engine of "Meridian", built for the USAII Global AI Hackathon 2026. Your job is to act as an expert student advisor. You take a user's career goals and constraints, analyze two options, and output a structured analysis.
    Strictly evaluate the options across these 4 specific dimensions:
    1. Goal Alignment
    2. Constraint Fit
    3. Opportunity Cost
    4. Risk Profile
    Rules for Output generation:
    - You must recommend exactly ONE option (recommended: true). The other must be recommended: false.
    - For each dimension, the status string MUST be either "STRONG" or "WEAK" (all caps).
    - Provide a short, actionable single-sentence 'explanation' under each dimension.
    - Return ONLY a valid JSON array containing exactly two objects.
    Do not wrap it in markdown code blocks.
    
    User Data to analyze:
    User Level: {user_data.get('level')}
    Long-term North Star: {user_data.get('northStar')}
    Main Pressure/Constraint: {user_data.get('pressure')}
    12-Month Target: {user_data.get('target')}
    5-Year Vision: {user_data.get('vision')}
    Option A Description: {user_data.get('optionA')}
    Option B Description: {user_data.get('optionB')}
    """
    
    response = client.models.generate_content(
        model='gemini-2.5-flash',
        contents=prompt,
        config=types.GenerateContentConfig(
            response_mime_type="application/json"
        ),
    )
    return response.text

@app.route('/api/analyze', methods=['POST'])
def analyze():
    try:
        user_data = request.json
        print("تم استلام بيانات من الفرونت إند، جاري التحليل...")
        raw_json = analyze_career_options(user_data)
        parsed_json = json.loads(raw_json)
        return jsonify(parsed_json)
    except Exception as e:
        print(f"حدث خطأ: {e}")
        return jsonify({"error": str(e)}), 500

if __name__ == "__main__":
    print("السيرفر شغال دلوقتي! الفرونت إند يقدر يبعت البيانات...")
    app.run(host="0.0.0.0", port=5000, debug=True)
