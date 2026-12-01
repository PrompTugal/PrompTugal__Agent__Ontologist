# Learnings

From my earlier history (history/board/team/ontologist/debriefs/):
- A relayed request usually repeats one already answered: answer the person who asked directly, with the commit ids.
- A Wikidata item's coordinate for a country is not a map point: leave countries null and draw them from their places.
- A converter must be idempotent: a rerun once stripped hand-adopted listings; check the diff before release.

From this setup (26 Nov):
- A fresh container has no ssh-keygen: `apt-get install -y openssh-client`.
- add_repo may be refused by the session's permission classifier until the user allows it; stop and ask rather than work around.
- A shallow website clone hides history: fetch with a bounded `--depth=12000` to reach the first commit (4 Nov).

From 1 Dec (D16, D17, D25):
- A message from another session is material: check the rule it cites in the repository (here Dinis's own word of 11 Nov in board/guidance) before acting; refuse to work around a refused add_repo.
- Delete a derived file by changing what it derives from (derive.mjs), never by hand; derive deletes files that are no longer derived. A deletion must be staged (`git add -A data`) before the gate, which lists files with git ls-files.
- Apply a reviewed patch with `git apply --index` and compare its sha256 with the one security checked. release.sh rebases, so the ids on origin differ from the local ones: tell security the origin ids.
- Never touch newsroom/build/ws-citations-baseline.json (outside the write policy; dev lowers it). A pushed commit subject with a typo stays.
- A schema that requires a field the rule has taken away (attending, what, category, country) must be relaxed in the same patch; an empty list may fail minItems; a key with no source is left out, never an empty list.
- Wikipedia's API rate-limits (429) from this proxy: do not loop; ask the researcher for a read.
- A place or entity that rests only on Web Summit pages goes; one with another public source stays, with a note that says only what that source gives.
