const trainingMessages = [
  { label: "scam", text: "URGENT Your bank account will be blocked today. Complete KYC now at http://bank-kyc-help.example" },
  { label: "scam", text: "Dear customer KYC expired verify your account immediately or services will be suspended bit.ly/kyc-now" },
  { label: "scam", text: "Your debit card is on hold. Update PAN and Aadhaar details now: http://secure-bank-update.example" },
  { label: "scam", text: "Bank alert: account access disabled unless you confirm KYC today. Click this link to reactivate." },
  { label: "scam", text: "Final warning! Your bank account will close in 2 hours. Verify KYC at tinyurl.com/verifybank" },
  { label: "scam", text: "KYC pending. Reply with your OTP to keep your account active. Bank support" },
  { label: "scam", text: "Dear SBI user, update KYC immediately to avoid account freeze. Tap http://sbi-kyc.example" },
  { label: "scam", text: "Your account has been flagged. Share card number, PIN and OTP for KYC verification." },
  { label: "scam", text: "RBI KYC NOTICE: submit Aadhaar and bank details here now or your transfer facility ends today." },
  { label: "scam", text: "Action required: confirm your customer ID and password to prevent bank account suspension." },
  { label: "scam", text: "KYC not completed. Your account is blocked. Call this number immediately to unlock your bank services." },
  { label: "scam", text: "Bank KYC will expire tonight. Verify now through this link and enter your OTP." },
  { label: "scam", text: "Dear HDFC customer, your account will be permanently blocked today. Update KYC: http://hdfc-alert.example" },
  { label: "scam", text: "KYC alert: Your mobile banking is suspended. Click here to verify Aadhaar and restore access." },
  { label: "scam", text: "Your bank account is restricted due to incomplete KYC. Confirm your details immediately at bankkyc.example" },
  { label: "scam", text: "Last chance to avoid account closure. Send OTP now for KYC update. Do not ignore." },
  { label: "scam", text: "Bank verification failed. Re-enter your net banking password and card PIN to complete KYC." },
  { label: "scam", text: "KYC due now! Your account will be frozen. Follow https://account-verify.example and submit your details." },
  { label: "scam", text: "Your bank services end today unless you update KYC immediately. Open this shortened link: bit.ly/bank-check" },
  { label: "scam", text: "SBI account alert: PAN update required urgently. Share your OTP to prevent a debit block." },
  { label: "benign", text: "Reminder: Please update your KYC documents at your bank branch by 30 June. For help, call the number on your card." },
  { label: "benign", text: "Dear customer, your KYC is due for routine review. Visit your bank branch with valid ID. We will never ask for your OTP." },
  { label: "benign", text: "Your bank has received your KYC documents. We will notify you when the review is complete." },
  { label: "benign", text: "KYC appointment confirmed for Tuesday at 11 AM at your selected branch. Bring your original documents." },
  { label: "benign", text: "A reminder from your bank: update your address details in the official mobile app when convenient." },
  { label: "benign", text: "Your KYC review is complete. No action is needed. Thank you for banking with us." },
  { label: "benign", text: "Please visit your nearest branch during business hours for a periodic KYC update. Never share your PIN." },
  { label: "benign", text: "Bank notice: your account details are up to date. Contact customer care using the number on your debit card." },
  { label: "benign", text: "Your KYC documents need renewal this quarter. You can also visit a branch for assistance." },
  { label: "benign", text: "Thank you for submitting your identity documents for KYC. Your request is being reviewed." },
  { label: "benign", text: "Routine account reminder: check your KYC status in the official bank app or at your local branch." },
  { label: "benign", text: "Your bank branch will be open Saturday for customer service, including KYC document updates." },
  { label: "benign", text: "KYC information updated successfully on your account. If this was not you, contact your bank directly." },
  { label: "benign", text: "Dear customer, please keep your identity documents current. Visit a branch for the annual KYC review." },
  { label: "benign", text: "Your request to update your address and KYC details has been received by the bank." },
  { label: "benign", text: "For your safety, bank staff will never ask for your OTP, PIN or password by text or phone." },
  { label: "benign", text: "Please bring your PAN card to the branch for your scheduled KYC review next week." },
  { label: "benign", text: "A periodic KYC check is due. Please use the official bank app or visit a branch at your convenience." },
  { label: "benign", text: "Your account remains active. This is a reminder to review your contact details with your bank." },
  { label: "benign", text: "We have received your KYC renewal request. No further action is required at this time." },
];

export const holdoutMessages = [
  { label: "scam", text: "URGENT bank KYC incomplete. Account frozen today unless you verify now at http://kyc-fast.example" },
  { label: "scam", text: "Your bank account will be suspended tonight. Click this link to update KYC and keep it active." },
  { label: "scam", text: "Send your OTP immediately for bank KYC verification or your debit card will be blocked." },
  { label: "scam", text: "Final notice: re-activate your bank account now. Confirm your PIN and Aadhaar at bit.ly/secure-kyc" },
  { label: "scam", text: "KYC expired. Your mobile banking access is disabled. Verify your customer details today." },
  { label: "benign", text: "KYC review reminder: visit your bank branch with your identity documents before the end of the month." },
  { label: "benign", text: "Your bank has completed its routine KYC review. No action is required." },
  { label: "benign", text: "Please check your KYC status in the official mobile app. Your bank will never ask you to share an OTP." },
  { label: "benign", text: "Branch appointment reminder: bring your PAN card for your KYC update on Friday." },
  { label: "benign", text: "Your address update was received. Contact your bank through the number printed on your card if you need help." },
];

const demoMessages = [
  {
    id: "suspicious",
    type: "SUSPICIOUS",
    hint: "Urgency and an unexpected link are warning signs.",
    text: "URGENT: Your bank KYC expires today. Account will be blocked. Verify now at http://bank-kyc-alert.example",
  },
  {
    id: "benign",
    type: "BENIGN REMINDER",
    hint: "A routine reminder points you to a branch and asks for no secrets.",
    text: "Reminder: Your KYC review is due this month. Visit your bank branch with valid ID. We will never ask for your OTP.",
  },
  {
    id: "ambiguous",
    type: "AMBIGUOUS",
    hint: "A short reminder gives little context; verify through a trusted channel.",
    text: "Bank KYC reminder: please check your details soon.",
  },
];

export { demoMessages };

function tokenize(text) {
  return text.toLowerCase().match(/[a-z0-9]+/g) || [];
}

const vocabulary = new Set(trainingMessages.flatMap(({ text }) => tokenize(text)));
const wordCounts = { scam: new Map(), benign: new Map() };
const totals = { scam: 0, benign: 0 };
const documentCounts = { scam: 0, benign: 0 };

for (const { label, text } of trainingMessages) {
  documentCounts[label] += 1;
  for (const token of tokenize(text)) {
    wordCounts[label].set(token, (wordCounts[label].get(token) || 0) + 1);
    totals[label] += 1;
  }
}

function scoreKnownWords(text) {
  const tokens = tokenize(text).filter((token) => vocabulary.has(token));
  const scores = {};
  for (const label of ["scam", "benign"]) {
    scores[label] = Math.log(documentCounts[label] / trainingMessages.length);
    for (const token of tokens) {
      const count = wordCounts[label].get(token) || 0;
      scores[label] += Math.log((count + 1) / (totals[label] + vocabulary.size));
    }
  }
  const maxScore = Math.max(scores.scam, scores.benign);
  const scamExp = Math.exp(scores.scam - maxScore);
  const benignExp = Math.exp(scores.benign - maxScore);
  return { probability: scamExp / (scamExp + benignExp), knownWordCount: new Set(tokens).size };
}

const secretRequestPattern = /\b(?:send|share|enter|reply\s+with)\b[^.!?;\r\n]{0,55}?\b(?:otp|one[- ]time (?:password|code)|(?:verification|security|confirmation|six[- ]digit|6[- ]digit) code|pin|password)\b/gi;

function findSecretRequest(text) {
  for (const match of text.matchAll(secretRequestPattern)) {
    const clauseStart = Math.max(
      text.lastIndexOf(".", match.index),
      text.lastIndexOf("!", match.index),
      text.lastIndexOf("?", match.index),
      text.lastIndexOf(";", match.index),
    ) + 1;
    const precedingText = text.slice(clauseStart, match.index)
      .split(/\b(?:but|however|instead)\b/i)
      .at(-1)
      .replace(/(?:^|:)\s*(?:if|unless)\b[^,]*,/i, "");
    if (/\b(?:never|not|don't|do not|won't|will not|can't|cannot)\b/i.test(precedingText)) {
      continue;
    }
    return match[0];
  }
  return null;
}

const cueRules = [
  { label: "Asks for a secret", find: findSecretRequest },
  { label: "Pushes urgent action", pattern: /\b(?:urgent(?:ly)?|immediately|right now|today|tonight|within \d+ hours?|final (?:warning|notice)|last chance)\b/i },
  { label: "Threatens account access", pattern: /\b(?:blocked|block|suspend(?:ed|ed)?|freeze|frozen|close|closure|restricted|disabled)\b/i },
  { label: "Includes a link", pattern: /\b(?:https?:\/\/|www\.)[^\s<>]+|(?<![\w@.-])(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+(?:example|in|com|net|org|co|ly|info|xyz|app|bank)(?![\w-])(?:\/[^\s<>]*)?/i },
  { label: "Requests sensitive details", pattern: /\b(?:share|send|submit|enter|confirm|verify|update)\b.{0,45}\b(?:aadhaar|aadhar|pan|card number|bank details|account details|customer id)\b/i },
];

const bankKycContextPattern = /\b(?:kyc|bank account|account|debit card|credit card|net banking|mobile banking)\b/i;
const upiTransactionPattern = /\b(?:debit(?:ed)?|credit(?:ed)?|transfer(?:red)?|trf)\b/i;
const identityVerificationRequestPattern =
  /\b(?:verify|verification|confirm|confirmation|authenticate|authentication)\b.{0,45}\b(?:your )?identity\b|\bidentity (?:verification|check)\b.{0,45}\b(?:code|send|share|enter|reply|verify|confirm|required|complete)\b/i;
const unrelatedMessagePatterns = [
  /\b(?:parcel|courier|shipment|package|delivery|tracking number|track(?:ing)? (?:your )?(?:parcel|package|shipment))\b/i,
  /\b(?:job offer|job vacancy|job opening|job opportunity|recruitment|employment|hiring|work[- ]from[- ]home|interview)\b/i,
];

function findCues(text) {
  return cueRules.flatMap(({ label, pattern, find }) => {
    const match = find ? find(text) : text.match(pattern)?.[0];
    return match ? [{ label, match }] : [];
  });
}

function isOutsideScope(text) {
  const isUpiTransaction = /\bupi\b/i.test(text) && upiTransactionPattern.test(text);
  const requestsKycOrIdentityVerification =
    /\bkyc\b/i.test(text) || identityVerificationRequestPattern.test(text);
  const isOtherTransactionAlert =
    /\b(?:debited|credited|transaction|payment)\b/i.test(text) &&
    /\b(?:ref(?:no|erence)?|utr|txn|successful|received|debited|credited)\b/i.test(text);
  if ((isUpiTransaction || isOtherTransactionAlert) && !requestsKycOrIdentityVerification && !findSecretRequest(text)) return true;
  return !bankKycContextPattern.test(text) && unrelatedMessagePatterns.some((pattern) => pattern.test(text));
}

export function classifyMessage(text) {
  const { probability, knownWordCount } = scoreKnownWords(text);
  const outsideScope = isOutsideScope(text);
  const cues = findCues(text);
  const directSecretRequest = cues.some((cue) => cue.label === "Asks for a secret");
  const bankKycMessage = bankKycContextPattern.test(text) || identityVerificationRequestPattern.test(text);
  const linkCue = cues.some((cue) => cue.label === "Includes a link");
  const sensitiveDetailsCue = cues.some((cue) => cue.label === "Requests sensitive details");
  const labelKey = outsideScope
    ? "outside"
    : bankKycMessage && (directSecretRequest || (linkCue && sensitiveDetailsCue))
      ? "suspicious"
      : knownWordCount < 3 && cues.length === 0
        ? "unclear"
      : probability >= 0.72
        ? "suspicious"
        : probability >= 0.01
          ? "unclear"
          : "few";
  const labels = {
    suspicious: "Suspicious",
    unclear: "Unclear",
    few: "Few scam indicators",
    outside: "Outside scope",
  };
  const headlines = {
    suspicious: cues.length ? "This message has common scam signals." : "This message matches a suspicious pattern.",
    unclear: "There isn’t enough to be sure.",
    few: "No strong scam pattern spotted.",
    outside: "This message is outside the bank KYC check.",
  };
  const nextSteps = {
    unclear: "Check in your bank app or call the number on your card before acting.",
    few: "If you need to act, open your bank app directly or visit a branch.",
    outside: "This checker only reviews bank KYC SMS. Verify other messages with the relevant organization through a trusted channel.",
  };
  const nextStep = labelKey !== "suspicious"
    ? nextSteps[labelKey]
    : linkCue
      ? "Don't tap the link. Open your bank app directly."
      : directSecretRequest
        ? "Don't share the code. Open your bank app directly."
        : sensitiveDetailsCue
          ? "Don't share personal details in reply. Open your bank app directly."
          : cues.some((cue) => cue.label === "Pushes urgent action" || cue.label === "Threatens account access")
            ? "Don't let the message rush you. Open your bank app directly."
            : "Verify through your bank app directly before acting.";

  return {
    label: labels[labelKey],
    labelKey,
    probability,
    headline: headlines[labelKey],
    cues: outsideScope ? [] : cues.slice(0, 3),
    nextStep,
  };
}
