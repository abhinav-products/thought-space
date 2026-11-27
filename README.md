# Thought Space

A full-stack blogging platform where users can create, manage, and publish their thoughts.

## Table of Contents

- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Features](#features)
- [Project Structure](#project-structure)
- [Documentation](#documentation)
- [Getting Started](#getting-started)
- [License](#license)

## Overview

Thought Space is a MERN-based blogging platform built with TypeScript. The project is being developed incrementally, with each release introducing new functionality.

## Tech Stack

- **Frontend:** React, Vite, TypeScript
- **Backend:** Node.js, Express, TypeScript
- **Database:** MongoDB, Mongoose
- **Styling:** Tailwind CSS, shadcn/ui
- **State Management:** TanStack Query, Redux Toolkit
- **API:** REST API, OpenAPI
- **Authentication:** JWT

## Features

Features are planned across multiple releases:

| Version | Features                                                                |
| ------- | ----------------------------------------------------------------------- |
| v1.0.0  | User registration, login, logout, JWT authentication                    |
| v2.0.0  | Blog CRUD, drafts, publishing, pagination                               |
| v3.0.0  | Rich text editor, image uploads, categories, tags, search and filtering |

## Development Progress

|  Release   | Focus                       |                                      Status                                       |
| :--------: | --------------------------- | :-------------------------------------------------------------------------------: |
| **v1.0.0** | Authentication Foundation   | <img src="https://img.shields.io/badge/IN%20PROGRESS-2563EB?style=flat-square" /> |
| **v2.0.0** | Blog Management             |   <img src="https://img.shields.io/badge/UPCOMING-64748B?style=flat-square" />    |
| **v3.0.0** | Enhanced Content Experience |    <img src="https://img.shields.io/badge/PLANNED-64748B?style=flat-square" />    |

### v1.0.0 — Authentication Foundation

**Current focus:** Building the core application and authentication system.

<sub>Thought Space is actively evolving. Progress and release milestones will be updated as development continues.</sub>

## Project Structure

```text
thought-space/
├── client/           # Frontend application
├── server/           # Backend application
├── documentation/    # Project and version documentation
├── package.json
└── README.md
```

## Documentation

Project documentation is available in the `documentation/` directory.

- `project-base/` — Project overview, architecture, tech stack, and development guidelines.
- `prd/roadmap.md` — Planned release roadmap.
- `prd/PRD-v1.0.0.md` — Authentication requirements.
- `prd/PRD-v2.0.0.md` — Blog management requirements.
- `prd/PRD-v3.0.0.md` — Enhanced content experience requirements.

## Getting Started

Clone the repository:

```bash
git clone <repository-url>
cd thought-space
```

Follow the setup instructions in [`documentation/project-base/DEVELOPMENT_SETUP.md`](documentation/project-base/DEVELOPMENT_SETUP.md) to configure and run the frontend and backend.

## License

This project is currently under development. A license will be added when finalized.
