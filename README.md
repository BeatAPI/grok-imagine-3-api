<p align="center">
  <img src="assets/banner.svg" alt="Grok Imagine 3 / Grok Imagine API Starter Kit by BeatAPI" width="100%" />
</p>

# Grok Imagine 3 / Grok Imagine API — Python, Node.js, TypeScript & cURL Client (by BeatAPI)

[![CI](https://github.com/BeatAPI/grok-imagine-3-api/actions/workflows/ci.yml/badge.svg)](https://github.com/BeatAPI/grok-imagine-3-api/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/BeatAPI/grok-imagine-3-api?style=flat-square&color=1258ff)](https://github.com/BeatAPI/grok-imagine-3-api/releases)
[![Powered by BeatAPI](https://img.shields.io/badge/Powered%20by-BeatAPI-1258ff?style=flat-square)](https://beatapi.io/grok-imagine-video-1.5-api)
[![Zero Dependencies](https://img.shields.io/badge/Dependencies-Zero-22c55e?style=flat-square)](https://github.com/BeatAPI/grok-imagine-3-api)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](LICENSE)

> **Watchlist Notice:** xAI has not published a public Grok Imagine 3 API yet. This repository does not fabricate Grok Imagine 3 specs or pricing: it ships production-tested integrations targeting BeatAPI’s live **Grok Imagine Video 1.5** (`grok-imagine-video-1.5`, 1–15s up to 1080p at **64–69% off fal list**, plus up to 7 reference images) alongside companion **Grok Imagine Image 2.0** (`grok-imagine-image-2.0`, **$0.026/img**, 35% off fal), with `BEATAPI_MODEL` ready for Day-0 switching when Grok Imagine 3 launches.

Zero-dependency **Python 3**, **Node.js 20+**, **TypeScript**, and **cURL** starter kit plus a local USD cost estimator and webhook receiver for calling **Grok Imagine 3 / Grok Imagine** (`grok-imagine-video-1.5`) through BeatAPI's unified REST gateway (`POST https://api.beatapi.io/v1/videos/tasks`).

- **Model Page & Docs:** [beatapi.io/grok-imagine-video-1.5-api](https://beatapi.io/grok-imagine-video-1.5-api)
- **Official Launch & SDK 3.8.0 Guide:** [Grok Imagine Video 1.5 API Guide & Pricing on BeatAPI](https://beatapi.io/blog/grok-imagine-video-1-5-api)
- **All BeatAPI Models:** [beatapi.io/models](https://beatapi.io/models)
- **Get a BeatAPI API Key:** [beatapi.io/dashboard/apikeys](https://beatapi.io/dashboard/apikeys)

## Architecture

```mermaid
flowchart LR
  A["Python / Node.js / TypeScript / cURL App"] --> B["BeatAPI Grok Imagine 3 Starter Client"]
  B -->|"Optional local media"| C["POST /v1/files"]
  C -->|"Public HTTPS URL"| B
  B -->|"Idempotency-Key + model=grok-imagine-video-1.5"| D["POST /v1/videos/tasks"]
  D -->|"task_id"| E["Poll GET /v1/tasks/{id} or Webhook"]
  E -->|"succeeded"| F["MP4 Video URL + Usage Receipt"]
  E -->|"failed / moderated"| G["100% Automatic Refund"]
```

## Included Files & Examples

- [`python/client.py`](python/client.py) — Reusable zero-dependency Python 3 client (`create_task`, `wait_for_task`).
- [`examples/text_to_video.py`](examples/text_to_video.py) — Text-to-video generation + polling.
- [`examples/image_to_video.py`](examples/image_to_video.py) — Animate a first frame into video.
- [`examples/reference_to_video.py`](examples/reference_to_video.py) — Reference-guided video generation.
- [`node/quickstart.mjs`](node/quickstart.mjs) & [`node/poll.mjs`](node/poll.mjs) — Zero-dependency Node.js 20+ ESM scripts.
- [`typescript/client.ts`](typescript/client.ts) — Strictly typed zero-dependency TypeScript client for Next.js, Express, and Workers.
- [`examples/webhook_handler.mjs`](examples/webhook_handler.mjs) — Production webhook receiver for `callback_url` async delivery.
- [`curl/examples.sh`](curl/examples.sh) — Direct REST cURL commands with `Idempotency-Key`.
- [`scripts/estimate-cost.mjs`](scripts/estimate-cost.mjs) — Offline USD cost estimator (no API key needed).

## Why Use BeatAPI for Grok Imagine 3?

| Capability | BeatAPI (`grok-imagine-video-1.5`) | Typical Third-Party Wrappers |
| --- | --- | --- |
| **Verified Pay-As-You-Go Rates** | 480p (grok-imagine-video-1.5): **$0.025**/s · 720p (grok-imagine-video-1.5): **$0.05**/s · 1080p (grok-imagine-video-1.5): **$0.09**/s | Often marked up or bundled into expiring credits |
| **Pricing Benchmark** | fal list for 8s clips: $0.64 (480p) · $1.12 (720p) · $2.00 (1080p) — BeatAPI saves 64–69% on video and 35% on Image 2.0 | Opaque credit multipliers |
| **Failed / Moderated Jobs** | **100% automatic refund** to balance | Frequently non-refundable |
| **Idempotency & Retries** | Native `Idempotency-Key` header prevents duplicate charges | Rare or manual |
| **Unified Multi-Model Gateway** | One Bearer key unlocks video, image, audio, and LLM routes on `api.beatapi.io` | Separate keys & schemas per vendor |
| **Zero-Code Day-0 Upgrade** | Override `BEATAPI_MODEL` when next-gen model ID ships | Hardcoded routes require rewrites |

## Verified Live BeatAPI Pricing

| Tier | BeatAPI Rate | Notes |
| --- | --- | --- |
| `480p (grok-imagine-video-1.5)` | **$0.025** / second | $0.20 per 8s clip (69% off fal $0.64) |
| `720p (grok-imagine-video-1.5)` | **$0.05** / second | $0.40 per 8s clip (64% off fal $1.12) |
| `1080p (grok-imagine-video-1.5)` | **$0.09** / second | $0.72 per 8s clip (64% off fal $2.00; max 1 image) |

## Quick Start

```bash
git clone https://github.com/BeatAPI/grok-imagine-3-api.git
cd grok-imagine-3-api
cp .env.example .env
export BEATAPI_API_KEY=sk-your-beatapi-key

# 1. Estimate exact USD cost locally (zero API key needed)
node scripts/estimate-cost.mjs 10

# 2. Run zero-dependency Node.js 20+ example
node node/quickstart.mjs

# 3. Or run zero-dependency Python 3 examples
python3 examples/text_to_video.py
```

## Inline Examples

### Python 3 (Zero External Packages)

```python
from python.client import create_task, wait_for_task

task = create_task({
    "model": "grok-imagine-video-1.5",
    "prompt": "Golden-hour drone shot sweeping over emerald coastal cliffs, natural ocean waves.",
    "duration": 8,
    "resolution": "720p",
    "aspect_ratio": "16:9",
})
result = wait_for_task(task["id"])
print(result["output"]["url"])
```

### cURL (Create & Poll)

```bash
# Submit task
curl -sS -X POST "https://api.beatapi.io/v1/videos/tasks" \
  -H "Authorization: Bearer $BEATAPI_API_KEY" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: $(uuidgen)" \
  -d '{
    "model": "grok-imagine-video-1.5",
    "prompt": "Tracking shot through a sunlit bamboo grove, crisp wind audio.",
    "duration": 8,
    "resolution": "720p",
    "aspect_ratio": "16:9"
  }'

# Poll result
curl -sS "https://api.beatapi.io/v1/tasks/TASK_ID" \
  -H "Authorization: Bearer $BEATAPI_API_KEY"
```

## Request Parameters & Switching Models

| Parameter | Type | Live Values / Limits | Notes |
| --- | --- | --- | --- |
| `model` | `string` | `grok-imagine-video-1.5` | Defaults to `grok-imagine-video-1.5`; override via `BEATAPI_MODEL`. |
| `prompt` | `string` | 1–4,096 chars | Scene, camera motion, lighting, and sound direction. |
| `duration` | `integer` | 1–15 seconds | Whole seconds billed only on succeeded tasks. |
| `resolution` | `string` | `480p`, `720p`, `1080p` | Controls per-second pricing tier. |
| `aspect_ratio` | `string` | `1:1`, `16:9`, `9:16`, `3:2`, `2:3`, `auto` | **Omit when passing `images` on `grok-imagine-video-1.5`.** |
| `images` | `string[]` | Up to 1 HTTPS URL | Single first-frame image for image-to-video (cannot combine with `reference_images`). |
| `reference_images` | `string[]` | Up to 7 HTTPS URLs | Multi-reference guidance (`reference_images (1–7 URLs)`; 1080p accepts at most 1 image). |

To switch models—including moving to a new release on Day 0 without touching code—override `BEATAPI_MODEL`:

```bash
BEATAPI_MODEL=grok-imagine-video-1.5 python3 examples/text_to_video.py
```

## Production Prompt & Workflow Cookbook (Grok Imagine Video 1.5 / Grok Imagine 3 Watchlist)

Live `grok-imagine-video-1.5` on BeatAPI delivers **64–69% lower pricing than fal** (**$0.20 / $0.40 / $0.72 per 8s clip** at 480p/720p/1080p) alongside companion **Grok Imagine Image 2.0** (`$0.026/img`):

### Recipe 1: High-Volume 8s Social Video Generation at 720p (`$0.40/clip`)
- Default `duration: 8`, `resolution: "720p"`, `aspect_ratio: "9:16"` (64% below fal’s `$1.12`):
  > *"Dynamic low-angle tracking shot following a matte-silver electric coupe accelerating through a rain-slicked neon tunnel at dusk, crisp water spray and lens reflections."*

### Recipe 2: Multi-Reference Continuity (`reference_images`, 1–7 URLs)
- At `480p` or `720p`, supply up to 7 `reference_images` to anchor subjects and locations; at `1080p` (`$0.72/8s`), supply at most 1 image and **omit `aspect_ratio`** when passing a first-frame `images` array.

### Recipe 3: Image-First Storyboarding with `grok-imagine-image-2.0`
- Generate keyframe stills first on `POST /v1/images/tasks` with `model: "grok-imagine-image-2.0"` (**$0.026/img**, 35% off fal), then animate the approved frame on `grok-imagine-video-1.5`.

## Live Gateway Contract & Practical Notes

- **Gateway Base URL:** `https://api.beatapi.io`
- **Create Task Endpoint:** `POST /v1/videos/tasks`
- **Task Status Endpoint:** `GET /v1/tasks/{task_id}`
- **Media Upload Endpoint:** `POST /v1/files` (raw binary body + exact `Content-Type` + explicit `Content-Length`)
- **Default Live Model:** `grok-imagine-video-1.5` (selectable live models: `grok-imagine-video-1.5`)
- Strict OpenAPI schema (`additionalProperties: false`): supports `duration` (1–15s, default 8), `resolution` (`480p`/`720p`/`1080p`), `aspect_ratio`, `images` (1 first-frame), and `reference_images` (1–7 URLs).
- Do NOT combine `images` with `reference_images`, and omit `aspect_ratio` whenever a first-frame `images` URL is passed.
- At `1080p`, supply at most 1 image; `480p` and `720p` accept up to 7 `reference_images`.
- For still images with the same BeatAPI key, call `grok-imagine-image-2.0` on `POST /v1/images/tasks` at $0.026/img (35% off fal, up to 5 reference images).

## Troubleshooting & HTTP Status Codes

| HTTP Status | Meaning | How to Fix |
| --- | --- | --- |
| `401 Unauthorized` | Missing or invalid `BEATAPI_API_KEY` | Generate or rotate your Bearer key at [beatapi.io/dashboard/apikeys](https://beatapi.io/dashboard/apikeys). |
| `402 Payment Required` | Insufficient USD balance for selected tier | Top up your BeatAPI balance; failed jobs are refunded automatically. |
| `413 / 415` | Upload file exceeds size limit or unsupported MIME | Keep images/audio ≤ 50 MB and videos ≤ 100 MB; send raw bytes with exact `Content-Type` & `Content-Length`. |
| `422 Unprocessable Entity` | Parameter outside live model contract | Do not send `aspect_ratio` alongside `images` on `grok-imagine-video-1.5`; verify duration/resolution bounds. |
| `429 Too Many Requests` | Short-term burst rate limit hit | Respect `Retry-After` and reuse the same `Idempotency-Key` when retrying safely. |
| `status: "failed"` | Upstream render or safety check failed | Inspect `task.error.message`; BeatAPI automatically refunds failed tasks. |

## Frequently Asked Questions (FAQ)

### 1. Is Grok Imagine 3 / Grok Imagine officially released yet?
No. xAI (Grok Imagine) has not launched a confirmed public `grok-imagine-3` API endpoint yet. Rather than shipping fake placeholders, this API starter kit runs today against BeatAPI’s live **`grok-imagine-video-1.5`** production route and lets you switch on Day 0 via `BEATAPI_MODEL`.

### 2. How much does it cost to run Grok Imagine 3 via BeatAPI?
Live Grok Imagine Video 1.5 on BeatAPI: 480p $0.025/s ($0.20/8s, 69% off fal) · 720p $0.05/s ($0.40/8s, 64% off) · 1080p $0.09/s ($0.72/8s, 64% off); Image 2.0 $0.026/img. There is no monthly seat subscription—you only pay for succeeded output seconds.

### 3. How do I switch models when a new Grok Imagine 3 model ID launches?
Set `BEATAPI_MODEL=<new-model-id>` (or pass the `model` parameter directly in your API starter kit). Because BeatAPI normalizes `POST /v1/videos/tasks` and `GET /v1/tasks/{task_id}`, your integration keeps working without rewriting request or polling logic.

### 4. Does this support reference inputs and watermark-free output?
Yes. Live `grok-imagine-video-1.5` accepts up to **7 reference images** (`reference_images (1–7 URLs)`) with resolutions up to **1080p** and clean watermark-free MP4 output.

### 5. Do I get charged if a generation fails or hits content moderation?
No. BeatAPI automatically refunds 100% of the task charge when a job ends in `failed` or `canceled` status, and every `POST` request includes an `Idempotency-Key` to prevent duplicate billing on network retries.

### 6. Do I need to install third-party SDKs to run the Python, Node.js, or TypeScript examples?
No. The Python 3 scripts (`urllib.request`), Node.js 20+ scripts (native `fetch`), and strict TypeScript client all use zero external runtime packages, so you can clone the repo and integrate immediately.

## Running Tests

```bash
python3 -m unittest discover -s tests -v
node --test tests/test_estimator.mjs
bash -n curl/examples.sh
```

## Related BeatAPI Projects

- **Live BeatAPI Model Page & Playground:** [beatapi.io/grok-imagine-video-1.5-api](https://beatapi.io/grok-imagine-video-1.5-api)
- **Grok Imagine Image 2.0 API ($0.026/img):** [beatapi.io/grok-imagine-image-2.0-api](https://beatapi.io/grok-imagine-image-2.0-api)
- **Grok Imagine Video 1.5 vs Veo 3.1:** [beatapi.io/blog/grok-imagine-video-1-5-vs-veo-3-1](https://beatapi.io/blog/grok-imagine-video-1-5-vs-veo-3-1)
- **Grok API Pricing Overview:** [beatapi.io/blog/grok-api-pricing](https://beatapi.io/blog/grok-api-pricing)
- **All BeatAPI Models:** [beatapi.io/models](https://beatapi.io/models)
- **MCP Server (Claude / Cursor / Glama):** [BeatAPI/grok-imagine-3-mcp](https://github.com/BeatAPI/grok-imagine-3-mcp)
- **ComfyUI Custom Nodes:** [BeatAPI/grok-imagine-3-comfyui](https://github.com/BeatAPI/grok-imagine-3-comfyui)
- **n8n Community Node:** [BeatAPI/n8n-nodes-grok-imagine-3](https://github.com/BeatAPI/n8n-nodes-grok-imagine-3)
- **BeatAPI CLI & Agent Skill:** [BeatAPI/beatapi-cli](https://github.com/BeatAPI/beatapi-cli) · [BeatAPI/beatapi-skill](https://github.com/BeatAPI/beatapi-skill)

## License

MIT — see [LICENSE](LICENSE).
