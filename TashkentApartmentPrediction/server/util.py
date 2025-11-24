# util.py
import json
import pickle
import numpy as np



__locations = None
__data_columns = None
__model = None

def get_estimated_price(district, rooms, size, level):
    try:
        loc_index = __data_columns.index(district.lower())
    except:
        loc_index = -1

    x = np.zeros(len(__data_columns))
    x[0] = rooms
    x[1] = size
    x[2] = level

    if loc_index >= 0:
        x[loc_index] = 1

    return round(__model.predict([x])[0])

def get_location_names():
    return __locations

def load_saved_artifacts():
    print("Loading saved artifacts...")

    global __data_columns
    global __locations
    global __model

    # Load columns
    with open('./artifacts/columns.json', 'r') as f:
        __data_columns = json.load(f)['data_columns']
        __locations = __data_columns[3:]

    # Load model
    with open('./artifacts/tashkent_home_prices_model.pickl', 'rb') as f:
        __model = pickle.load(f)

    print("Loading saved artifacts ... done")

if __name__ == '__main__':
    load_saved_artifacts()
    print(get_location_names())
    print(get_estimated_price('mirzo ulugbek', 1, 40, 3))
