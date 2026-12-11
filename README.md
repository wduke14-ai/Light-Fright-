<div align="center">

# LIGHT FRIGHT

### Top-Down Tactical Survival-Horror Labyrinth Game (Web • Android • Amazon Fire TV & Fire Tablet)

[![Play Free Web Demo on itch.io](https://img.shields.io/badge/▶%20PLAY%20FREE%20WEB%20DEMO-itch.io-FA5C5C?style=for-the-badge&logo=itch.io&logoColor=white)](https://green-hood.itch.io/light-fright-demo)
[![Full Game on Amazon Appstore](https://img.shields.io/badge/FULL%20GAME-Amazon%20Appstore-FF9900?style=for-the-badge&logo=amazon&logoColor=white)](https://www.amazon.com/dp/B0HPZ3V6SY)

![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![HTML5 Canvas](https://img.shields.io/badge/HTML5%20Canvas-E34F26?style=flat-square&logo=html5&logoColor=white)
![Web Audio API](https://img.shields.io/badge/Procedural%20Web%20Audio-0EA5E9?style=flat-square)
![Firebase](https://img.shields.io/badge/Firebase-FFCA28?style=flat-square&logo=firebase&logoColor=black)
![Capacitor / Android / Fire OS](https://img.shields.io/badge/Capacitor%20%2F%20Fire%20OS-119EFF?style=flat-square&logo=capacitor&logoColor=white)

<br />

<img src="./media/banner_lobby.png" alt="Light Fright Title Screen" width="880" />

</div>

---

## Play It Live

- **Free Browser Demo (Chamber 1):** [**Play on itch.io →**](https://green-hood.itch.io/light-fright-demo)
- **Full Game (10 Chambers + Online Co-Op & Versus):** [**Amazon Appstore (Fire TV & Fire Tablet) →**](https://www.amazon.com/dp/B0HPZ3V6SY)

---

## Overview

**Light Fright** is a commercial, cross-platform survival-horror labyrinth game I designed, engineered, optimized, and shipped across **Web, Android Mobile, Amazon Fire Tablet, and Amazon Fire TV**.

Players navigate 10 procedurally populated chambers armed only with a directional flashlight, tactical stun bursts, and deployable glowsticks—evading unique chamber monsters (Shade Wraith, Vampire, Mummy, Werewolf, Frankenstein's Monster, Drowned Pirate, Giant Spider, Carnivorous Plant, Poltergeist, and the Dread Void Reaper) while igniting 5 sacred lanterns to stabilize the exit portal.

### Play Modes
- **Solo Campaign:** 10 progressive chambers with sequential unlocking, intro/midpoint/ending 16-bit story cutscenes, and cloud-synced progression.
- **2-Player Online Co-Op:** Real-time multiplayer over Firebase Firestore with automatic proximity light-beam tethering (`+25%` shared beam boost), shared team lives, and partner revive channeling.
- **2-Player Online Versus Duel:** Competitive lantern-ignition race with live score tracking, sudden-death tie-breakers, and host-validated rematches.
- **PC Local 2-Player Co-Op:** Same-screen couch co-op supporting shared keyboard (`WASD` + Arrows) or hybrid keyboard + USB/Bluetooth gamepad routing.

---

## Gameplay Showcase

| Solo Mode — Dynamic 2D Flashlight & Wraith | 2-Player Co-Op — Dual Beams & Proximity Tether |
| :---: | :---: |
| ![Solo Graveyard Gameplay](./media/gameplay_solo_graveyard.png) | ![2-Player Co-Op Crypt Gameplay](./media/gameplay_coop_crypt.png) |

| Chamber 10 Final Boss — Grim Reaper & Multi-Horror | Mid-Campaign Hazard — Dynamic Shadow Cone |
| :---: | :---: |
| ![Chamber 10 Void Reaper Co-Op](./media/gameplay_online_void.png) | ![Carnivorous Plant Encounter](./media/gameplay_carnivorous_plant.png) |

---

## Measured Engineering & Performance Highlights

| Area | Before | After (`v1.1.7`) | Engineering Approach |
| :--- | :---: | :---: | :--- |
| **Cold-Start Time to Interactive** | `4.70s` | **`1.39s`** (`3.4×` faster) | Route & modal `React.lazy` code-splitting (`244 kB` entry / `60 kB` gzip), non-blocking async font loading, instant dark `#030508` pre-paint boot crest |
| **Android / Fire OS APK Size** | `74.8 MB` | **`22.8 MB`** (`-69%`) | Replaced `52 MB` of static `.wav` audio & unused previews with a zero-dependency procedural 16-bit Web Audio synthesizer |
| **Web HTML5 Bundle Size** | `69.1 MB` | **`17.9 MB`** (`-74%`) | Asset pruning + Vite/Rolldown chunk splitting + POSIX archive packaging |
| **Offscreen Sprite Processing** | Main-thread boot hitch | **Smooth 60 FPS** | Downscaled offscreen chroma-keying (`maxDim = 448`, `willReadFrequently: true`) + staggered background sprite preloading |

---

## System Architecture

```mermaid
flowchart TB
    subgraph Client["Cross-Platform Client (React + TypeScript + HTML5 Canvas)"]
        UI["Lobby, Modals & Responsive HUD\n(Touch • Keyboard • Gamepad • Fire TV D-Pad)"]
        Engine["60 FPS Canvas Engine\n(Raycast Flashlight • Collision • Enemy AI • Particles)"]
        Audio["Procedural Web Audio Synthesizer\n(10 Chamber Soundtracks • Spatial SFX • Cathedral Reverb)"]
    end

    subgraph Cloud["Firebase Backend"]
        Auth["Anonymous Auth"]
        FS["Cloud Firestore\n(200ms Coalesced Delta Sync • Leaderboards • Cloud Saves)"]
        Rules["Declarative Security Rules\n(Schema, Type, Range & Ownership Validation)"]
    end

    subgraph Native["Native & Storefront Packaging"]
        Cap["Capacitor Android Bridge\n(Sticky Immersive • Fire TV KeyEvent Forwarding • Dark Splash)"]
        Stores["Multi-Binary Release Pipeline\n(Fire TV Leanback • Fire Tablet • Android Mobile • itch.io Web)"]
    end

    UI <--> Engine
    Engine --> Audio
    Engine <--> FS
    Auth --> FS
    Rules -. "Enforces" .-> FS
    Client --> Cap --> Stores
```

For a deeper technical breakdown of the rendering pipeline, multiplayer state reconciliation, audio synthesis, and multi-binary Android/Fire OS build automation, see [**`docs/ARCHITECTURE.md`**](./docs/ARCHITECTURE.md).

---

## Curated Code Samples (`showcase/`)

To protect live commercial IP while still letting hiring managers and senior engineers inspect real production code quality, this public repository includes standalone, non-runnable reference modules from the production codebase:

- [**`showcase/firestore.rules`**](./showcase/firestore.rules) — Production Cloud Firestore Security Rules enforcing strict schema allow-lists (`hasOnly`), type/range checks, anti-tampering bounds, and authenticated owner-only write guards.
- [**`showcase/platform.ts`**](./showcase/platform.ts) — Cross-platform runtime detection layer cleanly routing Fire TV 10-foot remotes, Fire Tablets, mobile touchscreens, desktop browsers, and Electron builds from a single codebase.

> **Note for Hiring Managers & Recruiters:** Full commercial source code is maintained in a private repository to protect the live Amazon Appstore and itch.io releases. I am happy to walk through the complete private codebase live during technical interviews.

---

## License & Copyright

**Copyright © 2026 Light Fright. All Rights Reserved.**  
See [`LICENSE`](./LICENSE) for full terms.
