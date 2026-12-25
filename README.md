# `hall@infra:~$ whoami`

**Chanachol Kamolprapa** · [@HallHcl](https://github.com/HallHcl) · [Resume](https://hallhcl.github.io/HallHcl/)\
System engineer · network monitoring · automation · AI tools

I am a system engineer. I monitor network devices with Zabbix. I also set up network devices and virtual machines, and I fix problems in production systems.

I like to build tools for this work: web portals, connections between systems, and automation. I build them with AI coding tools. I give the goals, I check the code, and I test it. Each project below has a label, like Lab or Prototype.

## What I do

- **Monitoring:** I use Zabbix to watch network devices (SNMP, templates, API).
- **Automation:** I use n8n, Python and Ansible for repeated work. I use a safe test run before real changes.
- **Portals and AI:** I build web pages for monitoring data. I also use AI to explain problems, but only with real data.

## Stack

```text
hall@infra:~$ cat stack.conf

[systems]     AlmaLinux   Ubuntu      Docker       Nginx
[monitoring]  Zabbix      SNMP        Grafana      VictoriaLogs
[automation]  Ansible     Python      Bash         n8n
[apps]        TypeScript  React       FastAPI      PostgreSQL
[ai-ops]      MCP         Gemini      GLPI
```

## Main projects

I built these projects at work. They are private, so there are no links. **Lab** means a test system. **Prototype** means an early version for my team, or a demo for a customer.

### Incident automation pipeline · Lab

**Problem.** When an alert comes, the ticket does not show what happened before.

**What it does.** Zabbix sends an alert to n8n. n8n saves it in PostgreSQL and opens a ticket in GLPI. Then it collects data: Zabbix data, device logs from VictoriaLogs, maintenance times and a knowledge base. AI writes a short summary, and n8n adds it to the same ticket. The system also follows the ticket until the problem is fixed.

`Zabbix → n8n → PostgreSQL → GLPI → data → AI → GLPI`

**Key points**

- **One alert, one ticket:** if the same alert comes two times, the system makes only one ticket.
- **Missed alerts:** a job runs on a schedule. It checks Zabbix again and adds alerts that were missed.
- **Safe AI answers:**
  - The AI must answer in a fixed format (JSON).
  - It can only use data that the system collected.
  - If there is not enough data, it must say "Unknown".
  - It can suggest checks, but it cannot change anything.
- **Privacy:** user names and IP addresses become codes before data goes to the AI. If a real value is still there, the system stops the request.
- **Tests:** I test what happens when parts fail. I also test the full flow from start to end.

**Bug story.** A switch restarted. The log showed it, but the ticket did not. The device used a different log tag. It also wrote the address field in two ways: "IP" and "Ip". I fixed the search and the parser to read both.

**My role.** I designed and built it alone, with help from AI tools. I did the design, the workflows, the AI rules, the tests and the documents.

**Stack.** Zabbix · n8n · PostgreSQL · GLPI · VictoriaLogs · MCP · Gemini API

### Data center inventory (DCIM) v2 · Prototype

**Problem.** An alert says which server is down. It does not say where it is: which room, which rack, which cable.

**What it does.**

- Shows the data center: site → room → rack → device.
- Shows racks, cables, ports, IP addresses and projects.
- Gets data from Zabbix: new hosts, problems and port status.
- Has a 3D view of the room.

**Key points**

- **Design:** I rebuilt it alone as version 2 of a team project. It is one TypeScript project. The API and the web page use the same data rules.
- **Security:**
  - It checks each server address before it connects (SSRF protection).
  - It encrypts saved login details.
  - It checks the user in the database on every request.
  - It limits too many requests, and it keeps an audit log.
- **CSV import in two steps:** first it checks the file, then it saves the data. It shows a list of errors.
- **Tests:** unit tests, integration tests, and end-to-end tests with screenshots.

**My role.** I built version 2 alone, with help from AI tools. Version 1 was a team project.

**Stack.** TypeScript · Fastify · React · PostgreSQL (Drizzle) · Valkey / BullMQ · Three.js · Vitest · Playwright

### Zabbix report portal · Prototype

**Problem.** Making reports from Zabbix data takes a lot of manual work.

**What it does.** You can look at host groups, hosts and items, and see charts. You can make PDF reports from templates, now or on a schedule, and send them by email.

**Key points**

- **Backend:** FastAPI talks to the Zabbix API (JSON-RPC). The rules for grouping data are in the backend, not in the web page.
- **Speed:** it keeps API answers in a cache. It makes PDF files in the background.
- **Delivery:** it runs in Docker with health checks. You can move the images to servers without internet.
- **AI:** an MCP server lets AI assistants read the Zabbix data.

**My role.** I built it alone, with help from AI tools.

**Stack.** Python · FastAPI · React · ECharts · PostgreSQL · APScheduler · ReportLab · Docker · Nginx

## Other projects

| Project | What it does | Stack |
|---|---|---|
| Infrastructure knowledge platform · Prototype | Keeps customers, projects, servers, guides and expiry dates in one place. Many automated tests and CI | TypeScript · Express · React · PostgreSQL · OpenAPI · GitHub Actions |
| Zabbix SNMP / ICMP bulk tool · Prototype | Updates many Zabbix hosts at once. Runs a safe test first and skips unclear matches | Python · Zabbix API |
| Offline install kit · Prototype | Installs monitoring agents, proxies and database clusters on sites without internet | Ansible · Bash · AlmaLinux · SELinux · Patroni |
| Build and test service · Prototype | Builds packages for each OS version in Docker, then tests the install in a clean container | FastAPI · Docker · Paramiko |
| H3C Cloudnet → Zabbix · Team of two | Gets data from the H3C Cloudnet API and sends it to Zabbix. Has an offline install | Python · Zabbix |

## Work

**Junior System Engineer** · May 2026 – now

- I monitor network devices with Zabbix. I set up network devices and virtual machines. I fix problems in production systems.
- I build prototypes for my team and demos for customers: monitoring portals, connections between systems, and automation.

**IT Support Intern** · NgernTurbo (NTBX Company Limited) · Jun 2025 – Feb 2026

- I gave IT support to users for hardware and software.
- I found and fixed hardware, software and network problems.
- I monitored the CCTV systems and made sure they worked properly.
- I prepared and set up computers for branch offices.
- I managed IT assets and handled warranty claims.
- **Certificate:** Certificate of Internship (available on request).

**Software Developer Intern** · Gosoft (Thailand) · Jan – May 2024

- I reviewed and improved code to make the system work better.
- I worked with other teams to help build the system.
- **Tools (beginner):** Java · Spring Boot · Angular · TypeScript.
- **Certificate:** Gosoft Rookie Program, Gosoft Academy (available on request).

**Store Cashier Intern** · 7-Eleven (CP ALL) · Mar – May 2023

- I managed product deliveries and restocked the shelves.

## Education

**B.Sc. in Digital and Information Technology** — Panyapiwat Institute of Management (PIM) · First-Class Honours · 2022–2026

Final project: a help desk website for IT problems (MERN). It has user, IT staff and admin roles, ticket chat, file uploads and reports. I built it alone, with help from AI tools.
