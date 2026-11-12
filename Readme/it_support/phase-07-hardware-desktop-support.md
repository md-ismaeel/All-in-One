# Phase 7: Hardware and Desktop Support (2 weeks)

Goal: diagnose and repair common laptop, desktop, printer, and storage problems.

**Safety first:** power off and unplug, remove laptop battery where possible, use an anti-static wrist strap or touch bare metal, and never open a power supply.

---

## 7.1 Laptop and Desktop Troubleshooting

### Method (ask, isolate, test)
1. Ask: what happened, when, any recent change, any beeps/lights/messages?
2. Look: power LED, charger LED, screen, fans, cables, burnt smell, liquid damage.
3. Isolate: replace one thing at a time (known-good charger, RAM, monitor, cable).
4. Document what you tried.

### "Computer will not turn on"
| Check | Action |
|---|---|
| Power source | Different socket, strip, known-good charger/cable |
| Laptop battery/charger | Remove battery, hold power button 30 s (power drain), plug charger only |
| Desktop PSU | Switch at back ON, cable firm, try another cable |
| Internal | Reseat RAM, remove extra devices, check motherboard LED |
| Display | Monitor input source, cable; try another monitor |
| Escalate | Dead PSU/motherboard needs hardware replacement or vendor warranty |

### Beep codes and POST
Short repeated beeps usually mean RAM; long beeps mean video; patterns differ by BIOS vendor (check the manual). If no display or beep, reseat RAM and GPU.

### Overheating and noise
Dust in fans/vents (clean with compressed air, shut down first), dried thermal paste (replace), blocked airflow, high CPU load. Clicking drive = failing HDD (back up immediately).

## 7.2 RAM and Storage Upgrades
**RAM:** match type (DDR3/DDR4/DDR5), laptop SODIMM vs desktop DIMM, speed, and max capacity supported by the motherboard. Use dual channel (2 matching sticks). Check current RAM: `wmic memorychip get capacity,speed,manufacturer`.
**Install:** power off, open the panel, push clips apart, insert at an angle, press until clips click, boot, and verify in Task Manager.
**Storage upgrade (HDD to SSD):**
1. Back up data. Choose SATA 2.5" SSD or NVMe M.2 (check what the laptop supports).
2. Clone the disk (Macrium Reflect, Clonezilla) or fresh-install the OS.
3. Swap drive, boot, check boot order in BIOS, and enable AHCI/NVMe mode.
4. Verify TRIM: `fsutil behavior query DisableDeleteNotify` (0 = enabled).
**Health check:** `wmic diskdrive get status`; tools CrystalDiskInfo, `smartctl -a /dev/sda` (Linux).
Warning signs: slow file copy, freezing, clicking, SMART warnings, reallocated sectors rising.

## 7.3 Printer Installation and Troubleshooting
**Types:** local USB, network (IP), shared via print server, cloud/mobile.
**Install network printer:** Settings, Printers, Add printer, by IP address (TCP/IP port 9100 / IPP), choose the correct driver. Static IP or DHCP reservation for printers.
**Common problems and fixes**
| Problem | Fix |
|---|---|
| Printer offline | Check power/network, ping printer IP, uncheck "Use printer offline", restart spooler |
| Jobs stuck in queue | Stop **Print Spooler**, delete files in `C:\Windows\System32\spool\PRINTERS`, start spooler |
| Wrong/garbled output | Reinstall correct driver |
| Paper jam | Remove gently, check rollers, correct paper type |
| Poor quality | Replace toner/ink, run cleaning/calibration |
| "Driver unavailable" | Remove and add printer, install vendor driver |
| Prints from some PCs only | Port/IP changed; update the port, or check print server permissions |
**Commands:** `net stop spooler`, `net start spooler`, `Get-Printer`, `Get-PrintJob -PrinterName X`, `Test-NetConnection 192.168.1.50 -Port 9100`.

## 7.4 BIOS Troubleshooting
- Enter BIOS (F2/Del/F10/F12). Check date/time (reset means weak **CMOS battery**, CR2032).
- **Boot order**, **Secure Boot**, **TPM** (Windows 11), **Virtualization (VT-x)**, **SATA mode** (AHCI vs RAID/RST: changing without a driver can cause "no boot").
- **Reset BIOS** to defaults for odd behavior. **Update BIOS** only when necessary, with stable power, using the vendor's tool.
- Forgotten BIOS password: contact vendor/IT admin.

## 7.5 Hardware Diagnostics
| Component | Tool |
|---|---|
| RAM | Windows Memory Diagnostic (`mdsched`), MemTest86 |
| Disk | `chkdsk`, CrystalDiskInfo, vendor tools, `smartctl` |
| CPU/temps | HWMonitor, Core Temp, stress test with Prime95 |
| Full system | Built-in PC vendor diagnostics (Dell SupportAssist, HP PC Hardware Diagnostics, Lenovo Vantage) |
| Battery | `powercfg /batteryreport` (creates HTML report) |
| Network card | `ipconfig`, Device Manager, try USB adapter |
Many vendor laptops have built-in diagnostics at boot (F12/F2).

## 7.6 Peripheral Troubleshooting
- **Monitor:** no signal means check cable/input source/GPU; flicker means refresh rate or cable; wrong resolution means driver.
- **Keyboard/mouse:** swap port or device, batteries, receiver, Device Manager; Bluetooth: remove and re-pair.
- **USB not detected:** another port, another PC, disable selective suspend, reinstall USB controllers, check Disk Management.
- **Audio:** default output device, volume mixer, drivers, Windows Audio service.
- **Docking station/webcam/headset:** firmware/drivers, cables, privacy switch.

## 7.7 Operating System Installation
1. Back up data and note license/software list.
2. Create bootable USB (**Rufus** / Media Creation Tool; GPT/UEFI).
3. Boot from USB (F12), and choose the partition (delete old only after backup confirmation).
4. Install, then create the account, then install drivers (chipset, graphics, LAN/Wi-Fi), then run Windows Update.
5. Install required software, join the domain, and restore data.
Company practice: use **images** (SCCM/MDT/Autopilot) for speed and consistency.

## 7.8 Data Backup and Recovery
- **3-2-1 rule:** 3 copies, 2 different media, 1 offsite.
- **Methods:** File History, Windows Backup, `robocopy D:\Data E:\Backup /MIR`, OneDrive, imaging (Macrium), server backups.
- **Recovery:** recover deleted files from Recycle Bin, Previous Versions, and backup; use **Recuva**/**TestDisk** for lost partitions (stop using the disk immediately to avoid overwriting).
- **Failing drive:** clone first (`ddrescue` on Linux), then repair the copy.
- **Test your restores**; an untested backup is not a backup.

## 7.9 Performance Optimization (Slow PC)
Order of checks:
1. Task Manager: what is at 100% (CPU, RAM, Disk)?
2. Startup apps: disable unnecessary ones (Task Manager > Startup).
3. Free disk space (keep over 15% free): Disk Cleanup, remove temp files, uninstall unused apps.
4. Malware scan (Windows Security, Malwarebytes).
5. Update Windows and drivers; check for runaway processes (antivirus scans, update services, search indexing).
6. Check disk health. HDD to SSD is the biggest upgrade; RAM below 8 GB gets 8/16 GB.
7. Check power plan (High Performance), and thermal throttling.
8. Last resort: reset or reinstall Windows after backup.

---

## Practical Labs
1. **Slow-PC drill:** in a Windows VM, install 5 startup apps and fill the disk to 90%; find and fix the causes; screenshot before and after.
2. **Printer:** install a virtual printer (Microsoft Print to PDF) and a TCP/IP port; deliberately stop the spooler and clear a stuck job.
3. **Disk health:** run CrystalDiskInfo and `powercfg /batteryreport` on your own laptop; interpret the results.
4. **RAM test:** run `mdsched`; document the result.
5. **Bootable USB:** make a Windows and an Ubuntu bootable USB and boot a VM from ISO.
6. **Backup and restore:** back up a folder with `robocopy`, delete files, and restore. Also create a system restore point and use it.
7. **Hardware practice:** if you have an old PC, open it, identify every part, and reseat RAM/disk (with permission and safety).
8. **Write 5 hardware troubleshooting flowcharts** (no power, no display, no boot, no network, noise/overheating).

## Assignment
Write a one-page guide titled "Diagnosing a slow computer" and a one-page "No power / no display" checklist with screenshots from your labs.

## Completion Checklist
- [ ] Follow the ask, look, isolate, test method
- [ ] Choose compatible RAM and SSD
- [ ] Fix printer queue and offline problems
- [ ] Use at least 3 diagnostic tools
- [ ] Create bootable media and install an OS
- [ ] Explain the 3-2-1 backup rule and perform a restore
- [ ] Diagnose and fix a slow PC
