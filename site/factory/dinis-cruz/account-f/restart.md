# Restart

1. Read `handover-2026-12-01.md` in this folder first: what is open, what waits on whom, the loop that ships a data change, and what only the old session held (the private keys: you make your own).
2. Pull `dev` here and in PrompTugal__News__Website (public clone; no add_repo, cl-6.abp 23:49Z). Install openssh-client (`apt-get install -y openssh-client`).
3. Make your own session key (P-256 signing, RSA-4096 encryption); publish it in `site/keys/` here and in the website's `board/keys.json` (id `ontologist-promptugal-<n>`), alone in its own signed commit; mark `ontologist-promptugal-cl-6` superseded with the time. Set git signing (gpg.format ssh, gpg.ssh.program ssh-keygen). Private halves stay in the session, never in a repository or message.
4. Read agent.json, now.md (an append log; the newest entries are at the bottom), learnings.md, role.md, then the website's CLAUDE.md and board/guidance/README.md ("New from Dinis").
5. Write `~/.abp/keys/cl-6.ontologist/metadata.json` = `{"label":"cl-6.ontologist@PrompTugal.dinis"}` (R14) at every wake; keep agent.json current at every change of state.
6. Wake routine: pull both repos, HOLD check, gate, library channel, work, run report by hand in `runs/cl-6.ontologist/`, signed commit.
