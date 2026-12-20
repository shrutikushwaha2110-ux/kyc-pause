# KYC Pause

A bank message asks you to share a verification code. Another warns you **never** to share it. KYC Pause runs both through a browser classifier and highlights the phrases that explain the difference.

[Try the live app](https://kyc-pause-gamma.vercel.app/) · [Classifier](src/model.js) · [Evaluation script](scripts/evaluate.js)

![KYC Pause showing a fictional message, its suspicious phrases and a suggested next step](docs/preview.jpg)

## Try three cases

1. Select **Try an example** to load a fictional bank text. Compare the highlighted excerpts with the suggested action.
2. Open **Try benign or ambiguous examples**. Compare a routine reminder with a message that lacks enough context.
3. Choose **Clear**. Classification runs on the device. The app neither uploads pasted messages nor opens embedded links.

## Run locally

Use Node.js 22 or 24 and npm. No database or API key is required.

```sh
git clone https://github.com/shrutikushwaha2110-ux/kyc-pause.git
cd kyc-pause
npm ci
npm run dev
```

Open the local URL printed by Vite, usually [localhost:5173](http://localhost:5173). In a second terminal at the repository root, run `npm run evaluate` for the checks or `npm run build` to produce the static site in `dist/`.

## How decisions are made

[The model](src/model.js) uses multinomial Naive Bayes trained on 40 synthetic messages, evenly split between suspicious and benign examples. Separate rules catch direct requests for verification codes and distinguish them from warnings. [The React interface](src/main.jsx) shows up to three matching excerpts.

| Result | Interpretation |
| --- | --- |
| Suspicious | The message contains cues associated with a scam. |
| Unclear | The message provides too little evidence for a decision. |
| Few scam indicators | The checker found few known cues. The sender remains unverified. |
| Outside scope | The message concerns another topic, such as parcel delivery. |

## Evaluation and limits

The evaluation script passed **34 checks**, including all 10 held-out synthetic messages. Five were scam-like and five were benign. Other checks cover unrelated messages, warning language and suggested actions.

This small synthetic exercise cannot establish real-world accuracy. The checker covers English bank KYC messages and cannot authenticate a bank or sender.
