## Purpose

Across the tech industry, organizations have increasingly adopted aggressive automation strategies—often cutting critical human oversight (such as Quality Assurance and edge-case Customer Support) in pursuit of immediate efficiency gains.

This phenomenon frequently leads to what industry experts call the "Automation Boomerang" or the "Efficiency Trap." While generative AI excels at routine volume, it lacks domain context, ethical judgment, and the ability to navigate unmapped edge cases. When these automated systems fail without human guardrails, the resulting friction—ranging from global outages to severe market cap drops—forces organizations to quietly rehire the exact roles they previously eliminated.

The AI Integration Index is a data-driven, interactive timeline tracking these premature automation events and their subsequent fallout.

This project is not anti-AI. Instead, it serves as a strategic resource for executives, management, and engineering leaders to advocate for Sustainable AI Adoption and the Human-in-the-Loop (HITL) framework. By visualizing the hidden technical debt and operational costs of hastily removing human oversight, this tracker helps organizations integrate AI as a powerful force multiplier rather than a flawed default replacement.

## Tech stack

This project is built as a minimalist, high-performance single-page application (SPA). It is designed to be completely data-driven via a backend CSV file, meaning non-technical contributors can update the tracker without touching the codebase.

Core Framework: Next.js (React)

Styling: Tailwind CSS (Configured for a premium, dark-mode-first aesthetic)

Animations: Framer Motion (For physics-based expand/collapse timeline mechanics)

Data Visualization: Recharts (For lightweight, embedded incident trend graphs)

Data Parsing: csv-parse / papaparse (For server-side ingestion of the incident database)

## 🤝 Contributing (Adding a Report)
We welcome data-backed additions to the index. To contribute an incident:

Fork the repository.

Open data/incidents.csv.

Add a new row following the schema outlined above. Ensure all claims are backed by credible source URLs in the cut_source, friction_source, and reversal_source columns.

Submit a Pull Request.

📜 License
This project is licensed under the MIT License - see the LICENSE.md file for details.