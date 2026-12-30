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
    name: "IA-tool-builder",
    liveUrl: "https://pietersaay.github.io/IA-tool-builder/",
    repoUrl: "https://github.com/PieterSaay/IA-tool-builder",
    description: "AI subscription product design tool — builder for AI-powered tools/products.",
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
    name: "MyLearning",
    liveUrl: "https://pietersaay.github.io/MyLearning/",
    repoUrl: "https://github.com/PieterSaay/MyLearning",
    description: "Learning application for grade one to seven (WonderLearn PWA).",
    language: "JavaScript",
    private: false
  },
  {
    name: "my-camunda-workflow",
    liveUrl: null,
    repoUrl: "https://github.com/PieterSaay/my-camunda-workflow",
    description: "Camunda BPMN workflow demo modeling a bank transfer process.",
    language: "C#",
    private: false
  },
  {
    name: "sunsynk-workfkow-",
    liveUrl: null,
    repoUrl: "https://github.com/PieterSaay/sunsynk-workfkow-",
    description: "n8n automation workflow that connects to the Sunsynk solar inverter API.",
    language: null,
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
    name: "KidsScoreCard",
    liveUrl: "https://pietersaay.github.io/KidsScoreCard/",
    repoUrl: "https://github.com/PieterSaay/KidsScoreCard",
    description: "Scorecard app for tracking kids' chores and behavior.",
    language: "HTML",
    private: false
  },
  {
    name: "agecalculator",
    liveUrl: "https://pietersaay.github.io/agecalculator/",
    repoUrl: "https://github.com/PieterSaay/agecalculator",
    description: "Simple web app that calculates a person's age from their birth date.",
    language: "HTML",
    private: false
  },
  {
    name: "AKS-kubernetes",
    liveUrl: "https://pietersaay.github.io/AKS-kubernetes/",
    repoUrl: "https://github.com/PieterSaay/AKS-kubernetes",
    description: "Kubernetes learning path on AKS in 28 stages, with a worked example.",
    language: "HTML",
    private: false
  },
  {
    name: "my-business",
    liveUrl: null,
    repoUrl: "https://github.com/PieterSaay/my-business",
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
    name: "FolderPass",
    liveUrl: null,
    repoUrl: "https://github.com/PieterSaay/FolderPass",
    description: "Secure folder app for Android with passcode-protected access.",
    language: "Kotlin",
    private: true
  }
];
