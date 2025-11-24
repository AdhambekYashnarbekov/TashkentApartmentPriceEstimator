#server.py
from flask import Flask, request, jsonify
import util


app = Flask(__name__)

# Load model & columns when server starts
util.load_saved_artifacts()

@app.route('/get_location_names')
def get_locations():
    response = jsonify({
        'districts': util.get_location_names()
    })
    response.headers.add('Access-Control-Allow-Origin', '*')
    return response

@app.route('/predict_home_price', methods=['POST'])
def predict_home_price():
    # data = request.get_json()

    rooms = int(request.form['rooms'])
    size = float(request.form['size'])
    district = request.form['district']
    level = int(request.form['level'])

    response = jsonify({
        'estimated_price': util.get_estimated_price(district, rooms, size, level)
    })
    response.headers.add('Access-Control-Allow-Origin', '*')
    return response


if __name__ == "__main__":
    print("Starting Python Flask Server For Home Price Prediction ...")
    app.run(debug=True)
