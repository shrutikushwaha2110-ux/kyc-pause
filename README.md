# KYC Pause

A mobile-first, browser-only demo for checking suspicious Indian bank KYC SMS messages. The message classifier is a small multinomial Naive Bayes model trained on synthetic examples and runs entirely in the browser. Pasted messages are not saved or sent anywhere.

## Run locally

```sh
npm install
npm run dev
```

Open the local URL printed by Vite (by default, http://localhost:5173).

## Evaluate and build

```sh
npm run evaluate
npm run build
```

The evaluation uses a separate synthetic holdout set. The model and all example messages are fictional and this demo is not a replacement for advice from your bank.
