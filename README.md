# Decentralized Platform for Digital Certificate Issuance and Verification

Educational institutions issue credentials tied to a recipient wallet. The PA1 design uses a custom Solidity registry. It has no NFT minting, approvals or transfers. Holders keep the original document off-chain.

## Capstone midterm

Two of eight required PA1 features are demonstrated locally. FR-08 is optional. This measures requirement coverage, not hours spent.

| Requirement | Demonstration |
|---|---|
| FR-07 | Only the deployer can register an issuer. Duplicate and zero addresses are rejected. |
| FR-01 | Only a registered address can issue a credential. The administrator also needs registration to issue. |

## Run locally

Tested with Node.js 24.11.1 and npm. From the repository root run

```sh
npm ci
npm test
npm run demo
```

Each run uses a fresh in-memory Hardhat chain and test accounts. No wallet, private key or test ETH is needed. The demo first rejects the university, has the administrator register it, then issues credential #1. Compare the registered university with the issuer printed in the record.

The contract stores an ID, issuer, fixed recipient, block timestamp and document hash. The demo hashes sample text with ethers.id. No personal details or files are uploaded. A hash alone does not guarantee privacy.

## Remaining MVP work

- FR-02 and FR-03. Add the issuer form, handle names off-chain, review public title and date fields, verify file fingerprints and test at least 50 issuances.
- FR-04, FR-05 and FR-06. Build wallet-free verification, unknown-ID handling, status display and issuer-only revocation with date and reason.
- FR-09. Add shareable verification links. FR-08 holder listings are optional.
- Connect the vanilla JavaScript client through ethers.js and test on Sepolia. The existing prototype.html is a standalone mockup.

## Team & Supervisor

| Name | Role | Contact |
|------|------|---------|
| Rakymov Alikhan | Developer | 240164@astanait.edu.kz |
| Kydyrbekova Aigerim Balgabaevna, PhD | Supervisor | Aigerim.Kydyrbekova@astanait.edu.kz |

**Group:** SE-2413 · Astana IT University

---

## License

MIT
