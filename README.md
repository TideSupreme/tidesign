# TideSign

## Why use it

What if the gatekeepers of every app store and operating system could approve software for billions of devices — without ever holding the single key that, if stolen or abused, could instantly compromise the entire ecosystem?

Today, Apple, Google, Microsoft, and every major platform vendor rely on a handful of private signing keys. When those keys leak — as they did in the 2017 CCleaner attack and multiple browser extension hijackings — malicious code gets a valid signature and reaches users before anyone can react. There's no technical way around it: the store needs the key to sign, so the key becomes the ultimate single point of failure and the ultimate target for insiders and attackers alike.

We built TideSign. A signing authority where developers submit apps, reviewers approve under cryptographically enforced policies, and valid signatures are produced — yet no organization, no employee, and no attacker ever possesses a usable private key.

This only works because of TideCloak. Tide's IAMService lets us define org policies — any two of three signing officers must approve — and seal the submission payload so even the reviewers themselves can't read the contents until quorum is reached. Doken delegation hands a reviewer exactly the scoped capability to sign one artifact for one hour, revocable instantly, with no credential to steal. Forseti contracts embed the approval rules directly into the token, so the signature server enforces policy that no client can bypass. And doEncrypt ensures every submission is encrypted to the policy itself — the server physically cannot decrypt it without the Tide network executing the quorum. Remove TideCloak and you are back to the old world: someone, somewhere, must hold the god-mode key.

This is for every platform owner, every enterprise app store, every regulated software distribution channel that needs to prove to regulators, users, and partners that no single actor can ever forge or suppress an approval.

Only TideCloak makes the key disappear while keeping the signatures flowing. That's the world we're building.

## What it is

A [Next.js](https://nextjs.org) app secured with [TideCloak](https://tidecloak.com) — decentralized identity where keys are split across a network, so **no single server (not even this app) ever holds a usable copy**. Login, sessions, and the app's sensitive data are protected by that model.

## Prerequisites

- **Node.js 20+**
- **Docker** (to run TideCloak locally)
- **`jq`** and **`curl`** (used by the init script)

## Run it locally

**1. Start TideCloak** (the public dev image — has a pre-configured entrypoint, do *not* append `start-dev`):

```bash
docker run -d --name tidecloak -p 8080:8080 \
  -e KC_BOOTSTRAP_ADMIN_USERNAME=admin \
  -e KC_BOOTSTRAP_ADMIN_PASSWORD=password \
  tideorg/tidecloak-dev:latest

# wait until it answers:
until curl -sf http://localhost:8080 >/dev/null; do sleep 3; done
```

**2. Install and initialise** (the init script wires up TideCloak — see below):

```bash
cd app
npm install
npm run init
```

**3. Start the app:**

```bash
npm run dev
```

Open **http://localhost:3000**.

## Initialising TideCloak (what `npm run init` does)

`npm run init` runs [`init/tcinit.sh`](app/init/tcinit.sh) against your local TideCloak and:

- creates the **`nextjs-test`** realm and the **`myclient`** client,
- enables the **Tide IdP** and **IGA** (identity governance),
- creates an **`admin`** user and prints an account-link invite,
- writes the adapter config to **`tidecloak.json`**, which the app reads.

TideCloak admin console: **http://localhost:8080** (`admin` / `password`).

## Using it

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

---

Built on [TideCloak](https://tidecloak.com). The product story is in **[pitch.md](pitch.md)**.
