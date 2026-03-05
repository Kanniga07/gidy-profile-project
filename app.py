import sqlite3
from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

def init_db():
    conn = sqlite3.connect('database.db')
    c = conn.cursor()
    # Drop existing table if it exists to recreate with new schema
    c.execute("DROP TABLE IF EXISTS profile")
    c.execute('''CREATE TABLE IF NOT EXISTS profile (
        id INTEGER PRIMARY KEY,
        name TEXT,
        bio TEXT,
        skills TEXT,
        github TEXT,
        linkedin TEXT,
        location TEXT,
        website TEXT,
        profile_picture TEXT
    )''')
    c.execute("INSERT OR IGNORE INTO profile (id, name, bio, skills, github, linkedin, location, website, profile_picture) VALUES (1, 'John Doe', 'A passionate developer', 'Python, JavaScript', 'https://github.com/johndoe', 'https://linkedin.com/in/johndoe', 'New York', 'https://johndoe.com', 'https://via.placeholder.com/150')")
    conn.commit()
    conn.close()

init_db()

@app.route('/profile', methods=['GET'])
def get_profile():
    conn = sqlite3.connect('database.db')
    c = conn.cursor()
    c.execute("SELECT * FROM profile WHERE id=1")
    row = c.fetchone()
    conn.close()
    if row:
        profile = {
            'id': row[0],
            'name': row[1],
            'bio': row[2],
            'skills': row[3],
            'github': row[4],
            'linkedin': row[5],
            'location': row[6],
            'website': row[7],
            'profile_picture': row[8]
        }
        return jsonify(profile)
    return jsonify({'error': 'Profile not found'}), 404

@app.route('/profile', methods=['PUT'])
def update_profile():
    data = request.get_json()
    conn = sqlite3.connect('database.db')
    c = conn.cursor()
    c.execute("UPDATE profile SET name=?, bio=?, skills=?, github=?, linkedin=?, location=?, website=?, profile_picture=? WHERE id=1",
              (data['name'], data['bio'], data['skills'], data['github'], data['linkedin'], data['location'], data['website'], data['profile_picture']))
    conn.commit()
    conn.close()
    return jsonify({'message': 'Profile updated'})

if __name__ == '__main__':
    app.run(debug=True)