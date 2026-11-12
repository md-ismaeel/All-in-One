# IT Support Engineer Roadmap

> A practical, hands-on path from absolute beginner to job-ready **L1/L2 IT Support Engineer**.
> Learn by doing: every topic has a lab, troubleshooting practice, interview questions, and a checklist.

![Level](https://img.shields.io/badge/level-beginner%20to%20job--ready-blue)
![Duration](https://img.shields.io/badge/duration-~26%20weeks-green)
![Focus](https://img.shields.io/badge/focus-hands--on-orange)

---

## Table of Contents

1. [Roadmap Overview](#roadmap-overview)
2. [Learning Objectives](#learning-objectives)
3. [Target Job Roles](#target-job-roles)
4. [Repository Structure](#repository-structure)
5. [Learning Phases and Timeline](#learning-phases-and-timeline)
6. [How to Study Each Topic](#how-to-study-each-topic)
7. [Phase Details](#phase-details)
8. [Real-World Projects Checklist](#real-world-projects-checklist)
9. [Troubleshooting Checklist](#troubleshooting-checklist)
10. [Interview Preparation Checklist](#interview-preparation-checklist)
11. [L1 vs L2 vs L3: What Employers Expect](#l1-vs-l2-vs-l3-what-employers-expect)
12. [Useful Tools and Resources](#useful-tools-and-resources)
13. [Overall Progress Tracker](#overall-progress-tracker)

---

## Roadmap Overview

This roadmap trains you the way real IT teams work: with virtual labs, enterprise-style environments (Active Directory, ticketing, cloud), and real troubleshooting incidents. Theory is kept short; practice is the main goal.

| Level | Phases | Outcome |
|---|---|---|
| Beginner | 1, 2 | Understand computers and networks |
| Intermediate | 3, 4, 5 | Administer Windows, Linux, and Active Directory |
| Advanced | 6, 7, 8, 9, 10 | Handle tickets, hardware, cloud, security, automation |
| Job-ready | Projects, Scenarios, Interviews | Portfolio, resume, mock interviews |

## Learning Objectives

By the end you will be able to:

- [ ] Work confidently as an L1/L2 IT Support Engineer
- [ ] Troubleshoot Windows and Linux systems
- [ ] Understand and troubleshoot computer networks
- [ ] Manage users, groups, and permissions
- [ ] Build and manage Active Directory
- [ ] Handle helpdesk tickets and SLAs
- [ ] Perform basic AWS/Azure support tasks
- [ ] Automate tasks with PowerShell and Bash
- [ ] Handle real-world incidents using a structured method
- [ ] Explain problems and solutions clearly in interviews
- [ ] Present a portfolio of practical projects

## Target Job Roles

- IT Support Engineer (L1 / L2)
- Technical Support Engineer
- Desktop Support Engineer
- System Support Engineer
- IT Infrastructure Support Engineer
- Network Support Engineer
- Junior System Administrator
- Cloud Support Associate

## Repository Structure

```
it-support-engineer-roadmap/
├── README.md
├── 01-it-fundamentals/
├── 02-networking/
├── 03-windows-administration/
├── 04-linux-administration/
├── 05-active-directory/
├── 06-it-helpdesk-ticketing/
├── 07-hardware-desktop-support/
├── 08-cloud-infrastructure/
├── 09-security/
├── 10-scripting-automation/
├── 11-real-world-projects/
├── 12-troubleshooting-scenarios/
├── 13-interview-preparation/
└── resources/
```

Each phase folder contains one detailed `.md` file per phase (theory, labs, commands, assignments) plus a `screenshots/` folder for your lab evidence.

## Learning Phases and Timeline

Assumes about **2 hours on weekdays + 4 hours on weekends (~14 hrs/week)**.

| Phase | Topic | Level | Duration |
|---|---|---|---|
| 1 | IT Fundamentals | Beginner | 2 weeks |
| 2 | Networking Fundamentals | Beginner | 3 weeks |
| 3 | Windows Administration | Intermediate | 3 weeks |
| 4 | Linux Administration | Intermediate | 3 weeks |
| 5 | Active Directory and Enterprise IT | Intermediate | 3 weeks |
| 6 | Helpdesk and Ticketing | Advanced | 2 weeks |
| 7 | Hardware and Desktop Support | Advanced | 2 weeks |
| 8 | Cloud and Infrastructure | Advanced | 3 weeks |
| 9 | Security and Troubleshooting | Advanced | 2 weeks |
| 10 | Automation and Scripting | Advanced | 2 weeks |
| 11 | Projects, Scenarios, Interviews, Job Prep (overlaps with above) | Job-ready | 3 weeks extra |
| | **Total** | | **~26 weeks (6 months)** |

Faster pace (4 hrs/day): about 3 to 4 months. Slower pace (1 hr/day): about 10 to 12 months.

## How to Study Each Topic

Every topic follows the same 11 steps:

1. **What is it?**
2. **Why is it important?**
3. **How does it work?**
4. **Real-world example**
5. **Commands and tools**
6. **Practical lab**
7. **Common problems**
8. **Troubleshooting**
9. **Interview questions**
10. **Assignment**
11. **Completion checklist**

**Rule:** Do not move on until the lab is finished and you can explain the topic without notes.

---

## Phase Details

### Phase 1: IT Fundamentals (2 weeks)
**Folder:** `01-it-fundamentals/`

Topics:
- [ ] What is IT infrastructure?
- [ ] Hardware: CPU, RAM, ROM, HDD, SSD, motherboard
- [ ] Software types: system, application, firmware
- [ ] BIOS and UEFI
- [ ] Operating system fundamentals
- [ ] Windows architecture
- [ ] Linux fundamentals
- [ ] Filesystems and partitions
- [ ] Boot process
- [ ] Drivers and device management
- [ ] Software installation and configuration
- [ ] 32-bit vs 64-bit

Labs:
- [ ] Install VirtualBox/VMware
- [ ] Install Windows 10/11 in a VM
- [ ] Install Ubuntu in a VM
- [ ] Create and format partitions
- [ ] Install and uninstall software
- [ ] Troubleshoot a boot problem and a slow system
- [ ] Identify hardware details (Task Manager, `lscpu`, `lsblk`)

### Phase 2: Networking Fundamentals (3 weeks)
**Folder:** `02-networking/`

Topics:
- [ ] LAN, WAN, MAN, WLAN
- [ ] OSI model (7 layers) and TCP/IP model
- [ ] IPv4 and IPv6, public vs private, static vs dynamic
- [ ] Subnetting and CIDR
- [ ] MAC addresses, ARP, ICMP
- [ ] DNS, DHCP, NAT
- [ ] TCP vs UDP, HTTP vs HTTPS
- [ ] FTP, SFTP, SSH
- [ ] VPN, VLAN, routing and switching
- [ ] Firewalls, ports, proxy servers
- [ ] Wi-Fi troubleshooting

Tools: `ipconfig`, `ping`, `tracert`/`traceroute`, `nslookup`, `dig`, `netstat`, `ss`, `arp`, `curl`, `telnet`, Wireshark, Cisco Packet Tracer

Labs:
- [ ] Configure IP addresses (static and DHCP)
- [ ] Build a small LAN in Packet Tracer
- [ ] Solve 10 subnetting problems
- [ ] Diagnose a DNS failure
- [ ] Capture and analyze traffic in Wireshark
- [ ] Troubleshoot "no internet" step by step

### Phase 3: Windows Administration (3 weeks)
**Folder:** `03-windows-administration/`

Topics:
- [ ] Windows 10/11 administration
- [ ] Windows Server fundamentals
- [ ] Users, groups, local accounts
- [ ] NTFS permissions
- [ ] File and folder sharing
- [ ] Remote Desktop (RDP)
- [ ] Services, Task Manager, Event Viewer
- [ ] Device Manager, Disk Management
- [ ] Registry
- [ ] Windows Firewall and Windows Update
- [ ] PowerShell fundamentals

Labs:
- [ ] Create and manage users
- [ ] Configure a shared folder with permissions
- [ ] Fix a startup issue (Safe Mode, Startup Repair)
- [ ] Troubleshoot an application crash with Event Viewer
- [ ] Manage services with PowerShell

### Phase 4: Linux Administration (3 weeks)
**Folder:** `04-linux-administration/`

Topics:
- [ ] Linux architecture, Ubuntu and RHEL
- [ ] Filesystem hierarchy
- [ ] Permissions, users, groups
- [ ] Package management (`apt`, `yum`, `dnf`)
- [ ] Processes and `systemd`
- [ ] SSH configuration
- [ ] Logs and log analysis
- [ ] Disk management, networking commands
- [ ] Bash scripting, cron
- [ ] Firewall (`ufw`, `firewalld`)

Commands: `ls cd pwd mkdir rm cp mv cat less grep find chmod chown ps top htop kill systemctl journalctl df du lsblk ip ping ss curl ssh scp sudo apt`

Labs:
- [ ] Set up an Ubuntu server
- [ ] Create users and assign permissions
- [ ] Configure SSH key login
- [ ] Host a basic web service (Nginx)
- [ ] Troubleshoot disk and memory issues
- [ ] Analyze logs with `journalctl` and `grep`

### Phase 5: Active Directory and Enterprise IT (3 weeks)
**Folder:** `05-active-directory/`

Topics:
- [ ] Domain vs workgroup, Domain Controller
- [ ] ADUC, OUs, Group Policy (GPO)
- [ ] Domain joining and authentication
- [ ] Password policies, DNS in AD
- [ ] File server, NTFS vs share permissions
- [ ] Account lockout troubleshooting
- [ ] Microsoft Entra ID and Microsoft 365 basics

Labs:
- [ ] Install Windows Server in a VM
- [ ] Promote it to Domain Controller and create a domain
- [ ] Join a Windows client
- [ ] Create OUs, users, groups
- [ ] Apply GPOs (password policy, drive mapping)
- [ ] Troubleshoot login and permission issues

### Phase 6: IT Helpdesk and Ticketing (2 weeks)
**Folder:** `06-it-helpdesk-ticketing/`

Topics:
- [ ] Incident, problem, change, service request
- [ ] SLA, escalation, priority vs severity
- [ ] Ticket lifecycle, root cause analysis
- [ ] Documentation and customer communication
- [ ] Remote support (AnyDesk, TeamViewer, RDP)
- [ ] ITIL 4 fundamentals

Tools: ServiceNow (PDI), Jira Service Management, Zendesk, Freshservice

Labs:
- [ ] Create 10 sample tickets
- [ ] Resolve L1 and L2 incidents
- [ ] Write professional ticket updates
- [ ] Practice escalation notes

### Phase 7: Hardware and Desktop Support (2 weeks)
**Folder:** `07-hardware-desktop-support/`

Topics:
- [ ] Laptop/desktop troubleshooting
- [ ] RAM and storage upgrades
- [ ] Printers (local and network)
- [ ] BIOS troubleshooting, diagnostics, peripherals
- [ ] OS installation, backup, recovery
- [ ] Performance optimization

Labs:
- [ ] Diagnose a slow computer
- [ ] Troubleshoot printer problems
- [ ] Perform an OS reinstall and recovery
- [ ] Backup and restore data

### Phase 8: Cloud and Infrastructure (3 weeks)
**Folder:** `08-cloud-infrastructure/`

Topics:
- [ ] Cloud fundamentals
- [ ] AWS: EC2, IAM, S3, VPC, Security Groups, RDS, CloudWatch
- [ ] Azure fundamentals and virtual machines
- [ ] Cloud networking, backup, monitoring

Labs:
- [ ] Launch an EC2 instance (free tier)
- [ ] Connect via SSH
- [ ] Configure security groups
- [ ] Monitor with CloudWatch
- [ ] Troubleshoot connectivity and IAM permissions

### Phase 9: Security and Troubleshooting (2 weeks)
**Folder:** `09-security/`

Topics:
- [ ] Authentication vs authorization, MFA
- [ ] Password and endpoint security
- [ ] Antivirus, malware, phishing
- [ ] Firewall troubleshooting
- [ ] Data protection, backups, patching
- [ ] Vulnerability basics, incident handling

Labs:
- [ ] Investigate suspicious logins
- [ ] Configure MFA
- [ ] Troubleshoot a firewall block
- [ ] Run an incident response drill

### Phase 10: Automation and Scripting (2 weeks)
**Folder:** `10-scripting-automation/`

Topics:
- [ ] PowerShell scripting
- [ ] Bash scripting
- [ ] Python basics for IT
- [ ] Scheduled tasks and cron

Labs:
- [ ] Disk usage check script
- [ ] System information report
- [ ] Server availability check
- [ ] User account report
- [ ] Automated troubleshooting helper

---

## Real-World Projects Checklist

**Folder:** `11-real-world-projects/`

Each project includes: objective, prerequisites, tools, diagram, steps, commands, expected output, common errors, use cases, interview questions.

- [ ] 1. Windows and Ubuntu virtual lab
- [ ] 2. Active Directory domain environment
- [ ] 3. Small office network
- [ ] 4. Linux server with SSH
- [ ] 5. Helpdesk ticket management workflow
- [ ] 6. Troubleshoot 30 common Windows issues
- [ ] 7. Troubleshoot 30 common networking issues
- [ ] 8. AWS EC2 support environment
- [ ] 9. PowerShell and Bash automation scripts
- [ ] 10. Complete simulated enterprise IT environment

## Troubleshooting Checklist

**Folder:** `12-troubleshooting-scenarios/`

**The 8-step method:** Understand, Ask questions, List causes, Test step by step, Run commands, Verify, Document, Escalate if needed.

Scenarios:
- [ ] Computer not turning on
- [ ] User cannot log in
- [ ] Internet not working
- [ ] DNS resolution failing
- [ ] Computer running slowly
- [ ] Printer offline
- [ ] Windows stuck at startup
- [ ] Cannot access shared folder
- [ ] Account locked
- [ ] VPN not connecting
- [ ] RDP failing
- [ ] Server disk full
- [ ] Linux service not starting
- [ ] Application crashing
- [ ] Cannot access internal website

## Interview Preparation Checklist

**Folder:** `13-interview-preparation/`

- [ ] Basic IT questions
- [ ] Networking questions
- [ ] Windows questions
- [ ] Linux questions
- [ ] Active Directory questions
- [ ] Hardware troubleshooting questions
- [ ] Helpdesk and ticketing questions
- [ ] AWS and cloud fundamentals
- [ ] Scenario-based questions
- [ ] HR questions
- [ ] Practical troubleshooting round
- [ ] 5 or more mock interviews completed
- [ ] Resume (ATS-friendly) finished
- [ ] LinkedIn profile updated
- [ ] GitHub portfolio published
- [ ] 60-second self-introduction prepared

## L1 vs L2 vs L3: What Employers Expect

| Level | Typical work | Key skills | Fresher expectations |
|---|---|---|---|
| **L1** | Password resets, basic troubleshooting, tickets, remote support | Windows basics, networking basics, communication, ticketing | Good fundamentals, clear communication, willingness to learn |
| **L2** | Deeper troubleshooting, AD/GPO, servers, escalations from L1 | Windows Server, AD, Linux, networking, PowerShell | Hands-on lab experience |
| **L3** | Root cause analysis, architecture, automation, projects | Advanced admin, cloud, scripting, security | Usually 4+ years of experience |

Most freshers get hired at **L1**, and some at **L2** with strong projects.

## Useful Tools and Resources

| Area | Tools |
|---|---|
| Virtualization | VirtualBox, VMware Workstation Player, Hyper-V |
| Networking | Cisco Packet Tracer, Wireshark, Advanced IP Scanner |
| Remote support | AnyDesk, TeamViewer, RDP |
| Ticketing | ServiceNow PDI, Jira Service Management, Freshservice, Zendesk |
| Cloud | AWS Free Tier, Azure Free Account |
| Scripting | PowerShell ISE/VS Code, Git, Python |
| Learning | Microsoft Learn, Cisco NetAcad, Professor Messer (YouTube), AWS Skill Builder, Linux Journey |
| Certifications (optional) | CompTIA A+, Network+, AZ-900, AWS Cloud Practitioner, ITIL 4 Foundation |

## Overall Progress Tracker

- [ ] Phase 1: IT Fundamentals
- [ ] Phase 2: Networking Fundamentals
- [ ] Phase 3: Windows Administration
- [ ] Phase 4: Linux Administration
- [ ] Phase 5: Active Directory and Enterprise IT
- [ ] Phase 6: Helpdesk and Ticketing
- [ ] Phase 7: Hardware and Desktop Support
- [ ] Phase 8: Cloud and Infrastructure
- [ ] Phase 9: Security and Troubleshooting
- [ ] Phase 10: Automation and Scripting
- [ ] All 10 projects complete
- [ ] All 15 troubleshooting scenarios practiced
- [ ] Interview preparation complete
- [ ] Applied to 50+ jobs

---

*Start date:* ____ *Target completion date:* ____
