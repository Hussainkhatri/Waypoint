from flask import Flask, send_from_directory, request, jsonify, abort
import sqlite3, json, requests
from datetime import datetime

app = Flask(__name__, static_folder='dist', static_url_path='')

GOOGLE_SHEET_WEBHOOK = "https://script.google.com/macros/s/AKfycby-aOya3AZ6O7TNwQNKffPcRPNxdfl-G6Pw0Nf7YqvtwKOy6Zd9j_fqm_8TEj9z71sr/exec"
ADMIN_SECRET = "hussain040607"

def init_db():
    conn = sqlite3.connect('waypoint.db')
    c = conn.cursor()
    c.execute('CREATE TABLE IF NOT EXISTS startups (id INTEGER PRIMARY KEY AUTOINCREMENT, time TEXT, data TEXT)')
    c.execute('CREATE TABLE IF NOT EXISTS students (id INTEGER PRIMARY KEY AUTOINCREMENT, time TEXT, data TEXT)')
    conn.commit()
    conn.close()
def sync_to_google_sheet(entry_type, payload):
    try:
        data_str = json.dumps({"type": entry_type, "payload": payload})
        requests.get(GOOGLE_SHEET_WEBHOOK, params={"data": data_str}, timeout=10)
    except Exception as e:
        print("Sheet sync error:", e)


@app.route('/')
def home():
    return send_from_directory(app.static_folder, 'index.html')

@app.route('/api/startup', methods=['POST'])
def save_startup():
    payload = request.json
    conn = sqlite3.connect('waypoint.db')
    c = conn.cursor()
    c.execute("INSERT INTO startups (time, data) VALUES (?, ?)", (datetime.now().strftime("%Y-%m-%d %H:%M"), json.dumps(payload)))
    conn.commit()
    conn.close()
    sync_to_google_sheet("startup", payload)
    return jsonify({"status": "ok"})

@app.route('/api/student', methods=['POST'])
def save_student():
    payload = request.json
    conn = sqlite3.connect('waypoint.db')
    c = conn.cursor()
    c.execute("INSERT INTO students (time, data) VALUES (?, ?)", (datetime.now().strftime("%Y-%m-%d %H:%M"), json.dumps(payload)))
    conn.commit()
    conn.close()
    sync_to_google_sheet("student", payload)
    return jsonify({"status": "ok"})

@app.route('/admin')
def admin():
    if request.args.get("key") != ADMIN_SECRET:
        abort(404)
    conn = sqlite3.connect('waypoint.db')
    c = conn.cursor()
    c.execute("SELECT * FROM startups ORDER BY id DESC")
    startups = [{"id": r[0], "time": r[1], "data": json.loads(r[2])} for r in c.fetchall()]
    c.execute("SELECT * FROM students ORDER BY id DESC")
    students = [{"id": r[0], "time": r[1], "data": json.loads(r[2])} for r in c.fetchall()]
    conn.close()
    return jsonify({"startups": startups, "students": students})

init_db()

if __name__ == '__main__':
    app.run(debug=True)
