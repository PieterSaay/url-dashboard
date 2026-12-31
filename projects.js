// Saved project details. Public repos are read from the GitHub API (see project-list.js).
// This file is used for:
//   - descriptions: these win over the description on GitHub
//   - private projects, which the public API doesn't return
//   - the whole list, when the GitHub API can't be reached
//
// liveUrl: the deployed app to open when clicking the card (null if there's
//          no browser-testable deployment — e.g. a mobile app or workflow).
// repoUrl: the GitHub repository, always shown as a secondary "Source" link.
const projects = [
  {
    name: "third-umpire",
    liveUrl: "https://pietersaay.github.io/third-umpire/",
    repoUrl: "https://github.com/PieterSaay/third-umpire",
    description: "Cricket rules assistant that answers questions with the Law they come from. Works offline.",
    language: "JavaScript",
    private: false
  },
  {
    name: "my-ai-knowledge",
    liveUrl: "https://pietersaay.github.io/my-ai-knowledge/",
    repoUrl: "https://github.com/PieterSaay/my-ai-knowledge",
    description: "AI knowledge base with an app for explaining AI concepts.",
    language: "HTML",
    private: false
  },
  {
    name: "oak-and-ord",
    liveUrl: "https://pietersaay.github.io/oak-and-ord/",
    repoUrl: "https://github.com/PieterSaay/oak-and-ord",
    description: "Oak & Ord — a furniture store web app.",
    language: "JavaScript",
    private: false
  },
  {
    name: "age-calculator",
    liveUrl: "https://pietersaay.github.io/age-calculator/",
    repoUrl: "https://github.com/PieterSaay/age-calculator",
    description: "Simple web app that calculates a person's age from their birth date.",
    language: "HTML",
    private: false
  },
  {
    name: "aks-kubernetes",
    liveUrl: "https://pietersaay.github.io/aks-kubernetes/",
    repoUrl: "https://github.com/PieterSaay/aks-kubernetes",
    description: "Kubernetes learning path on AKS in 28 stages, with a worked example.",
    language: "HTML",
    private: false
  },
  {
    name: "agent-dashboard",
    liveUrl: null,
    repoUrl: "https://github.com/PieterSaay/agent-dashboard",
    description: "Live dashboard for watching AI agents work, fed by n8n through a webhook relay.",
    language: "TypeScript",
    private: false
  },
  {
    name: "income-expense-folders",
    liveUrl: null,
    repoUrl: "https://github.com/PieterSaay/income-expense-folders",
    description: "Prototype for sorting bank transactions into budget folders by drag and drop.",
    language: "TypeScript",
    private: false
  },
  {
    name: "folder-pass",
    liveUrl: null,
    repoUrl: "https://github.com/PieterSaay/folder-pass",
    description: "Secure folder app for Android with passcode-protected access.",
    language: "Kotlin",
    private: true
  }
];
