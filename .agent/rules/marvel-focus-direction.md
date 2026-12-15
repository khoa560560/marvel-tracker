# Marvel Tracker — Project Focus & Development Direction

These rules apply ONLY to the Marvel Tracker project (never to other projects or global rules).

## 1. Core Focus vs Secondary Feature
- **Primary Focus:** Marvel Tracker (library, Earth classification, Marvel data, J.A.R.V.I.S.) and **Marvel Cinema**.
- **Secondary Feature:** **T1 Legacy Arena** (kept strictly for watching videos with friends).

## 2. Feature & UI Scope Policy
- If an upgrade or feature request mentions only Marvel (or does not explicitly mention T1), the default scope is **Marvel only** — do NOT automatically expand scope to T1.
- Do NOT automatically copy new Marvel features into T1.
- Do NOT synchronize visual design or seat/auditorium styling between Marvel Cinema and T1 Legacy Arena.
- Do NOT require feature parity between the two cinemas.
- Only upgrade T1 features or UI when the user explicitly requests it.

## 3. J.A.R.V.I.S. Availability
- J.A.R.V.I.S. is available on the **main Marvel Tracker page** and inside **Marvel Cinema**.
- J.A.R.V.I.S. is **disabled and hidden** inside **T1 Legacy Arena** (no floating button, no chatbox, auto-closed if previously open, no unnecessary initialization).

## 4. Shared Infrastructure & Maintenance
- Continue sharing core technical infrastructure (Supabase Realtime, Watch Party engine, WebRTC engine, Desktop launcher) to keep resource usage and cost at 0.
- Bug fixes, security fixes, and stability fixes in shared infrastructure must still be maintained for both cinemas.
- Preserve existing T1 Legacy Arena functionality (3D auditorium, seating, Hall of Fame, Oxygen Station, effects, Link Playback, Live Tab, realtime chat, presence, host controls, isolated room IDs).
