# Phase 6: IT Helpdesk and Ticketing Systems (2 weeks)

Goal: handle tickets professionally, meet SLAs, communicate clearly, and escalate correctly.

---

## 6.1 IT Helpdesk Fundamentals
**What:** The team that receives user problems and requests, fixes them, or routes them to the right team.
**Support tiers**
| Tier | Handles | Example |
|---|---|---|
| L1 | First contact, known issues, basic fixes | Password reset, Wi-Fi, printer, Outlook setup |
| L2 | Deeper technical troubleshooting | AD/GPO, server access, VPN, app errors |
| L3 | Complex/root cause, engineers, vendors | Server outage, network design, code fixes |
**Channels:** phone, email, chat, self-service portal, walk-up.
**Good L1 habits:** listen first, stay calm, confirm the problem, set expectations, never blame the user, and always create a ticket.

## 6.2 ITIL 4 Fundamentals (practical view)
ITIL is a framework of best practices for IT service management.
- **Incident:** something is broken ("Email is down"). Goal: restore service fast.
- **Service Request:** user asks for something standard ("New laptop", "Install Zoom", "Access to folder").
- **Problem:** the underlying root cause of one or more incidents ("Why does the VPN drop every Monday?"). Goal: find and fix the cause.
- **Change:** adding, modifying, or removing something that could affect services (patching a server). Needs approval and a plan.
- **Known Error / Knowledge Article:** documented workaround for a known issue.
- **ITIL 4 key ideas:** value co-creation, focus on value, start where you are, progress iteratively, keep it simple.
**Interview Q:** Incident vs Problem? *An incident is a single interruption that must be restored quickly. A problem is the root cause behind repeated incidents, which we investigate to stop them from recurring.*

## 6.3 Incident Management Lifecycle
Detect/Log, Categorize, Prioritize, Initial diagnosis, Escalate if needed, Investigate and resolve, Close (user confirms), Document.

## 6.4 Change Management
Types: **Standard** (pre-approved, low risk, e.g. new user), **Normal** (needs CAB approval), **Emergency** (urgent fix, fast approval).
A change request includes: reason, impact, risk, implementation plan, **rollback plan**, testing, schedule, and approvers.
Example: patch a file server at 10 PM Saturday, with a backup taken first and a rollback plan to restore the snapshot.

## 6.5 SLA, Priority, Severity, and Escalation
- **SLA (Service Level Agreement):** promised response and resolution times.
- **Impact** (how many users affected) and **Urgency** (how fast it's needed) determine **Priority**.
- **Severity** describes technical seriousness; priority describes business order of work.

| Priority | Example | Response | Resolution |
|---|---|---|---|
| P1 Critical | Email down for whole company | 15 min | 4 hrs |
| P2 High | Department cannot access app | 30 min | 8 hrs |
| P3 Medium | One user's laptop issue | 4 hrs | 2 days |
| P4 Low | Request for new mouse | 1 day | 5 days |
(Numbers differ by company.)
**Escalation types:** *Functional* (to L2/L3/another team) and *Hierarchical* (to a manager when SLA is at risk or the impact is high).
**Escalate when:** you lack access/skills, the SLA is about to breach, the issue affects many users, security is involved, or you have tried the documented steps without success.
**Interview Q:** Priority vs severity? *Severity is how bad the issue is technically; priority is how soon the business needs it fixed. A typo on the CEO's login page might be low severity but high priority.*

## 6.6 Ticket Lifecycle
New, Assigned, In Progress, On Hold (waiting for user/vendor; **SLA clock pauses**), Resolved, Closed (auto after confirmation), Reopened.

## 6.7 Root Cause Analysis (RCA)
- **5 Whys:** keep asking why. Example: User's PC slow? Disk is full. Why? Logs filled it. Why? App logging in debug mode. Why? Left on after testing. Fix: set log rotation and a process rule.
- **Fishbone diagram:** categories like people, process, technology, environment.
- Always capture: timeline, cause, fix, prevention.

## 6.8 Documentation
**Ticket note structure (good example)**
```
Issue: User cannot access \\fileserver\Finance (Access Denied) since 9:15 AM.
Impact: 1 user, cannot complete payroll files; priority P2.
Troubleshooting:
 - Confirmed user is online and the network path resolves (nslookup OK).
 - Checked AD group membership: user was not in Finance_Team.
Resolution: Added user to Finance_Team after manager approval (ref #CHG-1234). User logged off/on.
Verification: User confirmed access at 10:05 AM.
Root cause: Group membership missed in onboarding.
Status: Resolved.
```
**Knowledge base article:** Title, symptoms, cause, step-by-step fix, screenshots, when to escalate.
**Rules:** factual, no blame, no passwords in tickets, clear next step, timestamps.

## 6.9 Customer Communication
- **Greeting:** "Thank you for calling IT Support, I'm Rohan. How can I help?"
- **Empathy:** "I understand this is urgent. Let me help you."
- **Ask clear questions:** What exactly happens? Error message? When did it start? What changed? Is anyone else affected?
- **Set expectations:** "I'll check this and update you within 30 minutes."
- **Avoid jargon;** explain simply. **Never say "I don't know"** alone; say "I'll find out and get back to you by 3 PM."
- **Close the loop:** confirm the fix and ask if anything else is needed.
**Sample update:** "Hi Anita, I've reset your password and enabled MFA re-registration. Please sign in with the temporary password and change it. Let me know if anything fails."
**Difficult user:** stay calm, acknowledge feelings, focus on the fix, don't argue, and escalate if abusive.

## 6.10 Remote Support Tools
- **Windows Remote Assistance (`msra`)**, **Quick Assist**, **RDP**, **AnyDesk**, **TeamViewer**, **Intune/SCCM** remote tools.
- **Always** get the user's permission, tell them what you'll do, don't open personal files, close the session afterward, and log it in the ticket.
- Security: never share session codes publicly; verify the user's identity first.

## 6.11 Ticketing Tools Overview
| Tool | Strengths | Practice option |
|---|---|---|
| ServiceNow | Enterprise standard, ITIL modules | Free **Personal Developer Instance** |
| Jira Service Management | Popular in tech companies | Free plan for up to 3 agents |
| Zendesk | Customer support and IT | Free trial |
| Freshservice | SMB ITSM | Free trial |
Common features: ticket forms, categories, SLA timers, assignment groups, knowledge base, reports, approvals, and automation.
**Identity verification before password reset:** confirm employee ID, manager name, or use a call-back or MFA.

## 6.12 Sample Real Tickets to Practice
| # | Issue | Category | Priority |
|---|---|---|---|
| 1 | Forgot password | Account | P3 |
| 2 | Outlook not opening | Software | P3 |
| 3 | Printer offline for whole floor | Hardware/Network | P2 |
| 4 | New joiner needs laptop + accounts | Service Request | P3 |
| 5 | VPN not connecting from home | Network | P3 |
| 6 | File server inaccessible to all | Infrastructure | P1 |
| 7 | Request admin rights for software | Request (approval) | P4 |
| 8 | Phishing email received | Security | P2 |
| 9 | Laptop battery drains fast | Hardware | P4 |
| 10 | Shared folder access request | Request | P4 |

---

## Practical Labs
1. Create a free ServiceNow PDI (developer.servicenow.com) or a Jira Service Management free site.
2. Log the 10 sample tickets above with correct category, impact, urgency, and priority.
3. Resolve 5 as L1 and escalate 3 to L2 with full notes (what you tried and why).
4. Write one problem record and a 5-Whys RCA for repeating "printer offline" tickets.
5. Write one knowledge article: "How to reset a user's password and unlock the account".
6. Practice a role-play with a friend: a frustrated user, 5-minute call, with greeting, questions, update, and close.
7. Use Quick Assist or AnyDesk between two of your devices to fix a sample issue.
8. Draw an escalation flowchart for your imaginary company.

## Assignment
Submit your ticket export or screenshots, one RCA, one KB article, and one change request with a rollback plan.

## Completion Checklist
- [ ] Explain incident, request, problem, change
- [ ] Set priority using impact and urgency
- [ ] Describe SLA and escalation rules
- [ ] Write a clear ticket update
- [ ] Complete a 5-Whys RCA
- [ ] Use a ticketing tool and remote support tool
- [ ] Handle a difficult-user conversation calmly
