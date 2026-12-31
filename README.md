![MaksTick — Software Engineer · Game Systems and B2B SaaS](./skyline.svg)

## I’m Maks. I build game systems and B2B SaaS.

I design gameplay mechanics and write the code behind them. On the backend, I build services that automate business workflows and connect products through APIs.

### Tech stack

<kbd> C# </kbd> &nbsp; <kbd> C++ </kbd> &nbsp; <kbd> Java </kbd> &nbsp; <kbd> Python </kbd> &nbsp; <kbd> Go (Golang) </kbd>

| Game development | Backend engineering |
| :--- | :--- |
| Real-time simulation | B2B SaaS applications |
| Pathfinding and unit movement | API design and integrations |
| Formation control | Background jobs and workflow automation |

### Engineering interests

**Cybersecurity & applied cryptography** — I’m interested in how services verify who sent an event, detect tampering, and keep each customer’s data isolated.

### How I approach system design

| Design challenge | My approach | First test |
| :--- | :--- | :--- |
| **Game systems** · 100 units, one gate | Route the squad together, split it into columns at the gate, then rebuild the formation. | Send another squad the other way and measure the longest wait. |
| **B2B SaaS** · Two requests, one invoice | Give each operation a unique key scoped to the customer. Enforce it in the database. | Send two simultaneous requests with the same key and check that only one invoice exists. |
| **API security** · A signed webhook arrives twice | Verify the signature and timestamp with the provider’s SDK. Record the event ID to prevent duplicate processing. | Change one byte and expect rejection. Replay the original event and check that it has no second effect. |
