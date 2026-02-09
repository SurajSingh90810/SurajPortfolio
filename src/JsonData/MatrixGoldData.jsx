import {
  SiNodedotjs,
  SiMongodb,
  SiJavascript,
  SiExpress,
} from "react-icons/si";

// IMPORT YOUR IMAGES
import mtg1 from "../assets/mtg 1.jpg";
import mtg2 from "../assets/mtg 2.jpg";
import mtg3 from "../assets/mtg 3.jpg";
import mtg4 from "../assets/mtg 4.jpg";

export const matrixGoldProject = {
  id: "matrix-gold",
  project_title: "Matrix Gold: Recursive Backend Engine",
  role: "Lead Backend Architect",

  // Main Card Thumbnail
  thumbnail: mtg1,

  project_overview:
    "A complex algorithmic backend for a high-volume financial matrix system. The architecture relies on recursive Node.js logic to manage a 2x3 tree structure, employing Breadth-First Search (BFS) for node placement and atomic MongoDB transactions to handle financial distributions, re-entries, and automated dividend pools.",

  tech_stack_icons: [SiNodedotjs, SiMongodb, SiJavascript, SiExpress],

  case_studies: [
    {
      id: 1,
      title: "Algorithmic Tree Placement (BFS)",
      challenge:
        "The system required a 'Spillover' mechanism where new users are automatically placed in the first available empty spot beneath their sponsor. A naive recursive search causes stack overflows on deep trees.",
      solution: [
        "Implemented a Breadth-First Search (BFS) algorithm to traverse the tree layer-by-layer.",
        "Created a Queue-based logic in `findPlacementParentBFS` to locate nodes with < 2 children.",
        "Used Atomic MongoDB locking to prevent two users from grabbing the same spot during high concurrency.",
      ],
      // Actual code logic from your snippet
      code_snippet: `export async function findPlacementParentBFS(entryRoot) {
  const queue = [entryRoot];
  while (queue.length > 0) {
    const current = queue.shift();
    // Check if node has space (Max 2 children)
    if ((current.children || []).length < MAX_CHILDREN) return current;
    
    // Fetch children and add to queue for next layer processing
    const children = await MatrixPosition.find({ _id: { $in: current.children } })
      .sort({ createdAt: 1 });
    queue.push(...children);
  }
  return null;
}`,
      technical_stack: [
        "Node.js Runtime",
        "Queue Data Structure",
        "BFS Algorithm",
      ],
      visual_assets: [mtg2, mtg3],
    },
    {
      id: 2,
      title: "Conditional Payout & Flash Income Logic",
      challenge:
        "Financial distribution involved complex conditional logic: The 3rd Level (L3) payout splits based on child index (1-4 go to user, 5-8 go to re-entry), while inactive users must trigger 'Flash Missed' events.",
      problem_solving: [
        {
          method: "Dynamic Receiver Resolution",
          description:
            "Built a `getEligibleReceiver` helper that checks `isActive` status. If false, funds are redirected to Admin, and a `FLASH_MISSED` record is created.",
        },
        {
          method: "Re-entry Fund Collection",
          description:
            "Logic identifies if a placement is index 5-8 in the matrix. If so, funds bypass the user and are sent to the `REENTRY_WALLET` to fund the next cycle.",
        },
      ],
      code_snippet: `// From calculatePayoutDistribution service
if (childIndex >= 1 && childIndex <= 4) {
  // First 4 positions: Direct Payout to User
  const l3Result = await getEligibleReceiver(l3User, "LEVEL_3");
  payouts.push({ 
    to: l3Result.wallet, 
    amount: amountL3, 
    type: "LEVEL_3" 
  });
} else {
  // Next 4 positions: Collected for Re-entry mechanism
  payouts.push({ 
    to: REENTRY_WALLET, 
    amount: amountL3, 
    type: "REENTRY_COLLECTION" 
  });
}`,
      technical_stack: [
        "Financial Modeling",
        "Conditional Logic",
        "Mongoose Aggregation",
      ],
      visual_assets: [mtg4],
    },
    {
      id: 3,
      title: "Automated Recursion & Dividend Cron Jobs",
      challenge:
        "Handling 'Re-entries' (when a matrix completes) and distributing daily dividends without blocking the main event loop or exceeding the 2x investment cap.",
      solution: [
        "Developed `triggerReentryForPosition` which recursively calls `activateSlot` to start a new cycle.",
        "Implemented a mathematical 'Cap Check' (`slotEarned < slotCap`) inside the dividend loop.",
        "Used a Parameter model to track global pool balances statefully.",
      ],
      code_snippet: `// Recursion Trigger
export async function triggerReentryForPosition(completedPosition, collector) {
  const newCycleIndex = completedPosition.cycleIndex + 1;
  
  // 1. Check & Execute Auto-Upgrade Logic
  // ... (Upgrade logic omitted for brevity)

  // 2. Create Re-entry Position (Starts the cycle again)
  const newPosition = await createMatrixPosition(user, slot, {
    isReentry: true,
    cycleIndex: newCycleIndex,
    payoutCollector: collector
  });
}`,
      technical_stack: ["Cron Jobs", "Recursive Functions", "State Management"],
      visual_assets: [mtg1],
    },
  ],

  problem_solving_highlights: [
    {
      problem: "Infinite Loop Risks",
      situation:
        "In a recursive re-entry system, a completed matrix could theoretically trigger infinite instant completions.",
      action:
        "Implemented depth tracking and cycle indexing (`cycleIndex`) to enforce strictly sequential updates.",
      result: "Stable system performance even during 'cascade' events.",
    },
    {
      problem: "Data Consistency",
      situation:
        "Tracking earnings across 'Direct', 'Level', and 'Dividend' types for dashboard analytics.",
      action:
        "Created an Aggregation Pipeline in `getUserDashboard` to group `Earning` documents by type dynamically.",
      result:
        "Real-time breakdown of user income sources displayed on the frontend.",
    },
  ],

  key_achievements: [
    "Architected the complete Node.js backend handling over 14 distinct financial transaction types.",
    "Engineered a BFS-based placement engine ensuring optimal matrix filling without gaps.",
    "Designed the 'Flash Income' system to gamify upgrades and prevent value leakage.",
  ],
};
