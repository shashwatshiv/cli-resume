#!/usr/bin/env node

import chalk from "chalk";
import boxen from "boxen";
const name =
  chalk.bold.magentaBright("Shashwat Shivhare") +
  "\n" +
  chalk.cyan("Full Stack Developer");

const contact = `
${chalk.blue("Location:")} Indore, India
${chalk.blue("Email:")} shashwatshiv01@gmail.com
${chalk.blue("LinkedIn:")} linkedin.com/in/shashwatshiv
${chalk.blue("GitHub:")} github.com/shashwatshiv
${chalk.blue("Portfolio:")} shashwatshiv.tech
`;

const header = name + contact;
const education =
  chalk.bold.yellow("EDUCATION") +
  `
Institute of Engineering and Technology, DAVV (2021 – 2025)
B.Tech., Electronics & Telecommunication
Relevant Coursework: CN, OS, OOP, DSA, Network Security
`;

const experience =
  chalk.bold.yellow("EXPERIENCE") +
  `
${chalk.bold("Crystaltech Services Pvt. Ltd.")} (Jan – Apr 2025)
Full Stack Developer Intern
• Built 10+ REST APIs with Express, Prisma, PostgreSQL
• Delivered drag-and-drop project dashboards (React, Next.js, TailwindCSS)
`;

const projects =
  chalk.bold.yellow("PROJECTS") +
  `
${chalk.bold("AI Career Counseling App")}
• Next.js (TypeScript, App Router), tRPC, PostgreSQL + Prisma
• TanStack Query, NextAuth.js (Google OAuth), Gemini API (streaming)

${chalk.bold("PayMate – Payments & Wallet App")}
• Next.js, Prisma ORM, PostgreSQL, NextAuth.js
• Microservices with Turborepo, real-time payments, secure fintech flows

${chalk.bold.yellow("Expresslog – Minimalist Blog")}
• React + TailwindCSS frontend, Hono.js + Prisma backend on Cloudflare Workers
• JWT auth, Zod validation, protected routes, 50+ blogs supported
`;

const skills =
  chalk.bold.yellow("TECHNICAL SKILLS") +
  `
Languages: JavaScript (ES6+), TypeScript, Java
Frontend: React, TailwindCSS, HTML/CSS,
Backend: Node.js, Express.js, Next.js, Hono, Cloudflare Workers, NextAuth.js
Databases: PostgreSQL, MongoDB, Prisma ORM
Tools: Git, Linux, Postman, GitHub, Docker, AWS
`;

const achievements =
  chalk.bold.yellow("ACHIEVEMENTS") +
  `
🏆 1st Place - MOI Blockchain Hackathon, Indore
• Built decentralized voting system ensuring tamper-proof results
`;

const betterHeader = boxen(header, {
  borderStyle: "round",
  padding: 2,
  borderColor: "magenta",
  float: "left",
});

const output = `
${betterHeader}

${contact}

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
    borderStyle: "round",
  })
);
