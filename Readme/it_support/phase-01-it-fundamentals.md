# Phase 1: IT Fundamentals (2 weeks)

Goal: understand what a computer is made of, how it starts, and how an operating system manages it.

---

## 1.1 What is IT Infrastructure?
**What:** All hardware, software, networks, and services a company uses to run technology.
**Why:** If it fails, employees cannot work. Support engineers keep it running.
**How:** Clients (laptops) use servers (login, file, email, print) through the network, protected by a firewall.
**Example:** A new employee gets an account (server), laptop (hardware), Wi-Fi (network), and email (service).
**Command:** `systeminfo` (Windows), `hostnamectl` (Linux).
**Interview Q:** What is IT infrastructure?
**Answer:** "It is all the hardware, software, network, and services a company uses for its technology. I help keep it working."

## 1.2 Hardware Fundamentals

| Component | What it does | Real-world note |
|---|---|---|
| **CPU** | The "brain". Executes instructions. Measured in GHz and cores. | High CPU usage = slow PC |
| **RAM** | Fast, temporary memory for running programs. Erased on shutdown. | Low RAM = slow multitasking |
| **ROM / Firmware** | Permanent memory holding startup code (BIOS/UEFI). | Updated rarely |
| **HDD** | Magnetic spinning disk. Cheap, slow, mechanical, fails with clicking noises. | Old laptops |
| **SSD** | Flash storage, no moving parts. 5 to 10 times faster than HDD. | Best upgrade for a slow PC |
| **Motherboard** | Main circuit board connecting everything. | Dead board = no power or POST |
| **PSU** | Power supply. Converts AC to DC. | Cause of "PC won't turn on" |
| **GPU** | Graphics processing. | Display and video issues |

**Analogy:** CPU = chef, RAM = kitchen counter, SSD/HDD = pantry, motherboard = the kitchen itself.

**Commands**
- Windows: `systeminfo`, `wmic cpu get name`, `wmic memorychip get capacity`, `dxdiag`
- Linux: `lscpu`, `free -h`, `lsblk`, `lspci`, `sudo dmidecode -t memory`

**Common problems:** PC slow (low RAM, full disk, HDD); random reboots (overheating, bad PSU); beeping on start (RAM or hardware fault).
**Interview Qs**
1. Difference between RAM and storage? *RAM is temporary and fast, used by running programs. Storage is permanent and holds files and OS.*
2. HDD vs SSD? *SSD is faster, silent, and has no moving parts. HDD is cheaper per GB.*
3. A PC is slow. What do you check first? *Task Manager for CPU, RAM, and disk usage, then startup programs, free disk space, malware, and storage type.*

## 1.3 BIOS and UEFI
**What:** Firmware that starts the hardware before the OS loads. UEFI is the modern replacement for legacy BIOS.
**Why:** Controls boot order, hardware settings, Secure Boot, and virtualization.
**How:** Power on, then POST (Power-On Self Test) checks hardware, then firmware finds the boot device, then bootloader starts the OS.

| BIOS | UEFI |
|---|---|
| Legacy, MBR disks (max 2 TB) | Modern, GPT disks (huge size) |
| Text interface | Graphical, mouse support |
| Slower boot | Faster boot, Secure Boot |

**Enter setup:** Press F2, F10, F12, Del, or Esc at power on (varies by vendor).
**Commands:** Windows `msinfo32` (BIOS Mode shows UEFI/Legacy). Linux `[ -d /sys/firmware/efi ] && echo UEFI || echo BIOS`.
**Common problems:** "No bootable device" (wrong boot order or dead disk); clock reset (CMOS battery); cannot install Windows 11 (Secure Boot/TPM off).
**Interview Q:** What is POST? *The check the computer does at startup to confirm CPU, RAM, and other hardware work before booting.*

## 1.4 Operating System Fundamentals
**What:** Software that manages hardware and lets applications run (Windows, Linux, macOS).
**Functions:** Process management, memory management, file system, device drivers, user interface, security.
**Kernel:** Core of the OS that talks to hardware. Users talk to the kernel through a shell/GUI.
**Example:** When you open Chrome, the OS gives it CPU time and RAM and reads files from disk.
**Interview Q:** What does an OS do? *It manages hardware resources, runs applications, handles files, and provides security and a user interface.*

## 1.5 Windows Architecture (basics)
- **User mode:** Applications, services (limited access).
- **Kernel mode:** Kernel, drivers, hardware abstraction layer (full access). Driver bugs here cause **BSOD** (blue screen).
- **Key folders:** `C:\Windows`, `C:\Program Files`, `C:\Users`.
- **Key tools:** Task Manager (`Ctrl+Shift+Esc`), `services.msc`, `eventvwr`, `devmgmt.msc`, `diskmgmt.msc`.
**Interview Q:** What causes a BSOD? *Usually faulty drivers, bad RAM, disk corruption, or overheating. I check the stop code, recent changes, and Event Viewer.*

## 1.6 Linux Fundamentals
- **Distros:** Ubuntu (desktop/server), RHEL/CentOS/Rocky (enterprise).
- **Everything is a file** and the filesystem starts at `/` (root).
- **Key folders:** `/etc` (config), `/var/log` (logs), `/home` (users), `/bin` `/usr` (programs), `/tmp`.
- **Starter commands:** `pwd`, `ls -l`, `cd /var/log`, `whoami`, `uname -a`, `cat /etc/os-release`.
**Interview Q:** Why is Linux used on servers? *It is stable, secure, free, lightweight, and highly configurable.*

## 1.7 File Systems and Partitions

| File system | Used by | Notes |
|---|---|---|
| NTFS | Windows | Permissions, encryption, large files |
| FAT32 | USB drives | 4 GB file limit |
| exFAT | USB/SD | Large files, cross-platform |
| ext4 | Linux | Default Linux FS |
| XFS | RHEL | Good for big servers |

**Partition:** A section of a disk. **MBR** (up to 2 TB, 4 primary partitions) vs **GPT** (large disks, 128 partitions, needed for UEFI).
**Commands**
- Windows: `diskmgmt.msc`, `diskpart` then `list disk`, `list volume`
- Linux: `lsblk`, `sudo fdisk -l`, `df -h`, `sudo mkfs.ext4 /dev/sdb1`, `sudo mount /dev/sdb1 /mnt`
**Common problems:** Disk shows as RAW (corruption or unformatted); "disk full" (clean up or extend partition).
**Interview Q:** MBR vs GPT? *MBR supports up to 2 TB and 4 primary partitions. GPT supports much larger disks and many partitions, and is required for UEFI boot.*

## 1.8 Boot Process
**Windows (UEFI):** Power on, POST, UEFI firmware, EFI boot manager, `bootmgfw.efi`, Windows loader, kernel, services, login screen.
**Linux:** Power on, POST, UEFI/BIOS, GRUB bootloader, kernel + initramfs, systemd, login.
**Common boot problems and fixes**

| Symptom | Likely cause | Fix |
|---|---|---|
| "No bootable device" | Wrong boot order/dead disk | Check BIOS, reseat/replace disk |
| Boot loop | Bad update/driver | Safe Mode, Startup Repair, System Restore |
| BCD error | Corrupt boot data | `bootrec /fixmbr`, `/fixboot`, `/rebuildbcd` from recovery CMD |
| GRUB prompt | Broken GRUB | Boot live USB, reinstall GRUB |
**Interview Q:** Windows will not boot. What do you do? *Check hardware and boot order, then try Startup Repair or Safe Mode, run bootrec commands, use System Restore, and back up data before any reinstall.*

## 1.9 Drivers and Device Management
**What:** Small programs that let the OS communicate with hardware.
**Windows:** Device Manager (`devmgmt.msc`). A yellow triangle means a driver problem. Right-click, then Update/Roll back/Uninstall driver.
**Linux:** `lsmod`, `lspci -k`, `lsusb`, `dmesg | tail`.
**Common problems:** No sound/Wi-Fi after update (roll back driver); unknown device (download driver from vendor).
**Interview Q:** Wi-Fi stopped after Windows update. *Check Device Manager, roll back or reinstall the driver from the manufacturer, and then test.*

## 1.10 Software Installation and Configuration
- **Windows:** `.exe`/`.msi` installers; uninstall via Settings > Apps; `winget install <app>`; silent install `msiexec /i app.msi /qn`.
- **Linux:** `sudo apt update && sudo apt install nginx`; remove with `sudo apt remove nginx`; RHEL `sudo dnf install httpd`.
- **Common problems:** Missing admin rights; incompatible OS/32-64-bit; corrupted installer (re-download, verify checksum); leftover files (use uninstaller, then restart).
**Interview Q:** Software will not install. *Check admin rights, OS compatibility, disk space, antivirus blocking, and installer logs. Then try re-downloading or running as administrator.*

## 1.11 32-bit vs 64-bit

| 32-bit (x86) | 64-bit (x64) |
|---|---|
| Max ~4 GB RAM | Hundreds of GB |
| Old systems | Modern standard |
| Runs only 32-bit apps | Runs 64-bit and most 32-bit apps |
**Check:** Windows `systeminfo` (System Type); Linux `uname -m` (`x86_64` = 64-bit).
**Interview Q:** Can 32-bit OS use 8 GB RAM? *No, it can address only about 4 GB.*

---

## Practical Labs
1. Install VirtualBox. Create a Windows 10/11 VM (4 GB RAM, 50 GB disk) and an Ubuntu VM (2 GB RAM, 25 GB disk).
2. In Ubuntu, add a second virtual disk. Partition it with `fdisk`, format with `mkfs.ext4`, mount it, and add it to `/etc/fstab`.
3. In Windows, shrink C: with Disk Management and create a new D: volume.
4. Install and uninstall 3 apps on each OS (use `winget` and `apt`).
5. Break and fix: in the Windows VM, change the boot order or use a bad BCD. Repair using recovery media.
6. Slow PC drill: open Task Manager, find the top CPU/RAM/Disk consumer, disable 3 startup apps, and note the improvement.
7. Write a hardware summary of your own PC using `systeminfo` and `wmic`.

## Assignment
- Submit screenshots of both VMs running and the partition steps.
- Write a one-page "how to diagnose a PC that will not boot" guide.
- Answer all interview questions above out loud, then in writing.

## Completion Checklist
- [ ] Explain CPU, RAM, ROM, HDD, SSD, motherboard
- [ ] Explain BIOS vs UEFI and MBR vs GPT
- [ ] Describe the Windows and Linux boot process
- [ ] Installed Windows and Ubuntu VMs
- [ ] Created, formatted, and mounted a partition
- [ ] Fixed a boot or driver issue
- [ ] Diagnosed a slow PC
- [ ] Answered all interview questions confidently
