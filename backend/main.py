from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import pandas as pd
from pathlib import Path

app = FastAPI(title="Business Analytics Dashboard API")

# ================= CORS =================
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ================= DATA PATH =================
BASE_DIR = Path(__file__).resolve().parents[1]
DATA_PATH = BASE_DIR / "data" / "sales_data.csv"

print("✅ CSV PATH:", DATA_PATH)
print("✅ FILE EXISTS:", DATA_PATH.exists())


# ================= ROOT =================
@app.get("/")
def root():
    return {"message": "Backend running"}


@app.get("/health")
def health():
    return {"status": "ok"}


# ================= SUMMARY =================
@app.get("/analytics/summary")
def analytics_summary():
    df = pd.read_csv(DATA_PATH)

    return {
        "total_revenue": int(df["revenue"].sum()),
        "total_orders": int(df["order_id"].nunique()),
        "top_product": df.groupby("product")["revenue"].sum().idxmax(),
    }


# ================= MONTHLY REVENUE =================
@app.get("/analytics/monthly-revenue")
def monthly_revenue():
    df = pd.read_csv(DATA_PATH)
    df["order_date"] = pd.to_datetime(df["order_date"])
    df["month"] = df["order_date"].dt.strftime("%Y-%m")

    monthly = (
        df.groupby("month")["revenue"]
        .sum()
        .sort_index()
        .reset_index()
    )

    return monthly.to_dict(orient="records")


# ================= REVENUE BY PRODUCT =================
@app.get("/analytics/revenue-by-product")
def revenue_by_product():
    df = pd.read_csv(DATA_PATH)

    product_revenue = (
        df.groupby("product")["revenue"]
        .sum()
        .reset_index()
    )

    return product_revenue.to_dict(orient="records")


# ================= ANOMALY DETECTION =================
@app.get("/analytics/anomaly")
def detect_anomaly():
    df = pd.read_csv(DATA_PATH)
    df["order_date"] = pd.to_datetime(df["order_date"])

    daily_revenue = (
        df.groupby("order_date")["revenue"]
        .sum()
        .sort_index()
    )

    if daily_revenue.empty:
        return {"error": "No data available"}

    mean = daily_revenue.mean()
    std = daily_revenue.std()
    latest = daily_revenue.iloc[-1]

    anomaly = latest > mean + 2 * std

    return {
        "latest_revenue": int(latest),
        "mean_revenue": int(mean),
        "std_dev": int(std),
        "anomaly": anomaly,
    }


# ================= HYPOTHESIS TEST (NO SCIPY) =================
@app.get("/analytics/hypothesis-test")
def hypothesis_test():
    df = pd.read_csv(DATA_PATH)

    if "discount" not in df.columns:
        return {"error": "discount column missing"}

    if df["discount"].nunique() < 2:
        return {"error": "Not enough variation in discount data"}

    # Pearson correlation using pandas (no SciPy)
    correlation = df["discount"].corr(df["revenue"])

    # Simple significance interpretation
    result = "Significant" if abs(correlation) > 0.3 else "Not Significant"

    return {
        "correlation": round(float(correlation), 3),
        "method": "Pearson (pandas)",
        "result": result,
    }
