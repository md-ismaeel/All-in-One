# Phase 5: Active Directory and Enterprise IT (3 weeks)

Goal: build and manage a Windows domain like a real company environment.

---

## 5.1 What is Active Directory (AD)?
**What:** Microsoft's directory service that stores users, computers, groups, and policies in one central database (AD DS).
**Why:** One login for everything; central control of passwords, permissions, and settings across hundreds of PCs.
**Example:** An employee logs into any office PC with the same username; IT disables one account and access is removed everywhere.
**Key terms**
| Term | Meaning |
|---|---|
| Domain | Logical boundary, e.g. `company.local` |
| Domain Controller (DC) | Server holding AD and authenticating logins |
| Forest/Tree | Collection of domains |
| OU | Container to organize objects and apply policies |
| Object | User, computer, group, printer |
| SID | Unique ID of each object |
| FSMO roles | Special DC roles (PDC emulator handles password changes and time) |
| Global Catalog | Searchable index of all objects |

## 5.2 Domain vs Workgroup
| Workgroup | Domain |
|---|---|
| Peer-to-peer, each PC has local accounts | Central accounts on DC |
| No central policy | Group Policy |
| Good for under 10 PCs | Business standard |

## 5.3 Domain Controller and DNS in AD
- AD **depends on DNS**. Clients find the DC through SRV records. Most AD problems are DNS problems.
- Client DNS must point to the **DC/internal DNS**, never directly to 8.8.8.8.
- Verify: `nslookup company.local`, `nltest /dsgetdc:company.local`, `dcdiag`, `repadmin /replsummary`.
- Install: `Install-WindowsFeature AD-Domain-Services -IncludeManagementTools`, then `Install-ADDSForest -DomainName "company.local"`.
- Keep **two DCs** in production for redundancy.

## 5.4 Active Directory Users and Computers (ADUC)
Open `dsa.msc`. Common tasks:
- Create/disable/delete users, reset passwords, unlock accounts.
- Move objects between OUs. Set "User must change password at next logon".
- Enable **Advanced Features** to see more tabs (Attribute Editor, Security).
**PowerShell (ActiveDirectory module)**
```
New-ADUser -Name "Rahul Shah" -SamAccountName rshah -UserPrincipalName rshah@company.local `
  -Path "OU=Sales,DC=company,DC=local" -AccountPassword (Read-Host -AsSecureString) -Enabled $true
Get-ADUser rshah -Properties *
Unlock-ADAccount rshah
Set-ADAccountPassword rshah -Reset -NewPassword (Read-Host -AsSecureString)
Disable-ADAccount rshah
Add-ADGroupMember -Identity "Sales_Team" -Members rshah
Get-ADGroupMember "Sales_Team"
Search-ADAccount -LockedOut
```

## 5.5 Organizational Units (OU)
- Structure by department or location: `Company > Sales, HR, IT > Users, Computers`.
- OUs let you **delegate** (e.g. helpdesk can reset passwords only in Sales) and **link GPOs**.
- Don't delete OUs by accident: enable "Protect from accidental deletion".

## 5.6 Groups
| Type | Purpose |
|---|---|
| Security | Permissions to resources |
| Distribution | Email lists |
| Scope | Domain Local, Global, Universal |
**Best practice (AGDLP):** Accounts go in Global groups, Global groups go in Domain Local groups, and Domain Local groups get Permissions. In small companies: users go in a group, and the group gets permissions. Never assign permissions to individual users.

## 5.7 Group Policy (GPO)
**What:** Rules applied automatically to users or computers in an OU.
**Examples:** password policy, map network drives, block USB, set wallpaper, install software, disable Control Panel, deploy printers, configure Windows Update.
**Tools:** Group Policy Management Console (`gpmc.msc`).
**Process:** create GPO, edit settings, **link to OU**, force update on client.
**Order of application (LSDOU):** Local, Site, Domain, OU (later wins). Enforced, Block Inheritance, and Security Filtering change this.
**Commands:** `gpupdate /force`, `gpresult /r` (or `/h report.html`), `rsop.msc`.
**Problems:** GPO not applying (check link, OU location of the object, security filtering, DNS, replication, and run `gpresult`).
**Interview Q:** How do you check which GPOs apply to a user? *`gpresult /r` or `gpresult /h report.html` on the client, or Group Policy Results in GPMC.*

## 5.8 Domain Joining
**GUI:** System Properties, Change, Domain, `company.local`, enter admin credentials, restart.
**PowerShell:** `Add-Computer -DomainName company.local -Credential company\Administrator -Restart`.
**Prerequisites:** DNS points to DC; time within 5 minutes of the DC (Kerberos); network reachable; unique computer name.
**Problems:**
- "Domain not found": DNS issue.
- "Trust relationship between workstation and domain failed": computer account password mismatch. Fix: `Test-ComputerSecureChannel -Repair -Credential (Get-Credential)`, or rejoin the domain.
- "Account already exists": delete the old computer object.

## 5.9 User Authentication
- **Kerberos** (default): tickets issued by the DC; needs correct time and DNS.
- **NTLM:** older fallback.
- **Cached credentials:** let you log on offline to a domain PC.
- Flow: user logs on, DC checks credentials, issues a ticket (TGT), the user accesses resources using service tickets.

## 5.10 Password Policies
Default Domain Policy settings: minimum length, complexity, maximum age, history, lockout threshold, lockout duration. **Fine-Grained Password Policies** apply different rules to specific groups (e.g., admins).
Modern guidance prefers longer passphrases plus MFA over frequent forced changes.

## 5.11 File Server Management
- Install the **File Server** role. Create shared folders on a data volume (not C:).
- **NTFS + Share permissions:** commonly share = Everyone Full Control (or Authenticated Users), and control access with NTFS and AD groups.
- Features: **Quotas** and **File Screens** (FSRM), **Shadow Copies** (previous versions), **DFS** (single namespace), **Access-Based Enumeration**.
- Drive mapping via GPO Preferences (Drive Maps).

## 5.12 Account Lockout Troubleshooting
1. Confirm: `Get-ADUser user -Properties LockedOut,BadLogonCount,LastBadPasswordAttempt`.
2. Unlock: `Unlock-ADAccount user`.
3. **Find the source:** on the PDC Emulator, Security log **Event ID 4740** shows the caller computer. 
4. Common causes: old password saved on a phone (email), mapped drive, scheduled task/service running under the user account, old RDP session, saved credentials in Credential Manager.
5. Fix the source (update the password there), then document.
6. If it keeps happening: clear Credential Manager, `net use * /delete`, check the user's other devices, and consider a security investigation if the source is unknown.
**Tool:** Microsoft Account Lockout Status (LockoutStatus.exe).

## 5.13 Microsoft Entra ID (formerly Azure AD) Fundamentals
- Cloud identity service for Microsoft 365, Azure, and thousands of SaaS apps.
- **Differs from AD:** uses modern auth (OAuth, SAML), not Kerberos/GPO; managed via web portal `entra.microsoft.com`.
- **Hybrid:** **Entra Connect** syncs on-premises AD to the cloud (same login for both).
- **Key features:** SSO, **MFA**, **Conditional Access**, device registration/join, self-service password reset (SSPR), groups, roles.
- **Joined types:** Entra joined (cloud only), Hybrid joined (AD + cloud), registered (BYOD).

## 5.14 Microsoft 365 Administration
Admin center: `admin.microsoft.com`.
Daily tasks:
- Create users, assign **licenses** (E3, Business Premium).
- Reset passwords, block sign-in, restore deleted users (within 30 days).
- Manage mailboxes, shared mailboxes, distribution lists (Exchange admin center).
- Teams, SharePoint, OneDrive basic admin.
- Review sign-in logs and MFA status.
- Common issues: license missing, MFA lost phone, Outlook not syncing (recreate profile, check Autodiscover), mailbox full, shared calendar permission.

---

## Practical Labs
1. **Build the lab:** In VirtualBox create `DC01` (Windows Server, 2-4 GB RAM) with a static IP, and a Windows 10/11 client `PC01`. Use an Internal Network so they can talk.
2. Install AD DS and DNS; promote to a new forest `lab.local`.
3. Create OUs: `Sales`, `HR`, `IT` each with `Users` and `Computers`.
4. Create 6 users and groups `Sales_Team`, `HR_Team`.
5. Set client DNS to the DC IP; join `PC01`; log in as a domain user.
6. Create GPOs: (a) password min length 10 and lockout after 5 attempts, (b) map `Z:` to `\\DC01\Sales`, (c) block Control Panel for Sales.
7. Create a file share with NTFS permissions per group; test as each user.
8. Break and fix: change client DNS to 8.8.8.8, observe the failure, then fix. Cause a lockout with 5 wrong passwords and resolve it with event 4740.
9. Break trust: reset the computer account password; repair secure channel.
10. (Optional) Create a free Microsoft 365 developer/trial tenant; add a user, assign a license, and enable MFA.

## Assignment
- Domain diagram (DC, client, OUs, groups) with screenshots of each step.
- Runbook: "User cannot log in" and "Account lockout" in the 8-step format.

## Completion Checklist
- [ ] Explain domain, DC, OU, GPO, and why DNS matters
- [ ] Built a domain and joined a client
- [ ] Created users/groups with ADUC and PowerShell
- [ ] Applied and verified at least 3 GPOs with `gpresult`
- [ ] Fixed trust relationship failure
- [ ] Investigated an account lockout using event 4740
- [ ] Explain AD vs Entra ID
