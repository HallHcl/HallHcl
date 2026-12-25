# `hall@infra:~$ whoami`

**Chanachol Kamolprapa** · [@HallHcl](https://github.com/HallHcl)\
System engineer — network & infrastructure monitoring, automation and AI-assisted tooling.

I work on network and infrastructure monitoring. I monitor network devices with Zabbix, configure network equipment and virtual machines, and troubleshoot production incidents. Around that work I build prototypes — portals, integrations and automation — that make monitoring data easier to act on.

I build with AI coding agents: I set the goals, review what they produce and verify it with tests. Every project below is labeled for what it is: lab, prototype or demo.

## Focus

- **Monitoring:** Zabbix for network devices — SNMP, templates and the Zabbix API.
- **Automation:** n8n workflows, Python and Ansible, with dry runs and failure-path tests.
- **Portals and AI for operations:** web tools around monitoring data, and LLM-assisted incident analysis grounded in real evidence.

## Stack

```text
hall@infra:~$ cat stack.conf

[systems]     AlmaLinux   Ubuntu      Docker       Nginx
[monitoring]  Zabbix      SNMP        Grafana      VictoriaLogs
[automation]  Ansible     Python      Bash         n8n
[apps]        TypeScript  React       FastAPI      PostgreSQL
[ai-ops]      MCP         Gemini      GLPI
```

## Featured work

These projects were built at work, either in a lab or as prototypes: internal proofs of concept and customer demos. They are private, so there are no repository links.

### Incident automation pipeline · Lab

**Problem.** When a monitoring alert fires, the ticket rarely shows what happened on the device before and around it.

**What it does.** A Zabbix problem flows through n8n into a deduplicated event store and opens a GLPI ticket. The pipeline gathers evidence — Zabbix data, device logs from VictoriaLogs, maintenance windows and a knowledge base — and posts an LLM-written summary back to the same ticket. It also follows the ticket through recovery and closure.

`Zabbix → n8n → PostgreSQL → GLPI → evidence → LLM → GLPI`

**Engineering decisions**

- **Idempotent ingest:** a unique event key with insert-or-ignore, so a repeated webhook never opens a second ticket.
- **Reconciliation:** a scheduled job checks the Zabbix API and sends missed events through the same deduplication path.
- **Grounded AI output:**
  - The LLM answers in a fixed JSON schema.
  - Every piece of evidence it cites must exist in the collected bundle.
  - The answer is "Unknown" when evidence is missing.
  - Recommendations stay read-only.
- **Privacy:** usernames and IP addresses are replaced with tokens before data leaves for the model, and the request is blocked if a real value slips through.
- **Failure-path testing:** fault-injected workflow variants and end-to-end checks.

**Debugging note.** A switch reboot showed up in the logs but not in the ticket. The device logged confirm-type commands under a different tag and spelled the address field two ways. I fixed the query and the parser to accept both.

**My role.** Designed and built solo (AI-assisted): architecture, workflows, AI guardrails, tests and documentation.

**Stack.** Zabbix · n8n · PostgreSQL · GLPI · VictoriaLogs · MCP · Gemini API

### Data center inventory (DCIM) platform v2 · Prototype

**Problem.** An alert tells you which host is down, not where it is — which room, rack, unit and cable.

**What it does.**

- Models the physical data center (site → room → rack → device).
- Covers rack elevations, cabling and port maps, IP address management and project allocation.
- Stays in sync with Zabbix: host discovery, problems and port status.
- Includes a 3D room view.

**Engineering decisions**

- **Architecture:** rebuilt solo as version 2 of a team prototype, as a TypeScript monorepo with validation schemas shared by the API and the UI.
- **Security:**
  - SSRF protection on the monitoring connection, checked at DNS-lookup time.
  - Encrypted stored credentials.
  - Cookie sessions re-checked against the database.
  - Rate limiting and an audit log.
- **Two-phase CSV import:** validate first, then execute, with an error report.
- **Tests:** unit, integration and end-to-end, with visual baselines.

**My role.** Built solo as version 2 of a team prototype (AI-assisted).

**Stack.** TypeScript · Fastify · React · PostgreSQL (Drizzle) · Valkey / BullMQ · Three.js · Vitest · Playwright

### Zabbix reporting portal · Prototype

**Problem.** Turning Zabbix metrics into management reports is manual and repetitive.

**What it does.** Browse host groups, hosts and items, and explore metrics in interactive charts. Generate PDF reports from reusable templates, on demand or on a schedule with email delivery.

**Engineering decisions**

- **Backend:** an async FastAPI service with a Zabbix JSON-RPC client. Metric categorization lives in the backend, not the UI.
- **Performance:** API responses are cached, and PDF rendering runs off the event loop.
- **Delivery:** containerized with health checks. Images can be moved to servers without internet access.
- **AI access:** an MCP server exposes the Zabbix data to AI assistants.

**My role.** Built solo (AI-assisted).

**Stack.** Python · FastAPI · React · ECharts · PostgreSQL · APScheduler · ReportLab · Docker · Nginx

## More work

| Project | What it shows | Stack |
|---|---|---|
| Infrastructure knowledge platform · Prototype | Customers, projects, servers, runbooks and expiry tracking; OpenAPI-typed client, broad automated tests, CI | TypeScript · Express · React · PostgreSQL · GitHub Actions |
| Zabbix SNMP / ICMP bulk tooling · Prototype | Dry run by default, safe host matching, mass template linking | Python · Zabbix API |
| Offline deployment toolkit · Prototype | Playbooks for monitoring agents, proxies and database clusters (SELinux policy, Patroni HA) on sites without internet | Ansible · Bash · AlmaLinux |
| Build and verification service · Prototype | Compiles packages per OS version in Docker and test-installs them in clean containers | FastAPI · Docker · Paramiko |
| H3C Cloudnet → Zabbix integration · Team of two | API poller, Zabbix template, offline deployment | Python · Zabbix |

## Experience

**Junior System Engineer** · May 2026 – present

- Monitor network devices with Zabbix, configure network equipment and virtual machines, and troubleshoot production incidents.
- Build internal proofs of concept and customer demos: monitoring portals, integrations and automation.

## Education

**B.Sc. in Digital and Information Technology** — Panyapiwat Institute of Management (PIM) · First-Class Honours · 2022–2026

Graduation project: an IT help-desk ticketing web app (MERN) with user, IT-staff and admin roles, ticket conversations, attachments and analytics — built solo (AI-assisted).
