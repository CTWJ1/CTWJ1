export const PROMPTS = [
  "What's one small thing that went okay today?",
  "What do you wish someone knew about how you're feeling?",
  "What does your body need right now?",
  "A moment with your baby you want to remember:",
  "What's weighing on you that you could set down, even for a minute?",
  "Who or what helped you today?",
  "How has your sense of yourself changed since birth?",
];

/** A different prompt each day of the month. */
export const promptForDay = (date = new Date()) => PROMPTS[date.getDate() % PROMPTS.length];

export function nextPrompt(current?: string) {
  const i = current ? PROMPTS.indexOf(current) : -1;
  return PROMPTS[(i + 1) % PROMPTS.length];
}
