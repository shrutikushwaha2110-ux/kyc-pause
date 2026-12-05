import { classifyMessage, holdoutMessages } from "../src/model.js";

let correct = 0;
const confusion = { scam: { scam: 0, benign: 0 }, benign: { scam: 0, benign: 0 } };

for (const sample of holdoutMessages) {
  const prediction = classifyMessage(sample.text);
  const predictedClass = prediction.labelKey === "suspicious" ? "scam" : "benign";
  confusion[sample.label][predictedClass] += 1;
  if (predictedClass === sample.label) correct += 1;
  console.log(`${predictedClass === sample.label ? "PASS" : "FAIL"} expected=${sample.label} predicted=${predictedClass} · ${sample.text}`);
}

const accuracy = correct / holdoutMessages.length;
console.log(`\nHoldout accuracy: ${correct}/${holdoutMessages.length} (${(accuracy * 100).toFixed(0)}%)`);
console.log(`Confusion matrix (actual rows, predicted columns): scam ${confusion.scam.scam}/${confusion.scam.benign} · benign ${confusion.benign.scam}/${confusion.benign.benign}`);

if (accuracy < 0.8) {
  console.error("Evaluation failed: holdout accuracy must be at least 80%.");
  process.exitCode = 1;
}

const demoCases = [
  ["suspicious SMS", "URGENT: Your bank KYC expires today. Account will be blocked. Verify now at http://bank-kyc-alert.example", "suspicious"],
  ["benign reminder", "Reminder: Your KYC review is due this month. Visit your bank branch with valid ID. We will never ask for your OTP.", "few"],
  ["ambiguous message", "Bank KYC reminder: please check your details soon.", "unclear"],
];

console.log("\nDemo predictions:");
for (const [name, text, expected] of demoCases) {
  const prediction = classifyMessage(text);
  console.log(`${name}: ${prediction.label} (${(prediction.probability * 100).toFixed(1)}% scam likelihood)`);
  if (prediction.labelKey !== expected) {
    console.error(`Expected "${expected}" for ${name}, got "${prediction.labelKey}".`);
    process.exitCode = 1;
  }
}

const secretCueCases = [
  ["negative OTP statement", "We will never ask for your OTP.", false],
  ["direct OTP request", "Send your OTP now.", true],
  ["negative bank KYC warning", "Bank KYC warning: Never share your OTP.", false],
];

console.log("\nSecret-request cue checks:");
for (const [name, text, expected] of secretCueCases) {
  const hasSecretCue = classifyMessage(text).cues.some((cue) => cue.label === "Asks for a secret");
  console.log(`${hasSecretCue === expected ? "PASS" : "FAIL"} ${name}: secret cue ${hasSecretCue ? "present" : "absent"}`);
  if (hasSecretCue !== expected) {
    process.exitCode = 1;
  }
}

const scopeCases = [
  ["parcel tracking", "Your parcel is out for delivery. Track your package at parcel-tracker.example.", "outside"],
  ["job offer", "Congratulations! You have a job offer. Reply to schedule an interview.", "outside"],
  ["routine UPI debit", "Dear UPI user debited by 160.00, trf to MERCHANT. Refno [redacted]. If not you, call [redacted].", "outside"],
  ["routine UPI credit", "Dear UPI user credited by 850.00 from SENDER. Refno [redacted].", "outside"],
  ["routine UPI transfer", "Dear UPI user, transfer of 160.00 to MERCHANT successful. Refno [redacted].", "outside"],
  ["ambiguous bank KYC reminder", "Bank KYC reminder: please check your details soon.", "unclear"],
];

console.log("\nScope checks:");
for (const [name, text, expected] of scopeCases) {
  const prediction = classifyMessage(text);
  console.log(`${prediction.labelKey === expected ? "PASS" : "FAIL"} ${name}: ${prediction.label}`);
  if (prediction.labelKey !== expected) {
    process.exitCode = 1;
  }
}

const bankCodeRequestCases = [
  ["send verification code", "Bank KYC check: send the verification code to finish your update."],
  ["reply with six-digit code", "For bank KYC, reply with the six-digit code we just sent."],
  ["enter one-time code", "Enter the one-time code to finish updating your bank account KYC."],
  ["share verification code", "Share the verification code with the bank to confirm your KYC."],
  ["UPI transaction requests KYC verification code", "Dear UPI user debited by 160.00, trf to MERCHANT. To verify KYC, send the verification code we just sent."],
];

console.log("\nBank KYC code-request checks:");
for (const [name, text] of bankCodeRequestCases) {
  const prediction = classifyMessage(text);
  const cue = prediction.cues.find((item) => item.label === "Asks for a secret");
  const passed =
    prediction.labelKey === "suspicious" &&
    prediction.nextStep === "Don't share the code. Open your bank app directly." &&
    Boolean(cue) &&
    text.includes(cue.match);
  console.log(`${passed ? "PASS" : "FAIL"} ${name}: ${prediction.label} · ${prediction.nextStep}${cue ? ` · highlighted "${cue.match}"` : ""}`);
  if (!passed) {
    process.exitCode = 1;
  }
}

const linkMessage = demoCases[0][1];
const linkNextStep = classifyMessage(linkMessage).nextStep;
const urgentLinklessMessage = "URGENT: Your bank KYC account will be blocked today. Verify immediately.";
const urgentLinklessResult = classifyMessage(urgentLinklessMessage);

console.log("\nSuspicious-message next-step checks:");
for (const [name, passed, nextStep] of [
  ["link detected", linkNextStep === "Don't tap the link. Open your bank app directly.", linkNextStep],
  [
    "no-link urgent message",
    urgentLinklessResult.labelKey === "suspicious" &&
      urgentLinklessResult.nextStep === "Don't let the message rush you. Open your bank app directly.",
    urgentLinklessResult.nextStep,
  ],
]) {
  console.log(`${passed ? "PASS" : "FAIL"} ${name}: ${nextStep}`);
  if (!passed) {
    process.exitCode = 1;
  }
}
