"""Multi-modal reference-to-video example for Grok Imagine 3 via BeatAPI (grok-imagine-video-1.5)."""
import json
import os
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "python"))
from client import DEFAULT_MODEL, create_task, wait_for_task

if __name__ == "__main__":
    ref_image = os.environ.get("REF_IMAGE_URL", "https://example.com/character.png")
    payload = {
        "model": DEFAULT_MODEL,
        "prompt": f"Keep subject appearance from reference_images (1–7 URLs) consistent as they walk through a sunlit market.",
        "reference_images": [ref_image],
        "duration": 8,
        "resolution": "720p",
        "aspect_ratio": "16:9",
    }
    task = create_task(payload)
    print("Submitted:", task["id"])
    print(json.dumps(wait_for_task(task["id"]), indent=2))
