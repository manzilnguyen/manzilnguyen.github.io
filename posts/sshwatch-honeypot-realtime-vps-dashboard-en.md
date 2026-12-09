## The Harsh Reality of a Brand-New VPS: Bots Knock Before You Even Deploy a Site

Spin up a fresh Linux VPS, wait fifteen minutes, and peek at `/var/log/auth.log`. You haven't pointed a domain or uploaded a single line of code yet — and hundreds of automated bots around the globe are already hammering **port 22** trying `root / 123456` and `admin / password` with impressive optimism.

Instead of just silently dropping packets, security engineers love a tactic that is equal parts educational and oddly entertaining: **deploying an SSH Honeypot**. **SSHWATCH** is an open-source toolkit that turns port 22 into a decoy trap wired straight to a **real-time attack map dashboard**.

---

## 1. How an SSH Honeypot Works (Plain-English Version)

Think of port `22` as the front door of your house:
- Normally, automated scanners rattle the front doorknob all day long.
- **SSHWATCH** quietly **moves your real front door to a custom secret port** (for example `52022`, locked down with SSH keys).
- Meanwhile, old port `22` becomes a **movie-set decoy (`sshpot`)**. When brute-force bots try weak passwords, the fake door swings open into an **isolated mock shell**.

The bot thinks it scored a fresh server and starts typing commands to download miners or drop scripts. In reality, **nothing executes on your real OS** — every username, password, IP, ASN, and command is safely logged and streamed live onto a **real-time web dashboard** while you sip coffee.

---

## 2. What You Actually See on the Dashboard

Running **SSHWATCH** (`github.com/anonyvietofficial/sshwatch`) turns invisible background internet noise into concrete defensive insight:

- **Live Global Attack Map:** Watch scanning waves hit your server in real time by country and ASN.
- **Top Attempted Credentials:** One glance explains why weak passwords like `admin123` or `ubuntu` survive roughly five minutes on the public internet.
- **Post-Login Command Logs:** See what automated botnets actually try after gaining shell access — which payloads they fetch, how they inspect CPU cores, and how they attempt persistence.

---

## 3. Pause Before Pressing Enter: 4 Golden Rules for Running Any Honeypot

Honeypots are fantastic for defensive research, provided you set them up safely:

1. **Always use a dedicated lab VPS — never Production:** Don't attract bot traffic onto the same machine hosting live customer apps or private databases. Use a clean, disposable test VPS.
2. **Audit scripts before piping `curl | sudo bash`:** Good security habit — inspect the upstream GitHub installer first so you know exactly which SSH config lines and firewall ports it touches.
3. **Keep a backup SSH session open while switching ports:** Before closing your original terminal, allow your new real SSH port in `ufw` (and your cloud firewall), open a **second** terminal, and verify you can log in on the new port so you never lock yourself out.
4. **Lock down your real SSH port with SSH Keys:** Set `PasswordAuthentication no` and use an `ed25519` key on the real port.

```bash
# Always validate sshd config syntax before reloading
sudo sshd -t

# Allow your new real SSH port on UFW before closing your active session
sudo ufw allow 52022/tcp
```

---

## 4. Comparing SSHWATCH with Other Open-Source SSH Honeypots

| Tool | Key Strength | Best Fit |
| :--- | :--- | :--- |
| **SSHWATCH** | Fast Ubuntu/Debian setup with a built-in real-time map dashboard | Quick visual demos on a lightweight VPS |
| **Cowrie** (`cowrie/cowrie`) | Mature Python SSH/Telnet honeypot with rich fake filesystem emulation | Blue-team labs feeding ELK Stack or Grafana |
| **T-Pot** (`dtag-dev-sec/tpotce`) | All-in-one multi-honeypot platform with full Elastic dashboards | Dedicated 8–16GB+ RAM threat-intel labs |
| **Sshesame** (`jaksi/sshesame`) | Ultra-lightweight Go SSH honeypot with minimal footprint | Tiny low-RAM VPS logging |

---

## 5. The Real Takeaway After 24 Hours of Watching Bots

Leave a honeypot running for a single day and one lesson sticks forever: **automated scanners probe every public IP relentlessly, regardless of how small your project is.**

Apply the basics on every real server you own: **SSH keys over passwords, disable direct root password login, keep your firewall tight, and patch regularly**. Let the lab VPS entertain the bots on port 22.
