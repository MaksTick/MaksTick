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

### How I approach system design

#### One order, a hundred units, one narrow gate

I’d plan a shared route, split the formation into columns that fit through the gate, then assign nearby slots on the other side. My first stress test would be to send another squad through in the opposite direction and measure how long each unit waits.

#### Two requests, one invoice

If a client retries after a timeout, the same order can arrive twice. I’d give each operation an idempotency key, enforce uniqueness per customer in the database, and return the original invoice on a retry. The test I’d write first sends both requests at the same time and checks that only one invoice exists.
