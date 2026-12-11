# Light Fright — Technical Architecture Overview

This document outlines the core engineering systems behind **Light Fright (`v1.1.7`)**, focusing on real-time rendering performance, procedural audio synthesis, distributed multiplayer state reconciliation, and multi-target storefront packaging.

---

## 1. Real-Time 2D Canvas Engine & Dynamic Lighting

- **Decoupled Simulation & Render Loop:** Fixed-delta physics updates drive player movement, monster pursuit/patrol AI, flashlight battery drain, stun-burst cooldowns, trap hazards, and lantern ignition independently of display refresh rate.
- **Dynamic Directional Flashlight & Fog-of-War:** Each frame composites an offscreen darkness mask carved by directional flashlight cones, ambient glowstick radii, ignited lantern halos, and proximity co-op tether beams.
- **Offscreen Sprite Chroma-Key Optimization:** Raw artwork is downscaled on offscreen canvases (`maxDim = 448`, `{ willReadFrequently: true }`) and preloaded in staggered batches so lobby boot never blocks the main thread.
- **Pause-Safe Timestamps:** Pausing shifts all active buff, stun, immunity, and level-timer timestamps forward by exact pause duration on resume, preventing pause-time battery or score exploits.

---

## 2. Zero-Dependency Procedural Web Audio Synthesizer

- **100% Web Audio API Synthesis:** Rather than shipping `39+ MB` of `.wav` music and SFX loops, Light Fright synthesizes all 10 chamber soundtracks, menu/cinematic themes, footsteps, flashlight clicks, monster roars, and ambient cathedral stone reverb procedurally using oscillators, `BiquadFilterNode` threat-adaptive lowpass sweeps, `ConvolverNode` impulse responses, and a master `DynamicsCompressorNode` peak limiter.
- **Impact:** Cut mobile APK downloads by **69%** (`74.8 MB → 22.8 MB`) and eliminated HTTP audio-fetch latency completely.
- **Audio Lifecycle Resilience:** Handles browser autoplay policies, modal/cutscene suspension, custom Jukebox track restoration, and Android `onPause`/`onResume` WebView focus events cleanly.

---

## 3. Real-Time 2-Player Multiplayer (Firebase Firestore)

- **Coalesced Delta Sync (`200ms`):** Player coordinates, flashlight angle, battery, stun pulses, and lantern/power-up state are coalesced and synced via dotted-key Firestore patches so concurrent player actions never overwrite each other.
- **Conflict-Free Monotonic State Merging:** Incoming remote snapshots merge `lanterns` monotonically (`isLit` never reverts to unlit) and preserve local active revive channels (`reviveChannelMs`) across network ticks.
- **Resilience & Failover:** A `10s` `lastSeenAt` heartbeat watchdog detects silent partner disconnects, cleanly transitions Co-Op games to Solo mode with carried team lives, or awards forfeit victory in Versus duels.
- **Hardened Security Rules:** See [`../showcase/firestore.rules`](../showcase/firestore.rules) for the declarative schema, ownership, and range-bound validation rules deployed to Firestore.

---

## 4. Cross-Platform Input & Multi-Binary Release Pipeline

A single TypeScript codebase ships **7 distinct production deliverables** across 4 storefronts:

1. **Amazon Fire TV (Full Game & Free Demo):** Multi-binary `com.lightfright.game` / `com.lightfright.amazon.demo` APKs with `LEANBACK_LAUNCHER`, `@drawable/tv_banner`, custom `MainActivity.java` `dispatchKeyEvent` remote/D-pad forwarding, and 10-foot UI hints.
2. **Amazon Fire Tablet (Full Game & Free Demo):** Standard `LAUNCHER`-only APKs locked to `sensorLandscape` with responsive touchscreen controls and compact HUD pills.
3. **itch.io Android Mobile (Full Game):** `fullUser` rotation-enabled signed APK.
4. **Web Full Game (Firebase Hosting / Handshake) & itch.io Web Demo:** Lazy-split Vite builds (`index.html` with `#030508` instant pre-paint crest) plus compile-time dead-code elimination (`__DEMO_BUILD__`) ensuring zero Full Game progression leaks into Demo builds.
5. **Automated Binary & Regression Auditing:** Release scripts verify `aapt` badging, `AndroidManifest.xml` orientation/Leanback flags, `apksigner` v2 certificate SHA-256 integrity, embedded JS bundle hashes, and headless Playwright cold-start/HUD regressions before every release.
