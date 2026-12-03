// Seven-Day Desk-Break Plan — make.fun entry u-kiencx-seven-day-desk-break-plan-ca8b5309
// Writes the plan to /output/entry.txt. Node 22, no dependencies.
// The plan: one routine per day, 5 minutes or less, no equipment.
// Every move is gentle and safe for an untrained beginner; nothing is
// loaded, forced, or done without support. See assets/BUILD.md.
import { mkdirSync, writeFileSync } from "node:fs";

const plan: string = `Seven-day desk-break plan - 5 min a day, no equipment.
Day 1 - Mid-morning, neck: ear to shoulder, hold 15 s, each side x2; 5 slow half-circles each way, chin tucked.
Day 2 - Mid-morning, shoulders: roll shoulders back 10x; squeeze shoulder blades together, hold 5 s x5.
Day 3 - After lunch, eyes + wrists: look 20 feet away 20 s x3; circle wrists 10x each way; spread fingers wide, hold 5 s x3.
Day 4 - Mid-afternoon, upper back: sit tall, arms crossed over chest, gently lift chest, hold 5 s x5; reach arms overhead, hold 10 s.
Day 5 - Mid-morning, lower back + hips: stand, hands on desk, hip circles 10x each way; seated knee lift, hold 5 s x5 each leg.
Day 6 - After lunch, posture: sit tall, tuck chin in, hold 5 s x5; stand, roll shoulders back 5x, arms wide, hold 10 s x3.
Day 7 - End of day, breathing reset: breathe in 4 s, out 6 s x6; slow neck half-circles 5x each way, chin tucked; shake hands loose 10 s.
Move gently. Stop if anything hurts, tingles, or makes you dizzy.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", plan, "utf8");
console.log(`Wrote /output/entry.txt (${plan.length} characters)`);
