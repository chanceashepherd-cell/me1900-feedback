// The publishable key is meant to be public: it can only call the functions the database allows.
const API = "https://pmtbdxxbzumobkzomawe.supabase.co/rest/v1/rpc/";
const KEY = "sb_publishable_0TegYG8-qR5dwWAPBaSJ4g_AWV8MFNF";

const QUESTIONS = [
  "How would you describe ME 1900 to an incoming first-year student?",
  "What days did you enjoy of ME 1900? What topics/events helped you the most?",
  "What presentation topics would you add if you could make suggestions? What would’ve been helpful to learn this semester that we didn’t cover?",
  "Did having a peer mentor help you to adjust to college? Why or why not?",
  "What activities in MELTs helped you feel comfortable with your peers?",
  "What activities outside of MELTs helped you feel welcomed to Iowa State?",
  "What didn’t work for you this semester?",
  "What obstacle surprised you? Did anyone help you overcome it?",
  "Anything you didn’t take advantage of that you wish you would’ve?",
  "What was your favorite memory of your first semester?",
];
const SECTIONS = { 0: "ME 1900", 5: "Your first semester" };

async function rpc(name, body = {}) {
  const res = await fetch(API + name, {
    method: "POST",
    headers: { apikey: KEY, "Content-Type": "application/json" },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(15000),
  });
  const text = await res.text();
  const data = text ? JSON.parse(text) : null;
  if (!res.ok) throw Object.assign(new Error(data?.message || "Request failed"), { code: data?.code });
  return data;
}

function el(tag, props = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}
