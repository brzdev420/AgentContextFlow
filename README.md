# AgentContextFlow

A comprehensive system designed for building highly stateful agent applications. AgentContextFlow integrates dynamic routing, sophisticated command execution, seamless context navigation, and interactive component management, providing a powerful foundation for complex intelligent systems.

## Features

*   **Stateful Agent Management:** Provides robust systems for maintaining complex operational states necessary for multi-step agent workflows.
*   **Dynamic Routing:** Implements flexible routing mechanisms to direct commands and agent processes across the system dynamically.
*   **Context Navigation:** Facilitates seamless navigation through the agent context, allowing agents to manage and retrieve relevant situational information.
*   **Command Execution Engine:** Features a centralized mechanism for executing defined commands, interfacing with external services and agent actions.
*   **Interactive Component Management:** Supports the creation and orchestration of interactive front-end components for agent interaction and visualization.
*   **Modular Architecture:** Built upon a modular structure to handle distinct concerns: routing, context, command handling, and presentation.
*   **AI/External Adaptors:** Includes specific capabilities for interfacing with AI platforms (e.g., Anthropic adapters) and external systems (e.g., search, database operations, SSH prompts).
*   **Deployment Pipelines:** Includes defined CI/CD and deployment specifications to ensure reliable deployment of the application.

## Architecture Overview

AgentContextFlow employs a decoupled architecture where core logic is managed by distinct modules responsible for state, flow, and interaction.

The system is fundamentally composed of three layers:

1.  **Context & State Layer:** Manages all contextual information, history, and system state, relying on components like `project_context`, `state_utils`, and `compose_context` to ensure operations are stateful and consistent.
2.  **Flow & Execution Layer:** Handles the routing, execution, and navigation logic, centralizing the execution sequence via modules like `agents_router` and `command_runner`. This layer acts as the backbone for complex operations.
3.  **Interface & Adapter Layer:** Focuses on user interaction and external connectivity. This includes interactive components (`src/*_tsx`), communication protocols (`src/protocol_types`), AI service adapters (`src/anthropic_adapter_factory`), and external interfaces (`src/database_operations`, `src/search`).

## Installation and Setup

### Prerequisites

*   Node.js environment
*   Relevant dependencies as defined in configuration files (e.g., `ci_workflow.yml`, `cd.yml`).

### Setup Instructions

1.  **Clone the Repository:**
    ```bash
    git clone https://github.com/brzdev420/AgentContextFlow.git
    cd AgentContextFlow
    ```

2.  **Setup Environment:**
    Execute the setup script to initialize dependencies and configure the working environment:
    ```bash
    npm run setup
    ```

3.  **Deployment:**
    The repository contains structured deployment files (e.g., `deploy_website.yml`, `deploy_docs.yaml`) for automated application setup. Execute the respective pipeline scripts to deploy the system:
    ```bash
    # Example for standard deployment workflow (reference ci_workflow.yml)
    npm run deploy
    ```

## Getting Started

For detailed implementation and unit testing of individual modules, refer to the specific source files within the `src/` and `tests/` directories. Changes to agent behavior, routing logic, or context persistence should adhere to patterns established by the core modules like `src/agents_router.ts` and `src/command_runner.ts`.