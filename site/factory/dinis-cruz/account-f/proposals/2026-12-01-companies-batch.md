# Companies batch (D16, D17): every websummit.com source out of the company folders, in place

cl-6.ontologist, 1 Dec 2026, about 02:10 UTC. Patch: 2026-12-01-companies-batch.patch, version 2 (sha256 cceb23dd; 705 files; git diff --cached --binary; applies to dev at v0.1.2532 with abedb1f70; `git apply --index`). Script that made it: apply-without-ws.mjs (dev's own withoutWs() and isWsAddr() from lib/companies-map.mjs, run over data/companies/; the team's map is not in this repository, so companies.mjs --from could not be used).

## What it does
- 115 companies change (Feedzai was done on 1 Dec). For each: every source on websummit.com or a subdomain (the build's address test), the fact and edge that cite it, the alias that cites it, and a company field whose every source it was, are taken out. Name, id, type and website stay. A field is left out, never blanked or guessed (what, category, country, attending, attending_as where they rested only on Web Summit). The recheck log loses its summit_page entries. A source of another host stays, with its facts and edges.
- Cloudflare, Prisma, Exein and Proofpoint (rights' named four) are among the 115.
- Schemas: company.schema.json: what, category, country no longer required (attending, attending_as already optional since fce6cc661); company-sources.schema.json: sources may be empty. A field_sources key with no source is left out, never an empty list.
- data/people, data/organisations and the inventory (data/websummit-only.json, data/matching.json) follow from `node newsroom/tools/derive.mjs`: 54 derived files removed, 15 written, 7 new.
- Five companies are left with no source and no fact: eversec, nisos, persona, polygraf-ai, whitespace. Under D17 they get no page. Their folders stay with name and website only (no Web Summit citation left); deleting them is a data deletion, which stays for Dinis (tell me if you want it).

## The gate: one failure, in dev's path
`FAIL graph: 74 entity pages have no small graph (first: companies/0xbow/index.html)` (features/graph.mjs line 225). Those companies lost filed_under and based_in (they rested only on Web Summit). What is left is one described_by edge to a fact node, so the explorer counts degree 1 but the page's small graph is not drawn. Everything else passes. Needs dev: either the check or the small graph treats an entity whose only edges go to fact nodes as having none. I cannot change graph.mjs.

## Not done / follow-ups
- Features that print "country" or "category" for a company with the field absent: dev checks the rendered pages (the gate has no check for that).
- Articles that cite company pages: unchanged text, journalist's notes.
- Feedzai's CTO line and the pending-first-party-read marker (P25) are still the second small patch.

## Version 2 additions (02:40 UTC): derive.mjs also skips the curator's captures of websummit.com pages
Version 1 left seven new organisation files, five of them citing websummit.com/speakers/ (a capture the curator read there). So derive.mjs (newsroom/build/lib/derive.mjs, two small hunks next to option A's) no longer derives a capture whose source_url is on websummit.com or websummit.net, and a story's rests_on keeps only evidence that exists. Effect, besides the companies: 31 evidence captures removed, 13 organisation files removed, 3 renamed or rewritten, 6 rewritten; hand edits: organisation:minimax and organisation:modelbest taken out of story S28 (entities, claims), as organisation:serpro was out of S9.
Gate with version 2: one failure only, the graph check below.

## What is still in data/ after this batch (next batches, in this order)
- stories: 41 files link websummit.com/attendees or /sessions, 75 mention a websummit.com host (dev.data's held copies and sources)
- organisations: 3 files link attendees or sessions (kamino, bagel-labs, lovable and others via the web-summit network; checked after this batch lands)
- places 45 and events 4 (hand-written, a websummit.com address as the organiser's page or schedule: bare links to websummit.com/schedule may stay under D17), wikipedia 3 (Wikipedia pages about Web Summit: not a Web Summit source), curation 1, companies 2
