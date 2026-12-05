# KYC Pause

## Live app

**http://127.0.0.1:5173/**

This is the local demo URL on the development machine. To start it again, run `npm.cmd run dev` from the repository root.

## Three-step evaluator walkthrough

1. Paste a real English bank KYC SMS into **Paste a message**, or click **Try an example** to run the classifier immediately on a fictional suspicious KYC text.
2. Read the safe next action first, then the verdict and cues. The exact matching excerpts are highlighted in the original message.
3. Use **Try benign or ambiguous examples** to run the lookalike reminder and low-context message through the same classifier. Click **Clear** to reset the screen.

## The app's approach

KYC Pause lets people check real English bank KYC messages before acting. Its current focus is one scam type: fake Indian bank KYC SMS messages. The training and evaluation examples are synthetic; real messages pasted by users are checked in the browser. The app does not contact a bank, open links or phone numbers, or ask users to forward messages. Manual paste is always available; clipboard text is read only after the user clicks **Paste from clipboard**.

The browser runs a small multinomial Naive Bayes classifier trained on 40 synthetic examples (20 suspicious and 20 benign). It reports **Suspicious**, **Unclear**, **Few scam indicators**, or **Outside scope**. Clear parcel/delivery and job-offer messages are outside this bank-KYC checker; ambiguous bank messages remain **Unclear**. A direct request in a bank KYC message to send, reply with, enter, or share an OTP or verification code is treated as suspicious. Separate text-matching rules identify up to three cues, and the UI highlights those exact excerpts using ordinary text rendering. Warnings such as “Never share your OTP” are not treated as requests. No message is saved or sent to a server.

## Evaluation and limitations

Run the separate synthetic holdout evaluation with:

```sh
npm.cmd run evaluate
```

The current holdout result is **10/10 correct (100%)** on 10 synthetic examples (5 scam-like and 5 benign). The evaluation also checks all three demo predictions, unrelated-message scope, negative OTP warnings, and direct verification-code requests. This small, constructed set is only a smoke test; it is not evidence of real-world accuracy. The vocabulary and examples are limited, the scores are not calibrated, and real messages may be missed or incorrectly flagged. Treat the output as a prompt to verify through your bank's official app or contact details, not as bank verification or financial advice.

Build the production bundle with:

```sh
npm.cmd run build
```

Run locally with `npm.cmd install` and `npm.cmd run dev`. The manifest and icons support browser installation where available; Android SMS sharing is not included because it has not been tested on a real phone.
