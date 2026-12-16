# Manuel Morales Calderón — Portfolio & Engineering Showcase

[![Live Portfolio](https://img.shields.io/badge/Live_Portfolio-https%3A%2F%2Fmanu--code--maker.github.io-0ea5e9?style=for-the-badge&logo=googlechrome&logoColor=white)](https://manu-code-maker.github.io)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Manuel_Morales-0077b5?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/qa-manuelm)
[![Open Source Project](https://img.shields.io/badge/Featured_Repo-agentic--qa--mcp--suite-7c3aed?style=for-the-badge&logo=github&logoColor=white)](https://github.com/manu-code-maker/agentic-qa-mcp-suite)

> **QA Lead & Test Automation Architect** with +7 years of experience designing end-to-end testing architectures, validating high-throughput transactional systems (Carrefour, OSF Digital, Accelya, Bureau Veritas), and pioneering the enterprise adoption of **Agentic AI Testing (Model Context Protocol, Playwright, Zod, Self-Healing)**.

---

## 🌐 Live Website

The interactive web portfolio is live and deployed at:
**[https://manu-code-maker.github.io](https://manu-code-maker.github.io)**

### Key Highlights of the Portfolio:
- **Interactive CI/CD Pipeline Simulator:** Real-time visual validation simulator showing deterministic test execution, API schema gates, and self-healing heuristics.
- **Architectural Pillars:** Detailed breakdowns of Agentic AI, End-to-End UI & API Automation, Performance & Load Engineering, and DevSecOps Quality Gates.
- **Open source with CI:** four public repositories (Playwright, JMeter SLA gate, MCP toolkit, Java/Rest Assured), each with a GitHub Actions pipeline and an MIT license.
- **Live Tech Stack Matrix:** Playwright, TypeScript, Python, Java, JMeter, Docker, GitHub Actions, Jenkins, Postman, Model Context Protocol (MCP).

---

## 🚀 Featured Open Source Repositories

### 1. [agentic-qa-mcp-suite](https://github.com/manu-code-maker/agentic-qa-mcp-suite)
*Deterministic QA toolkit for AI coding agents: MCP server, Playwright test generation from Gherkin stories, synthetic data and locator suggestions.*
- **AI Agent Governance:** Strict `AGENTS.md` constitution forbidding flaky patterns (`no waitForTimeout`, `no XPath`, `strictObject` Zod schemas).
- **Locator action cache:** resolved locators are stored locally and reused (not re-validated against the live page).
- **Locator suggestions:** ranked alternatives (test id, role, label, text) for a broken selector; applying them is left to the agent or engineer.

### 2. [enterprise-playwright-framework](https://github.com/manu-code-maker/enterprise-playwright-framework)
*Production-grade Playwright & API Hybrid Test Automation Framework.*
- **Advanced POM + COM Architecture:** Reusable components, base page abstractions, and fixture dependency injection (`base.fixture.ts`).
- **Session Reusability (`storageState`):** Pre-authenticated sessions stored in `.auth/user.json` reducing regression runtimes by over 60%.
- **Contract Schema Validation:** Strict Zod contracts catching payload drift and backend breaking changes.
- **CI Sharding Matrix:** 4-shard parallel execution on GitHub Actions with automatic blob report consolidation.

### 3. [jmeter-performance-sla-gate](https://github.com/manu-code-maker/jmeter-performance-sla-gate)
*Automated Non-GUI Apache JMeter Performance Framework with CI/CD SLA Quality Gating.*
- **100% Non-GUI Execution:** Containerized headless runner designed for Linux CI pipelines.
- **Percentile-Driven SLA Gate:** Standalone Python engine enforcing strict p90, p95, p99, and error rate quality gates.
- **Automated Deployment Blocking:** Halts CD release pipelines if latency or error thresholds are violated.
- **JMeter HTML Dashboard Generation:** Automatic archiving of response time distribution and throughput charts.


### 4. [rest-assured-api-framework](https://github.com/manu-code-maker/rest-assured-api-framework)
*Java REST API test framework: Rest Assured, JUnit 5, JSON Schema contracts and a WireMock-simulated service, with GitHub Actions CI.*
- **Typed clients and records:** one client per resource over a shared request specification.
- **Contract and negative testing:** strict JSON Schema, 404/400/401 scenarios and a login-to-profile flow.
---

## 📬 Contact & Availability

- **Location:** Madrid, Spain (Available for Remote, Hybrid, or On-site across Europe)
- **Email:** [manumorales16@gmail.com](mailto:manumorales16@gmail.com)
- **LinkedIn:** [linkedin.com/in/qa-manuelm](https://www.linkedin.com/in/qa-manuelm)
- **GitHub:** [github.com/manu-code-maker](https://github.com/manu-code-maker)
- **Certifications & Languages:** Cambridge English B2 (First Certificate in English / FCE) · Spanish (Native)

