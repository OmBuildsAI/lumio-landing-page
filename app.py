import os
from flask import Flask, render_template, request, jsonify
from transformers import pipeline

# Create the Flask app
app = Flask(__name__)

# Load the Hugging Face model once at startup for better performance.
# Default to a small, fast model for local CPUs. You can set MODEL_NAME env var to change it.
MODEL_NAME = os.getenv("MODEL_NAME", "google/flan-t5-small")

# Initialize a text2text-generation pipeline (works well with FLAN-T5 models)
try:
    text_generator = pipeline(
        "text2text-generation",
        model=MODEL_NAME,
    )
except Exception as e:
    # Provide a helpful error if model download/initialization fails
    raise RuntimeError(f"Failed to load model '{MODEL_NAME}'. Details: {e}")


@app.route("/")
def index():
    """Serve the chat UI."""
    return render_template("index.html")


@app.route("/api/chat", methods=["POST"])
def chat():
    """Accept a user message and return an AI-generated reply."""
    data = request.get_json(silent=True) or {}
    user_message = (data.get("message") or "").strip()

    if not user_message:
        return jsonify({"error": "Message cannot be empty."}), 400

    # Keep the prompt simple and beginner-friendly.
    prompt = (
        "You are a helpful assistant. Answer clearly and concisely.\n\n"
        f"Question: {user_message}"
    )

    try:
        outputs = text_generator(
            prompt,
            max_new_tokens=200,
            temperature=0.7,
            top_p=0.9,
            do_sample=True,
        )
        reply = outputs[0]["generated_text"].strip()
    except Exception as e:
        return jsonify({"error": f"Generation failed: {e}"}), 500

    return jsonify({"reply": reply})


if __name__ == "__main__":
    # Run the app for local development
    app.run(host="0.0.0.0", port=5000, debug=True)