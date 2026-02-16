from flask import Flask, request, jsonify
from flask_cors import CORS
import os

app = Flask(__name__)
CORS(app)

def _is_int(val):
    return isinstance(val, int) or (isinstance(val, float) and val.is_integer())

def validate_segment(seg):
    if not isinstance(seg, dict):
        return False
    try:
        sid = seg.get("id")
        base = seg.get("base")
        limit = seg.get("limit")
    except Exception:
        return False
    if sid is None or base is None or limit is None:
        return False
    if not (_is_int(sid) and _is_int(base) and _is_int(limit)):
        return False
    if int(sid) < 0 or int(base) < 0 or int(limit) <= 0:
        return False
    return True

@app.route("/", methods=["GET"])
def root():
    return jsonify({"message": "Segmentation Address Translator API", "status": "running"})

@app.route("/api/segmentation/health", methods=["GET"])
def health():
    return jsonify({"status": "ok"})

@app.route("/api/segmentation/translate", methods=["POST"])
def translate():
    data = request.get_json(silent=True)
    print(f"📥 Received from frontend: {data}")  # Debug: Show what frontend sent
    if not data:
        return jsonify({"success": False, "error": "Invalid or missing JSON body"}), 400

    segment_id = data.get("segment_id")
    offset = data.get("offset")
    segments = data.get("segments")
    print(f"📊 Processing - segment_id: {segment_id}, offset: {offset}")  # Debug

    # Basic checks
    if segment_id is None or offset is None or segments is None:
        return jsonify({"success": False, "error": "segment_id, offset and segments are required"}), 400

    if not isinstance(segments, list):
        return jsonify({"success": False, "error": "segments must be a list"}), 400

    # Validate segments
    for seg in segments:
        if not validate_segment(seg):
            return jsonify({"success": False, "error": "Invalid segment object in segments list"}), 400

    # Normalize types
    try:
        segment_id = int(segment_id)
        offset = int(offset)
    except Exception:
        return jsonify({"success": False, "error": "segment_id and offset must be integers"}), 400

    found = None
    for seg in segments:
        if int(seg.get("id")) == segment_id:
            found = seg
            break

    if found is None:
        return jsonify({"success": False, "error": "segment not found", "segment_id": segment_id}), 400

    base = int(found.get("base"))
    limit = int(found.get("limit"))
    name = found.get("name") if found.get("name") is not None else ""

    if offset < 0 or offset >= limit:
        error_result = {
            "success": False,
            "segment_id": segment_id,
            "segment_name": name,
            "logical_address": offset,
            "offset": offset,
            "base": base,
            "limit": limit,
            "error": f"Address {offset} exceeds segment limit {limit}"
        }
        print(f"❌ Error: {error_result}")  # Debug: Show error
        return jsonify(error_result), 400

    physical = base + offset
    result = {
        "success": True,
        "segment_id": segment_id,
        "segment_name": name,
        "logical_address": offset,
        "offset": offset,
        "base": base,
        "limit": limit,
        "physical_address": physical
    }
    print(f"✅ Sending to frontend: {result}")  # Debug: Show what backend is sending
    return jsonify(result)

if __name__ == "__main__":
    port = int(os.getenv("PORT", 8000))
    debug = os.getenv("DEBUG", "true").lower() in ("1", "true", "yes")
    app.run(host="0.0.0.0", port=port, debug=debug)
