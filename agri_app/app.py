from flask import Flask, jsonify, render_template, request
import pandas as pd
import joblib
from flask_cors import CORS

# =============================
# Flask app
# =============================
app = Flask(__name__)
CORS(app)



WEATHER_API_KEY = "f0da228e6f24c8ba72eb5757087b1e38"


# =============================
# Load saved objects
# =============================
model = joblib.load("agri_model.pkl")
encoders = joblib.load("encoders.pkl")
df = joblib.load("df.pkl")

# =============================
# 52 CROPS RULE TABLES
# =============================
CROP_WATER_MM = {
    "rice":60,"wheat":40,"maize":35,"barley":35,
    "jowar":30,"bajra":25,"ragi":30,"small millets":25,
    "gram":25,"arhar/tur":30,"moong(green gram)":25,
    "urad":25,"masoor":25,"horse-gram":20,
    "cowpea(lobia)":25,"peas & beans (pulses)":30,
    "khesari":20,"moth":20,
    "mustard":25,"rapeseed &mustard":25,
    "groundnut":35,"sunflower":30,"sesamum":20,
    "linseed":25,"safflower":25,"soyabean":35,
    "castor seed":30,"niger seed":20,
    "sugarcane":65,"cotton(lint)":50,"jute":45,
    "mesta":45,"tobacco":40,"sannhamp":30,"guar seed":25,
    "potato":45,"onion":40,"garlic":35,
    "sweet potato":35,"tapioca":30,"coriander":25,
    "banana":70,"coconut":50,"arecanut":45,
    "cashewnut":40,"black pepper":35
}

CROP_NPK = {
    "rice":(120,60,40),"wheat":(120,60,40),"maize":(150,75,40),
    "barley":(80,40,40),"jowar":(80,40,40),"bajra":(60,30,30),
    "ragi":(60,30,30),"small millets":(40,20,20),
    "gram":(20,40,20),"arhar/tur":(20,50,20),
    "moong(green gram)":(20,40,20),"urad":(20,40,20),
    "masoor":(20,40,20),"horse-gram":(20,30,20),
    "cowpea(lobia)":(20,40,20),"peas & beans (pulses)":(30,50,30),
    "khesari":(20,40,20),"moth":(20,30,20),
    "mustard":(80,40,40),"rapeseed &mustard":(80,40,40),
    "groundnut":(20,40,40),"sunflower":(60,40,40),
    "sesamum":(40,20,20),"linseed":(60,30,30),
    "safflower":(40,30,20),"soyabean":(30,60,40),
    "castor seed":(40,40,20),"niger seed":(20,20,20),
    "sugarcane":(250,100,120),"cotton(lint)":(100,50,50),
    "jute":(80,40,40),"mesta":(60,40,40),
    "tobacco":(100,50,50),"sannhamp":(20,40,20),"guar seed":(20,30,20),
    "potato":(180,100,100),"onion":(100,50,50),
    "garlic":(100,50,50),"sweet potato":(60,40,40),
    "tapioca":(60,40,40),"coriander":(40,20,20),
    "banana":(200,60,200),"coconut":(500,320,120),
    "arecanut":(100,40,140),"cashewnut":(70,40,60),
    "black pepper":(100,40,140)
}

# =============================
# ML + Recommendation function
# =============================
def smart_agri_predict(ui):

    # encode inputs
    s = encoders["state"].transform([ui["State"].lower()])[0]
    d = encoders["district"].transform([ui["District"].lower()])[0]
    se = encoders["season"].transform([ui["Season"].lower()])[0]

    subset = df[(df.state==s) & (df.district==d) & (df.season==se)]
    if subset.empty:
        return None

    rows = []

    for crop_code in subset.crop.unique():
        cdf = subset[subset.crop == crop_code]

        X = pd.DataFrame([{
            "state": s,
            "district": d,
            "season": se,
            "crop": crop_code,
            "soil_type": int(cdf.soil_type.mode()[0]),
            "area": ui["Area"],
            "rainfall": ui["Rainfall"],
            "temperature": cdf.temperature.mean(),
            "humidity": cdf.humidity.mean(),
            "wind_speed": cdf.wind_speed.mean(),
            "n": cdf.n.mean(),
            "p": cdf.p.mean(),
            "k": cdf.k.mean()
        }])

        y = model.predict(X)[0]
        crop = encoders["crop"].inverse_transform([crop_code])[0]

        rows.append({
            "Crop": crop,
            "Yield": round(y,2),
            "Production": round(y * ui["Area"],2),
            "Irrigation_mm/week": max(CROP_WATER_MM.get(crop,35) - ui["Rainfall"], 0),
            "Fertilizer_NPK": "-".join(map(str, CROP_NPK.get(crop,(50,25,25))))
        })

    return pd.DataFrame(rows).sort_values("Production", ascending=False)

# =============================
# ROUTE
# =============================
# @app.route("/", methods=["GET","POST"])
# def index():
#     result = None

#     if request.method == "POST":
#         ui = {
#             "State": request.form["state"],
#             "District": request.form["district"],
#             "Season": request.form["season"],
#             "Area": float(request.form["area"]),
#             "Rainfall": float(request.form["rainfall"])
#         }

#         df_out = smart_agri_predict(ui)

#         if df_out is not None and not df_out.empty:
#             best = df_out.iloc[0]
#             result = {
#                 "location": f"{ui['District']}, {ui['State']}",
#                 "Crop": best["Crop"],
#                 "Yield": best["Yield"],
#                 "Production": best["Production"],
#                 "Irrigation": best["Irrigation_mm/week"],
#                 "NPK": best["Fertilizer_NPK"]
#             }

#     return render_template("index.html", result=result)

# @app.route("/api/predict", methods=["POST"])
# def predict():
#     data = request.json

#     if not data:
#         return jsonify({"error": "No data received"}), 400

#     ui = {
#         "State": data["state"].lower(),
#         "District": data["district"].lower(),
#         "Season": data["season"].lower(),
#         "Area": float(data["area"]),
#         "Rainfall": float(data["rainfall"])
#     }

#     df_out = smart_agri_predict(ui)

#     if df_out is None or df_out.empty:
#         return jsonify({"error": "No data found"}), 400

#     best = df_out.iloc[0]

#     return jsonify({
#         "crop": best["Crop"],
#         "yield": best["Yield"],
#         "production": best["Production"],
#         "irrigation": best["Irrigation_mm/week"],
#         "fertilizer": best["Fertilizer_NPK"]
#     })

@app.route("/api/predict", methods=["POST", "OPTIONS"])
def predict():

    if request.method == "OPTIONS":
        return jsonify({"status": "ok"}), 200

    data = request.json

    if not data:
        return jsonify({"error": "No data received"}), 400

    ui = {
        "State": data["state"].lower(),
        "District": data["district"].lower(),
        "Season": data["season"].lower(),
        "Area": float(data["area"]),
        "Rainfall": float(data["rainfall"])
    }

    df_out = smart_agri_predict(ui)

    if df_out is None or df_out.empty:
        
        return jsonify({"error": "No data found"}), 2000

    best = df_out.iloc[0]

    return jsonify({
        "crop": best["Crop"],
        "yield": best["Yield"],
        "production": best["Production"],
        "irrigation": best["Irrigation_mm/week"],
        "fertilizer": best["Fertilizer_NPK"]
    })

# =============================
# RUN
# =============================
if __name__ == "__main__":
    app.run(debug=True)


