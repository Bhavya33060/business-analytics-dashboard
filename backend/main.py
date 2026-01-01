from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import pandas as pd
from pathlib import Path

app = FastAPI(title="Business Analytics Dashboard API")

# CORS (dev)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 🔥 CORRECT PATH
BASE_DIR = Path(__file__).resolve().parents[1]
DATA_PATH = BASE_DIR / "data" / "sales_data.csv"

print("✅ CSV PATH:", DATA_PATH)
print("✅ FILE EXISTS:", DATA_PATH.exists())

@app.get("/")
def root():
    return {"message": "Backend running"}

@app.get("/health")
def health():
    return {"status": "ok"}

@app.get("/analytics/summary")
def analytics_summary():
    df = pd.read_csv(DATA_PATH)

    return {
        "total_revenue": int(df["revenue"].sum()),
        "total_orders": int(df["order_id"].nunique()),
        "top_product": df.groupby("product")["revenue"].sum().idxmax(),
    }

@app.get("/analytics/monthly-revenue")
def monthly_revenue():
    df = pd.read_csv(DATA_PATH)
    df["order_date"] = pd.to_datetime(df["order_date"])
    df["month"] = df["order_date"].dt.strftime("%Y-%m")

    return (
        df.groupby("month")["revenue"]
        .sum()
        .reset_index()
        .to_dict(orient="records")
    )

@app.get("/analytics/revenue-by-product")
def revenue_by_product():
    df = pd.read_csv(DATA_PATH)

    return (
        df.groupby("product")["revenue"]
        .sum()
        .reset_index()
        .to_dict(orient="records")
    )
