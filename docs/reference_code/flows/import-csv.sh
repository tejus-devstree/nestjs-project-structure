#!/bin/bash

# Script to import CSV via text-based endpoint
# Usage: ./import-csv.sh <api_url> <csv_file>

API_URL="${1:-http://localhost:3000}"
CSV_FILE="${2:-EXCEL - HSBC MVR(Full List) (1).csv}"

if [ ! -f "$CSV_FILE" ]; then
  echo "Error: CSV file not found: $CSV_FILE"
  exit 1
fi

echo "Importing CSV: $CSV_FILE"
echo "API URL: $API_URL"

# Read CSV content and send to endpoint
CSV_CONTENT=$(cat "$CSV_FILE")

curl -X POST "$API_URL/api/v1/survey-master-configs/import/import-csv-text" \
  -H "Content-Type: application/json" \
  -d "{\"csvContent\": $(echo "$CSV_CONTENT" | jq -Rs .)}"

echo ""
echo "Import completed!"
