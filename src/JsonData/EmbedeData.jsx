// src/JsonData/datajson.jsx

// --- IMAGE IMPORTS ---
// NOTE: Extensions fixed to match your uploaded files (.jpg)
import embede1 from "../assets/embede1.png";
import embede3 from "../assets/embede3.png";
import embede4 from "../assets/embede4.png";
import embede5 from "../assets/embede5.png";
import embede6 from "../assets/embede6.png";
import embede7 from "../assets/embede7.png"; // This one is PNG
import embede8 from "../assets/embede8.png";
import embede9 from "../assets/embede9.png";

// Using embede1 (Dashboard) as the main hero image
const heroImg = embede1;

export const emcdcCaseStudy = {
  projectDetails: {
    title: "EMCDC Decentralized Investment Platform",
    projectType: "MERN Stack & Web3 dApp",
    role: "Lead Architect & Developer",
    // This image will now be shown next to the text, not as a background
    heroImage: heroImg,
    coreTechnologies: [
      "MongoDB",
      "Express.js",
      "React.js",
      "Node.js",
      "Web3.js",
      "Tailwind CSS",
    ],
  },
  sections: [
    {
      id: 1,
      title: "Executive Summary",
      content:
        "The client required a high-performance decentralized application (dApp) to manage a multi-tiered compensation plan involving crypto-assets. The challenge was not just storing data, but computing complex hierarchical relationships in real-time. My solution utilized a NoSQL (MongoDB) approach with a 'Materialized Path' pattern to ensure that querying a user's total team volume took milliseconds, even as the user base grew to thousands.",
    },
    {
      id: 2,
      title: "Database Architecture",
      content:
        "A critical component of the backend was the UserSchema design. To support the 'Level Income' plan (5 levels deep), I avoided expensive recursive database lookups. Instead, I implemented a dual-storage strategy that allows for instant commission distribution and real-time team volume aggregation.",
      images: [embede3],
      strategies: [
        {
          name: "Optimized Tree Structure",
          description:
            "Stored the immediate upline for 5 levels as a flat object. This allows the system to instantly distribute commissions up the chain whenever a deposit occurs.",
        },
        {
          name: "Real-time Aggregation",
          description:
            "Maintained an array of all ancestors to calculate the 'Total Team Business' for the entire downline in a single, high-speed query.",
        },
      ],
    },
    {
      id: 3,
      title: "Key Features & Implementation",
      features: [
        {
          name: "Smart Withdrawal Logic",
          requirement:
            "Sustainability Rule: If a user withdraws funds before earning 200% (2x) of their investment, a 50% fee is applied. If they have earned 2x, no fee is applied.",
          solution:
            "I implemented this logic directly on the backend to prevent manipulation. The system calculates a user's 'Net Profit' vs. 'Total Deposit' in real-time before processing any transaction.",
          visualInterface:
            "The withdrawal history page tracks these dynamic deductions transparently for the user.",
          images: [embede9, embede8],
        },
        {
          name: "Business Development Fund (BDF)",
          requirement:
            "A complex reward system where users must maintain specific counts of active members at specific depth levels (e.g., 20 active directs, 40 active L2s).",
          solution:
            "This required a dedicated endpoint that uses complex database counting filters to check for relationships and financial status simultaneously.",
          visualInterface:
            "The BDF & Profit page visualizes this data using dynamic progress bars, showing exactly how close a user is to the next tier.",
          images: [embede5],
        },
        {
          name: "Time-Bound Rewards",
          requirement:
            "Users are incentivized to move fast. For instance, achieving $200k in team business within 30 days unlocks a $5,000 bonus.",
          solution:
            "The system utilizes the User's account creation timestamp to strictly enforce these time windows, calculating the exact days remaining.",
          visualInterface:
            "The UI displays clear status badges: 'Locked', 'In Progress', or 'Expired'.",
          images: [embede6],
        },
        {
          name: "24-Hour Locking (Staking)",
          requirement:
            "Users can lock their wallet balance for 24 hours to earn a daily ROI of 0.1% to 0.3%, depending on their referral count.",
          solution:
            "Instead of a heavy server cron job, I implemented a 'lazy claim' mechanism. Users lock funds, and manually click 'Claim' after the timer expires to release principal + interest.",
          images: [embede7],
        },
      ],
    },
    {
      id: 4,
      title: "Frontend & UX Design",
      aesthetic: "Modern Dark Mode / Web3 Style",
      content:
        "The interface was built using React and Tailwind CSS, designed to feel like a professional trading platform with a focus on data visualization.",
      images: [embede4],
      designElements: [
        {
          component: "Mission Control Dashboard",
          description:
            "Aggregates 12+ critical data points (Rank, Wallet Balance, Team Business) into a single API call to ensure the page loads instantly.",
        },
        {
          component: "Instant Visual Feedback",
          description:
            "Every action—whether depositing, locking funds, or claiming rewards—updates the UI immediately without a full page reload.",
        },
      ],
    },
    {
      id: 5,
      title: "Security Protocols",
      protocols: [
        {
          name: "Payload Encryption",
          description:
            "All sensitive requests (Deposit, Withdraw) are encrypted on the client side before sending. The backend decrypts them, preventing Man-in-the-Middle attacks.",
        },
        {
          name: "Atomic Transactions",
          description:
            "All financial updates use atomic database operators to prevent race conditions (e.g., preventing a user from withdrawing the same balance twice).",
        },
      ],
    },
    {
      id: 6,
      title: "Conclusion",
      content:
        "EMCDC stands as a robust example of how modern MERN stack architecture can solve complex financial modeling problems. By moving complex logic (like the 2x deduction and matrix calculations) to the backend and using an optimized database schema, I delivered a platform that is both secure for the admin and highly responsive for the end-user.",
    },
  ],
};
