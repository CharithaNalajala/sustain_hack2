# Import necessary libraries
import pandas as pd
import numpy as np
import pickle
import os
from flask import Flask, request, jsonify
from flask_cors import CORS

# The filename for your pickled model
MODEL_FILE = 'linear_regression_model.pkl'

# --- 1. Load the Pre-trained Model ---
def load_model():
    """
    Loads the pre-trained Linear Regression model from a pickle file.
    """
    if not os.path.exists(MODEL_FILE):
        raise FileNotFoundError(f"Error: The model file '{MODEL_FILE}' was not found. Please ensure it is in the same directory.")
    
    print("🌱 Loading pre-trained model...")
    with open(MODEL_FILE, 'rb') as file:
        model = pickle.load("pro2/flask/sustainability_model.pkl")
    print("✅ Model loaded successfully!")
    return model

# --- 2. Flask Application Setup ---
app = Flask(__name__)
# Enable CORS to allow requests from your frontend
CORS(app)

# Load the model once when the application starts
try:
    trained_model = load_model()
    # Define features based on the model's training data
    model_features = ['daily_energy_use_kwh', 'has_efficient_appliances', 'number_of_residents', 'average_heating_hours']
except FileNotFoundError as e:
    print(e)
    trained_model = None
    model_features = []
    
# --- 3. API Endpoint for Prediction ---
@app.route('/predict', methods=['POST'])
def predict():
    """
    API endpoint to receive user data, predict savings, and return a tip.
    """
    if trained_model is None:
        return jsonify({"error": "Model not loaded. Please check the server logs."}), 500

    try:
        # Get the JSON data from the request
        user_data = request.json
        
        # Validate that all required features are present
        if not all(feature in user_data for feature in model_features):
            return jsonify({"error": "Missing one or more required features"}), 400

        # Create a DataFrame from the user's data
        user_df = pd.DataFrame([user_data], columns=model_features)
        
        # Predict the potential savings using the trained model
        predicted_savings = trained_model.predict(user_df)[0]
        
        # Get the personalized tip based on the prediction
        def get_personalized_tip(predicted_savings):
            if predicted_savings > 10:
                return "You have a high potential for savings! Focus on reducing your heating time by 20% this week to see a big impact."
            elif predicted_savings > 5:
                return "Good job so far! For even greater efficiency, try using energy-efficient bulbs or smart plugs for your electronics."
            else:
                return "You're already doing great! Keep it up by finding new ways to recycle and reduce waste in your home."
        
        tip = get_personalized_tip(predicted_savings)
        
        # Return the prediction and tip as a JSON response
        return jsonify({
            "predicted_savings": round(predicted_savings, 2),
            "tip": tip,
            "message": "🌱 Prediction successful! Here is your personalized tip."
        })
        
    except Exception as e:
        # Handle potential errors gracefully
        return jsonify({"error": str(e), "message": "Oops! Something went wrong."}), 500

# Run the Flask app
if __name__ == '__main__':
    # Use host='0.0.0.0' to make the server externally visible
    app.run(debug=True, host='0.0.0.0', port=5000)
