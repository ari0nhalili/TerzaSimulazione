# Terza Simulazione - WebApp Predizione Difetto Critico

## Descrizione del progetto

Questo progetto è una WebApp sviluppata in Python con Flask che permette di prevedere la presenza di un possibile difetto critico in un processo produttivo.

L’applicativo utilizza un modello di Machine Learning già addestrato, salvato in formato `.joblib`, e mette a disposizione una semplice interfaccia web da cui l’utente può inserire i dati relativi alla produzione. Una volta compilato il form, la WebApp invia i dati al backend Flask, che elabora la richiesta e restituisce la previsione del modello.

Il progetto è pensato per essere deployato come WebApp su Azure App Service.

---

## Obiettivo dell’applicazione

L’obiettivo principale dell’applicazione è fornire una simulazione pratica di un sistema predittivo in ambito industriale.

La WebApp consente di:

* inserire dati relativi a una produzione;
* inviare i dati a un backend Flask;
* elaborare i dati tramite un modello di Machine Learning;
* ottenere una previsione sulla possibile presenza di un difetto critico;
* visualizzare il risultato direttamente dall’interfaccia web.

---

## Struttura del progetto

La struttura consigliata del progetto è la seguente:

```text
TerzaSimulazione-WebDeploy/
│
├── src/
│   ├── __init__.py
│   ├── appflask.py
│   └── predict.py
│
├── web/
│   ├── index.html
│   ├── app.js
│   └── styles.css
│
├── model/
│   └── modello_difetto_critico.joblib
│
├── requirements.txt
├── .gitignore
└── README.md
```

---

## Descrizione delle cartelle principali

### `src/`

Contiene il codice Python del backend Flask e la logica di predizione.

File principali:

```text
appflask.py
```

Contiene la WebAPI Flask, gli endpoint principali e la gestione delle richieste provenienti dal frontend.

```text
predict.py
```

Contiene la classe e le funzioni utilizzate per caricare il modello di Machine Learning ed effettuare la previsione.

```text
__init__.py
```

Rende la cartella `src` un package Python importabile correttamente.

---

### `web/`

Contiene il frontend statico della WebApp.

File principali:

```text
index.html
```

Contiene la struttura della pagina web.

```text
app.js
```

Gestisce la logica lato client, la raccolta dei dati dal form e le chiamate agli endpoint Flask.

```text
styles.css
```

Contiene lo stile grafico dell’interfaccia web.

---

### `model/`

Contiene il modello di Machine Learning già addestrato.

File principale:

```text
modello_difetto_critico.joblib
```

È il modello utilizzato dal backend Flask per effettuare la previsione.

---

## Tecnologie utilizzate

Il progetto utilizza le seguenti tecnologie:

* Python
* Flask
* Pandas
* NumPy
* Scikit-learn
* Joblib
* Gunicorn
* HTML
* CSS
* JavaScript
* Azure App Service

---

## Requisiti

Per eseguire il progetto in locale è necessario avere installato:

* Python 3.10 o superiore
* pip
* ambiente virtuale Python consigliato
* browser web

---

## Installazione in locale

Clonare il repository o aprire la cartella del progetto.

Creare un ambiente virtuale:

```bash
python -m venv .venv
```

Attivare l’ambiente virtuale.

Su Windows:

```bash
.venv\Scripts\activate
```

Su Linux o macOS:

```bash
source .venv/bin/activate
```

Installare le dipendenze:

```bash
pip install -r requirements.txt
```

---

## Avvio dell’applicazione in locale

Per avviare la WebApp in locale:

```bash
python src/appflask.py
```

Una volta avviata, aprire il browser e andare all’indirizzo:

```text
http://127.0.0.1:8000
```

Se l’applicazione viene avviata su un’altra porta, controllare il messaggio mostrato nel terminale.

---

## Endpoint disponibili

### Homepage

```text
GET /
```

Mostra l’interfaccia web principale dell’applicazione.

---

### Health Check

```text
GET /health
```

Endpoint utilizzato per verificare che il backend sia attivo.

Risposta attesa:

```json
{
  "status": "ok"
}
```

---

### Predizione

```text
POST /predict
```

Endpoint utilizzato per inviare i dati al modello e ricevere una previsione.

Esempio di richiesta:

```json
{
  "data_produzione": "2025-06-12",
  "linea_produzione": "L4",
  "turno": "Notte",
  "operatore": "OP_01",
  "codice_prodotto": "P001",
  "quantita_prodotta": 1200,
  "tempo_ciclo_medio": 4.8,
  "temperatura_macchina": 72.5,
  "pressione_macchina": 5.4,
  "umidita_ambiente": 48.2,
  "consumo_energia": 350.7,
  "numero_fermi_macchina": 2,
  "durata_fermi_minuti": 15,
  "pezzi_scartati": 8,
  "manutenzione_recente": "No",
  "fornitore_materiale": "Fornitore_A"
}
```

Esempio di risposta:

```json
{
  "previsione": 1,
  "probabilita_difetto_critico": 0.7616,
  "soglia": 0.5
}
```

---

## File `requirements.txt`

Il file `requirements.txt` deve contenere le librerie necessarie all’esecuzione del progetto:

```txt
Flask==3.0.3
gunicorn==22.0.0
pandas==2.2.2
numpy==1.26.4
scikit-learn==1.5.1
joblib==1.4.2
```

---

## Avvio in produzione con Gunicorn

In ambiente di produzione non è consigliato usare il server di sviluppo integrato di Flask.

Per il deploy su Azure App Service è consigliato utilizzare Gunicorn.

Comando di startup:

```bash
gunicorn --bind=0.0.0.0:8000 src.appflask:app
```

Questo comando indica a Gunicorn di:

* avviare il server sulla porta `8000`;
* importare il file `src/appflask.py`;
* utilizzare l’oggetto Flask chiamato `app`.

---

## Deploy su Azure App Service

La WebApp è pensata per essere deployata su:

```text
Azure App Service
```

Configurazione consigliata per una prova gratuita:

```text
Sistema operativo: Linux
Runtime: Python
Piano: F1 Free
Startup Command: gunicorn --bind=0.0.0.0:8000 src.appflask:app
```

Per mantenere il deploy gratuito, non creare servizi aggiuntivi come:

* database Azure SQL;
* PostgreSQL;
* Storage Account;
* Container Registry;
* Virtual Machine;
* Kubernetes;
* piano App Service Basic, Standard o Premium;
* dominio personalizzato;
* certificati a pagamento.

---

## Flusso di deploy consigliato

Il flusso consigliato è:

```text
Codice locale
↓
Repository GitHub
↓
Azure App Service Free F1
↓
WebApp online
```

Passaggi principali:

1. Preparare la struttura pulita del progetto.
2. Verificare che l’app funzioni in locale.
3. Creare un repository GitHub.
4. Caricare il progetto su GitHub.
5. Creare una WebApp su Azure App Service.
6. Selezionare il piano gratuito F1.
7. Collegare il repository GitHub.
8. Impostare il comando di startup.
9. Eseguire il deploy.
10. Testare gli endpoint online.

---

## File e cartelle da non caricare

Nel repository destinato al deploy non devono essere caricati file temporanei, cartelle generate automaticamente o file non necessari.

Esempi:

```text
.vs/
bin/
obj/
__pycache__/
*.pyc
.venv/
venv/
.env
data/
*.csv
```

Il progetto `.NET MAUI` non deve essere incluso nel deploy della WebApp.

---

## Note sulla sicurezza

Prima di un eventuale deploy in produzione reale, è importante verificare che:

* non siano presenti password nel codice;
* non siano presenti API key nel repository;
* eventuali variabili sensibili siano gestite tramite variabili d’ambiente;
* il debug Flask sia disattivato;
* l’applicazione utilizzi HTTPS;
* il modello venga caricato da un percorso stabile;
* siano presenti log e controlli sugli errori.

---

## Stato del progetto

Versione attuale:

```text
WebApp Flask per predizione difetto critico
```

Componenti inclusi:

* backend Flask;
* frontend HTML/CSS/JavaScript;
* modello Machine Learning `.joblib`;
* endpoint `/health`;
* endpoint `/predict`.

Componenti esclusi dal deploy:

* applicazione `.NET MAUI`;
* dataset CSV di training;
* cartelle `bin` e `obj`;
* file temporanei di Visual Studio;
* ambienti virtuali Python.

---

## Autore

Progetto sviluppato da Arion Halili.

---

## Licenza

Questo progetto è stato sviluppato a scopo didattico e dimostrativo.
