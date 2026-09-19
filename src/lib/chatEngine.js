// Local, rule-based conversational engine for the FTM Elite Services chat
// concierge. No external API calls — everything runs in the browser.
// Designed to feel natural: varied phrasing, keyword understanding,
// typing-speed-based delays, and graceful handoff to WhatsApp.

import { WHATSAPP_NUMBER, CONTACT_EMAIL, CONTACT_PHONE_DISPLAY } from "./whatsapp";
import { PROJECTS } from "./projects";

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

const norm = (s) =>
  s
    .toLowerCase()
    .replace(/[^\w\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

// Simple, forgiving keyword matcher — checks if any phrase in `keys`
// appears as a substring of the normalized message.
const has = (msg, keys) => keys.some((k) => msg.includes(k));

const GREETINGS = [
  "Hi there! I'm Amara, the virtual concierge for FTM Elite Services. How can I help you today?",
  "Hello! Amara here — happy to help with anything about FTM Elite Services, our projects, or booking a consultation.",
  "Hey! I'm Amara. Ask me about our services, our projects in Abuja and Lagos, or how to get in touch.",
];

const FALLBACKS = [
  "That's a great question — I want to make sure you get an accurate answer, so let me connect you with our team on WhatsApp.",
  "I don't want to guess on that one. Our team can give you a precise answer on WhatsApp — want me to open a chat for you?",
  "Good question. That's best answered directly by the team — I can hand you off to WhatsApp right now if you'd like.",
];

const THINKING_FILLERS = [
  "Let me check that for you…",
  "One moment…",
  "Good question, let me think…",
];

function projectSummary() {
  return PROJECTS.map((p) => `${p.title} (${p.location})`).join(" and ");
}

function servicesList() {
  return "Investment & Opportunity Assessment, Asset Development, Project Management & Coordination, Asset Management, Operations, and Asset Optimisation";
}

export const QUICK_REPLIES = [
  "What services do you offer?",
  "Tell me about your projects",
  "How do I book a consultation?",
  "Who founded FTM Elite Services?",
];

/**
 * Given the full conversation so far and the newest user message,
 * produce a reply. Returns { text, quickReplies?, whatsapp? }
 */
export function getReply(userMessage, history = []) {
  const msg = norm(userMessage);

  // Greetings / small talk
  if (has(msg, ["hello", "hi", "hey", "good morning", "good afternoon", "good evening"])) {
    return { text: pick(GREETINGS), quickReplies: QUICK_REPLIES };
  }

  if (has(msg, ["how are you", "how s it going", "hows it going"])) {
    return {
      text: "I'm doing well, thank you for asking! I'm here and ready to help — what would you like to know about FTM Elite Services?",
      quickReplies: QUICK_REPLIES,
    };
  }

  if (has(msg, ["thank", "thanks", "appreciate"])) {
    return {
      text: pick([
        "You're very welcome! Anything else I can help with?",
        "Happy to help! Let me know if there's anything else on your mind.",
        "Anytime. Is there anything else you'd like to know?",
      ]),
    };
  }

  if (has(msg, ["bye", "goodbye", "see you", "that s all", "thats all", "no thanks", "nothing else"])) {
    return {
      text: "Thanks for stopping by! If anything comes up, I'll be right here — or reach the team directly on WhatsApp anytime.",
    };
  }

  if (has(msg, ["who are you", "are you a bot", "are you real", "are you human", "are you ai", "robot"])) {
    return {
      text: "I'm Amara, FTM Elite Services' virtual concierge — here to give you quick answers about our work. For anything that needs a personal touch, I'll connect you straight to our team.",
    };
  }

  // Services
  if (has(msg, ["service", "what do you do", "what do you offer", "offer", "solutions"])) {
    return {
      text: `We offer end-to-end asset solutions: ${servicesList()}. In short — we identify, develop, manage and optimise income-generating assets from opportunity assessment through daily operations.`,
      quickReplies: ["Tell me about your projects", "How do I book a consultation?"],
    };
  }

  // Projects
  if (has(msg, ["project", "portfolio", "abuja", "oniru", "lagos", "riverpark"])) {
    if (has(msg, ["abuja", "riverpark"])) {
      return {
        text: "Our Airport Road Residence is located at Riverpark Estate, Abuja — a residential development and setup project. You can see the full photo gallery on our Projects page.",
        quickReplies: ["Tell me about Oniru", "How do I book a consultation?"],
      };
    }
    if (has(msg, ["oniru"])) {
      return {
        text: "Oniru Residence is in Victoria Island, Lagos — covering property setup, space planning, and project coordination. Full photos are on our Projects page.",
        quickReplies: ["Tell me about Abuja", "How do I book a consultation?"],
      };
    }
    return {
      text: `We currently showcase ${projectSummary()}. You can browse full photo galleries for each on our Projects page.`,
      quickReplies: ["What services do you offer?", "How do I book a consultation?"],
    };
  }

  // Founder / about
  if (has(msg, ["founder", "who started", "who owns", "ceo", "managing director", "tosin"])) {
    return {
      text: "FTM Elite Services was founded by Tosin Adebusola, Founder & Managing Director — his background combines engineering, business and hands-on experience developing and managing income-generating assets. You can read his full story on our About page.",
      quickReplies: ["What services do you offer?", "How do I book a consultation?"],
    };
  }

  if (has(msg, ["about", "who are you company", "what is ftm", "company"])) {
    return {
      text: "FTM Elite Services is an investment, development and asset management company. We identify opportunities, develop them with purpose, and manage them for long-term performance — with experience rooted in residential and hospitality assets.",
      quickReplies: QUICK_REPLIES,
    };
  }

  // Contact / consultation / whatsapp
  if (
    has(msg, [
      "contact",
      "reach you",
      "consultation",
      "book",
      "call",
      "whatsapp",
      "phone",
      "email",
      "talk to someone",
      "speak to",
      "get in touch",
    ])
  ) {
    return {
      text: `The fastest way to reach us is on WhatsApp at ${CONTACT_PHONE_DISPLAY}, or by email at ${CONTACT_EMAIL}. Want me to open a WhatsApp chat for you right now?`,
      whatsapp: true,
    };
  }

  // Pricing
  if (has(msg, ["price", "pricing", "cost", "how much", "fee", "budget"])) {
    return {
      text: "Pricing depends on the scope of the asset or project, so our team puts together a tailored proposal after a short consultation. I can connect you on WhatsApp to get that started.",
      whatsapp: true,
    };
  }

  // Location
  if (has(msg, ["location", "where are you", "office", "based"])) {
    return {
      text: "We operate across Nigeria, with active projects in Abuja (Riverpark Estate) and Lagos (Victoria Island). Reach out on WhatsApp for specifics on your area.",
      quickReplies: ["How do I book a consultation?"],
    };
  }

  // Fallback with WhatsApp handoff
  return { text: pick(FALLBACKS), whatsapp: true };
}

export function getThinkingFiller() {
  return pick(THINKING_FILLERS);
}

export function getGreeting() {
  return { text: pick(GREETINGS), quickReplies: QUICK_REPLIES };
}

export function waHandoffLink(context) {
  const text = encodeURIComponent(
    context
      ? `Hi FTM Elite Services, I was chatting with Amara about: "${context}" — could someone help me further?`
      : "Hi FTM Elite Services, I'd like to speak with someone from your team."
  );
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}
