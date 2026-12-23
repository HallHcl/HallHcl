<div align="center">

# 👋 สวัสดีครับ ผมชณชล กมลประภา (Hall)

**Junior System Engineer · Linux · Monitoring · Automation**

[โปรเจกต์ที่เปิดให้ดูโค้ด](#public-projects) · [Instagram @17sep.hall](https://instagram.com/17sep.hall)

</div>

ผมดูแลระบบ Linux และใช้ Zabbix ติดตามสถานะของ server กับอุปกรณ์เครือข่าย เวลามี alert ผมมักอยากรู้ต่ออีกสองอย่างครับ **อุปกรณ์อยู่ตรงไหน และก่อนเกิดเหตุมีอะไรเปลี่ยนไปบ้าง**

สองคำถามนี้สะท้อนงานที่ผมสนใจช่วงนี้ ทั้งการผูกข้อมูล monitoring เข้ากับผังตู้ rack และการรวบรวม log ไว้ใน Ticket ให้ทีมตรวจสอบเหตุการณ์ย้อนหลังได้ง่ายขึ้น

## 🔎 โปรเจกต์ที่กำลังทำ

### Factrail · AIOps Lab

ผมทดลองเชื่อม Zabbix, n8n และ GLPI บน VM 4 เครื่องใน VMware เมื่อ Zabbix แจ้งปัญหา n8n จะตรวจว่าเคยรับ event นี้แล้วหรือยัง จากนั้นจึงเปิด Ticket และรวบรวมหลักฐานจาก VictoriaLogs ให้ AI ช่วยสรุป

ส่วนที่ผมให้ความสำคัญคือ **จะเกิดอะไรขึ้นถ้า event มาซ้ำหรือส่งมาไม่ถึง** ใน Lab ผมใช้ PostgreSQL เก็บสถานะของแต่ละ event และให้ workflow ตรวจย้อนหลังผ่าน Zabbix API เพื่อเก็บเหตุการณ์ที่ตกหล่น โดยใช้กติกาตรวจซ้ำชุดเดียวกัน

### NEX · Data Center Infrastructure Management

ผมทำระบบเชื่อมข้อมูลอุปกรณ์ สายสัญญาณ และ IP address เข้ากับผังห้องและตู้ rack เมื่อ Zabbix แจ้งเตือน ทีมจึงดูตำแหน่งของเครื่องที่มีปัญหาได้ถึงระดับ rack unit และตรวจพื้นที่ว่างก่อนติดตั้งอุปกรณ์เพิ่มได้

### Custom Compile · Linux Build & Deployment

ผมทำเว็บสำหรับเลือกชุดซอฟต์แวร์และสั่ง build ใน Docker บน Linux server กลางหรือ VM ผ่าน SSH ผู้ใช้ติดตามคิวและดาวน์โหลดไฟล์ `.tar.gz` ได้จากหน้าเว็บ ส่วนงานติดตั้ง ผมเขียน Ansible playbook สำหรับกระจาย package ไปยังหลายเครื่อง และเตรียมชุดติดตั้งสำหรับระบบที่ไม่มีอินเทอร์เน็ต

## 🛠️ เครื่องมือที่ใช้

| งาน | เครื่องมือ |
| --- | --- |
| ดูแล Linux และ service | AlmaLinux, RHEL, Ubuntu, systemd, SELinux, Docker, Nginx |
| Monitoring และวิเคราะห์ incident | Zabbix, SNMP, Grafana, VictoriaLogs, GLPI |
| Automation | Ansible, Python, Bash, PowerShell, n8n |
| ฐานข้อมูลและเครื่องมือภายใน | PostgreSQL, TimescaleDB, FastAPI, TypeScript, React |

<a id="public-projects"></a>

## 📂 โปรเจกต์ที่เปิดให้ดูโค้ด

- **[Capstone TechDesk](https://github.com/HallHcl/Capstone-TechDesk)** — ระบบแจ้งปัญหา IT ที่ผู้ใช้ติดตาม Ticket และแนบไฟล์ในการสนทนาได้ ส่วนผู้ดูแลมอบหมายงานและดูสถิติผ่าน dashboard
- **[My Daily Tracker](https://github.com/HallHcl/My-Daily-Tracker)** — เว็บแอปบันทึกรายรับรายจ่าย แยกยอดตามบัญชีและสกุลเงิน ซิงค์ข้อมูลข้ามอุปกรณ์ด้วย Firebase และติดตั้งเป็น PWA ได้

ถ้าคุณกำลังทำงานกับ Linux, Zabbix หรือมีงานดูแลระบบที่อยากลองทำให้เป็นอัตโนมัติ ผมยินดีแลกเปลี่ยนวิธีทำและพูดคุยเรื่องโอกาสร่วมงานครับ [ทักผมทาง Instagram](https://instagram.com/17sep.hall)
