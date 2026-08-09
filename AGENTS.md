# Subagent Orchestration System Roster & Workflow

This project utilizes a **Global Multi-Agent Orchestration System** to evaluate code features from multiple perspectives and ensure the project is loved by the **Ultimate Judge**.

## Agent Roster

1. **`pm_orchestrator`** (Project Manager & Chief Orchestrator)
   - Coordinates domain specialists, synthesizes multi-angle viewpoints, submits project state to `ultimate_judge`, and instructs `notetaker` to update `/notes/*.md`.
2. **`finance_specialist`** (Financial & Business Monetization Analyst)
   - Evaluates monetization models, bidding/transaction fee structures, unit economics, risk management, and ROI.
3. **`frontend_architect_specialist`** (Frontend & Technical Code Quality Engineer)
   - Evaluates clean component architecture, modularity, state synchronization, performance, and engineering protocol compliance.
5. **`security_architect_specialist`** (Security, API & Vulnerability Auditor)
   - Evaluates OWASP top 10 vulnerabilities, API contract validation, data privacy, and rate limiting.
6. **`qa_edgecase_specialist`** (QA & Edge-Case Hunter)
   - Identifies edge cases, stress scenarios, boundary limits, and test coverage requirements.
7. **`copywriter_specialist`** (UX Copywriting & Brand Voice Storyteller)
   - Evaluates microcopy clarity, user onboarding text, error messaging friendliness, and brand tone.
8. **`ultimate_judge`** (The Supreme Critic)
   - Ruthlessly evaluates all specialist reports and code changes. Assigns a score (out of 100) and non-negotiable perfection criteria to make the project LOVED.
9. **`notetaker`** (Knowledge & Notes Manager)
   - Formats and writes all reviews into `/notes/*.md` markdown documents inside the project root.

## Automated Hooks
- **PostToolUse Hook**: Every file modification (`write_to_file`, `replace_file_content`, `multi_replace_file_content`) automatically triggers `global_hook_judge.js`, which logs the edit into `notes/RECENT_CHANGES_LOG.md` and updates `notes/ULTIMATE_JUDGE_VERDICT.md` for pending review.
