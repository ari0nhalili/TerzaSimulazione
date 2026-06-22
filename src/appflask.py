"""
WebAPI Flask per la previsione di difetti critici a fine linea.

Endpoint principale:
    POST http://127.0.0.1:5000/predict
"""

from __future__ import annotations

from pathlib import Path

import pandas as pd
from flask import Flask, jsonify, request, send_from_directory
from src.predict import ColonneCategoriche, ColonneInput, ColonneNumeriche, PrevisioneDifettoCritico


RootProgetto = Path(__file__).resolve().parents[1]
WebDir = RootProgetto / "web"

app = Flask(__name__, static_folder=str(WebDir), static_url_path="")


Range_Validi = {
    "eta_macchina_anni": (0, 40),
    "operatore_esperienza_mesi": (0, 600),
    "temperatura_forno_c": (150, 350),
    "umidita_ambiente_pct": (0, 100),
    "pressione_camera_kpa": (50, 150),
    "velocita_nastro_m_min": (0, 120),
    "vibrazione_motore_mm_s": (0, 50),
    "corrente_motore_a": (0, 100),
    "consumo_energia_kwh": (0, 300),
    "tempo_ciclo_s": (0, 300),
    "spessore_saldatura_mm": (0, 5),
    "scostamento_visione_px": (0, 100),
    "particelle_aria_pm10": (0, 500),
    "ore_da_manutenzione": (0, 5000),
    "indice_usura_utensile_pct": (0, 200),
    "microfermate_24h": (0, 200),
    "scarti_ultime_2h_pct": (0, 100),
    "rilavorazioni_settimana": (0, 200),
    "ritardo_approvvigionamento_h": (0, 240),
}

CategorieAmmesse = {
    "linea_produzione": {"L1", "L2", "L3", "L4", "L5", "LINEA_1", "LINEA_2", "LINEA_3", "LINEA_4", "LINEA_5"},
    "turno": {"MATTINA", "POMERIGGIO", "NOTTE", "N"},
    "codice_materiale": {
        "MAT_A",
        "MAT_B",
        "MAT_C",
        "MAT_D",
        "MAT_E",
        "MAT_F",
        "MATERIALE_A",
        "MATERIALE_B",
        "MATERIALE_C",
        "MATERIALE_D",
        "MATERIALE_E",
        "MATERIALE_F",
    },
}


@app.after_request
def aggiungi_header_cors(response):
    response.headers["Access-Control-Allow-Origin"] = "*"
    response.headers["Access-Control-Allow-Headers"] = "Content-Type"
    response.headers["Access-Control-Allow-Methods"] = "GET, POST, OPTIONS"
    return response


@app.route("/", methods=["GET"])
def index():
    if WebDir.exists() and (WebDir / "index.html").exists():
        return send_from_directory(WebDir, "index.html")

    return jsonify(
        {
            "messaggio": "WebAPI difetto critico fine linea attiva.",
            "endpoint": "POST /predict",
            "target": "difetto_critico_fine_linea",
            "campi_richiesti": ColonneInput,
        }
    )


@app.route("/health", methods=["GET"])
def health():
    return jsonify({"status": "ok"})


@app.route("/predict", methods=["POST", "OPTIONS"])
def predict():
    if request.method == "OPTIONS":
        return jsonify({"status": "ok"})

    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({"errore": "Richiesta non valida: inviare un JSON."}), 400

    campi_mancanti = [campo for campo in ColonneInput if campo not in data]
    if campi_mancanti:
        return jsonify({"errore": "Campi mancanti.", "campi_mancanti": campi_mancanti}), 400

    data_produzione = pd.to_datetime(data.get("data_produzione"), errors="coerce")
    if pd.isna(data_produzione) or data_produzione.year != 2025:
        return jsonify(
            {
                "errore": "data_produzione non valida.",
                "dettaglio": "Inviare una data valida dell'anno 2025, ad esempio 2025-06-12.",
            }
        ), 400

    categorie_non_valide = {}
    for campo in ColonneCategoriche:
        valore = str(data[campo]).strip().upper()
        if valore not in CategorieAmmesse[campo]:
            categorie_non_valide[campo] = {
                "valore_ricevuto": data[campo],
                "valori_ammessi": sorted(CategorieAmmesse[campo]),
            }

    if categorie_non_valide:
        return jsonify(
            {
                "errore": "Una o piu categorie non sono valide.",
                "categorie_non_valide": categorie_non_valide,
            }
        ), 400

    try:
        valori_numerici = {campo: float(data[campo]) for campo in ColonneNumeriche}
    except (TypeError, ValueError):
        return jsonify({"errore": "Tutti i campi numerici devono contenere valori validi."}), 400

    valori_fuori_range = {}
    for campo, valore in valori_numerici.items():
        minimo, massimo = Range_Validi[campo]
        if valore < minimo or valore > massimo:
            valori_fuori_range[campo] = {
                "valore_ricevuto": valore,
                "range_consentito": [minimo, massimo],
            }

    if valori_fuori_range:
        return jsonify(
            {
                "errore": "Uno o piu campi numerici contengono valori fuori range.",
                "valori_fuori_range": valori_fuori_range,
            }
        ), 400

    valori = {
        "data_produzione": str(data["data_produzione"]),
        "linea_produzione": str(data["linea_produzione"]),
        "turno": str(data["turno"]),
        "codice_materiale": str(data["codice_materiale"]),
        **valori_numerici,
    }

    result = PrevisioneDifettoCritico(**valori)

    return jsonify(
        {
            "input": valori,
            "risultato": result,
        }
    )


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000, debug=False)
