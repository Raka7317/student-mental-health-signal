# Student Mental Health Signal

A web-based wellbeing check-in that uses a machine-learning model to estimate a student's wellbeing score from daily habits and stress-related responses.

The application asks users 12 questions about their routines and habits, then presents an estimated score from **0 to 10** with a simple interpretation. The score is intended as a wellbeing signal—not a medical diagnosis.

## Application Preview

![Student Mental Health Signal dashboard](assets/mental-health-signal.webp)

## Features

- **Wellbeing check-in:** Answer a set of 12 questions about personal details, phone habits, daily routine, and stress-related factors.
- **Machine-learning prediction:** Submit responses to estimate a wellbeing score on a 0–10 scale.
- **Visual score summary:** View the score, a corresponding strength label, and a short explanation.
- **Daily habit overview:** See a 24-hour ruler summarising time spent on activities such as sleep, study, screen use, and physical activity.
- **Responsive web interface:** A clean dashboard layout designed to make the check-in straightforward.

## Technology

The project is organised as a separate frontend and backend:

| Layer | Technology |
|---|---|
| Frontend | React, TypeScript, Vite |
| Backend | Python, FastAPI, Uvicorn |
| Machine learning | scikit-learn, serialized model (`Mental_Health_Model.pkl`) |
| Deployment | Render |

## Project Structure

```text
student-mental-health-signal/
├── main.py
├── requirements.txt
├── .python-version
├── Mental_Health_Model.pkl
├── package.json
├── index.html
├── src/
│   ├── main.tsx
│   ├── index.css
│   └── lib/
│       └── api.ts
└── README.md
```

The exact frontend source layout may contain additional components and files.

## Run Locally

### 1. Clone the repository

```bash
git clone https://github.com/Raka7317/student-mental-health-signal.git
cd student-mental-health-signal
```

### 2. Start the backend

From the project root, create and activate a Python virtual environment.

**Windows PowerShell:**

```powershell
python -m venv venv
.\venv\Scripts\Activate.ps1
```

Install the Python dependencies:

```bash
pip install -r requirements.txt
```

Start the FastAPI server:

```bash
uvicorn main:app --reload
```

The backend will normally be available at:

```text
http://127.0.0.1:8000
```

You can open the FastAPI interactive API documentation at:

```text
http://127.0.0.1:8000/docs
```

### 3. Start the frontend

Open a second terminal in the project directory and install the Node.js dependencies:

```bash
npm install
```

Start the Vite development server:

```bash
npm run dev
```

Open the local URL printed by Vite in your terminal (commonly `http://localhost:5173`).

### 4. Configure the API URL

The frontend API configuration is in:

```text
src/lib/api.ts
```

For local development, configure it to use your local FastAPI server (`http://127.0.0.1:8000`). For a deployed frontend, configure it to use the deployed backend URL.

## Live Deployment

The backend is deployed on Render:

- **Backend:** https://student-mental-health-signal.onrender.com

The frontend is deployed separately as a Render Static Site. Use the frontend's own Render URL once the Static Site deployment is live.

### Render backend settings

| Setting | Value |
|---|---|
| Build command | `pip install -r requirements.txt` |
| Start command | `uvicorn main:app --host 0.0.0.0 --port $PORT` |

The repository pins the Python and scikit-learn versions used by the saved model to help maintain compatibility when loading the model.

### Render frontend settings

| Setting | Value |
|---|---|
| Build command | `npm install && npm run build` |
| Publish directory | `dist` |
| Root directory | Leave blank when the frontend is in the repository root |

Make sure `src/lib/api.ts` points to the live backend URL before deploying the frontend.

## How It Works

1. The user completes the wellbeing questionnaire.
2. The frontend sends the responses to the FastAPI backend.
3. The backend prepares the submitted features and uses the saved machine-learning model to generate an estimate.
4. The frontend displays the resulting score and its accompanying summary.

## Important Disclaimer

This application is an educational and informational project. Its score is a model-generated estimate based on questionnaire responses. **It is not a clinical assessment, mental-health diagnosis, or substitute for advice from a qualified healthcare professional.** Do not use the result on its own to make medical or treatment decisions.

## Repository

[GitHub – Raka7317/student-mental-health-signal](https://github.com/Raka7317/student-mental-health-signal)