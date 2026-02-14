from flask import Flask, render_template

app = Flask(__name__)

@app.route('/')
def index():
    return render_template('index.html')

if __name__ == '__main__':
    print("=" * 50)
    print("Is it worth it? - Server Starting")
    print("=" * 50)
    print("\nServer running at: http://localhost:5000")
    print("\nTo stop the server, press CTRL+C\n")
    print("=" * 50)
    
    app.run(debug=True, host='0.0.0.0', port=5000)