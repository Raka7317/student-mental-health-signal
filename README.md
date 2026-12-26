# Mental Health Signal: Student Wellness Predictor

An end-to-end machine learning project that predicts a student's **mental health score (0–10)** from social media usage, sleep, study habits, physical activity, and stress level.

The project covers the full workflow: exploratory analysis and model training in a notebook, a validated **FastAPI** prediction service deployed on **Render**, and a custom web frontend that communicates with the API.

> **Disclaimer:** This is a learning and portfolio project built on survey data. It is **not** a medical or diagnostic tool and should not be used to make decisions about anyone's health.

---

## Live Demo

| Component | Link |
|---|---|
| **Frontend application** | [Open Student Mental Health Signal](https://student-mental-health-fronend.onrender.com) |
| **Backend API** | [Open Backend API](https://student-mental-health-signal-backend.onrender.com) |
| **Interactive API documentation** | [Open Swagger UI](https://student-mental-health-signal-backend.onrender.com/docs) |

> The backend runs on Render's free tier, so it may sleep when idle. The **first request can take 30–60 seconds** while the service wakes up.

## Application Preview

![Student Mental Health Signal dashboard](assets/mental-health-signal.png)

---

## Features

- Regression pipeline with preprocessing and model bundled in a single scikit-learn `Pipeline`.
- Comparison of Linear Regression, Random Forest, and a hyperparameter-tuned Random Forest.
- REST API with strict request validation using Pydantic.
- CORS enabled so the frontend can call the API from a separate origin.
- Responsive frontend with client-side validation, loading and error states, and a score gauge.
- Server-side validation errors (HTTP 422) mapped back to the relevant form fields.
- Wellbeing score displayed on a 0–10 scale with a supporting summary.
- Daily habit overview for sleep, study, screen use, and physical activity.

## Tech Stack

| Layer | Tools |
|---|---|
| Data and machine learning | Python, pandas, NumPy, scikit-learn, joblib |
| Backend | FastAPI, Pydantic, Uvicorn |
| Frontend | HTML, CSS, JavaScript |
| Deployment | Render |

---

## Dataset

`Student Social Media And Mental Health Impact.csv` contains **5,000 records** with 12 input features and one target.

| Feature | Type | Description |
|---|---|---|
| `Age` | int | Age of the student (10–100) |
| `Gender` | categorical | Male / Female |
| `Country` | categorical | Country of residence |
| `Academic_Level` | categorical | High School / Undergraduate / Graduate |
| `Most_Used_Platform` | categorical | Instagram, TikTok, WhatsApp, YouTube, etc. |
| `Purpose_Of_Use` | categorical | Networking / Education / Entertainment / News |
| `Avg_Daily_Usage_Hours` | float | Average daily social media hours |
| `Daily_Unlocks` | int | Phone unlocks per day |
| `Study_Hours` | float | Daily study hours |
| `Physical_Activity_Hours` | float | Daily physical activity hours |
| `Sleep_Hours_Per_Night` | float | Average nightly sleep |
| `Stress_Level` | ordinal | Low / Medium / High / Very High |
| **`Mental_Health_Score`** | **float (target)** | **Score to predict** |

---

## Modeling Approach

### Preprocessing

Preprocessing is performed with a scikit-learn `ColumnTransformer`:

- Skewed numeric features: `log1p` transformation followed by `StandardScaler`.
- Other numeric features: `StandardScaler`.
- `Stress_Level`: `OrdinalEncoder` with the order Low < Medium < High < Very High.
- Nominal categorical features: `OneHotEncoder(handle_unknown="ignore")`.
- Country is grouped into the top 10 countries plus `Other` to reduce sparsity.

### Models and Results

Held-out test-set results:

| Model | Test R² | Train R² | MAE | RMSE |
|---|---:|---:|---:|---:|
| Linear Regression | 0.740 | 0.724 | 0.536 | 0.676 |
| Random Forest (default) | 0.878 | 0.981 | 0.347 | 0.464 |
| Random Forest (tuned) | 0.865 | 0.955 | 0.369 | 0.487 |

The default Random Forest scores slightly higher on the test set but overfits more heavily (train R² 0.98). The tuned model, selected with `RandomizedSearchCV` (15 iterations, 5-fold CV), narrows the train/test gap while maintaining strong performance.

---

## Project Structure

```text
.
├── main.py
├── Mental_Health_Model.pkl
├── requirements.txt
├── ML_Project.ipynb
├── Student Social Media And Mental Health Impact.csv
├── index.html
├── style.css
├── script.js
├── assets/
│   └── mental-health-signal.png
└── README.md
```

The structure above highlights the main project files. Your repository may contain additional configuration or frontend source files.

---

## Run Locally

### 1. Clone the repository and install dependencies

```bash
git clone https://github.com/Raka7317/student-mental-health-signal.git
cd student-mental-health-signal

python -m venv venv
```

Activate the environment:

**Windows PowerShell**
```powershell
.\venv\Scripts\Activate.ps1
```

**macOS / Linux**
```bash
source venv/bin/activate
```

Install Python dependencies:

```bash
pip install -r requirements.txt
```

### 2. Start the API

```bash
uvicorn main:app --reload --port 2200
```

The API is available at `http://127.0.0.1:2200`.

Interactive API documentation:

```text
http://127.0.0.1:2200/docs
```

### 3. Start or open the frontend

For the HTML/CSS/JavaScript frontend, set the API base URL in `script.js` to your local backend. Do **not** add a trailing slash:

```js
const API_BASE = "http://127.0.0.1:2200";
```

Then open `index.html` in a browser, or serve the folder locally:

```bash
python -m http.server 5500
```

If your checked-out frontend uses a Vite-based setup instead, install its Node dependencies with `npm install` and run its configured development script with `npm run dev`.

---

## API Reference

### `POST /predict`

Predicts a student's mental health score from the submitted questionnaire data.

**Example request body**

```json
{
  "age": 21,
  "gender": "Female",
  "country": "India",
  "academic_level": "Undergraduate",
  "most_used_platform": "Instagram",
  "purpose_of_use": "Entertainment",
  "avg_daily_usage_hours": 4.5,
  "daily_unlocks": 60,
  "study_hours": 3,
  "physical_activity_hours": 1,
  "sleep_hours_per_night": 7,
  "stress_level": "Medium"
}
```

**Example response**

```json
{
  "predicted_mental_health_score": 6.42
}
```

### Allowed values and limits

| Field | Constraint |
|---|---|
| `age` | Integer, 10–100 |
| `gender` | `Male`, `Female` |
| `academic_level` | `High School`, `Undergraduate`, `Graduate` |
| `most_used_platform` | `Facebook`, `LinkedIn`, `Instagram`, `Snapchat`, `Twitter`, `YouTube`, `TikTok`, `LINE`, `KakaoTalk`, `VKontakte`, `WhatsApp`, `WeChat` |
| `purpose_of_use` | `Networking`, `Education`, `Entertainment`, `News` |
| `avg_daily_usage_hours`, `study_hours`, `physical_activity_hours`, `sleep_hours_per_night` | Float, 0–24 |
| `daily_unlocks` | Integer, 0 or more |
| `stress_level` | `Low`, `Medium`, `High`, `Very High` |

Invalid input returns **HTTP 422** with validation details.

**Example cURL request**

```bash
curl -X POST "http://127.0.0.1:2200/predict" \
  -H "Content-Type: application/json" \
  -d '{"age":21,"gender":"Female","country":"India","academic_level":"Undergraduate","most_used_platform":"Instagram","purpose_of_use":"Entertainment","avg_daily_usage_hours":4.5,"daily_unlocks":60,"study_hours":3,"physical_activity_hours":1,"sleep_hours_per_night":7,"stress_level":"Medium"}'
```

---

## Deploying to Render

### Backend

1. Push the repository to GitHub.
2. Create a new **Web Service** on Render and connect the repository.
3. Configure the service:

| Setting | Value |
|---|---|
| Build command | `pip install -r requirements.txt` |
| Start command | `uvicorn main:app --host 0.0.0.0 --port $PORT` |

4. Pin `scikit-learn` in `requirements.txt` to the version used to train the saved model. This project uses:

```text
scikit-learn==1.9.0
```

5. Deploy the service and check the Render logs to confirm that the API starts successfully.

### Frontend

Deploy the frontend as a Render Static Site (or another static hosting provider). Configure the frontend API base URL to:

```js
const API_BASE = "https://student-mental-health-signal-backend.onrender.com";
```

Do not add a trailing slash to the API base URL.

For a Vite frontend, the typical Render Static Site settings are:

| Setting | Value |
|---|---|
| Build command | `npm install && npm run build` |
| Publish directory | `dist` |

---

## Troubleshooting

| Symptom | Likely cause / action |
|---|---|
| Form shows an error or `Not Found` after deployment | Check the API base URL and endpoint path. Avoid an extra slash that could create `//predict`. |
| First request takes up to a minute | The Render free-tier service may be waking from sleep. |
| API returns HTTP 500 | Check Render logs; a scikit-learn version mismatch can prevent the saved model from loading. |
| API returns HTTP 422 | A submitted field may be outside the allowed range or accepted values. |
| Frontend cannot reach the API | Verify the deployed backend URL and its CORS configuration. |

---

## Future Improvements

- Add feature-importance explanations, for example with SHAP.
- Track experiments and report cross-validated metrics for each model.
- Containerize the backend with Docker.
- Add automated tests and a continuous-integration workflow.

---

## Author

**Rakesh Kumar**  
M.Tech CSE (AI & ML), Vellore Institute of Technology  
GitHub: [@Raka7317](https://github.com/Raka7317)

---

## License

Add a license file to the repository if you intend to distribute or reuse this project under an open-source license.
