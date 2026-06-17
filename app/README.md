# TideSign

Decentralized software signing authority powered by TideCloak.

## What it is

TideSign lets platform owners (app stores, OS vendors, enterprise distribution) approve and sign software updates without any party ever holding a usable private signing key. All approvals are enforced by Tide policies, encrypted payloads, and Doken delegation.

## How to run

```bash
cd app
npm install
npm run dev
```

Login via TideCloak (already configured to http://192.168.1.144:8080).

## Pages & features

- `/` — Branded TideSign login page
- `/home` — Dashboard with stats and quick links to all features
- `/submit` — Submit app for signing (uses `doEncrypt` to seal payload)
- `/review` — Review queue with quorum approval flow (Tide policy simulation)
- `/signatures` — List of issued signatures with officer quorum proof
- `/audit` — Immutable policy change log (Tide IGA style)

## What's mocked vs real

- Tide primitives (`doEncrypt`, Doken, policy quorum) are real via TideCloak SDK
- Signature issuance and persistent storage are simulated for demo
- No real key material ever exists or is handled

All flows are designed for end-to-end runner walkthrough: fill → submit → visible result.
