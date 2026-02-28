import pandas as pd
import json
from pathlib import Path
import sys
import re

# Paths
ROOT_DIR = Path(__file__).parent.parent
DATA_DIR = ROOT_DIR / "data"
EXCEL_FILE = ROOT_DIR / "Consolidado PRS 2025-2026.xlsx"

# Province order for consistent display
PROVINCES = [
    "Bocas Del Toro", "Cocle", "Colon", "Chiriqui", "Darien",
    "Herrera", "Los Santos", "Panamá", "Veraguas", "Panamá Oeste"
]

def ensure_dirs():
    """Create necessary directories."""
    DATA_DIR.mkdir(exist_ok=True)

def clean_number(val):
    """Clean numeric values, handling string formats with commas."""
    if pd.isna(val) or val == '' or val is None:
        return 0
    if isinstance(val, (int, float)):
        return float(val)
    if isinstance(val, str):
        cleaned = val.replace(',', '').strip()
        try:
            return float(cleaned)
        except ValueError:
            return 0
    return 0

def find_month_blocks(df):
    """Find all month header positions in the DataFrame."""
    month_pattern = re.compile(r'CONSOLIDADO\s+(\w+)\s*(\d{4})?', re.IGNORECASE)
    month_blocks = []

    # Scan entire dataframe for month headers
    for row_idx in range(len(df)):
        for col_idx in range(len(df.columns)):
            cell = df.iloc[row_idx, col_idx]
            if pd.notna(cell):
                match = month_pattern.search(str(cell))
                if match:
                    month_name = match.group(1).capitalize()
                    year = match.group(2) if match.group(2) else "2025"
                    # Handle "JUNIO" without year
                    if month_name == "Junio" and not match.group(2):
                        year = "2025"
                    month_blocks.append({
                        "row": row_idx,
                        "col": col_idx,
                        "month": month_name,
                        "year": year,
                        "full_name": f"{month_name} {year}"
                    })

    return month_blocks

def parse_month_block(df, row_start, col_start, month_info):
    """Parse a single month's data block."""
    data = {
        "month": month_info["month"],
        "year": int(month_info["year"]),
        "full_name": month_info["full_name"],
        "metrics": {
            "guides": 0,
            "kilograms": 0,
            "packages": 0,
            "trips": 0,
            "drivers": 0
        },
        "provinces": {}
    }

    # Parse rows below the header (usually rows 2-16 relative to header)
    for offset in range(2, 18):
        row_idx = row_start + offset
        if row_idx >= len(df):
            break

        # Get label from col+1 and value from col+2
        label_col = col_start + 1
        value_col = col_start + 2

        if label_col >= len(df.columns) or value_col >= len(df.columns):
            continue

        label = df.iloc[row_idx, label_col]
        value = df.iloc[row_idx, value_col]

        label = str(label).strip() if pd.notna(label) else ""

        if not label or label == "nan":
            continue

        # Map to metrics
        if label == "Cantidad Guias":
            data["metrics"]["guides"] = clean_number(value)
        elif label == "Kilosgramos":
            data["metrics"]["kilograms"] = clean_number(value)
        elif label == "Paquetes":
            data["metrics"]["packages"] = clean_number(value)
        elif label == "Cantidad de viajes":
            data["metrics"]["trips"] = clean_number(value)
        elif label == "Drivers":
            data["metrics"]["drivers"] = clean_number(value)
        elif label in PROVINCES:
            data["provinces"][label] = clean_number(value)

    return data

def parse_excel():
    """Parse Excel file with the specific PRS format."""
    print(f"📊 Reading Excel: {EXCEL_FILE}")

    if not EXCEL_FILE.exists():
        print(f"❌ File not found: {EXCEL_FILE}")
        sys.exit(1)

    # Read Excel without headers
    df = pd.read_excel(EXCEL_FILE, sheet_name=0, header=None)
    print(f"📄 DataFrame shape: {df.shape}")

    # Find all month blocks
    month_blocks = find_month_blocks(df)
    print(f"📅 Found {len(month_blocks)} months: {[m['full_name'] for m in month_blocks]}")

    # Parse each month
    all_months = []
    for month_info in month_blocks:
        print(f"   Processing: {month_info['full_name']} (row {month_info['row']}, col {month_info['col']})")
        month_data = parse_month_block(df, month_info["row"], month_info["col"], month_info)
        all_months.append(month_data)

    return all_months

def generate_analytics(months_data):
    """Generate analytics and comparative data."""

    # Sort by year and month
    month_order = {
        "Junio": 6, "Julio": 7, "Agosto": 8, "Septiembre": 9,
        "Octubre": 10, "Noviembre": 11, "Diciembre": 12, "Enero": 1, "Febrero": 2
    }

    def sort_key(x):
        month_num = month_order.get(x["month"], 0)
        # For sorting: Jan 2026 should come after Dec 2025
        year_adj = x["year"] if month_num > 5 else x["year"] + 1
        return (year_adj, month_num)

    months_data.sort(key=sort_key)

    # Calculate totals and trends
    analytics = {
        "summary": {
            "total_packages": sum(m["metrics"]["packages"] for m in months_data),
            "total_kilograms": sum(m["metrics"]["kilograms"] for m in months_data),
            "total_guides": sum(m["metrics"]["guides"] for m in months_data),
            "total_trips": sum(m["metrics"]["trips"] for m in months_data),
            "total_drivers": sum(m["metrics"]["drivers"] for m in months_data),
            "months_count": len(months_data),
            "date_range": f"{months_data[0]['full_name']} - {months_data[-1]['full_name']}"
        },
        "monthly_data": months_data,
        "province_totals": {},
        "time_series": {
            "labels": [m["full_name"] for m in months_data],
            "packages": [m["metrics"]["packages"] for m in months_data],
            "kilograms": [m["metrics"]["kilograms"] for m in months_data],
            "guides": [m["metrics"]["guides"] for m in months_data],
            "drivers": [m["metrics"]["drivers"] for m in months_data],
            "trips": [m["metrics"]["trips"] for m in months_data]
        }
    }

    # Calculate province totals
    for province in PROVINCES:
        analytics["province_totals"][province] = sum(
            m["provinces"].get(province, 0) for m in months_data
        )

    # Calculate month-over-month growth
    analytics["growth"] = []
    for i in range(1, len(months_data)):
        prev = months_data[i-1]["metrics"]["packages"]
        curr = months_data[i]["metrics"]["packages"]
        if prev > 0:
            growth_pct = round(((curr - prev) / prev) * 100, 2)
        else:
            growth_pct = 0
        analytics["growth"].append({
            "month": months_data[i]["full_name"],
            "growth_pct": growth_pct,
            "absolute": curr - prev
        })

    # Calculate overall growth rate
    if len(months_data) >= 2:
        first = months_data[0]["metrics"]["packages"]
        last = months_data[-1]["metrics"]["packages"]
        if first > 0:
            analytics["summary"]["growth_rate"] = round(((last - first) / first) * 100, 2)
        else:
            analytics["summary"]["growth_rate"] = 0

    # Average metrics
    analytics["summary"]["avg_packages_per_month"] = round(
        analytics["summary"]["total_packages"] / len(months_data), 0
    )
    analytics["summary"]["avg_kg_per_month"] = round(
        analytics["summary"]["total_kilograms"] / len(months_data), 0
    )

    return analytics

def save_data(analytics):
    """Save analytics data to JSON files."""

    # Main analytics file
    analytics_path = DATA_DIR / "analytics.json"
    with open(analytics_path, 'w', encoding='utf-8') as f:
        json.dump(analytics, f, ensure_ascii=False, indent=2)
    print(f"✅ Analytics saved: {analytics_path}")

    # Monthly CSV for easy import
    monthly_df = pd.DataFrame([
        {
            "month": m["full_name"],
            "year": m["year"],
            "packages": m["metrics"]["packages"],
            "kilograms": m["metrics"]["kilograms"],
            "guides": m["metrics"]["guides"],
            "trips": m["metrics"]["trips"],
            "drivers": m["metrics"]["drivers"]
        }
        for m in analytics["monthly_data"]
    ])
    monthly_df.to_csv(DATA_DIR / "monthly_metrics.csv", index=False)
    print(f"✅ Monthly CSV saved: {DATA_DIR / 'monthly_metrics.csv'}")

    # Province data CSV (pivoted for charts)
    province_records = []
    for m in analytics["monthly_data"]:
        for province, packages in m["provinces"].items():
            province_records.append({
                "month": m["full_name"],
                "province": province,
                "packages": packages
            })
    province_df = pd.DataFrame(province_records)
    province_df.to_csv(DATA_DIR / "province_data.csv", index=False)
    print(f"✅ Province CSV saved: {DATA_DIR / 'province_data.csv'}")

    # Province totals CSV
    totals_df = pd.DataFrame([
        {"province": p, "total_packages": t}
        for p, t in sorted(analytics["province_totals"].items(), key=lambda x: -x[1])
    ])
    totals_df.to_csv(DATA_DIR / "province_totals.csv", index=False)
    print(f"✅ Province totals saved: {DATA_DIR / 'province_totals.csv'}")

def main():
    print("=" * 60)
    print("🚀 PRS Data Analytics - Excel Parser v3.0")
    print("=" * 60)

    ensure_dirs()
    months_data = parse_excel()
    analytics = generate_analytics(months_data)
    save_data(analytics)

    print("\n" + "=" * 60)
    print("📊 SUMMARY")
    print("=" * 60)
    print(f"Date range: {analytics['summary']['date_range']}")
    print(f"Total months: {analytics['summary']['months_count']}")
    print(f"Total packages: {analytics['summary']['total_packages']:,.0f}")
    print(f"Total kilograms: {analytics['summary']['total_kilograms']:,.0f}")
    print(f"Total guides: {analytics['summary']['total_guides']:,.0f}")
    print(f"Avg packages/month: {analytics['summary']['avg_packages_per_month']:,.0f}")
    if "growth_rate" in analytics["summary"]:
        print(f"Overall growth: {analytics['summary']['growth_rate']}%")

    print("\n📍 Top 5 Provinces:")
    sorted_provinces = sorted(
        analytics["province_totals"].items(),
        key=lambda x: x[1],
        reverse=True
    )[:5]
    for province, total in sorted_provinces:
        print(f"   {province}: {total:,.0f} packages")

    print("\n📈 Monthly Growth:")
    for g in analytics["growth"]:
        sign = "+" if g["growth_pct"] >= 0 else ""
        print(f"   {g['month']}: {sign}{g['growth_pct']}% ({sign}{g['absolute']:,.0f})")

if __name__ == "__main__":
    main()
