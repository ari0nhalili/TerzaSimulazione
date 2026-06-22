"""
Funzione di previsione per il difetto critico a fine linea.

Il file carica il modello salvato da src/train_model.py e rende disponibile
la funzione PrevisioneDifettoCritico(...), utilizzata dalla WebAPI Flask.
"""

from __future__ import annotations

from pathlib import Path
from typing import Any, Dict, Optional

import joblib
import numpy as np
import pandas as pd


RootProgetto = Path(__file__).resolve().parents[1]
PercorsoModello = RootProgetto / "model" / "modello_difetto_critico.joblib"

ColonneInput = [
    "data_produzione",
    "linea_produzione",
    "turno",
    "codice_materiale",
    "eta_macchina_anni",
    "operatore_esperienza_mesi",
    "temperatura_forno_c",
    "umidita_ambiente_pct",
    "pressione_camera_kpa",
    "velocita_nastro_m_min",
    "vibrazione_motore_mm_s",
    "corrente_motore_a",
    "consumo_energia_kwh",
    "tempo_ciclo_s",
    "spessore_saldatura_mm",
    "scostamento_visione_px",
    "particelle_aria_pm10",
    "ore_da_manutenzione",
    "indice_usura_utensile_pct",
    "microfermate_24h",
    "scarti_ultime_2h_pct",
    "rilavorazioni_settimana",
    "ritardo_approvvigionamento_h",
]

ColonneCategoriche = [
    "linea_produzione",
    "turno",
    "codice_materiale",
]

ColonneNumeriche = [
    "eta_macchina_anni",
    "operatore_esperienza_mesi",
    "temperatura_forno_c",
    "umidita_ambiente_pct",
    "pressione_camera_kpa",
    "velocita_nastro_m_min",
    "vibrazione_motore_mm_s",
    "corrente_motore_a",
    "consumo_energia_kwh",
    "tempo_ciclo_s",
    "spessore_saldatura_mm",
    "scostamento_visione_px",
    "particelle_aria_pm10",
    "ore_da_manutenzione",
    "indice_usura_utensile_pct",
    "microfermate_24h",
    "scarti_ultime_2h_pct",
    "rilavorazioni_settimana",
    "ritardo_approvvigionamento_h",
]

ColonneDerivateData = [
    "mese_produzione",
    "giorno_settimana_produzione",
]

ColonneModello = ColonneCategoriche + ColonneNumeriche + ColonneDerivateData

_MODEL_CACHE: Optional[Dict[str, Any]] = None


def CaricaModello(model_path: Path = PercorsoModello) -> Dict[str, Any]:
    """Carica il modello da file joblib, usando una cache in memoria."""
    global _MODEL_CACHE

    if _MODEL_CACHE is not None:
        return _MODEL_CACHE

    if not model_path.exists():
        raise FileNotFoundError(
            f"Modello non trovato: {model_path}. "
            "Eseguire prima: python src/train_model.py"
        )

    _MODEL_CACHE = joblib.load(model_path)
    return _MODEL_CACHE


def NormalizzaCategoria(valore: Any, colonna: str, model_package: Dict[str, Any]) -> Any:
    """Normalizza una categoria usando mapping e valori ammessi salvati nel modello."""
    if valore is None or pd.isna(valore):
        return np.nan

    valore_norm = str(valore).strip().upper()
    mapping = model_package.get("mapping_categorie", {}).get(colonna, {})
    valore_norm = mapping.get(valore_norm, valore_norm)

    categorie_ammesse = set(model_package.get("categorie_ammesse", {}).get(colonna, []))
    if categorie_ammesse and valore_norm not in categorie_ammesse:
        return np.nan

    return valore_norm


def PreparaInput(dati_lotto: Dict[str, Any], model_package: Dict[str, Any]) -> pd.DataFrame:
    """Trasforma il JSON ricevuto nelle feature finali attese dalla pipeline."""
    campi_mancanti = [campo for campo in ColonneInput if campo not in dati_lotto]
    if campi_mancanti:
        raise ValueError(f"Campi mancanti: {campi_mancanti}")

    dati_preparati: Dict[str, Any] = {}

    for colonna in ColonneCategoriche:
        dati_preparati[colonna] = NormalizzaCategoria(dati_lotto[colonna], colonna, model_package)

    for colonna in ColonneNumeriche:
        dati_preparati[colonna] = pd.to_numeric(dati_lotto[colonna], errors="coerce")

    data_produzione = pd.to_datetime(dati_lotto["data_produzione"], errors="coerce")
    if pd.isna(data_produzione) or data_produzione.year != 2025:
        dati_preparati["mese_produzione"] = np.nan
        dati_preparati["giorno_settimana_produzione"] = np.nan
    else:
        dati_preparati["mese_produzione"] = data_produzione.month
        dati_preparati["giorno_settimana_produzione"] = data_produzione.dayofweek

    return pd.DataFrame([dati_preparati], columns=ColonneModello)


def PrevisioneDifettoCritico(
    data_produzione: str,
    linea_produzione: str,
    turno: str,
    codice_materiale: str,
    eta_macchina_anni: float,
    operatore_esperienza_mesi: float,
    temperatura_forno_c: float,
    umidita_ambiente_pct: float,
    pressione_camera_kpa: float,
    velocita_nastro_m_min: float,
    vibrazione_motore_mm_s: float,
    corrente_motore_a: float,
    consumo_energia_kwh: float,
    tempo_ciclo_s: float,
    spessore_saldatura_mm: float,
    scostamento_visione_px: float,
    particelle_aria_pm10: float,
    ore_da_manutenzione: float,
    indice_usura_utensile_pct: float,
    microfermate_24h: float,
    scarti_ultime_2h_pct: float,
    rilavorazioni_settimana: float,
    ritardo_approvvigionamento_h: float,
) -> Dict[str, Any]:
    """
    Restituisce previsione e probabilità di difetto critico a fine linea.

    Output:
    {
        "previsione": 0 oppure 1,
        "probabilita_difetto_critico_fine_linea": valore tra 0 e 1,
        "soglia_usata": soglia decisionale del modello
    }
    """
    dati_lotto = {
        "data_produzione": data_produzione,
        "linea_produzione": linea_produzione,
        "turno": turno,
        "codice_materiale": codice_materiale,
        "eta_macchina_anni": eta_macchina_anni,
        "operatore_esperienza_mesi": operatore_esperienza_mesi,
        "temperatura_forno_c": temperatura_forno_c,
        "umidita_ambiente_pct": umidita_ambiente_pct,
        "pressione_camera_kpa": pressione_camera_kpa,
        "velocita_nastro_m_min": velocita_nastro_m_min,
        "vibrazione_motore_mm_s": vibrazione_motore_mm_s,
        "corrente_motore_a": corrente_motore_a,
        "consumo_energia_kwh": consumo_energia_kwh,
        "tempo_ciclo_s": tempo_ciclo_s,
        "spessore_saldatura_mm": spessore_saldatura_mm,
        "scostamento_visione_px": scostamento_visione_px,
        "particelle_aria_pm10": particelle_aria_pm10,
        "ore_da_manutenzione": ore_da_manutenzione,
        "indice_usura_utensile_pct": indice_usura_utensile_pct,
        "microfermate_24h": microfermate_24h,
        "scarti_ultime_2h_pct": scarti_ultime_2h_pct,
        "rilavorazioni_settimana": rilavorazioni_settimana,
        "ritardo_approvvigionamento_h": ritardo_approvvigionamento_h,
    }

    model_package = CaricaModello()
    pipeline = model_package["pipeline"]
    threshold = model_package.get("threshold", 0.50)

    input_df = PreparaInput(dati_lotto, model_package)
    probabilita = float(pipeline.predict_proba(input_df)[0][1])
    previsione = int(probabilita >= threshold)

    return {
        "previsione": previsione,
        "probabilita_difetto_critico_fine_linea": round(probabilita, 4),
        "soglia_usata": threshold,
    }


if __name__ == "__main__":
    result = PrevisioneDifettoCritico(
        data_produzione="2025-06-12",
        linea_produzione="L4",
        turno="NOTTE",
        codice_materiale="MAT_F",
        eta_macchina_anni=8.5,
        operatore_esperienza_mesi=36,
        temperatura_forno_c=252.4,
        umidita_ambiente_pct=58.2,
        pressione_camera_kpa=99.4,
        velocita_nastro_m_min=49.8,
        vibrazione_motore_mm_s=3.4,
        corrente_motore_a=18.9,
        consumo_energia_kwh=34.7,
        tempo_ciclo_s=70.2,
        spessore_saldatura_mm=0.76,
        scostamento_visione_px=8.9,
        particelle_aria_pm10=62.5,
        ore_da_manutenzione=480,
        indice_usura_utensile_pct=68.5,
        microfermate_24h=7,
        scarti_ultime_2h_pct=18.2,
        rilavorazioni_settimana=5,
        ritardo_approvvigionamento_h=12.4,
    )
    print(result)
