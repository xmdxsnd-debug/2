// Word-timestamped transcript with Whisper (runs locally through @huggingface/transformers).
// Usage: node tools/transcribe-words.mjs <audio> <out.json>
// Model files: MODELS_DIR env var if set (e.g. a folder that already holds onnx-community/whisper-small.en_timestamped),
// otherwise ./.models (downloaded once on first use, ~250 MB, then offline).
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
const [file, outPath] = process.argv.slice(2);
const mod = await import('@huggingface/transformers');
const {pipeline, env} = mod.env ? mod : mod.default;
env.cacheDir = process.env.MODELS_DIR || path.resolve('.models');
const raw = execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-i', file, '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], {maxBuffer: 1 << 30});
const audio = new Float32Array(raw.buffer, raw.byteOffset, raw.length / 4);
const asr = await pipeline('automatic-speech-recognition', 'onnx-community/whisper-small.en_timestamped', {dtype: 'q8'});
const out = await asr(audio, {chunk_length_s: 30, stride_length_s: 5, return_timestamps: 'word'});
const words = out.chunks.map((c) => ({w: c.text.trim(), s: c.timestamp[0], e: c.timestamp[1]}));
fs.writeFileSync(outPath, JSON.stringify({text: out.text.trim(), words}, null, 1));
console.log(`words: ${words.length}`);
