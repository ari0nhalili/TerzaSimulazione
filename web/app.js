const categoryOptions = {
    linea_produzione: ["L1", "L2", "L3", "L4", "L5"],
    turno: ["MATTINA", "POMERIGGIO", "NOTTE"],
    codice_materiale: ["MAT_A", "MAT_B", "MAT_C", "MAT_D", "MAT_E", "MAT_F"],
};

const sections = [
    {
        title: "Identita lotto",
        note: "data, linea, turno e materiale",
        fields: [
            { name: "data_produzione", label: "Data produzione", type: "date", min: "2025-01-01", max: "2025-12-31" },
            { name: "linea_produzione", label: "Linea produzione", type: "select" },
            { name: "turno", label: "Turno", type: "select" },
            { name: "codice_materiale", label: "Codice materiale", type: "select" },
        ],
    },
    {
        title: "Macchina e ambiente",
        note: "condizioni operative primarie",
        fields: [
            { name: "eta_macchina_anni", label: "Eta macchina", min: 0, max: 40, step: 0.1, unit: "anni" },
            { name: "operatore_esperienza_mesi", label: "Esperienza operatore", min: 0, max: 600, step: 1, unit: "mesi" },
            { name: "temperatura_forno_c", label: "Temperatura forno", min: 150, max: 350, step: 0.1, unit: "C" },
            { name: "umidita_ambiente_pct", label: "Umidita ambiente", min: 0, max: 100, step: 0.1, unit: "%" },
            { name: "pressione_camera_kpa", label: "Pressione camera", min: 50, max: 150, step: 0.1, unit: "kPa" },
        ],
    },
    {
        title: "Processo macchina",
        note: "nastro, motore, energia e ciclo",
        fields: [
            { name: "velocita_nastro_m_min", label: "Velocita nastro", min: 0, max: 120, step: 0.1, unit: "m/min" },
            { name: "vibrazione_motore_mm_s", label: "Vibrazione motore", min: 0, max: 50, step: 0.01, unit: "mm/s" },
            { name: "corrente_motore_a", label: "Corrente motore", min: 0, max: 100, step: 0.1, unit: "A" },
            { name: "consumo_energia_kwh", label: "Consumo energia", min: 0, max: 300, step: 0.1, unit: "kWh" },
            { name: "tempo_ciclo_s", label: "Tempo ciclo", min: 0, max: 300, step: 0.1, unit: "s" },
        ],
    },
    {
        title: "Qualita e manutenzione",
        note: "visione, saldatura, usura e scarti",
        fields: [
            { name: "spessore_saldatura_mm", label: "Spessore saldatura", min: 0, max: 5, step: 0.01, unit: "mm" },
            { name: "scostamento_visione_px", label: "Scostamento visione", min: 0, max: 100, step: 0.1, unit: "px" },
            { name: "particelle_aria_pm10", label: "Particelle PM10", min: 0, max: 500, step: 0.1, unit: "PM10" },
            { name: "ore_da_manutenzione", label: "Ore da manutenzione", min: 0, max: 5000, step: 1, unit: "h" },
            { name: "indice_usura_utensile_pct", label: "Usura utensile", min: 0, max: 200, step: 0.1, unit: "%" },
            { name: "microfermate_24h", label: "Microfermate 24h", min: 0, max: 200, step: 1, unit: "n" },
            { name: "scarti_ultime_2h_pct", label: "Scarti ultime 2h", min: 0, max: 100, step: 0.1, unit: "%" },
            { name: "rilavorazioni_settimana", label: "Rilavorazioni settimana", min: 0, max: 200, step: 1, unit: "n" },
            { name: "ritardo_approvvigionamento_h", label: "Ritardo approvv.", min: 0, max: 240, step: 0.1, unit: "h" },
        ],
    },
];

const riskPreset = {
    data_produzione: "2025-06-12",
    linea_produzione: "L4",
    turno: "NOTTE",
    codice_materiale: "MAT_F",
    eta_macchina_anni: 8.5,
    operatore_esperienza_mesi: 36,
    temperatura_forno_c: 252.4,
    umidita_ambiente_pct: 58.2,
    pressione_camera_kpa: 99.4,
    velocita_nastro_m_min: 49.8,
    vibrazione_motore_mm_s: 3.4,
    corrente_motore_a: 18.9,
    consumo_energia_kwh: 34.7,
    tempo_ciclo_s: 70.2,
    spessore_saldatura_mm: 0.76,
    scostamento_visione_px: 8.9,
    particelle_aria_pm10: 62.5,
    ore_da_manutenzione: 480,
    indice_usura_utensile_pct: 68.5,
    microfermate_24h: 7,
    scarti_ultime_2h_pct: 18.2,
    rilavorazioni_settimana: 5,
    ritardo_approvvigionamento_h: 12.4,
};

const stablePreset = {
    data_produzione: "2025-03-18",
    linea_produzione: "L1",
    turno: "MATTINA",
    codice_materiale: "MAT_A",
    eta_macchina_anni: 3.2,
    operatore_esperienza_mesi: 84,
    temperatura_forno_c: 242.1,
    umidita_ambiente_pct: 42.8,
    pressione_camera_kpa: 102.2,
    velocita_nastro_m_min: 38.4,
    vibrazione_motore_mm_s: 1.9,
    corrente_motore_a: 16.4,
    consumo_energia_kwh: 29.2,
    tempo_ciclo_s: 78.5,
    spessore_saldatura_mm: 0.86,
    scostamento_visione_px: 3.1,
    particelle_aria_pm10: 24.5,
    ore_da_manutenzione: 96,
    indice_usura_utensile_pct: 22.4,
    microfermate_24h: 1,
    scarti_ultime_2h_pct: 2.8,
    rilavorazioni_settimana: 1,
    ritardo_approvvigionamento_h: 1.2,
};

const invalidPreset = {
    ...riskPreset,
    data_produzione: "2025-13-40",
    umidita_ambiente_pct: 180,
};

const fieldDefinitions = new Map(sections.flatMap((section) => section.fields.map((field) => [field.name, field])));
const apiBaseUrl = "";

const formSections = document.querySelector("#formSections");
const form = document.querySelector("#predictForm");
const validationBox = document.querySelector("#validationBox");
const submitButton = document.querySelector("#submitButton");
const apiStatus = document.querySelector("#apiStatus");
const probabilityValue = document.querySelector("#probabilityValue");
const predictionValue = document.querySelector("#predictionValue");
const actionValue = document.querySelector("#actionValue");
const thresholdValue = document.querySelector("#thresholdValue");
const decisionValue = document.querySelector("#decisionValue");
const resultBadge = document.querySelector("#resultBadge");
const scoreRing = document.querySelector(".score-ring");
const jsonOutput = document.querySelector("#jsonOutput");
const toast = document.querySelector("#toast");

let latestPayload = null;

function renderField(field) {
    const unit = field.unit ? `<span>${field.unit}</span>` : "";

    if (field.type === "select") {
        const options = categoryOptions[field.name].map((option) => `<option value="${option}">${option}</option>`).join("");
        return `
            <div class="field" data-field="${field.name}">
                <label for="${field.name}">${field.label}${unit}</label>
                <select id="${field.name}" name="${field.name}">
                    <option value="">Seleziona</option>
                    ${options}
                </select>
                <small>Campo obbligatorio</small>
            </div>
        `;
    }

    if (field.type === "date") {
        return `
            <div class="field" data-field="${field.name}">
                <label for="${field.name}">${field.label}<span>2025</span></label>
                <input id="${field.name}" name="${field.name}" type="date" min="${field.min}" max="${field.max}">
                <small>Data valida nell'anno 2025</small>
            </div>
        `;
    }

    return `
        <div class="field" data-field="${field.name}">
            <label for="${field.name}">${field.label}${unit}</label>
            <input id="${field.name}" name="${field.name}" type="number" min="${field.min}" max="${field.max}" step="${field.step}" inputmode="decimal">
            <small>Range ${field.min} - ${field.max}</small>
        </div>
    `;
}

function renderForm() {
    formSections.innerHTML = sections.map((section, index) => `
        <section class="form-section">
            <div class="form-section-head">
                <span class="section-index">${index + 1}</span>
                <div>
                    <h3>${section.title}</h3>
                    <p>${section.note}</p>
                </div>
            </div>
            <div class="field-grid">
                ${section.fields.map(renderField).join("")}
            </div>
        </section>
    `).join("");

    document.querySelectorAll("input, select").forEach((control) => {
        control.addEventListener("input", validateForm);
        control.addEventListener("change", validateForm);
    });
}

function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => toast.classList.remove("show"), 2600);
}

function setValidation(type, message) {
    validationBox.classList.remove("ok", "error");
    if (type) {
        validationBox.classList.add(type);
    }
    validationBox.textContent = message;
}

function markField(name, valid, message) {
    const wrapper = document.querySelector(`[data-field="${name}"]`);
    if (!wrapper) {
        return;
    }

    wrapper.classList.toggle("invalid", !valid);
    wrapper.querySelector("small").textContent = message;
}

function getPayload() {
    const payload = {};
    const errors = [];

    for (const [name, field] of fieldDefinitions.entries()) {
        const control = document.querySelector(`#${name}`);
        const rawValue = control.value.trim();

        if (field.type === "select") {
            if (!rawValue) {
                errors.push(`${field.label}: selezione obbligatoria`);
                markField(name, false, "Seleziona un valore");
                continue;
            }
            payload[name] = rawValue;
            markField(name, true, "Categoria valida");
            continue;
        }

        if (field.type === "date") {
            const date = new Date(`${rawValue}T00:00:00`);
            if (!rawValue || Number.isNaN(date.getTime()) || date.getFullYear() !== 2025) {
                errors.push(`${field.label}: data non valida`);
                markField(name, false, "Usa una data valida del 2025");
                continue;
            }
            payload[name] = rawValue;
            markField(name, true, "Data valida");
            continue;
        }

        const value = Number(rawValue);
        if (rawValue === "" || !Number.isFinite(value)) {
            errors.push(`${field.label}: numero obbligatorio`);
            markField(name, false, "Inserisci un numero");
            continue;
        }

        if (value < field.min || value > field.max) {
            errors.push(`${field.label}: fuori range`);
            markField(name, false, `Fuori range: ${field.min} - ${field.max}`);
            continue;
        }

        payload[name] = value;
        markField(name, true, `Range ${field.min} - ${field.max}`);
    }

    latestPayload = payload;
    return { payload, errors };
}

function validateForm() {
    const { errors } = getPayload();
    if (errors.length === 0) {
        setValidation("ok", "Input coerenti. Puoi inviare la richiesta alla WebAPI.");
        return true;
    }

    setValidation("error", `${errors.length} problema/i rilevati. Controlla i campi evidenziati.`);
    return false;
}

function fillPreset(preset, message) {
    for (const [name, value] of Object.entries(preset)) {
        const control = document.querySelector(`#${name}`);
        if (control) {
            control.value = value;
        }
    }
    validateForm();
    resetResult();
    showToast(message);
}

function resetResult() {
    scoreRing.style.setProperty("--score", 0);
    probabilityValue.textContent = "--";
    predictionValue.textContent = "Nessuna analisi";
    actionValue.textContent = "Invia i dati del lotto per ottenere la valutazione del rischio.";
    thresholdValue.textContent = "--";
    decisionValue.textContent = "--";
    resultBadge.textContent = "standby";
    resultBadge.classList.remove("ok", "risk");
    jsonOutput.textContent = "La risposta JSON comparira qui.";
}

function renderResult(body) {
    const result = body.risultato;
    const probability = result.probabilita_difetto_critico_fine_linea;
    const percent = Math.round(probability * 100);
    const isRisk = result.previsione === 1;

    scoreRing.style.setProperty("--score", percent);
    probabilityValue.textContent = `${percent}%`;
    predictionValue.textContent = isRisk ? "Difetto critico previsto" : "Nessun difetto critico previsto";
    actionValue.textContent = isRisk
        ? "Bloccare il lotto per controllo qualita e verifica parametri di linea."
        : "Proseguire con monitoraggio standard e registrazione del lotto.";
    thresholdValue.textContent = result.soglia_usata;
    decisionValue.textContent = isRisk ? "Intervento qualita" : "Lotto conforme";
    resultBadge.textContent = isRisk ? "rischio" : "conforme";
    resultBadge.classList.toggle("risk", isRisk);
    resultBadge.classList.toggle("ok", !isRisk);
    jsonOutput.textContent = JSON.stringify(body, null, 4);
}

async function submitPrediction(event) {
    event.preventDefault();
    const { payload, errors } = getPayload();

    if (errors.length > 0) {
        setValidation("error", `${errors.length} problema/i rilevati. Correggi i campi prima dell'invio.`);
        showToast("Richiesta bloccata dalla validazione client.");
        return;
    }

    submitButton.disabled = true;
    submitButton.innerHTML = "<span></span>Analisi in corso";

    try {
        const response = await fetch(`${apiBaseUrl}/predict`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
        });

        const body = await response.json();

        if (!response.ok) {
            setValidation("error", body.errore || "La WebAPI ha rifiutato la richiesta.");
            jsonOutput.textContent = JSON.stringify(body, null, 4);
            showToast("Errore restituito dalla WebAPI.");
            return;
        }

        setValidation("ok", "Predizione completata correttamente.");
        renderResult(body);
        showToast("Analisi lotto completata.");
    } catch (error) {
        setValidation("error", "WebAPI non raggiungibile. Avvia Flask con python src/appflask.py.");
        jsonOutput.textContent = String(error);
        showToast("Connessione API fallita.");
    } finally {
        submitButton.disabled = false;
        submitButton.innerHTML = "<span></span>Analizza difetto";
    }
}

async function checkApi() {
    try {
        const response = await fetch(`${apiBaseUrl}/health`);
        apiStatus.textContent = response.ok ? "online" : "warning";
        apiStatus.style.color = response.ok ? "var(--mint)" : "var(--amber)";
    } catch {
        apiStatus.textContent = "offline";
        apiStatus.style.color = "var(--red)";
    }
}

async function copyJson() {
    const { payload, errors } = getPayload();
    if (errors.length > 0) {
        showToast("Correggi i campi prima di copiare il JSON.");
        return;
    }

    const text = JSON.stringify(payload, null, 4);
    try {
        await navigator.clipboard.writeText(text);
        showToast("JSON copiato negli appunti.");
    } catch {
        jsonOutput.textContent = text;
        showToast("JSON mostrato nel pannello response.");
    }
}

function showPayload() {
    const { payload, errors } = getPayload();
    if (errors.length > 0) {
        jsonOutput.textContent = JSON.stringify({ errori_validazione: errors }, null, 4);
        return;
    }
    jsonOutput.textContent = JSON.stringify(payload, null, 4);
}

document.querySelector("#stablePreset").addEventListener("click", () => fillPreset(stablePreset, "Preset lotto stabile caricato."));
document.querySelector("#riskPreset").addEventListener("click", () => fillPreset(riskPreset, "Preset lotto critico caricato."));
document.querySelector("#invalidPreset").addEventListener("click", () => fillPreset(invalidPreset, "Preset errore caricato."));
document.querySelector("#resetForm").addEventListener("click", () => {
    form.reset();
    document.querySelectorAll(".field").forEach((field) => field.classList.remove("invalid"));
    setValidation(null, "Carica un preset o compila tutti i campi richiesti.");
    resetResult();
    showToast("Form azzerato.");
});
document.querySelector("#copyJson").addEventListener("click", copyJson);
document.querySelector("#showPayload").addEventListener("click", showPayload);
form.addEventListener("submit", submitPrediction);

renderForm();
fillPreset(riskPreset, "Preset iniziale caricato.");
checkApi();
