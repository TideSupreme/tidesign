Hello, Sharks.

What if the gatekeepers of every app store and operating system could approve software for billions of devices — without ever holding the single key that, if stolen or abused, could instantly compromise the entire ecosystem?

Today, Apple, Google, Microsoft, and every major platform vendor rely on a handful of private signing keys. When those keys leak — as they did in the 2017 CCleaner attack and multiple browser extension hijackings — malicious code gets a valid signature and reaches users before anyone can react. There's no technical way around it: the store needs the key to sign, so the key becomes the ultimate single point of failure and the ultimate target for insiders and attackers alike.

We built TideSign. A signing authority where developers submit apps, reviewers approve under cryptographically enforced policies, and valid signatures are produced — yet no organization, no employee, and no attacker ever possesses a usable private key.

This only works because of TideCloak. Tide's IAMService lets us define org policies — any two of three signing officers must approve — and seal the submission payload so even the reviewers themselves can't read the contents until quorum is reached. Doken delegation hands a reviewer exactly the scoped capability to sign one artifact for one hour, revocable instantly, with no credential to steal. Forseti contracts embed the approval rules directly into the token, so the signature server enforces policy that no client can bypass. And doEncrypt ensures every submission is encrypted to the policy itself — the server physically cannot decrypt it without the Tide network executing the quorum. Remove TideCloak and you are back to the old world: someone, somewhere, must hold the god-mode key.

This is for every platform owner, every enterprise app store, every regulated software distribution channel that needs to prove to regulators, users, and partners that no single actor can ever forge or suppress an approval.

Only TideCloak makes the key disappear while keeping the signatures flowing. That's the world we're building.