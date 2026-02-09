import gold1 from "../assets/gold1.jpg";
import gold2 from "../assets/gold2.jpg";
import gold3 from "../assets/gold3.jpg";
import gold4 from "../assets/gold4.jpg";
import gold5 from "../assets/gold5.jpg";
import gold6 from "../assets/gold6.jpg";
import gold7 from "../assets/gold7.jpg";

const GoldRushData = [
  {
    project: {
      id: "gold-rush-journey-backend",
      title: "Gold Rush Journey – Decentralized Matrix & Yield Architecture",
      tagline: "A high-performance Node.js backend managing complex recursive financial algorithms and automated matrix placement.",
      role: "Lead Backend Developer & Web3 Architect",
      timeline: "Dec 2025 - Feb 2026",
      category: "FinTech / Web3 / Backend",
      thumbnail: gold2, // Best hero image (Dashboard)
      gallery: [gold1, gold2, gold3, gold4, gold5, gold6, gold7],
      links: {
        live: "https://www.golldrush.com",
        github: null
      },
      tech_stack: [
        {
          category: "Backend Runtime",
          technologies: ["Node.js", "Express.js"]
        },
        {
          category: "Database",
          technologies: ["MongoDB", "Mongoose ODM"]
        },
        {
          category: "Automation & Web3",
          technologies: ["node-cron", "Web3.js", "Binance Smart Chain (BSC)"]
        }
      ],
      overview: {
        summary: "Gold Rush Journey is a decentralized crowdfunding platform operating on the Binance Smart Chain. The core challenge was engineering a backend capable of handling a 15-level uni-level referral system alongside an automated 'Infinity Pool' matrix. I architected a system that ensures mathematical solvency through strict '2X Capping' logic, race-condition-proof database operations, and high-frequency automated payouts.",
        key_metrics: [
          "15-Level Real-time Income Distribution",
          "Automated 12-Hour ROI Cycles",
          "Recursive Matrix Auto-Upgrades",
          "Atomic Database Transactions"
        ]
      },
      architecture_highlights: [
        {
          title: "Hybrid Database Schema",
          description: "To avoid expensive recursive database queries for the 15-level referral system, I implemented a 'flattened' reference model. The User Schema stores the entire upline hierarchy (`refTeam.level1` to `refTeam.level15`) directly on the user document, allowing for O(1) access time when distributing commissions.",
          icon: "database"
        },
        {
          title: "Recursive Matrix Algorithm",
          description: "The 'Infinity Pool' required a FIFO (First-In-First-Out) 3x1 matrix. I wrote a recursive algorithm that traverses the MongoDB tree to find the oldest available slot, places the user, and automatically triggers an upgrade event when a node fills up.",
          icon: "tree-structure"
        },
        {
          title: "Gatekeeper Financial Logic",
          description: "To prevent project insolvency, I coded a middleware-level function that intercepts every income transaction. It calculates the user's remaining earning capacity (200% of investment) and caps the transaction instantly if it exceeds the limit, flushing the excess.",
          icon: "shield-check"
        }
      ],
      challenges_and_solutions: [
        {
          id: 1,
          title: "The 'Leak-Proof' Capping Engine",
          category: "Financial Engineering",
          image: gold5, // Shows 200% Limit / My Donations
          problem_summary: "Managing Over-Payout Risk & Liquidity Drainage",
          problem_description: "In high-yield investment structures, the single biggest risk is liquidity drainage. If a user invests $100 with a 200% limit, the system must rigorously stop paying at exactly $200. Without this, active users could drain the pool by earning infinite referral commissions on a fixed capital base.",
          solution_mechanism: "FIFO Package Segregation & Capacity Logic",
          technical_details: [
            "Replaced single 'user balance' with individual 'PackageModel' entries.",
            "Implemented specific logic in 'creditIncomeWithCapping' to fetch active packages sorted by creation date (FIFO).",
            "Calculated 'capacityLeft' (maxReturn - earnedAmount) for each package before crediting.",
            "Created an overflow handler: If income exceeds a package's capacity, it fills the current package to completion and spills over to the next available package.",
            "Implemented a 'Hard Stop': Any income remaining after all packages are full is flushed (ignored), enforcing the 2x limit."
          ],
          file_reference: "Investment.js"
        },
        {
          id: 2,
          title: "Automating the 'Perpetual Motion' Global Matrix",
          category: "Algorithm Design",
          image: gold7, // Shows Global Pool / Matrix
          problem_summary: "Complex Matrix Placement & Progression",
          problem_description: "Developing a Global Auto Pool (3x Matrix) requires handling spillover (placing users in the first available spot Top-to-Bottom, Left-to-Right) and managing automatic upgrades where earnings are withheld to buy the next slot.",
          solution_mechanism: "Recursive Matrix Controller",
          technical_details: [
            "Built 'placeUserInGlobalMatrix' to automatically find the oldest non-full node using specific MongoDB sorting.",
            "Implemented state-dependent payouts in 'processGlobalPoolPayout': Child 1 triggers a cash release, while Children 2 & 3 trigger an internal 'earningsHeld' accumulation.",
            "Designed an auto-upgrade trigger: Upon the 3rd child's entry, the system automatically deducts held earnings and recursively calls the placement function for 'slotNumber + 1'.",
            "Integrated a circular dependency where Slot 1 entry fees are automatically deducted from the main wallet if the user has a balance."
          ],
          file_reference: "GlobalPoolModel.js"
        },
        {
          id: 3,
          title: "The 'Lazy Upline' Problem & High-Volume Distribution",
          category: "Gamification & Performance",
          image: gold4, // Shows Level Requirements / Network Support
          problem_summary: "Eliminating Parasitic Users & Optimizing DB Reads",
          problem_description: "A common flaw in referral systems is users joining early and collecting passive 'Level Income' without maintaining activity. Additionally, calculating this for 15 levels deep can cause server timeouts.",
          solution_mechanism: "Dynamic Qualification Rules & Flattened Schema",
          technical_details: [
            "Defined a rigid configuration matrix (LEVEL_INCOME_RULES) where each depth (Level 1-15) requires specific personal investment and active direct referral counts.",
            "Implemented 'returnActiveDirects' helper to filter out inactive registrations from qualification counts.",
            "Utilized a flattened 'refTeam' object in MongoDB to perform 15-level lookups in O(1) time instead of recursive queries.",
            "Utilized 'Skip Logic': If an upline fails the check, the specific level income is skipped rather than rolling up, preventing unearned payouts."
          ],
          file_reference: "Investment.js"
        },
        {
          id: 4,
          title: "Hybrid Identity Resolution & Atomic Data Integrity",
          category: "Database & Security",
          image: gold1, // Shows Wallet Connect / ID Search
          problem_summary: "Wallet/ID Interoperability & Race Conditions",
          problem_description: "The system needed to support both Web3 logins (Wallet Address) and Web2 identifiers (Numeric UserID) simultaneously. Additionally, high-frequency Cron jobs created a risk of database race conditions (e.g., two processes updating a balance simultaneously).",
          solution_mechanism: "Polymorphic Querying & Atomic Increment Operators",
          technical_details: [
            "Implemented 'Hybrid Querying' in dashboard endpoints using MongoDB '$or' operators combined with 'isNaN' checks to resolve inputs dynamically as either UserIDs or Wallet Addresses.",
            "Abandoned 'Read-Modify-Write' patterns for balances in favor of Atomic Transactions.",
            "Utilized Mongoose '$inc' operators (e.g., '$inc: { balance: amount }') within 'updateOne' calls. This ensures that even if parallel requests occur, the database engine calculates the final balance mathematically rather than overwriting it with stale data."
          ],
          file_reference: "UserModel.js"
        }
      ],
      code_snippets: [
        {
          title: "Strict Capping Logic Implementation",
          description: "This function ensures no user earns more than 200% of their investment, preserving the project's economy.",
          language: "javascript",
          code: "export async function creditIncomeWithCapping(userId, amount, type) {\n  const activePackages = await PackageModel.find({ userId, isCompleted: false }).sort({ createdAt: 1 });\n  \n  let remainingCredit = amount;\n\n  for (const pkg of activePackages) {\n    if (remainingCredit <= 0) break;\n    \n    const capacity = pkg.maxReturn - pkg.earnedAmount;\n    const fillAmount = Math.min(capacity, remainingCredit);\n    \n    pkg.earnedAmount += fillAmount;\n    remainingCredit -= fillAmount;\n    \n    if (pkg.earnedAmount >= pkg.maxReturn) pkg.isCompleted = true;\n    await pkg.save();\n  }\n}"
        },
        {
          title: "Daily Cron Scheduler",
          description: "Automated task scheduling for yield distribution using memory aggregation to reduce DB writes.",
          language: "javascript",
          code: "cron.schedule('0 */12 * * *', async () => {\n  const activePackages = await PackageModel.find({ isCompleted: false });\n  const userRoiMap = new Map();\n\n  for (const pkg of activePackages) {\n    const roi = (pkg.investAmount * 0.12) / 100;\n    const current = userRoiMap.get(pkg.userId) || 0;\n    userRoiMap.set(pkg.userId, current + roi);\n  }\n\n  for (const [uid, total] of userRoiMap) {\n    await creditIncomeWithCapping(uid, total, 'daily_roi');\n  }\n});"
        }
      ],
      outcome: {
        impact: "The system successfully launched with the ability to handle concurrent automated payouts without transaction locking. The 'Capping' logic prevented over-payment exploits, ensuring the platform remained mathematically solvent according to the business plan.",
        key_takeaway: "Designing for financial systems requires a 'Safety First' approach. Implementing limits (capping) at the lowest database interaction level ensures that no business logic error in the frontend can compromise the system's economy."
      }
    }
  }
];

export default GoldRushData;