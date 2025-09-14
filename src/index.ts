#!/usr/bin/env node

import chalk from "chalk";
import boxen from "boxen";
const name =
  chalk.bold.magentaBright("SHASHWAT SHIVHARE") +
  "\n\n" +
  chalk.cyan("Full Stack Developer");

const contact = `
\n
${chalk.blue("Location:")} Indore, India
${chalk.blue("Email:")} shashwatshiv01@gmail.com
${chalk.blue("LinkedIn:")} https://linkedin.com/in/shashwatshiv
${chalk.blue("GitHub:")} https://github.com/shashwatshiv
${chalk.blue("Portfolio:")} https://shashwatshiv.tech
`;

const education =
  chalk.bold.cyanBright.underline("EDUCATION") +
  `
\nInstitute of Engineering and Technology, DAVV (2021 – 2025)
B.Tech., Electronics & Telecommunication
Relevant Coursework: Computer Networks, Operating System, OOP, Network Security
`;

const experience =
  chalk.bold.cyanBright.underline("EXPERIENCE") +
  `
\n${chalk.yellow("Crystaltech Services Pvt. Ltd.")} (Jan – Apr 2025)
Full Stack Developer Intern
• Built 10+ REST APIs with Express, Prisma, PostgreSQL
• Delivered drag-and-drop project dashboards (React, Next.js, TailwindCSS)
`;

const projects =
  chalk.bold.cyanBright.underline("PROJECTS") +
  `
\n${chalk.yellow("AI Career Counseling App")}

●​ Developed a full-stack AI career counseling chat app with Next.js (TypeScript, App Router), tRPC, PostgreSQL +
Prisma ORM, and shadcn/ui, featuring responsive design and session-based chat management.
●​ Utilized TanStack React Query for efficient client-side data fetching and caching, combined with NextAuth.js
(Google OAuth) with Prisma Adapter to query users, chat sessions, and messages.
●​ Integrated Gemini API with streaming responses via tRPC subscriptions + Server-Sent Events, enabling
real-time AI counseling with chat history, typing indicators, and dark/light theme toggle for enhanced UX.

${chalk.yellow("PayMate – Payments & Wallet App")}

●​ Developed a secure payment system using Next.js, TypeScript, Prisma ORM, and PostgreSQL with NextAuth.js
authentication, processing 80+ simulated transactions.
●​ Architected microservices with Turborepo for user, merchant, and bank webhook services enabling real-time
payment processing and atomic database transactions with 100% consistency.
●​ Built fintech features including P2P transfers, on-ramp payment flows, webhook integration, and balance tracking
with ACID compliant database operations to prevent double-spending.
●​ Designed responsive dashboard and payment UI using Tailwind CSS with analytics, transaction history, error
handling, and data validation.

`;

const skills =
  chalk.bold.cyanBright.underline("TECHNICAL SKILLS") +
  `\n 
${chalk.magenta("Languages")}: JavaScript (ES6+), TypeScript, Java
${chalk.magenta("Frontend")}: React, TailwindCSS, HTML/CSS,
${chalk.magenta(
  "Backend"
)}: Node.js, Express.js, Next.js, Hono, Cloudflare Workers, NextAuth.js
${chalk.magenta("Databases")}: PostgreSQL, MongoDB, Prisma ORM
${chalk.magenta("Tools")}: Git, Linux, Postman, GitHub, Docker, AWS
`;

const achievements =
  chalk.bold.cyanBright.underline("ACHIEVEMENTS") +
  `\n

• 1st Place - MOI Blockchain Hackathon, Indore - Built decentralized voting system ensuring tamper-proof results
`;

const header = boxen(name + contact, {
  borderStyle: "round",
  padding: 1,
  borderColor: "magenta",
});

const output = `
${header}
${education}
${experience}
${projects}
${skills}
${achievements}
`;

console.log(
  boxen(output, {
    padding: 1,
    margin: 1,
    borderColor: "cyan",
    borderStyle: "double",
  })
);
