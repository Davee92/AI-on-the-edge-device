# AI-on-the-edge-device – Davee fork (hu-mod)

Fork of jomjol/AI-on-the-edge-device for one ESP32-CAM water meter reader.
Goals: Hungarian web UI, fewer misreadings, new UI design. Must stay installable through the stock OTA page.

## Build
- ESP-IDF via PlatformIO, env `esp32cam` (`code/platformio.ini`); not Arduino.
- Submodules required: `git submodule update --init --recursive`.
- Pushing to GitHub runs `.github/workflows/build.yaml`; its `AI-on-the-edge-device__update__*` artifact is the OTA package (firmware.bin + html/ + config/*.tflite).
- Firmware-only changes: the OTA page also accepts a bare `firmware.bin`.

## Rules
- Stability first; keep changes small and close to upstream so upstream fixes can be merged.
- Never rename or remove existing config.ini parameters; new ones need defaults that work with old configs.
- Web UI is served from the SD card (`sd-card/html`), keep it vanilla JS, no build step.

## Local changes
- Ambiguous digit correction: `ClassFlowCNNGeneral::getAmbiguousDigits`, `ClassFlowPostProcessing::correctAmbiguousDigit`.
  Runs only if a reading would be rejected and MaxRateValue is enabled. Test: `code/test/components/jomjol-flowcontroll/test_flow_pp_ambiguous.cpp`.
