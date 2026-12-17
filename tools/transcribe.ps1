# Word-timed transcript that does not drop spans: Whisper runs on 22 s windows that overlap by 2 s,
# then tools/merge-words.mjs keeps each word from the window where it sits in the middle.
# Usage: powershell tools/transcribe.ps1 episodes/<slug> <audio file name>
param([string]$ep, [string]$audio)
$ep = (Resolve-Path $ep).Path
$tool = (Resolve-Path "$PSScriptRoot").Path
$dur = [double](ffprobe -v error -show_entries format=duration -of csv=p=0 "$ep\$audio")
New-Item -ItemType Directory -Force "$ep\asr" | Out-Null
Remove-Item "$ep\asr\*" -ErrorAction SilentlyContinue
ffmpeg -v error -y -i "$ep\$audio" -ac 1 -ar 16000 "$ep\asr\full16k.wav"
# run from the project folder: Whisper comes from this project's own node_modules (@huggingface/transformers)
for ($a = 0; $a -lt $dur; $a += 20) {
  $name = "{0:000}" -f $a
  ffmpeg -v error -y -ss $a -t 22 -i "$ep\asr\full16k.wav" "$ep\asr\w$name.wav"
  node "$tool\transcribe-words.mjs" "$ep\asr\w$name.wav" "$ep\asr\w$name.json" | Out-Null
}
node "$tool\merge-words.mjs" $ep
