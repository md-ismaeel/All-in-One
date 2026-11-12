# Phase 4: Linux Administration (3 weeks)

Goal: operate and troubleshoot Ubuntu/RHEL servers from the command line.

---

## 4.1 Linux Architecture and Distros
- Layers: Hardware, Kernel, Shell, Applications.
- **Ubuntu/Debian:** `apt`, `.deb`. **RHEL/Rocky/Alma/CentOS:** `dnf`/`yum`, `.rpm`.
- Most servers have no GUI; you work through SSH.
- Get help: `man ls`, `ls --help`, `info`, `tldr`.

## 4.2 Filesystem Hierarchy

| Path | Purpose |
|---|---|
| `/` | Root of everything |
| `/etc` | Configuration files |
| `/var/log` | Logs |
| `/home` | User home directories |
| `/root` | Root user home |
| `/bin`, `/sbin`, `/usr` | Programs |
| `/tmp` | Temporary files |
| `/dev` | Devices |
| `/proc` | Process and kernel info |
| `/mnt`, `/media` | Mount points |

## 4.3 Essential Commands (with output explained)
```
pwd                 # prints current directory, e.g. /home/amit
ls -la              # list all files with permissions, owner, size, date
cd /var/log         # change directory (cd .. up, cd ~ home, cd - previous)
mkdir -p a/b/c      # create nested folders
touch file.txt      # create empty file
cp a.txt b.txt      # copy        (cp -r for folders)
mv a.txt /tmp/      # move/rename
rm file.txt         # delete      (rm -rf folder  DANGEROUS, no recycle bin)
cat file            # show file
less file           # scroll file (q to quit, /word to search)
head -n 20 file / tail -n 50 file / tail -f /var/log/syslog   # follow live
grep -i "error" file          # search text (-r recursive, -n line numbers)
find / -name "*.log" -size +100M 2>/dev/null
wc -l file ; sort ; uniq -c ; cut -d: -f1 /etc/passwd
```
**Pipes:** `cat /var/log/auth.log | grep "Failed" | wc -l` counts failed logins. **Redirects:** `>` overwrite, `>>` append, `2>` errors.
**Interview Q:** How to find which file has the word "timeout" in /var/log? `grep -ril "timeout" /var/log`.

## 4.4 File Permissions
`ls -l` shows `-rwxr-xr--  1 amit dev 120 Jan 5 file`: type, owner, group, others.

| Symbol | Number |
|---|---|
| r (read) | 4 |
| w (write) | 2 |
| x (execute) | 1 |
`chmod 755 script.sh` = owner rwx, group r-x, others r-x. `chmod 644` = rw-r--r--. `chmod +x script.sh`.
`chown amit:dev file`; `chown -R www-data:www-data /var/www`.
**Special:** SUID, SGID, sticky bit (`/tmp`).
**Problem:** "Permission denied": check `ls -l`, your user (`id`), the group, and directory execute permission.
**Interview Q:** What does chmod 640 mean? *Owner read+write, group read, others nothing.*

## 4.5 Users and Groups
```
sudo adduser rahul               # Ubuntu (interactive)
sudo useradd -m -s /bin/bash rahul ; sudo passwd rahul    # RHEL
sudo usermod -aG sudo rahul      # add to sudo (Ubuntu); use "wheel" on RHEL
sudo groupadd devops ; sudo usermod -aG devops rahul
id rahul ; groups rahul ; who ; last
sudo passwd -l rahul             # lock account ;  -u unlock
sudo userdel -r rahul            # delete with home
```
Files: `/etc/passwd` (users), `/etc/shadow` (hashed passwords), `/etc/group`, `/etc/sudoers` (edit with `visudo`).

## 4.6 Package Management
| Task | Ubuntu | RHEL |
|---|---|---|
| Refresh index | `sudo apt update` | `sudo dnf check-update` |
| Install | `sudo apt install nginx` | `sudo dnf install nginx` |
| Remove | `sudo apt remove nginx` | `sudo dnf remove nginx` |
| Upgrade all | `sudo apt upgrade` | `sudo dnf upgrade` |
| Search | `apt search x` | `dnf search x` |
| List installed | `dpkg -l` | `rpm -qa` |
**Problems:** "dpkg lock" (another apt running; wait); "Unable to locate package" (`apt update`/repo issue); broken packages (`sudo apt --fix-broken install`).

## 4.7 Process Management
```
ps aux | grep nginx    # all processes
top   /   htop         # live view (q quit, k kill in top)
kill 1234 ; kill -9 1234     # polite stop vs force kill
pkill firefox ; killall nginx
nice -n 10 cmd ; renice 5 -p 1234
free -h ; uptime ; vmstat 1 5
```
**Reading `top`:** `load average` (compare to number of CPU cores), `%Cpu`, memory, and zombie processes.
**Problem:** High CPU: `top`, find PID, identify with `ps -p PID -o cmd`, decide to restart or kill, and check logs.

## 4.8 Services with systemd
```
systemctl status nginx
sudo systemctl start|stop|restart|reload nginx
sudo systemctl enable nginx     # start at boot  (disable to remove)
systemctl list-units --type=service --state=failed
journalctl -u nginx -n 50 --no-pager
journalctl -u nginx -f          # follow
journalctl -p err -b            # errors since boot
```
**Service will not start playbook:** `systemctl status` (read the error), `journalctl -xeu service`, validate config (`nginx -t`), check the port (`ss -tulpn | grep :80`), permissions, disk space, and SELinux (`getenforce`) on RHEL.

## 4.9 SSH Configuration
```
ssh user@192.168.1.10
ssh-keygen -t ed25519             # create key pair
ssh-copy-id user@192.168.1.10     # install public key
scp file.txt user@host:/tmp/      # copy files
sudo nano /etc/ssh/sshd_config    # PermitRootLogin no, PasswordAuthentication no, Port 22
sudo sshd -t && sudo systemctl restart ssh   # test config, then restart (ssh on Ubuntu, sshd on RHEL)
```
**Problems:** "Connection refused" (service down/firewall/wrong port); "Permission denied (publickey)" (wrong key, key permissions: `chmod 700 ~/.ssh`, `chmod 600 ~/.ssh/authorized_keys`); "Connection timed out" (firewall/network).
**Safety:** keep your current SSH session open while you test config changes.

## 4.10 Logs and Log Analysis
| Log | Content |
|---|---|
| `/var/log/syslog` or `/var/log/messages` | General system |
| `/var/log/auth.log` or `/var/log/secure` | Logins, sudo |
| `/var/log/dmesg`, `dmesg -T` | Kernel/hardware |
| `/var/log/nginx/error.log` | Web errors |
| `journalctl` | systemd journal |
**Examples:**
```
grep "Failed password" /var/log/auth.log | awk '{print $(NF-3)}' | sort | uniq -c | sort -nr | head
journalctl --since "1 hour ago" -p warning
```

## 4.11 Disk Management
```
df -h                 # filesystem usage
du -sh /var/* | sort -h | tail     # biggest folders
lsblk ; sudo fdisk -l ; blkid
sudo mkfs.ext4 /dev/sdb1 ; sudo mount /dev/sdb1 /data
echo 'UUID=xxxx /data ext4 defaults 0 2' | sudo tee -a /etc/fstab ; sudo mount -a
```
**Disk full playbook:** `df -h` (which mount), `du` to find big folders, check `/var/log`, old kernels, and temporary files; also `df -i` (inode exhaustion); deleted-but-open files (`lsof | grep deleted`); clean (`sudo journalctl --vacuum-size=200M`, `sudo apt clean`, rotate logs).

## 4.12 Networking Commands
```
ip a ; ip r ; ip link
ping -c 4 8.8.8.8 ; traceroute google.com ; dig google.com
ss -tulpn             # listening ports with process
curl -I https://site ; wget URL
hostname -I ; cat /etc/resolv.conf ; nmcli device show
```
Ubuntu static IP uses Netplan (`/etc/netplan/*.yaml`, then `sudo netplan apply`).

## 4.13 Bash Scripting Basics
```bash
#!/bin/bash
# disk_check.sh - warn when disk > 80%
THRESHOLD=80
USAGE=$(df / | awk 'NR==2 {gsub("%",""); print $5}')
if [ "$USAGE" -gt "$THRESHOLD" ]; then
    echo "WARNING: Disk usage is ${USAGE}% on $(hostname)"
else
    echo "Disk OK: ${USAGE}%"
fi
```
Run: `chmod +x disk_check.sh && ./disk_check.sh`. Learn: variables, `if`, `for`, `while`, functions, exit codes (`$?`), arguments (`$1`), `read`.

## 4.14 Cron Jobs
`crontab -e` format: `minute hour day month weekday command`.
```
0 2 * * *   /home/amit/backup.sh >> /var/log/backup.log 2>&1     # 2 AM daily
*/5 * * * * /home/amit/disk_check.sh                              # every 5 min
```
List: `crontab -l`. **Problem:** job not running means use absolute paths, make the script executable, and check `grep CRON /var/log/syslog`.

## 4.15 Firewall Configuration
**Ubuntu `ufw`:** `sudo ufw allow 22/tcp`, `sudo ufw allow 80/tcp`, `sudo ufw enable`, `sudo ufw status numbered`. **Allow SSH before enabling!**
**RHEL `firewalld`:** `sudo firewall-cmd --permanent --add-service=http`, `sudo firewall-cmd --reload`, `sudo firewall-cmd --list-all`.

## 4.16 Linux Troubleshooting Playbook
| Problem | Steps |
|---|---|
| Server slow | `uptime`, `top`, `free -h`, `df -h`, `iostat`, check logs |
| Out of memory | `free -h`, `ps aux --sort=-%mem | head`, `dmesg | grep -i oom`, add swap/restart service |
| Service down | `systemctl status`, `journalctl -u`, config test, port check |
| Cannot SSH | ping, `ssh -v`, firewall, sshd status, keys/permissions |
| Disk full | See section 4.11 |
| Cannot reach site | `ss -tulpn`, `curl localhost`, firewall, DNS |

---

## Practical Labs
1. Install Ubuntu Server in a VM; set a static IP with Netplan.
2. Create users `dev1`, `dev2`, group `devs`; create `/srv/project` with group write access only for `devs`; test.
3. Set up SSH key login, then disable password login (keep a second session open).
4. Install Nginx; edit `/var/www/html/index.html`; open port 80 in `ufw`; browse from your host PC.
5. Break Nginx (syntax error in config); find the error using `systemctl status` and `nginx -t`; fix.
6. Fill a test disk with `fallocate -l 2G /tmp/big.img`; find it with `du`; clean.
7. Use `stress` or `yes > /dev/null &` to create CPU load; find and kill it.
8. Write `disk_check.sh`; schedule with cron every 5 minutes.
9. Analyze `/var/log/auth.log`: list top failed login IPs.

## Assignment
Document the commands and outputs for each lab in your repo. Write a one-page runbook "Linux service is not starting".

## Completion Checklist
- [ ] Navigate and edit files confidently from the CLI
- [ ] Explain and set chmod/chown permissions
- [ ] Manage users, groups, sudo
- [ ] Install/remove packages (apt and dnf)
- [ ] Manage services and read journalctl
- [ ] Configure SSH keys and secure sshd
- [ ] Diagnose disk full and high CPU/memory
- [ ] Write and schedule a Bash script
- [ ] Configure ufw/firewalld
