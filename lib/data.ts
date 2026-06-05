import { Category, Test } from "./types";

export const categories: Category[] = [
  "Personality",
  "Career",
  "Entrepreneur",
  "Leadership",
  "Relationships",
  "Creativity",
  "Productivity",
  "Fun & Entertainment"
];

const mkAnswer = (
  questionId: string,
  index: number,
  answerText: string,
  personalityType: string,
  score = 1
) => ({
  id: `${questionId}-a${index}`,
  questionId,
  answerText,
  personalityType,
  score
});

export const tests: Test[] = [
  {
    id: "test-cosmic-core",
    slug: "cosmic-core-personality",
    title: "Cosmic Core Personality",
    description: "Discover the social energy, decision style, and hidden strengths that shape your everyday orbit.",
    category: "Personality",
    image: "/personality-cosmos.svg",
    duration: "4 min",
    trending: true,
    popular: true,
    featured: true,
    sharedCount: 18420,
    questions: [
      {
        id: "cc-q1",
        testId: "test-cosmic-core",
        question: "Your ideal free evening looks like:",
        answers: [
          mkAnswer("cc-q1", 1, "Hosting friends and keeping the room buzzing", "Spark"),
          mkAnswer("cc-q1", 2, "Sketching a new idea or tinkering with a side project", "Visionary"),
          mkAnswer("cc-q1", 3, "Organizing your week and clearing mental clutter", "Strategist"),
          mkAnswer("cc-q1", 4, "Having one deep conversation with someone you trust", "Anchor")
        ]
      },
      {
        id: "cc-q2",
        testId: "test-cosmic-core",
        question: "When plans change suddenly, you usually:",
        answers: [
          mkAnswer("cc-q2", 1, "Turn it into a new adventure", "Spark"),
          mkAnswer("cc-q2", 2, "Look for the interesting possibility inside it", "Visionary"),
          mkAnswer("cc-q2", 3, "Rebuild the plan with fresh constraints", "Strategist"),
          mkAnswer("cc-q2", 4, "Check how everyone is feeling before moving", "Anchor")
        ]
      },
      {
        id: "cc-q3",
        testId: "test-cosmic-core",
        question: "People often come to you for:",
        answers: [
          mkAnswer("cc-q3", 1, "Energy, humor, and confidence", "Spark"),
          mkAnswer("cc-q3", 2, "Fresh ideas and unusual angles", "Visionary"),
          mkAnswer("cc-q3", 3, "A clear plan and practical next step", "Strategist"),
          mkAnswer("cc-q3", 4, "Calm, patience, and honest support", "Anchor")
        ]
      },
      {
        id: "cc-q4",
        testId: "test-cosmic-core",
        question: "The compliment that lands best is:",
        answers: [
          mkAnswer("cc-q4", 1, "You make everything more alive.", "Spark"),
          mkAnswer("cc-q4", 2, "You see what others miss.", "Visionary"),
          mkAnswer("cc-q4", 3, "You make complicated things simple.", "Strategist"),
          mkAnswer("cc-q4", 4, "You make people feel safe to be real.", "Anchor")
        ]
      }
    ],
    results: [
      {
        personalityType: "Spark",
        title: "The Spark",
        description: "You are an energizer with quick social instincts and a gift for turning ordinary moments into momentum.",
        strengths: ["Charismatic", "Fast to connect", "Optimistic under pressure", "Great at launching ideas"],
        weaknesses: ["Can overcommit", "May skip details", "Needs variety to stay engaged"],
        careers: ["Brand strategist", "Event producer", "Community lead", "Sales consultant"],
        famousPeople: ["Mindy Kaling", "Richard Branson", "Issa Rae"],
        recommendations: ["Keep a visible priority list", "Pair big energy with one grounded ritual", "Choose projects with people-facing impact"]
      },
      {
        personalityType: "Visionary",
        title: "The Visionary",
        description: "You connect distant dots, imagine better versions of things, and thrive when you can experiment freely.",
        strengths: ["Original thinking", "Pattern recognition", "Curiosity", "Adaptability"],
        weaknesses: ["May resist routine", "Can move on before finishing", "Sometimes underexplains your ideas"],
        careers: ["Product designer", "Founder", "Creative director", "Research strategist"],
        famousPeople: ["Steve Jobs", "Brene Brown", "David Bowie"],
        recommendations: ["Prototype before perfecting", "Use deadlines as creative containers", "Find collaborators who enjoy execution"]
      },
      {
        personalityType: "Strategist",
        title: "The Strategist",
        description: "You create order, make decisions with care, and help teams turn fuzzy ambitions into workable systems.",
        strengths: ["Analytical", "Reliable", "Focused", "Strong decision hygiene"],
        weaknesses: ["Can over-plan", "May seem reserved", "Sometimes delays messy experiments"],
        careers: ["Operations lead", "Data analyst", "Product manager", "Consultant"],
        famousPeople: ["Indra Nooyi", "Angela Merkel", "Satya Nadella"],
        recommendations: ["Schedule room for play", "Share your reasoning early", "Let small imperfect tests inform the plan"]
      },
      {
        personalityType: "Anchor",
        title: "The Anchor",
        description: "You are steady, observant, and emotionally intelligent, with a rare ability to create trust around you.",
        strengths: ["Empathy", "Consistency", "Deep listening", "Conflict calming"],
        weaknesses: ["May absorb others' stress", "Can avoid self-promotion", "Needs time before big decisions"],
        careers: ["Therapist", "People operations", "Teacher", "Customer success lead"],
        famousPeople: ["Mister Rogers", "Michelle Obama", "Keanu Reeves"],
        recommendations: ["Protect your quiet time", "Practice visible wins", "Set boundaries before resentment builds"]
      }
    ]
  },
  {
    id: "test-career-compass",
    slug: "career-compass",
    title: "Career Compass",
    description: "Find the work environment where your motivation, risk appetite, and talents can compound.",
    category: "Career",
    image: "/career-compass.svg",
    duration: "5 min",
    trending: true,
    popular: true,
    sharedCount: 13780,
    questions: [
      {
        id: "ca-q1",
        testId: "test-career-compass",
        question: "A great workday ends with you feeling proud because you:",
        answers: [
          mkAnswer("ca-q1", 1, "Solved a complex problem", "Builder"),
          mkAnswer("ca-q1", 2, "Helped someone grow", "Guide"),
          mkAnswer("ca-q1", 3, "Made a bold decision", "Operator"),
          mkAnswer("ca-q1", 4, "Created something expressive", "Maker")
        ]
      },
      {
        id: "ca-q2",
        testId: "test-career-compass",
        question: "Your preferred pace is:",
        answers: [
          mkAnswer("ca-q2", 1, "Focused sprints with technical depth", "Builder"),
          mkAnswer("ca-q2", 2, "Thoughtful cycles with room for people", "Guide"),
          mkAnswer("ca-q2", 3, "Fast, decisive, and commercially aware", "Operator"),
          mkAnswer("ca-q2", 4, "Flexible, expressive, and idea-rich", "Maker")
        ]
      },
      {
        id: "ca-q3",
        testId: "test-career-compass",
        question: "You are most motivated by:",
        answers: [
          mkAnswer("ca-q3", 1, "Mastery", "Builder"),
          mkAnswer("ca-q3", 2, "Meaning", "Guide"),
          mkAnswer("ca-q3", 3, "Impact", "Operator"),
          mkAnswer("ca-q3", 4, "Originality", "Maker")
        ]
      }
    ],
    results: [
      {
        personalityType: "Builder",
        title: "The Builder",
        description: "You shine where complexity, craft, and durable problem-solving matter.",
        strengths: ["Systems thinking", "Persistence", "Technical curiosity"],
        weaknesses: ["May work too independently", "Can underestimate communication"],
        careers: ["Software engineer", "Architect", "Data scientist", "UX researcher"],
        famousPeople: ["Grace Hopper", "Linus Torvalds", "Hedy Lamarr"],
        recommendations: ["Show your work in progress", "Choose roles with deep craft ladders", "Mentor to clarify your own thinking"]
      },
      {
        personalityType: "Guide",
        title: "The Guide",
        description: "You do your best work when progress includes people, learning, and long-term trust.",
        strengths: ["Coaching", "Patience", "Emotional clarity"],
        weaknesses: ["May defer hard calls", "Can carry invisible labor"],
        careers: ["Learning designer", "Manager", "Coach", "HR partner"],
        famousPeople: ["Oprah Winfrey", "Adam Grant", "Malala Yousafzai"],
        recommendations: ["Quantify your people impact", "Create decision boundaries", "Choose cultures that reward care"]
      },
      {
        personalityType: "Operator",
        title: "The Operator",
        description: "You are wired for traction, decisive action, and making plans survive contact with reality.",
        strengths: ["Execution", "Commercial instinct", "Composure"],
        weaknesses: ["May rush reflection", "Can become impatient"],
        careers: ["Founder", "GM", "Growth lead", "Operations director"],
        famousPeople: ["Sara Blakely", "Mark Cuban", "Mary Barra"],
        recommendations: ["Add recovery to your operating rhythm", "Invite dissent early", "Track quality as closely as speed"]
      },
      {
        personalityType: "Maker",
        title: "The Maker",
        description: "You need work that lets you shape, express, and ship ideas with a recognizable point of view.",
        strengths: ["Creativity", "Taste", "Storytelling"],
        weaknesses: ["May struggle with rigid process", "Can take critique personally"],
        careers: ["Designer", "Writer", "Filmmaker", "Creative technologist"],
        famousPeople: ["Ava DuVernay", "Virgil Abloh", "Maya Angelou"],
        recommendations: ["Build a visible portfolio", "Set a repeatable creative ritual", "Separate feedback from identity"]
      }
    ]
  },
  {
    id: "test-founder-style",
    slug: "founder-style",
    title: "Founder Style",
    description: "Learn whether you lead like a product inventor, market hunter, systems scaler, or culture builder.",
    category: "Entrepreneur",
    image: "/founder-style.svg",
    duration: "3 min",
    popular: true,
    sharedCount: 9220,
    questions: [
      {
        id: "fs-q1",
        testId: "test-founder-style",
        question: "Your startup superpower would be:",
        answers: [
          mkAnswer("fs-q1", 1, "Spotting unmet customer needs", "Hunter"),
          mkAnswer("fs-q1", 2, "Inventing a lovable product", "Inventor"),
          mkAnswer("fs-q1", 3, "Building repeatable operations", "Scaler"),
          mkAnswer("fs-q1", 4, "Creating a magnetic team culture", "Catalyst")
        ]
      },
      {
        id: "fs-q2",
        testId: "test-founder-style",
        question: "You would rather spend Monday morning:",
        answers: [
          mkAnswer("fs-q2", 1, "Talking to prospects", "Hunter"),
          mkAnswer("fs-q2", 2, "Sketching the next release", "Inventor"),
          mkAnswer("fs-q2", 3, "Fixing the funnel dashboard", "Scaler"),
          mkAnswer("fs-q2", 4, "Aligning the team", "Catalyst")
        ]
      }
    ],
    results: [
      {
        personalityType: "Hunter",
        title: "The Market Hunter",
        description: "You are energized by customers, momentum, and finding demand before others see it.",
        strengths: ["Sales instinct", "Resilience", "Fast learning"],
        weaknesses: ["Can over-index on urgency", "May chase too many signals"],
        careers: ["Founder", "Business development", "Growth consultant"],
        famousPeople: ["Gary Vaynerchuk", "Barbara Corcoran"],
        recommendations: ["Document customer patterns", "Protect focus", "Price earlier than feels comfortable"]
      },
      {
        personalityType: "Inventor",
        title: "The Product Inventor",
        description: "You make people care by building experiences that feel unusually thoughtful.",
        strengths: ["Product taste", "Imagination", "User empathy"],
        weaknesses: ["Can polish too long", "May delay sales"],
        careers: ["Product founder", "Design lead", "Creative technologist"],
        famousPeople: ["James Dyson", "Melanie Perkins"],
        recommendations: ["Test rough versions", "Talk to customers weekly", "Define the smallest lovable release"]
      },
      {
        personalityType: "Scaler",
        title: "The Systems Scaler",
        description: "You bring discipline to chaos and make growth repeatable.",
        strengths: ["Process design", "Metrics", "Operational calm"],
        weaknesses: ["Can optimize too early", "May underplay story"],
        careers: ["COO", "RevOps lead", "Strategy operator"],
        famousPeople: ["Sheryl Sandberg", "Reed Hastings"],
        recommendations: ["Balance metrics with narrative", "Keep experimentation alive", "Automate only proven workflows"]
      },
      {
        personalityType: "Catalyst",
        title: "The Culture Catalyst",
        description: "You build the trust and belief that make ambitious teams move together.",
        strengths: ["Leadership presence", "Hiring instinct", "Motivation"],
        weaknesses: ["May absorb team stress", "Can avoid ruthless prioritization"],
        careers: ["CEO", "People leader", "Community founder"],
        famousPeople: ["Tony Hsieh", "Whitney Wolfe Herd"],
        recommendations: ["Make values operational", "Clarify decision rights", "Measure energy and outcomes"]
      }
    ]
  },
  {
    id: "test-creative-frequency",
    slug: "creative-frequency",
    title: "Creative Frequency",
    description: "Reveal whether your creativity is playful, precise, emotional, or experimental.",
    category: "Creativity",
    image: "/creative-frequency.svg",
    duration: "4 min",
    trending: true,
    sharedCount: 11140,
    questions: [
      {
        id: "cf-q1",
        testId: "test-creative-frequency",
        question: "A blank page feels like:",
        answers: [
          mkAnswer("cf-q1", 1, "A playground", "Playful"),
          mkAnswer("cf-q1", 2, "A puzzle", "Precise"),
          mkAnswer("cf-q1", 3, "A mirror", "Emotive"),
          mkAnswer("cf-q1", 4, "A laboratory", "Experimental")
        ]
      },
      {
        id: "cf-q2",
        testId: "test-creative-frequency",
        question: "Your best ideas arrive when you are:",
        answers: [
          mkAnswer("cf-q2", 1, "Laughing with people", "Playful"),
          mkAnswer("cf-q2", 2, "Editing carefully", "Precise"),
          mkAnswer("cf-q2", 3, "Feeling something strongly", "Emotive"),
          mkAnswer("cf-q2", 4, "Breaking rules safely", "Experimental")
        ]
      }
    ],
    results: [
      {
        personalityType: "Playful",
        title: "The Playful Creator",
        description: "Your ideas get stronger when the room has motion, wit, and permission to try odd things.",
        strengths: ["Improvisation", "Humor", "Fast ideation"],
        weaknesses: ["May resist structure", "Can lose the thread"],
        careers: ["Content creator", "Facilitator", "Game designer"],
        famousPeople: ["Amy Poehler", "Taika Waititi"],
        recommendations: ["Use timers for drafts", "Invite collaborators", "Capture every stray idea"]
      },
      {
        personalityType: "Precise",
        title: "The Precise Creator",
        description: "You create through refinement, taste, and careful attention to what belongs.",
        strengths: ["Craft", "Editing", "Quality control"],
        weaknesses: ["Perfectionism", "Slow starts"],
        careers: ["Editor", "Designer", "Architect"],
        famousPeople: ["Jony Ive", "Toni Morrison"],
        recommendations: ["Separate drafting from editing", "Ship studies", "Set definition-of-done rules"]
      },
      {
        personalityType: "Emotive",
        title: "The Emotive Creator",
        description: "You make work that carries feeling and helps people recognize themselves.",
        strengths: ["Depth", "Honesty", "Atmosphere"],
        weaknesses: ["Mood-dependent", "Sensitive to criticism"],
        careers: ["Writer", "Musician", "Filmmaker"],
        famousPeople: ["Adele", "Frida Kahlo"],
        recommendations: ["Keep a feeling journal", "Ask for specific feedback", "Create before evaluating"]
      },
      {
        personalityType: "Experimental",
        title: "The Experimental Creator",
        description: "You learn by bending the rules and discovering what new combinations can do.",
        strengths: ["Innovation", "Courage", "Technical play"],
        weaknesses: ["Can confuse audiences", "May skip polish"],
        careers: ["Creative technologist", "Research artist", "Innovation lead"],
        famousPeople: ["Bjork", "Brian Eno"],
        recommendations: ["Name your experiments", "Add a simple story", "Reserve time for finishing"]
      }
    ]
  }
];

export function getTest(slug: string) {
  return tests.find((test) => test.slug === slug);
}

export function getRelatedTests(test: Test) {
  return tests.filter((item) => item.slug !== test.slug && item.category === test.category).slice(0, 3);
}

export function scoreTest(test: Test, answerIds: string[]) {
  const scores = new Map<string, number>();

  for (const question of test.questions) {
    for (const answer of question.answers) {
      if (answerIds.includes(answer.id)) {
        scores.set(answer.personalityType, (scores.get(answer.personalityType) ?? 0) + answer.score);
      }
    }
  }

  const winner = [...scores.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] ?? test.results[0].personalityType;
  return test.results.find((result) => result.personalityType === winner) ?? test.results[0];
}
