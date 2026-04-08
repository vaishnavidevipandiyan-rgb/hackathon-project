import json
import os

def load_json(file_path):
    """Loads a JSON file and returns the data."""
    if not os.path.exists(file_path):
        raise FileNotFoundError(f"File not found: {file_path}")
    
    with open(file_path, 'r') as f:
        try:
            return json.load(f)
        except json.JSONDecodeError as e:
            raise ValueError(f"Error decoding JSON from {file_path}: {e}")

def load_all_data(data_dir):
    """Loads all necessary datasets for the platform."""
    return {
        "employees": load_json(os.path.join(data_dir, "employees.json")),
        "roles": load_json(os.path.join(data_dir, "roles.json")),
        "courses": load_json(os.path.join(data_dir, "courses.json")),
        "trends": load_json(os.path.join(data_dir, "market_trends.json"))
    }
