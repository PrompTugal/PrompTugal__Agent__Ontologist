// One-off (1 Dec 2026, cl-6.ontologist): takes every websummit.com source, and what rests only on it, out of the company folders in place,
// with dev's own withoutWs() and isWsAddr() (newsroom/build/lib/companies-map.mjs). Run from the repository root; --write to change files.
import fs from 'node:fs'
import { withoutWs, isWsAddr } from '/home/user/promptugal__news__website/newsroom/build/lib/companies-map.mjs'
const write = process.argv.includes('--write'), root = 'data/companies'
const J = p => JSON.parse(fs.readFileSync(p, 'utf8')), W = (p, o) => fs.writeFileSync(p, JSON.stringify(o, null, 2) + '\n')
let changed = 0, left = []
for (const id of fs.readdirSync(root)) {
    const d = `${root}/${id}`, P = f => `${d}/${f}.json`
    if (!fs.existsSync(P('company'))) continue
    const company = J(P('company')), sources = J(P('sources')), facts = J(P('facts')), edges = J(P('edges'))
    const r = withoutWs({ company, sources: sources.sources, facts: facts.facts, edges: edges.edges })
    // the recheck log: the summit page check names a websummit.com address
    let rc = null; if (fs.existsSync(P('recheck'))) { rc = J(P('recheck')); for (const x of rc.log || []) if (x.summit_page && isWsAddr(x.summit_page.url)) delete x.summit_page }
    const ws = r.dropped.length || (rc && JSON.stringify(J(P('recheck'))) !== JSON.stringify(rc))
    if (!ws) continue
    changed++
    if (!r.sources.length && !r.facts.length) left.push(id)
    for (const k of Object.keys(r.company.field_sources || {})) if (!r.company.field_sources[k].length) delete r.company.field_sources[k]   // a key with no source is left out, never an empty list
    if (write) { W(P('company'), r.company); W(P('sources'), { ...sources, sources: r.sources }); W(P('facts'), { ...facts, facts: r.facts }); W(P('edges'), { ...edges, edges: r.edges }); if (rc) W(P('recheck'), rc) }
}
console.log(`${changed} companies change; ${left.length} left with no source and no fact: ${left.join(', ')}`)
