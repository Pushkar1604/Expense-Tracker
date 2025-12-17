Expense Tracker
- Add transactions (desc, amount, category). Data stored in localStorage.
- Chart shows spend per category using Chart.js (CDN).
- Run: serve static files (http-server or python -m http.server).

Installation

cd expense-tracker
npx http-server . -c-1    # or: python -m http.server 8000
# open http://localhost:8080 (http-server default), or http://localhost:8000 for python server
