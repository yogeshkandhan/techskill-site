from flask import Flask, request, jsonify
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS

app = Flask(__name__)
CORS(app)
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///database.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db = SQLAlchemy(app)

# ---------------- Database Models ----------------

class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100))
    email = db.Column(db.String(100), unique=True)
    password = db.Column(db.String(100))

class Certificate(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100))
    course = db.Column(db.String(100))

# ---------------- Create Database ----------------
with app.app_context():
    db.create_all()

# ---------------- Signup ----------------
@app.route("/signup", methods=["POST"])
def signup():
    data = request.json
    if User.query.filter_by(email=data["email"]).first():
        return jsonify({"msg": "User already exists"})

    user = User(name=data["name"], email=data["email"], password=data["password"])
    db.session.add(user)
    db.session.commit()
    return jsonify({"msg": "Signup successful"})

# ---------------- Login ----------------
@app.route("/login", methods=["POST"])
def login():
    data = request.json
    user = User.query.filter_by(email=data["email"], password=data["password"]).first()

    if user:
        return jsonify({"msg": "success", "name": user.name})
    return jsonify({"msg": "invalid"})

# ---------------- Save Certificate ----------------
@app.route("/certificate", methods=["POST"])
def certificate():
    data = request.json
    cert = Certificate(name=data["name"], course=data["course"])
    db.session.add(cert)
    db.session.commit()
    return jsonify({"msg": "Certificate saved"})

# ---------------- Admin: View Users ----------------
@app.route("/users")
def users():
    users = User.query.all()
    return jsonify([{"name": u.name, "email": u.email} for u in users])

app.run(debug=True)