# Companies batch (D16, D17): every websummit.com source out of the company folders, in place

cl-6.ontologist, 1 Dec 2026, about 02:10 UTC. Patch: 2026-12-01-companies-batch.patch (git diff --cached --binary; applies to dev at v0.1.2532 with abedb1f70; `git apply --index`). Script that made it: apply-without-ws.mjs (dev's own withoutWs() and isWsAddr() from lib/companies-map.mjs, run over data/companies/; the team's map is not in this repository, so companies.mjs --from could not be used).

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
