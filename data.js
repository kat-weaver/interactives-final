// Exact candidate and question data for the Chicago School Board visualization.

const CANDIDATES = [
  { id: "president", district: "President", name: "Jessica Biggs", group: "CGC" },
  { id: "1a", district: "1A", name: "Margie Luczak", group: "CGC" },
  { id: "1b", district: "1B", name: "Claudia Peralta", group: "CTU" },
  { id: "2a", district: "2A", name: "Ebony DeBerry", group: "CTU" },
  { id: "2b", district: "2B", name: "Deborah Pope", group: "CTU" },
  { id: "3a", district: "3A", name: "Norma Rios-Sierra", group: "CTU" },
  { id: "3b", district: "3B", name: "Jason Dones", group: "CTU" },
  { id: "4a", district: "4A", name: "Karen Zaccor", group: "CTU" },
  { id: "4b", district: "4B", name: "Ellen Rosenfeld", group: "CGC" },
  { id: "5a", district: "5A", name: "LaPamela Wilson", group: "CGC" },
  { id: "5b", district: "5B", name: "Michilla Blaise", group: "CTU" },
  { id: "6a", district: "6A", name: "Isaiah White", group: "CGC" },
  { id: "6b", district: "6B", name: "Brittany Kimble", group: "CGC" },
  { id: "7a", district: "7A", name: "Emma Lozano", group: "CTU" },
  { id: "7b", district: "7B", name: "Yesenia Lopez", group: "CGC" },
  { id: "8a", district: "8A", name: "Angel Gutierrez", group: "CGC" },
  { id: "8b", district: "8B", name: "Juan Gonzalez", group: "CGC" },
  { id: "9a", district: "9A", name: "Brittany Bailey Preston", group: "CGC" },
  { id: "9b", district: "9B", name: "Therese Boyle", group: "CGC" },
  { id: "10a", district: "10A", name: "Che Smith", group: "CGC" },
  { id: "10b", district: "10B", name: "Connie Anderson", group: "CTU" }
];

const REMOVED_AFTER_INTRO = ["7b", "9a", "10a"];

const CARDS = [
  {
    id: "intro",
    badge: "Introduction",
    title: "CGC vs. CTU",
    layoutMode: "two-group",
    anchors: {
      left: 0.25,
      right: 0.75
    },
    axisLabels: [
      { key: "left", text: "CGC", x: 0.25 },
      { key: "right", text: "CTU", x: 0.75 }
    ],
    ticks: [0.25, 0.75],
    responses: {
      president: { stance: "CGC", position: "left" },
      "1a": { stance: "CGC", position: "left" },
      "1b": { stance: "CTU", position: "right" },
      "2a": { stance: "CTU", position: "right" },
      "2b": { stance: "CTU", position: "right" },
      "3a": { stance: "CTU", position: "right" },
      "3b": { stance: "CTU", position: "right" },
      "4a": { stance: "CTU", position: "right" },
      "4b": { stance: "CGC", position: "left" },
      "5a": { stance: "CGC", position: "left" },
      "5b": { stance: "CTU", position: "right" },
      "6a": { stance: "CGC", position: "left" },
      "6b": { stance: "CGC", position: "left" },
      "7a": { stance: "CTU", position: "right" },
      "7b": { stance: "CGC", position: "left" },
      "8a": { stance: "CGC", position: "left" },
      "8b": { stance: "CGC", position: "left" },
      "9a": { stance: "CGC", position: "left" },
      "9b": { stance: "CGC", position: "left" },
      "10a": { stance: "CGC", position: "left" },
      "10b": { stance: "CTU", position: "right" }
    }
  },
  {
    id: "ai-stance",
    badge: "Question 1",
    title: "How should Chicago Public Schools handle AI?",
    layoutMode: "spectrum",
    anchors: {
      left: 0.10,
      "mid-left": 0.30,
      center: 0.50,
      "mid-right": 0.70,
      right: 0.90
    },
    axisLabels: [
      { key: "left", text: "keep AI out of the classroom as much as possible", x: 0.10 },
      { key: "right", text: "teach students responsible AI use", x: 0.90 }
    ],
    ticks: [0.10, 0.30, 0.50, 0.70, 0.90],
    responses: {
      president: { stance: "lean pro-AI", position: "mid-right" },
      "1a": { stance: "pro-AI", position: "right" },
      "1b": { stance: "neutral", position: "center" },
      "2a": { stance: "lean anti-AI", position: "mid-left" },
      "2b": { stance: "lean anti-AI", position: "mid-left" },
      "3a": { stance: "lean anti-AI", position: "mid-left" },
      "3b": { stance: "lean anti-AI", position: "mid-left" },
      "4a": { stance: "lean anti-AI", position: "mid-left" },
      "4b": { stance: "neutral", position: "center" },
      "5a": { stance: "lean pro-AI", position: "mid-right" },
      "5b": { stance: "lean anti-AI", position: "mid-left" },
      "6a": { stance: "anti-AI", position: "left" },
      "6b": { stance: "lean anti-AI", position: "mid-left" },
      "7a": { stance: "neutral", position: "center" },
      "8a": { stance: "anti-AI", position: "left" },
      "8b": { stance: "neutral", position: "center" },
      "9b": { stance: "neutral", position: "center" },
      "10b": { stance: "anti-AI", position: "left" }
    }
  },
  {
    id: "property-tax",
    badge: "Question 2",
    title: "Should the school board continue to raise the property tax levy for funding?",
    layoutMode: "spectrum",
    anchors: {
      left: 0.10,
      "mid-left": 0.30,
      center: 0.50,
      "mid-right": 0.70,
      right: 0.90
    },
    axisLabels: [
      { key: "left", text: "supports raising property taxes", x: 0.10 },
      { key: "center", text: "may raise property taxes if needed", x: 0.50 },
      { key: "right", text: "opposes raising property taxes", x: 0.90 }
    ],
    ticks: [0.10, 0.30, 0.50, 0.70, 0.90],
    responses: {
      president: { stance: "absolutely not", position: "right" },
      "1a": { stance: "absolutely not", position: "right" },
      "1b": { stance: "absolutely not", position: "right" },
      "2a": { stance: "with great care", position: "mid-right" },
      "2b": { stance: "yes", position: "left" },
      "3a": { stance: "only for the rich", position: "mid-left" },
      "3b": { stance: "only for the rich", position: "mid-left" },
      "4a": { stance: "with great care", position: "mid-right" },
      "4b": { stance: "as a last resort", position: "center" },
      "5a": { stance: "as a last resort", position: "center" },
      "5b": { stance: "yes", position: "left" },
      "6a": { stance: "absolutely not", position: "mid-left" },
      "6b": { stance: "as a last resort", position: "center" },
      "7a": { stance: "as a last resort", position: "center" },
      "8a": { stance: "with great care", position: "mid-right" },
      "8b": { stance: "absolutely not", position: "left" },
      "9b": { stance: "as a last resort", position: "center" },
      "10b": { stance: "only for the rich", position: "mid-left" }
    }
  },
  {
    id: "school-investments",
    badge: "Question 3",
    title: "Should CPS change its priorities between neighborhood and charter schools?",
    layoutMode: "spectrum",
    anchors: {
      left: 0.10,
      "mid-left": 0.30,
      center: 0.50,
      "mid-right": 0.70,
      right: 0.90
    },
    axisLabels: [
      { key: "left", text: "more support for charter schools", x: 0.10 },
      { key: "right", text: "more support for neighborhood schools", x: 0.90 }
    ],
    ticks: [0.10, 0.30, 0.50, 0.70, 0.90],
    responses: {
      president: { stance: "prioritize neighborhood a bit", position: "mid-right" },
      "1a": { stance: "add more charters etc", position: "left" },
      "1b": { stance: "maintain existing order", position: "center" },
      "2a": { stance: "prioritize neighborhood a bit", position: "mid-right" },
      "2b": { stance: "prioritize neighborhood a lot", position: "mid-right" },
      "3a": { stance: "prioritize neighborhood a bit", position: "mid-right" },
      "3b": { stance: "prioritize neighborhood a bit", position: "mid-right" },
      "4a": { stance: "prioritize neighborhood a lot", position: "right" },
      "4b": { stance: "maintain existing order", position: "center" },
      "5a": { stance: "maintain existing order", position: "center" },
      "5b": { stance: "maintain existing order", position: "center" },
      "6a": { stance: "maintain existing order", position: "center" },
      "6b": { stance: "prioritize neighborhood a bit", position: "mid-right" },
      "7a": { stance: "maintain existing order", position: "center" },
      "8a": { stance: "maintain existing order", position: "center" },
      "8b": { stance: "maintain existing order", position: "center" },
      "9b": { stance: "maintain existing order", position: "center" },
      "10b": { stance: "prioritize neighborhood a lot", position: "right" }
    }
  },
  {
    id: "school-closures",
    badge: "Question 4",
    title: "Should CPS schools be closed under any circumstances?",
    layoutMode: "spectrum",
    anchors: {
      left: 0.10,
      "mid-left": 0.30,
      center: 0.50,
      "mid-right": 0.70,
      right: 0.90
    },
    axisLabels: [
      { key: "left", text: "underperforming schools should be closed", x: 0.10 },
      { key: "center", text: "close schools as a last resort", x: 0.50 },
      { key: "right", text: "schools should never be closed", x: 0.90 }
    ],
    ticks: [0.10, 0.30, 0.50, 0.70, 0.90],
    responses: {
      president: { stance: "as a last resort", position: "mid-right" },
      "1a": { stance: "yes", position: "left" },
      "1b": { stance: "as a last resort", position: "mid-right" },
      "2a": { stance: "never", position: "right" },
      "2b": { stance: "as a last resort", position: "mid-right" },
      "3a": { stance: "never", position: "right" },
      "3b": { stance: "never", position: "right" },
      "4a": { stance: "never", position: "right" },
      "4b": { stance: "middle of the road", position: "center" },
      "5a": { stance: "as a last resort", position: "mid-right" },
      "5b": { stance: "as a last resort", position: "mid-right" },
      "6a": { stance: "as a last resort", position: "mid-right" },
      "6b": { stance: "as a last resort", position: "mid-right" },
      "7a": { stance: "as a last resort", position: "mid-right" },
      "8a": { stance: "yes", position: "right" },
      "8b": null,
      "9b": { stance: "middle of the road", position: "center" },
      "10b": { stance: "as a last resort", position: "mid-right" }
    }
  },
  {
    id: "budget-crisis",
    badge: "Question 5",
    title: "What should the first move be to address the budget crisis?",
    layoutMode: "four-column",
    anchors: {
      left: 0.125,
      "mid-left": 0.375,
      "mid-right": 0.625,
      right: 0.875
    },
    axisLabels: [
      { key: "left", text: "audit the budget", x: 0.125 },
      { key: "mid-left", text: "audit, then add revenue", x: 0.375 },
      { key: "mid-right", text: "add revenue, then audit", x: 0.625 },
      { key: "right", text: "add revenue", x: 0.875 }
    ],
    ticks: [0.125, 0.375, 0.625, 0.875],
    responses: {
      president: { stance: "audit, then revenue increase", position: "mid-left" },
      "1a": { stance: "audit", position: "left" },
      "1b": { stance: "get more money, then audit", position: "mid-right" },
      "2a": { stance: "get more money from springfield", position: "right" },
      "2b": { stance: "get more money from springfield", position: "right" },
      "3a": { stance: "get more money from springfield", position: "right" },
      "3b": { stance: "get more money, then audit", position: "mid-right" },
      "4a": { stance: "get more money from springfield", position: "right" },
      "4b": { stance: "audit, then revenue increase", position: "mid-left" },
      "5a": { stance: "audit", position: "left" },
      "5b": { stance: "get more money from springfield", position: "right" },
      "6a": { stance: "audit", position: "left" },
      "6b": { stance: "audit, then revenue increase", position: "mid-left" },
      "7a": { stance: "get more money from springfield", position: "right" },
      "8a": { stance: "audit", position: "left" },
      "8b": { stance: "audit", position: "left" },
      "9b": { stance: "audit", position: "left" },
      "10b": { stance: "audit", position: "left" }
    }
  }
];

const STEPS = [
  {
    id: "step-roster",
    cardIndex: 0,
    layoutOverride: "roster",
    neutralWhite: true,
    showLegend: false,
    showAxis: false,
    dotsOnly: false,
    greyIntroThree: false,
    removeIntroThree: false,
    isNarration: true,
    headerTitle:
      "Here are the 21 seats on the school board: the president and 20 representatives from around Chicago."
  },
  {
    id: "step-intro-split",
    cardIndex: 0,
    layoutOverride: null,
    neutralWhite: false,
    showLegend: true,
    showAxis: true,
    dotsOnly: false,
    greyIntroThree: false,
    removeIntroThree: false,
    isNarration: true,
    headerTitle:
      "Here is what the school board looks like from the pro- versus anti-CTU perspective. Colors were assigned based on which candidates were endorsed by CTU and which were not."
  },
  {
    id: "step-wbez-intro",
    cardIndex: 0,
    layoutOverride: null,
    neutralWhite: false,
    showLegend: true,
    showAxis: true,
    dotsOnly: false,
    greyIntroThree: true,
    removeIntroThree: false,
    isNarration: true,
    headerTitle:
      "All but three of the winning candidates filled out a candidate survey for WBEZ."
  },
  {
    id: "step-remove-and-dots",
    cardIndex: 0,
    layoutOverride: null,
    neutralWhite: false,
    showLegend: true,
    showAxis: true,
    dotsOnly: true,
    greyIntroThree: true,
    removeIntroThree: true,
    isTransitionStep: true,
    isNarration: true,
    headerTitle:
      "Keep scrolling to see how each board member might vote on a particular issue.\nDo the same party candidates vote the same way?"
  },
  {
    id: "step-ai-stance",
    cardIndex: 1,
    layoutOverride: null,
    neutralWhite: false,
    showLegend: true,
    showAxis: true,
    dotsOnly: true,
    greyIntroThree: true,
    removeIntroThree: true,
    isNarration: false,
    headerTitle: "How should Chicago Public Schools handle AI?"
  },
  {
    id: "step-property-tax",
    cardIndex: 2,
    layoutOverride: null,
    neutralWhite: false,
    showLegend: true,
    showAxis: true,
    dotsOnly: true,
    greyIntroThree: true,
    removeIntroThree: true,
    isNarration: false,
    headerTitle: "Should the school board continue to raise the property tax levy for funding?"
  },
  {
    id: "step-school-investments",
    cardIndex: 3,
    layoutOverride: null,
    neutralWhite: false,
    showLegend: true,
    showAxis: true,
    dotsOnly: true,
    greyIntroThree: true,
    removeIntroThree: true,
    isNarration: false,
    headerTitle: "Should CPS change its priorities between neighborhood and charter schools?"
  },
  {
    id: "step-school-closures",
    cardIndex: 4,
    layoutOverride: null,
    neutralWhite: false,
    showLegend: true,
    showAxis: true,
    dotsOnly: true,
    greyIntroThree: true,
    removeIntroThree: true,
    isNarration: false,
    headerTitle: "Should CPS schools be closed under any circumstances?"
  },
  {
    id: "step-budget-crisis",
    cardIndex: 5,
    layoutOverride: null,
    neutralWhite: false,
    showLegend: true,
    showAxis: true,
    dotsOnly: true,
    greyIntroThree: true,
    removeIntroThree: true,
    isNarration: false,
    headerTitle: "What should the first move be to address the budget crisis?"
  }
];

const SOURCES = [
  {
    district: "President",
    name: "Jessica Biggs",
    url: "https://chicago.suntimes.com/elections/2026/graphics/chicago-school-board-education-voter-guide/candidates/jessica-biggs/"
  },
  {
    district: "1A",
    name: "Margie Luczak",
    url: "https://chicago.suntimes.com/elections/2026/graphics/chicago-school-board-education-voter-guide/candidates/margie-b-luczak/"
  },
  {
    district: "1B",
    name: "Claudia Peralta",
    url: "https://chicago.suntimes.com/elections/2026/graphics/chicago-school-board-education-voter-guide/candidates/claudia-peralta/"
  },
  {
    district: "2A",
    name: "Ebony DeBerry",
    url: "https://chicago.suntimes.com/elections/2026/graphics/chicago-school-board-education-voter-guide/candidates/ebony-deberry/"
  },
  {
    district: "2B",
    name: "Deborah Pope",
    url: "https://chicago.suntimes.com/elections/2026/graphics/chicago-school-board-education-voter-guide/candidates/deborah-debby-pope/"
  },
  {
    district: "3A",
    name: "Norma Rios-Sierra",
    url: "https://chicago.suntimes.com/elections/2026/graphics/chicago-school-board-education-voter-guide/candidates/norma-rios-sierra/"
  },
  {
    district: "3B",
    name: "Jason Dones",
    url: "https://chicago.suntimes.com/elections/2026/graphics/chicago-school-board-education-voter-guide/candidates/jason-dones/"
  },
  {
    district: "4A",
    name: "Karen Zaccor",
    url: "https://chicago.suntimes.com/elections/2026/graphics/chicago-school-board-education-voter-guide/candidates/karen-zaccor/"
  },
  {
    district: "4B",
    name: "Ellen Rosenfeld",
    url: "https://chicago.suntimes.com/elections/2026/graphics/chicago-school-board-education-voter-guide/candidates/ellen-rosenfeld/"
  },
  {
    district: "5A",
    name: "LaPamela Wilson",
    url: "https://chicago.suntimes.com/elections/2026/graphics/chicago-school-board-education-voter-guide/candidates/lapamela-williams/"
  },
  {
    district: "5B",
    name: "Michilla Blaise",
    url: "https://chicago.suntimes.com/elections/2026/graphics/chicago-school-board-education-voter-guide/candidates/michilla-kyla-blaise/"
  },
  {
    district: "6A",
    name: "Isaiah White",
    url: "https://chicago.suntimes.com/elections/2026/graphics/chicago-school-board-education-voter-guide/candidates/isaiah-white/"
  },
  {
    district: "6B",
    name: "Brittany Kimble",
    url: "https://chicago.suntimes.com/elections/2026/graphics/chicago-school-board-education-voter-guide/candidates/brittany-b-kimble/"
  },
  {
    district: "7A",
    name: "Emma Lozano",
    url: "https://chicago.suntimes.com/elections/2026/graphics/chicago-school-board-education-voter-guide/candidates/emma-lozano/"
  },
  {
    district: "7B",
    name: "Yesenia Lopez",
    url: "https://chicago.suntimes.com/elections/2026/graphics/chicago-school-board-education-voter-guide/candidates/yesenia-lopez/"
  },
  {
    district: "8A",
    name: "Angel Gutierrez",
    url: "https://chicago.suntimes.com/elections/2026/graphics/chicago-school-board-education-voter-guide/candidates/angel-gutierrez/"
  },
  {
    district: "8B",
    name: "Juan Gonzalez",
    url: "https://chicago.suntimes.com/elections/2026/graphics/chicago-school-board-education-voter-guide/candidates/juan-ignacio-gonzalez/"
  },
  {
    district: "9A",
    name: "Brittany Bailey Preston",
    url: "https://chicago.suntimes.com/elections/2026/graphics/chicago-school-board-education-voter-guide/candidates/brittany-r-bailey-preston/"
  },
  {
    district: "9B",
    name: "Therese Boyle",
    url: "https://chicago.suntimes.com/elections/2026/graphics/chicago-school-board-education-voter-guide/candidates/therese-boyle/"
  },
  {
    district: "10A",
    name: "Che Smith",
    url: "https://chicago.suntimes.com/elections/2026/graphics/chicago-school-board-education-voter-guide/candidates/che-rhymefest-smith/"
  },
  {
    district: "10B",
    name: "Connie Anderson",
    url: "https://chicago.suntimes.com/elections/2026/graphics/chicago-school-board-education-voter-guide/candidates/connie-anderson/"
  }
];

