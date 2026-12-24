<div align="center">

# `hall@infra:~$` whoami

**ชณชล กมลประภา · @HallHcl**  
Junior System Engineer

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&amp;weight=600&amp;size=21&amp;duration=2600&amp;pause=1200&amp;color=7DD6B7&amp;background=111418&amp;center=true&amp;vCenter=true&amp;width=720&amp;height=64&amp;lines=%24+tail+-f+%2Fvar%2Flog%2Fmessages;%24+ansible-playbook+deploy.yml;%24+docker+compose+up+-d" alt="Linux logs, Ansible deployment and Docker Compose" width="720" />

[AIOps Lab](#aiops-lab) &nbsp; / &nbsp; [Projects](#projects) &nbsp; / &nbsp; [Stack](#stack) &nbsp; / &nbsp; [Instagram](https://instagram.com/17sep.hall)

</div>

ผมฮอลล์ครับ 👋 ดูแล Linux สร้างระบบ Monitoring และเขียนเครื่องมือให้ทีม Infra ใช้กันเอง

งานที่ผมชอบที่สุดเริ่มจากคำถามตอนเจอ alert ว่า **“ก่อนเครื่องนี้จะหายไป มีใครทำอะไรไว้บ้าง?”** ผมเลยลองให้ระบบไปเปิด Ticket แล้วรวบรวม log มาให้ดูในที่เดียว

<a id="aiops-lab"></a>

## ⚡ AIOps Lab

ลองนึกภาพว่า switch ตัวหนึ่งหยุดตอบสนอง แล้วกลับมาอีกครั้งในอีกไม่กี่นาที ผมอยากให้คนเปิด Ticket เห็นทั้งช่วงที่ระบบล่มและสิ่งที่เกิดขึ้นก่อนหน้านั้น

```mermaid
flowchart TD
    Z["Zabbix · Problem"] --> N["n8n · ตรวจ event ซ้ำ"]
    N --> G["GLPI · เปิด Ticket"]
    G --> E["รวบรวมหลักฐาน"]
    L["VictoriaLogs · Device logs"] --> E
    E --> A["AI · สรุปจากหลักฐาน"]
    A --> T["GLPI · เพิ่มสรุปใน Ticket เดิม"]
    classDef monitor fill:#142130,stroke:#345c8c,color:#9ac5f3
    classDef process fill:#26053d,stroke:#9d5bd4,color:#e9ecf0
    classDef ticket fill:#162d26,stroke:#2d6e5a,color:#7dd6b7
    class Z,L monitor
    class N,E,A process
    class G,T ticket
```

**เรื่องที่เจอตอนทดสอบ** ผมสั่ง `reboot` แล้วพบคำสั่งใน VictoriaLogs แต่ใน Ticket กลับไม่มี พอไล่ดูพบว่าอุปกรณ์บันทึกคำสั่งที่ต้องยืนยันด้วย log tag อีกแบบ แถมใช้ `IP` กับ `Ip` ต่างกัน ผมเลยแก้ทั้ง query และ parser ให้รับข้อมูลได้ทั้งสองรูปแบบ

<details>
<summary><b>ถ้า webhook มาซ้ำ หรือส่งมาไม่ถึงล่ะ?</b></summary>

ผมให้ PostgreSQL เก็บ Event ID ของแต่ละ Problem คู่กับ Ticket ที่เปิดไปแล้ว และให้ n8n ตรวจย้อนหลังผ่าน Zabbix API เป็นระยะ ทั้ง webhook และงานตรวจย้อนหลังใช้กติกาตรวจซ้ำชุดเดียวกัน

</details>

<a id="projects"></a>

## 🧰 เครื่องมือที่ผมทำให้ทีม Infra

| เวลาที่อยากรู้ว่า… | ผมทำอะไรไว้ |
| --- | --- |
| **เครื่องที่แจ้งเตือนอยู่ตู้ไหน?** | **DCIM Platform** เชื่อม Zabbix กับผัง Data Center ไล่จากห้องไปถึง rack, ตำแหน่ง U และสายที่ต่ออยู่ |
| **จะ build ให้ตรงกับ OS ปลายทางได้ยังไง?** | **Build Service** สั่ง build ผ่านเว็บใน Docker บน server กลางหรือ VM ผ่าน SSH แล้วดาวน์โหลด package ได้ |
| **ไซต์ที่ไม่มีอินเทอร์เน็ตจะติดตั้งยังไง?** | **Ansible Deployment** เตรียม offline bundle พร้อม playbook และคู่มือติดตั้งสำหรับทีมหน้างาน |
| **มี SSL certificate หรือ license ตัวไหนใกล้หมดอายุ?** | **Infrastructure Knowledge Platform** รวมข้อมูล server เอกสาร และวันหมดอายุไว้กับโครงการของลูกค้า |

### เปิดดูโค้ดได้ที่นี่

**[Capstone TechDesk ↗](https://github.com/HallHcl/Capstone-TechDesk)** &nbsp; ระบบแจ้งปัญหา IT สำหรับผู้ใช้และทีม Support มีประวัติการสนทนา ไฟล์แนบ และ dashboard ของทีม

**[My Daily Tracker ↗](https://github.com/HallHcl/My-Daily-Tracker)** &nbsp; โปรเจกต์ส่วนตัวสำหรับจดรายรับรายจ่ายหลายบัญชี แยกสกุลเงินและซิงค์ข้ามอุปกรณ์ด้วย Firebase

<a id="stack"></a>

## 🖥️ Stack

```text
hall@infra:~$ cat stack.conf

[systems]     AlmaLinux   Ubuntu      Docker       Nginx
[monitoring]  Zabbix      SNMP        Grafana      VictoriaLogs
[automation]  Ansible     Python      Bash         n8n
[apps]        TypeScript  React       FastAPI      PostgreSQL
```

<div align="center">

**มีเรื่อง Linux, Zabbix หรือ Automation อยากแลกเปลี่ยนกันไหมครับ?**  
[คุยกับผมทาง Instagram · @17sep.hall](https://instagram.com/17sep.hall)

</div>
