from flask import Flask, send_from_directory, request, jsonify
import sqlite3, json
from datetime import datetime

app = Flask(__name__, static_folder='dist', static_url_path='')

def init_db():
    conn = sqlite3.connect('waypoint.db')
    c = conn.cursor()
    c.execute('CREATE TABLE IF NOT EXISTS startups (id INTEGER PRIMARY KEY AUTOINCREMENT, time TEXT, data TEXT)')
    c.execute('CREATE TABLE IF NOT EXISTS students (id INTEGER PRIMARY KEY AUTOINCREMENT, time TEXT, data TEXT)')
    conn.commit()
    conn.close()

@app.route('/')
def home():
    return send_from_directory(app.static_folder, 'index.html')

@app.route('/api/startup', methods=['POST'])
def save_startup():
    conn = sqlite3.connect('waypoint.db')
    c = conn.cursor()
    c.execute("INSERT INTO startups (time, data) VALUES (?, ?)", (datetime.now().strftime("%Y-%m-%d %H:%M"), json.dumps(request.json)))
    conn.commit()
    conn.close()
    return jsonify({"status": "ok"})

@app.route('/api/student', methods=['POST'])
def save_student():
    conn = sqlite3.connect('waypoint.db')
    c = conn.cursor()
    c.execute("INSERT INTO students (time, data) VALUES (?, ?)", (datetime.now().strftime("%Y-%m-%d %H:%M"), json.dumps(request.json)))
    conn.commit()
    conn.close()
    return jsonify({"status": "ok"})

@app.route('/admin')
def admin():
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

