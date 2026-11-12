# Phase 3: Windows Administration (3 weeks)

Goal: manage users, files, services, and fix common Windows problems like a support engineer.

---

## 3.1 Windows 10/11 Administration Basics
- **Editions:** Home (no domain join), Pro/Enterprise (domain join, BitLocker, Group Policy).
- **Key consoles (Win+R):** `msconfig`, `services.msc`, `eventvwr`, `devmgmt.msc`, `diskmgmt.msc`, `compmgmt.msc`, `lusrmgr.msc`, `gpedit.msc`, `regedit`, `taskmgr`, `perfmon`, `resmon`.
- **Settings vs Control Panel:** both are used in companies.
- **Useful commands:** `winver`, `systeminfo`, `sfc /scannow`, `DISM /Online /Cleanup-Image /RestoreHealth`, `chkdsk C: /f`, `gpupdate /force`, `gpresult /r`.
**Interview Q:** App/system files seem corrupted. *Run `sfc /scannow`; if it fails, run DISM RestoreHealth and then sfc again.*

## 3.2 Windows Server Fundamentals
- **Server vs client OS:** server runs roles (AD, DNS, DHCP, File, Print) 24/7, with no daily-user apps.
- **Server Manager** adds roles/features. Install via GUI or `Install-WindowsFeature AD-Domain-Services`.
- **Editions:** Standard, Datacenter. Core (no GUI) is managed by PowerShell.
- **Best practice:** static IP, rename the server, patch regularly, back up before changes.

## 3.3 Users, Groups, and Local Accounts
- **Local account:** exists on that PC only. **Domain account:** exists in Active Directory.
- **Built-in groups:** Administrators, Users, Remote Desktop Users, Guests.
- **Least privilege:** give users only the access they need.
**GUI:** `lusrmgr.msc`.
**CMD/PowerShell**
```
net user rahul P@ssw0rd123 /add
net localgroup Administrators rahul /add
net user rahul /active:no
New-LocalUser -Name "meera" -Password (Read-Host -AsSecureString) -FullName "Meera S"
Add-LocalGroupMember -Group "Remote Desktop Users" -Member "meera"
Get-LocalUser
Remove-LocalUser -Name "meera"
```
**Problems:** User locked or password expired; profile corrupt (temporary profile on login: rebuild profile).
**Interview Q:** Difference between local and domain accounts? *Local is stored on one PC; domain accounts are stored on a Domain Controller and work on any domain PC.*

## 3.4 NTFS Permissions

| Permission | Allows |
|---|---|
| Read | View files/folders |
| Write | Create/modify |
| Modify | Read + write + delete |
| Full Control | Everything, including changing permissions |

- **Inheritance:** child folders inherit parent permissions.
- **Deny overrides Allow.** Permissions combine from user + groups.
- **Effective Access tab** (Advanced Security Settings) shows what a user really gets.
- **Commands:** `icacls D:\Data`, `icacls D:\Data /grant "HR_Team:(OI)(CI)M"`, `takeown /f D:\Data /r`.
**Interview Q:** User cannot open a folder. *Check effective NTFS permissions, group membership (log off/on after group change), share permissions, and any Deny entry.*

## 3.5 File and Folder Sharing
- **Share permissions** apply over the network; **NTFS** applies always. The **most restrictive** wins.
- **Create share:** right-click folder, Properties, Sharing; or `New-SmbShare -Name Finance -Path D:\Finance -FullAccess "Domain\Finance"`.
- **Access:** `\\SERVER\Finance`; map drive `net use Z: \\SERVER\Finance`.
- **Admin shares:** `C$`, `ADMIN$`.
- **Problems:** "Network path not found" (DNS/firewall/File and Printer Sharing off); "Access denied" (permissions); cached wrong credentials (`cmdkey /list`, delete, and retry).

## 3.6 Remote Desktop (RDP)
- Port **3389**. Enable: System Properties, Remote; add users to Remote Desktop Users. Pro/Server editions only as host.
- Connect: `mstsc /v:192.168.1.20`.
- **Problems:** 
  1. Cannot connect: check ping, port (`Test-NetConnection IP -Port 3389`), firewall rule, service `TermService`.
  2. "Credentials did not work": user not in RDP group, or NLA mismatch.
  3. Black screen/slow: network or GPU driver; restart the session.
  4. Session limit: log off the other session.

## 3.7 Windows Services
- Background programs. `services.msc` or `Get-Service`, `Restart-Service Spooler`, `Set-Service -Name wuauserv -StartupType Automatic`.
- **Startup types:** Automatic, Manual, Disabled.
- **Example:** Printer not working, so restart **Print Spooler** and clear `C:\Windows\System32\spool\PRINTERS`.
- **Failed service:** check Event Viewer, dependencies, the account it runs as, and recent changes.

## 3.8 Task Manager and Performance
- **Tabs:** Processes, Performance, Startup, Users, Details, Services.
- **Slow PC:** sort by CPU/Memory/Disk; end runaway task; disable startup apps; check for malware; check disk health.
- **Tools:** `resmon`, `perfmon`, Sysinternals Process Explorer.

## 3.9 Event Viewer
- Logs: **Application, System, Security, Setup**. Levels: Information, Warning, Error, Critical.
- **Important IDs:** 41 (unexpected shutdown), 6008 (dirty shutdown), 4624/4625 (logon success/failure), 4740 (account locked), 7034/7036 (service crashed/state change), 1000 (application crash).
- **PowerShell:** `Get-WinEvent -FilterHashtable @{LogName='System';Level=2} -MaxEvents 20`.
- **Method:** note the time of the problem, filter around it, and read the first error before the failure.

## 3.10 Device Manager and Disk Management
- Device Manager: update, roll back, disable, uninstall drivers. Yellow triangle means a driver issue.
- Disk Management: initialize disk (GPT/MBR), create, shrink, extend, format volumes, assign drive letters.
- **Problems:** disk shows Offline (right-click, Online); RAW (do not format; try data recovery first); new disk not visible (initialize).

## 3.11 Windows Registry
- Database of settings. Hives: HKLM (machine), HKCU (user), HKCR, HKU, HKCC.
- **Always back up before editing:** File, Export (`.reg`).
- **Example:** `reg query HKLM\SOFTWARE\Microsoft\Windows\CurrentVersion\Run` shows startup programs.
- Never edit the registry without a clear fix and a backup.

## 3.12 Windows Firewall
- Inbound/Outbound rules. Profiles: Domain, Private, Public.
- `wf.msc`; PowerShell `New-NetFirewallRule -DisplayName "Allow RDP" -Direction Inbound -Protocol TCP -LocalPort 3389 -Action Allow`.
- Test quickly by turning it off for 1 minute (only in a lab/with approval) to see whether it is the cause. Then create the correct rule.

## 3.13 Windows Updates
- Settings, Windows Update; for companies: WSUS, Intune, or SCCM manage updates.
- **Failed update fixes:** run the Windows Update troubleshooter; free disk space; `net stop wuauserv`, rename `C:\Windows\SoftwareDistribution` to `.old`, `net start wuauserv`; `sfc` and DISM; check error code online.
- **Rollback:** Settings, Recovery, or uninstall update via `wusa /uninstall /kb:XXXXXXX`.

## 3.14 PowerShell Fundamentals
```
Get-Command *service*        # find commands
Get-Help Get-Process -Examples
Get-Process | Sort-Object CPU -Descending | Select-Object -First 5
Get-Service | Where-Object Status -eq 'Stopped'
Get-ChildItem C:\Logs -Recurse | Where-Object Length -gt 100MB
Get-EventLog -LogName System -Newest 10
Test-Connection google.com -Count 4
Get-NetIPConfiguration
Restart-Computer -ComputerName PC01 -Force
```
Concepts: cmdlets (Verb-Noun), pipeline `|`, objects (not text), variables `$x`, execution policy (`Set-ExecutionPolicy RemoteSigned`).

## 3.15 Windows Troubleshooting Playbook

| Problem | First steps |
|---|---|
| Slow PC | Task Manager, startup apps, disk space, malware scan |
| App crash | Event Viewer ID 1000, reinstall/repair, update, run as admin, compatibility mode |
| Cannot log in | Caps lock, password expiry, account locked/disabled, domain connectivity, cached credentials |
| Stuck at startup | Safe Mode, Startup Repair, `sfc /scannow`, System Restore, remove last update |
| No sound/Wi-Fi | Device Manager, drivers, services |
| Blue screen | Note stop code, boot Safe Mode, remove the last driver/update, check RAM and disk |

---

## Practical Labs
1. Create 3 users (`net user`) and 2 groups; add and remove members.
2. Create `D:\Finance` and `D:\HR`; share both; give Finance group Modify on Finance only; test as each user.
3. Enable RDP and connect from another VM; deliberately block 3389 in the firewall; diagnose and fix.
4. Stop Print Spooler; show the printer failure; restart and clear the queue.
5. Cause an application crash (end a critical process); find the entries in Event Viewer.
6. Boot into Safe Mode and run `sfc /scannow`.
7. Write PowerShell: list the top 5 CPU processes, stopped services, and disk free space.

## Assignment
- Document each lab with screenshots and the commands used.
- Write a one-page runbook "User cannot access a shared folder".
- Answer the interview questions in this file out loud.

## Completion Checklist
- [ ] Manage local users/groups via GUI and PowerShell
- [ ] Explain NTFS vs share permissions
- [ ] Configure and troubleshoot RDP
- [ ] Manage services and read Event Viewer
- [ ] Use sfc, DISM, chkdsk
- [ ] Fix a Safe Mode / startup scenario
- [ ] Write 5 PowerShell one-liners from memory
