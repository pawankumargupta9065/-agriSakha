from flask import Flask, request, jsonify
from disease_data import DISEASE_DATA

from flask_cors import CORS
import tensorflow as tf
import numpy as np
from PIL import Image

app = Flask(__name__)
CORS(app)

# ================== LOAD MODEL ==================
model = tf.keras.models.load_model("plant_disease_cnn.h5")

# ================== CLASS NAMES ==================
CLASS_NAMES = [
    "Apple___Apple_scab",
    "Apple___Black_rot",
    "Apple___Cedar_apple_rust",
    "Apple___healthy",
    "Blueberry___healthy",
    "Cherry_(including_sour)___Powdery_mildew",
    "Cherry_(including_sour)___healthy",
    "Corn_(maize)___Cercospora_leaf_spot Gray_leaf_spot",
    "Corn_(maize)___Common_rust_",
    "Corn_(maize)___Northern_Leaf_Blight",
    "Corn_(maize)___healthy",
    "Grape___Black_rot",
    "Grape___Esca_(Black_Measles)",
    "Grape___Leaf_blight_(Isariopsis_Leaf_Spot)",
    "Grape___healthy",
    "Orange___Haunglongbing_(Citrus_greening)",
    "Peach___Bacterial_spot",
    "Peach___healthy",
    "Pepper,_bell___Bacterial_spot",
    "Pepper,_bell___healthy",
    "Potato___Early_blight",
    "Potato___Late_blight",
    "Potato___healthy",
    "Raspberry___healthy",
    "Soybean___healthy",
    "Squash___Powdery_mildew",
    "Strawberry___Leaf_scorch",
    "Strawberry___healthy",
    "Tomato___Bacterial_spot",
    "Tomato___Early_blight",
    "Tomato___Late_blight",
    "Tomato___Leaf_Mold",
    "Tomato___Septoria_leaf_spot",
    "Tomato___Spider_mites Two-spotted_spider_mite",
    "Tomato___Target_Spot",
    "Tomato___Tomato_Yellow_Leaf_Curl_Virus",
    "Tomato___Tomato_mosaic_virus",
    "Tomato___healthy"
]

# ================== ROUTES ==================
@app.route("/")
def home():
    return "Backend is running OK"

@app.route("/analyze", methods=["POST"])
def analyze():
    img = Image.open(request.files["image"]).convert("RGB")
    img = img.resize((150, 150))

    arr = np.array(img) / 255.0
    arr = np.expand_dims(arr, axis=0)

    pred = model.predict(arr)
    cls = int(np.argmax(pred))
    disease = CLASS_NAMES[cls]
    # disease = CLASS_NAMES[cls]

    matched_data = None
    for item in DISEASE_DATA:
        if item["Disease Name"] == disease:
            matched_data = item
            break

    if matched_data is None:
        matched_data = {
            "Disease Name": disease,
            "message": "No data found"
        }

    return jsonify({
        "class": cls,
        "disease": disease,
         "details": matched_data
    })

# ================== RUN ==================
app.run(host="0.0.0.0", port=5000, debug=True)
