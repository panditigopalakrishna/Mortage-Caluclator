from flask import Flask,jsonify,request
import pandas as pd
import joblib
from flask_cors import CORS

app = Flask(__name__)
CORS(app)
sample_data = [{"loan_id":2," no_of_dependents":0," education":1," self_employed":1," income_annum":4100000," loan_amount":12200000," loan_term":8," cibil_score":417," residential_assets_value":2700000," commercial_assets_value":2200000," luxury_assets_value":8800000," bank_asset_value":3300000," loan_status":" Rejected"}]

@app.route('/predict' , methods=['POST','OPTIONS'])
def predict():
    best_model = joblib.load('best_model.pkl')

    if request.method == 'OPTIONS':
        return jsonify({'status': 'ok'}), 200

    try:
        data = request.get_json()
        if not isinstance(data, list):
            return jsonify({'error': 'Input should be a list of records.'}), 400

        validated_data = []
        required_fields = {
            ' no_of_dependents': int,
            ' education': int,
            ' self_employed': int,
            ' income_annum': int,
            ' loan_amount': int,
            ' loan_term': int,
            ' cibil_score': int,
            ' residential_assets_value': int,
            ' commercial_assets_value': int,
            ' luxury_assets_value': int,
            ' bank_asset_value': int
        }

        for record in data:
            clean_record = {}
            for field, expected_type in required_fields.items():
                if field not in record:
                    return jsonify({'error': f"Missing field: {field}"}), 400
                try:
                    clean_record[field] = expected_type(record[field])
                except (ValueError, TypeError):
                    return jsonify({'error': f"Invalid type for field '{field}'. Expected {expected_type.__name__}."}), 400
            validated_data.append(clean_record)

        df = pd.DataFrame(validated_data)
        prediction = best_model.predict(df)
        prediction_result = int(prediction[0])

        return jsonify({
            'status': 200,
            'Loan_status': prediction_result
        })

    except Exception as e:
        app.logger.error(f"Prediction error: {e}")
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True,ssl_context=('cert.pem','key.pem'))
    
