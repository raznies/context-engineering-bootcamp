# Andrew Ng: Agentic Workflow Design Patterns

Andrew Ng's framework for **Agentic Workflow Design Patterns** represents a paradigm shift from "zero-shot" prompting (one-and-done) to iterative, multi-step reasoning. He argues that an agentic workflow using a weaker model (like GPT-3.5) can often outperform a stronger model (like GPT-4) used in a zero-shot manner.

## The 4 Primary Design Patterns

### 1. Reflection
The model examines its own work to identify errors and improve quality.
*   **Mechanism:** An LLM generates an initial draft, then is prompted to critique its own output for correctness, style, or efficiency. Finally, it uses that critique to generate a revised version.
*   **Example:** A "Coder" agent writes a Python script, and a "Critic" agent (or the same model with a different prompt) reviews it for bugs before the final output is delivered.

### 2. Tool Use
The LLM is given functions or APIs to gather information or perform actions it cannot do alone.
*   **Mechanism:** The model decides which tool to call (e.g., web search, code execution, database query), executes the call, and incorporates the results into its reasoning.
*   **Example:** Instead of hallucinating a fact, the agent uses a web search tool to find the current price of a stock or a calculator tool to perform complex math.

### 3. Planning
The model decomposes a complex goal into a sequence of smaller, manageable sub-tasks.
*   **Mechanism:** Given a high-level objective, the agent first generates a step-by-step plan. It then executes these steps sequentially, often re-evaluating the plan after each step based on new information.
*   **Example:** To "research and write a report on a company," the agent plans to: 
    1. Search for recent news.
    2. Find financial statements.
    3. Outline the report.
    4. Write the sections.

### 4. Multi-Agent Collaboration
Multiple agents with specialized roles work together to solve a problem.
*   **Mechanism:** Different "personas" (e.g., a Designer, a Developer, and a Reviewer) interact, debate, and hand off tasks to one another. This mimics a human team structure and helps prevent individual model biases.
*   **Example:** In a software development workflow, one agent writes the code, another writes unit tests, and a third acts as a project manager to ensure requirements are met.

## Key Takeaway
**Iteration is the core of intelligence.** By allowing models to "think," "try," and "revise," developers can build AI applications that are significantly more robust and capable than simple chat interfaces.
