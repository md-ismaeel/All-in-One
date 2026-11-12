# Phase 10: Automation and Scripting (2 weeks)

Goal: automate repetitive support tasks with PowerShell, Bash, and Python.

**Rules:** test in a lab first, add comments, never hard-code passwords, log what the script does, and have a rollback for anything destructive.

---

## 10.1 Why Automate?
Support tasks repeat: checking disks, creating users, collecting system info, restarting services. Scripts save time, reduce mistakes, and give consistent results.

## 10.2 PowerShell Scripting

### Basics
```powershell
# Variables, conditions, loops
$threshold = 20
$disks = Get-CimInstance Win32_LogicalDisk -Filter "DriveType=3"
foreach ($d in $disks) {
    $freePct = [math]::Round(($d.FreeSpace / $d.Size) * 100, 1)
    if ($freePct -lt $threshold) { Write-Warning "$($d.DeviceID) low space: $freePct% free" }
    else { Write-Output "$($d.DeviceID) OK: $freePct% free" }
}
```
Core ideas: cmdlets (Verb-Noun), objects and pipeline, `Where-Object`, `Select-Object`, `ForEach-Object`, functions, `try/catch`, `-WhatIf`, `Export-Csv`, `Import-Csv`, `Out-File`.

### Script 1: System information report
```powershell
$report = [PSCustomObject]@{
    ComputerName = $env:COMPUTERNAME
    OS           = (Get-CimInstance Win32_OperatingSystem).Caption
    LastBoot     = (Get-CimInstance Win32_OperatingSystem).LastBootUpTime
    RAM_GB       = [math]::Round((Get-CimInstance Win32_ComputerSystem).TotalPhysicalMemory/1GB,1)
    IPAddress    = (Get-NetIPAddress -AddressFamily IPv4 | Where-Object IPAddress -notlike '169.*' | Select-Object -First 1).IPAddress
}
$report | Export-Csv "$env:USERPROFILE\Desktop\sysinfo.csv" -NoTypeInformation
$report | Format-List
```

### Script 2: Bulk user creation from CSV (AD lab)
`users.csv`: `FirstName,LastName,Username,OU`
```powershell
Import-Module ActiveDirectory
$pwd = Read-Host "Initial password" -AsSecureString
Import-Csv .\users.csv | ForEach-Object {
    try {
        New-ADUser -Name "$($_.FirstName) $($_.LastName)" -SamAccountName $_.Username `
          -Path $_.OU -AccountPassword $pwd -Enabled $true -ChangePasswordAtLogon $true
        Write-Output "Created $($_.Username)"
    } catch { Write-Warning "Failed $($_.Username): $_" }
}
```

### Script 3: Service health check and restart
```powershell
$services = "Spooler","W32Time"
foreach ($s in $services) {
    $svc = Get-Service $s
    if ($svc.Status -ne 'Running') {
        Start-Service $s
        Add-Content C:\Logs\svc.log "$(Get-Date) restarted $s"
    }
}
```

### Script 4: User account report (AD)
```powershell
Get-ADUser -Filter * -Properties LastLogonDate,Enabled,PasswordLastSet |
 Select-Object Name,SamAccountName,Enabled,LastLogonDate,PasswordLastSet |
 Export-Csv .\ad_users_report.csv -NoTypeInformation
# Inactive for 90+ days:
Search-ADAccount -AccountInactive -TimeSpan 90.00:00:00 -UsersOnly
```

### Scheduled Tasks
```powershell
$action  = New-ScheduledTaskAction -Execute "powershell.exe" -Argument "-File C:\Scripts\check.ps1"
$trigger = New-ScheduledTaskTrigger -Daily -At 7am
Register-ScheduledTask -TaskName "DailyCheck" -Action $action -Trigger $trigger -RunLevel Highest
```
Or Task Scheduler GUI (`taskschd.msc`). Run scheduled scripts with a dedicated service account with minimal permissions.

## 10.3 Bash Scripting

### Script 1: Disk usage check with alert
```bash
#!/bin/bash
THRESHOLD=80
df -hP | awk 'NR>1 {gsub("%","",$5); print $5, $6}' | while read usage mount; do
  if [ "$usage" -ge "$THRESHOLD" ]; then
    echo "$(date '+%F %T') WARNING: $mount at ${usage}% on $(hostname)" | tee -a /var/log/disk_alert.log
  fi
done
```

### Script 2: System information report
```bash
#!/bin/bash
echo "Host:     $(hostname)"
echo "OS:       $(grep PRETTY_NAME /etc/os-release | cut -d= -f2 | tr -d '"')"
echo "Uptime:   $(uptime -p)"
echo "CPU load: $(cut -d' ' -f1-3 /proc/loadavg)"
echo "Memory:   $(free -h | awk '/Mem:/ {print $3"/"$2}')"
echo "Disk /:   $(df -h / | awk 'NR==2 {print $3"/"$2" ("$5")"}')"
echo "IP:       $(hostname -I | awk '{print $1}')"
```

### Script 3: Server availability check
```bash
#!/bin/bash
SERVERS=("192.168.1.10" "192.168.1.20" "google.com")
for s in "${SERVERS[@]}"; do
  if ping -c 2 -W 2 "$s" >/dev/null 2>&1; then
    echo "$s is UP"
  else
    echo "$(date) $s is DOWN" >> /var/log/server_down.log
    echo "$s is DOWN"
  fi
done
```

### Script 4: Service monitor and auto-restart
```bash
#!/bin/bash
SERVICE=nginx
if ! systemctl is-active --quiet "$SERVICE"; then
  echo "$(date) $SERVICE down, restarting" >> /var/log/svc_monitor.log
  systemctl restart "$SERVICE"
fi
```

### Script 5: Log monitoring
```bash
#!/bin/bash
# Count failed SSH logins per IP
grep "Failed password" /var/log/auth.log | awk '{print $(NF-3)}' | sort | uniq -c | sort -nr | head -10
```

### Cron
`*/5 * * * * /opt/scripts/service_monitor.sh` and `0 7 * * * /opt/scripts/sysinfo.sh > /var/log/sysinfo_$(date +\%F).txt`. Use absolute paths and `chmod +x`.

## 10.4 Python for IT Automation (basics)
Install: python.org (Windows) or `sudo apt install python3 python3-pip`.
```python
# server_check.py - ping servers and write a report
import subprocess, platform, csv, datetime

servers = ["8.8.8.8", "192.168.1.1", "google.com"]
flag = "-n" if platform.system() == "Windows" else "-c"

rows = []
for s in servers:
    up = subprocess.run(["ping", flag, "2", s], capture_output=True).returncode == 0
    rows.append([datetime.datetime.now().isoformat(timespec="seconds"), s, "UP" if up else "DOWN"])
    print(s, "UP" if up else "DOWN")

with open("server_report.csv", "w", newline="") as f:
    csv.writer(f).writerows([["time", "server", "status"], *rows])
```
```python
# disk_report.py
import shutil
for path in ["/", "/var"]:           # Windows: ["C:\\"]
    t, u, f = shutil.disk_usage(path)
    print(f"{path}: {u/t*100:.1f}% used, {f/2**30:.1f} GB free")
```
Learn: variables, lists, dicts, loops, functions, `try/except`, `os`, `shutil`, `subprocess`, `csv`, `json`, `requests`, reading files. Libraries for IT: `paramiko` (SSH), `psutil` (system stats), `boto3` (AWS).

## 10.5 Automated Reports and Basic Troubleshooting Helpers
- A "first-aid" script: collects `ipconfig /all`, `ping` gateway/8.8.8.8, `nslookup`, top processes, disk free, last 10 system errors, and saves it to one text file for the ticket.
```powershell
$out = "$env:TEMP\diag_$(Get-Date -f yyyyMMdd_HHmm).txt"
"== IP ==";   ipconfig /all                                  | Out-File $out -Append
"== PING =="; Test-Connection 8.8.8.8 -Count 2              | Out-File $out -Append
"== DNS ==";  Resolve-DnsName google.com                    | Out-File $out -Append
"== DISK =="; Get-PSDrive -PSProvider FileSystem            | Out-File $out -Append
"== ERRORS =="; Get-WinEvent -FilterHashtable @{LogName='System';Level=2} -MaxEvents 10 | Out-File $out -Append
Write-Output "Saved to $out"
```

## 10.6 Version Control with Git (for your portfolio)
```
git init
git add .
git commit -m "Add disk check script"
git remote add origin https://github.com/<you>/it-support-engineer-roadmap.git
git push -u origin main
```
Add a README to each script explaining purpose, usage, and example output.

---

## Practical Labs
1. Write and run the PowerShell system information report; open the CSV.
2. Write the Bash disk-check script; fill a loop file/disk past the threshold to trigger it.
3. Schedule PowerShell with Task Scheduler and Bash with cron; confirm each runs on time.
4. Bulk-create 10 users from a CSV in your AD lab; then write the inactive-user report.
5. Write the service monitor; stop the service manually and see it restart.
6. Write the Python server check; add a DOWN server and confirm the report.
7. Build the "first-aid" diagnostic script and attach its output to a sample ticket.
8. Push all scripts to GitHub with a README for each.

## Assignment
Submit 6 scripts (2 PowerShell, 2 Bash, 2 Python) with sample outputs and screenshots of scheduled execution.

## Completion Checklist
- [ ] Write a PowerShell loop, condition, and function
- [ ] Write a Bash script with an if/for and arguments
- [ ] Schedule scripts with Task Scheduler and cron
- [ ] Generate CSV reports
- [ ] Write basic Python with `subprocess`/`shutil`
- [ ] Scripts include comments and logging
- [ ] Scripts published on GitHub
