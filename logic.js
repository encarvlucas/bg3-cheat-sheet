/* ============================================================
    EDIT ME: points of interest
    ------------------------------------------------------------
    TAGS     : tag id -> label shown on chips/filters. Add your own,
                e.g.  camp:"Camp"  and give it a colour in the CSS:
                .camp { --c: #0a7; }
    SUBACTS : subact id -> label shown in the selector under the Act tabs.
                Optional: an id with no label is shown as its id.
    DATA     : acts -> areas -> items.
    area     : { id, subact, name, items }
                - id must be unique; subact groups areas inside an act.
    item     : { id, title, tags, requires, tooltip, loot, subtasks }
                - id       : unique and fixed. Progress is stored under it, so
                            keep it if you reword the title.
                - title    : text. Accepts links: [label](https://example.com)
                - tags     : space-separated tag ids, optional ('')
                - requires : ids of tasks to do first, optional. Shown as links
                            under the item; clicking one jumps to it.
                - tooltip  : optional plain text with clarifying info. Shows an ⓘ button
                            on the row; the text appears on hover, focus or tap.
                - loot     : optional array of notable loot, shown in a chest popover:
                            [{ url, r, note, alias }] 
                            url: http(s) link to the BG3 wiki at (https://bg3.wiki/), the name opens it in a new tab, used to show the name if no name is present.
                            r: rarity c|u|r|v|l (common, uncommon, rare, very rare, legendary),
                            note: optional text,
                            alias: optional text for alternate names used in filtering
                - subtasks : optional nested entries, same fields.
                            Shown indented, checkboxes are independent of the parent.
    Trailing commas are fine.
  ============================================================ */
// const TAGS = TAGS // From data.js file

// const SUBACTS = SUBACTS // From data.js file

// const DATA = DATA // From data.js file

/* ======================== end of editable data ======================== */

// ---------- Code (no need to edit below unless you're changing behaviour) ----------

// localStorage key where all profiles and progress are saved
const KEY = 'bg3_checklist_v1'
// Shorthand for document.getElementById
const $ = (id) => document.getElementById(id)
// Escape HTML special characters so titles can't inject markup
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])
// Escape, then extract item name from url
const escUrl = (s) => {
  const m = String(s).match(/\/wiki\/([^/?#]+)/)?.[1]
  if (!m) return undefined
  let t = m
  try {
    t = decodeURIComponent(m)
  } catch (e) {}
  return esc(t.replace(/_/g, ' '))
}
// Escape, then turn [label](https://...) into a clickable link
const fmt = (s) => esc(s).replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>')
// Strip [label](url) down to just the label (used where links make no sense)
const plain = (s) => s.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
// Trash can icon for the skip button
const TRASH =
  '<svg viewBox="0 0 24 24" width="1.1em" height="1.1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v6M14 11v6"/></svg>'
// Treasure chest icon for the notable-loot button
const CHEST =
  '<svg viewBox="0 0 24 24" width="1.2em" height="1.2em" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11V9a5 5 0 0 1 5-5h8a5 5 0 0 1 5 5v2"/><rect x="3" y="11" width="18" height="9" rx="1.5"/><path d="M7.5 11v9M16.5 11v9"/><rect x="10.5" y="9.5" width="3" height="4.5" rx=".7" fill="currentColor"/></svg>'
// Star icon for the wishlist button (filled through CSS when pressed)
const STAR =
  '<svg viewBox="0 0 24 24" width="1.15em" height="1.15em" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>'
// Undo arrow for the toolbar button
const UNDO =
  '<svg viewBox="0 0 24 24" width="1.1em" height="1.1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 14L4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/></svg>'
// Bookmark icon for the "add to next steps" button (filled through CSS when pressed)
const PIN =
  '<svg viewBox="0 0 24 24" width="1.15em" height="1.15em" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h12v18l-6-4.5L6 21z"/></svg>'
// Small icons for the Next steps panel: swap side, move up / down, remove, drag grip
const SWAP =
  '<svg viewBox="0 0 24 24" width="1.1em" height="1.1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 8l-4 4 4 4M17 8l4 4-4 4M3 12h18"/></svg>'
const UP =
  '<svg viewBox="0 0 24 24" width=".9em" height=".9em" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 15l6-6 6 6"/></svg>'
const DOWN =
  '<svg viewBox="0 0 24 24" width=".9em" height=".9em" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>'
const CLOSE =
  '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>'
// Thumbtack (pin / unpin) and up-down arrows (top / bottom) for the Next steps header
const TACK =
  '<svg viewBox="0 0 24 24" width="1.1em" height="1.1em" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 3h6l-.8 6.2L17 12v2H7v-2l2.8-2.8z"/><path d="M12 14v7"/></svg>'
const VSWAP =
  '<svg viewBox="0 0 24 24" width="1.1em" height="1.1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 7l4-4 4 4M8 17l4 4 4-4M12 3v18"/></svg>'
const RESIZE =
  '<svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M14 4L4 14M14 9l-5 5"/></svg>'
const GRIP =
  '<svg viewBox="0 0 24 24" width="1em" height="1.2em" fill="currentColor" aria-hidden="true"><circle cx="9" cy="6" r="1.7"/><circle cx="15" cy="6" r="1.7"/><circle cx="9" cy="12" r="1.7"/><circle cx="15" cy="12" r="1.7"/><circle cx="9" cy="18" r="1.7"/><circle cx="15" cy="18" r="1.7"/></svg>'
// Make sure every task id is unique: a duplicate gets '_' appended until it is free
const seen = {}
const uniq = (k) => {
  while (seen[k]) k += '_'
  return (seen[k] = k)
}

// Build the item tree. A.list is the flat list (parents and subtasks) used for counts.
// BY maps a task id -> { n: task, ar: its area, act: its act index }; used for "requires" links and jumping.
// mk(area, actIndex, rawItem) converts one raw item from DATA into a normalised task node:
//   t = title, g = array of tag ids, k = unique id, req = array of required task ids, sub = subtask nodes
const BY = {}
const mk = (A, ai, o) => {
  const t = o.title || o.name || ''
  const n = {
    t,
    // tags can be an array or a space-separated string
    g: Array.isArray(o.tags)
      ? o.tags
      : String(o.tags || '')
          .split(/\s+/)
          .filter(Boolean),
    // use the explicit id; if missing, derive one from the area id + title
    k: uniq(
      o.id ||
        A.id +
          ':' +
          t
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .slice(0, 40),
    ),
    // optional notable loot: [{ url, r, note, alias }]
    loot: Array.isArray(o.loot) ? o.loot.filter((x) => x && x.url) : [],
    // optional clarifying text shown in a tooltip
    tip: o.tooltip ? String(o.tooltip) : '',
    // requires can be an array of ids or a space-separated string
    req: (o.requires?.split && o.requires?.split(/\s+/).filter(Boolean)) || o.requires || [],
  }
  BY[n.k] = { n, ar: A, act: ai }
  A.list.push(n)
  n.sub = (o.subtasks || []).map((x) => mk(A, ai, x))
  return n
}
// Label for a subact id (falls back to the id itself)
const subLabel = (id) => SUBACTS[id] || id
// Normalise DATA into ACTS: each act has areas (with a task tree) and its list of subacts
const ACTS = DATA.map((a, ai) => {
  const areas = a.areas.map((ar) => {
    const A = { id: ar.id, sub: ar.subact || '', name: ar.name, list: [] }
    A.tree = ar.items.map((x) => mk(A, ai, x))
    return A
  })
  return { name: a.name, areas, subs: [...new Set(areas.map((x) => x.sub).filter(Boolean))] }
})
// Flat list of all areas across all acts
const AREAS = ACTS.flatMap((a) => a.areas)
// Tab indexes: one per act, then Loot, then Options
const LOOT_TAB = ACTS.length
const OPTS_TAB = ACTS.length + 1
// Flat list of every notable item: one entry per (task, item), in act > area > task order.
// n = task, ar = its area, ai = its act index, x = raw loot item, name = display name, hay = lowercase search text
const LOOTS = ACTS.flatMap((a, ai) =>
  a.areas.flatMap((ar) =>
    ar.list.flatMap((n) =>
      n.loot.map((x) => {
        const name = escUrl(x.url)
        return { n, ar, ai, x, name, hay: [name, x.alias, x.note, plain(n.t), ar.name].filter(Boolean).join(' ').toLowerCase() }
      }),
    ),
  ),
)

// ---------- Tooltips ----------
// One floating element is reused for every ⓘ / chest button (hover, keyboard focus or tap)
// Rarity id -> [label, colour]; the loot popover is always dark so these colours read in both themes
const RARITY = {
  c: ['Common', '#f1ffff'],
  u: ['Uncommon', '#01ae2d'],
  r: ['Rare', '#01bfff'],
  v: ['Very Rare', '#d10172'],
  l: ['Legendary', '#b7861f'],
}
// Popover HTML for a task's notable loot (all text escaped)
const lootHtml = (n) =>
  `<div class="lh">${CHEST}<span>Notable items</span></div>` +
  n.loot
    .map((x) => {
      const r = RARITY[String(x.r || '').toLowerCase()]
      const link = /^https?:\/\//i.test(x.url || '')
      const label = (P().wish[x.url] ? '<span class="lw" title="On your wishlist">★</span> ' : '') + escUrl(x.url)
      const name = link ? `<a class="ln" href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">${label}</a>` : `<span class="ln">${label}</span>`
      return `<div class="li"${r ? ` style="--rc:${r[1]}"` : ''}>${name}${r ? `<small class="lr">${r[0]}</small>` : ''}${x.note ? `<span class="lo">${esc(x.note)}</span>` : ''}</div>`
    })
    .join('')
const tipEl = document.createElement('div')
tipEl.id = 'tip'
tipEl.setAttribute('role', 'tooltip')
tipEl.hidden = true
document.body.appendChild(tipEl)
// The popover stays open while the pointer is over the button or the popover itself (so links can be clicked)
let tipTimer
const hideTip = () => {
  clearTimeout(tipTimer)
  tipEl.hidden = true
}
const hideSoon = () => {
  clearTimeout(tipTimer)
  tipTimer = setTimeout(hideTip, 200)
}
const inTip = (e) => e.target.closest && e.target.closest('#tip')
const showTip = (b) => {
  clearTimeout(tipTimer)
  const n = b.dataset.loot && BY[b.dataset.loot] && BY[b.dataset.loot].n
  tipEl.className = n ? 'loot' : ''
  if (n) tipEl.innerHTML = lootHtml(n)
  else tipEl.textContent = b.dataset.tip
  // Measure from the top-left corner, so its size never depends on where it was last shown
  tipEl.style.left = tipEl.style.top = '0px'
  tipEl.hidden = false
  // Layout viewport (what position: fixed uses): innerWidth/innerHeight can differ on mobile and include the scrollbar
  const vw = document.documentElement.clientWidth,
    vh = document.documentElement.clientHeight
  const r = b.getBoundingClientRect(),
    w = tipEl.offsetWidth,
    h = tipEl.offsetHeight
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(v, hi))
  // Beside the icon: to its right, or to its left if there is no room there
  const x = r.right + 8 + w <= vw - 8 ? r.right + 8 : r.left - w - 8
  if (x >= 8) {
    tipEl.style.left = x + 'px'
    // Loot popovers are top-aligned with the icon, plain tips are centred on it; both stay inside the viewport
    tipEl.style.top = clamp(n ? r.top - 6 : r.top + r.height / 2 - h / 2, 8, vh - h - 8) + 'px'
    return
  }
  // No room on either side (narrow screens): centred above the icon, or below it if there is no room above
  tipEl.style.left = clamp(r.left + r.width / 2 - w / 2, 8, vw - w - 8) + 'px'
  tipEl.style.top = clamp(r.top - h - 6 >= 8 ? r.top - h - 6 : r.bottom + 6, 8, vh - h - 8) + 'px'
}
const tipBtn = (e) => e.target.closest && e.target.closest('.tipbtn, .lootbtn')
document.addEventListener('mouseover', (e) => (tipBtn(e) ? showTip(tipBtn(e)) : inTip(e) && clearTimeout(tipTimer)))
document.addEventListener('mouseout', (e) => (tipBtn(e) || inTip(e)) && hideSoon())
document.addEventListener('focusin', (e) => (tipBtn(e) ? showTip(tipBtn(e)) : inTip(e) || hideTip()))
document.addEventListener('focusout', (e) => tipBtn(e) && hideTip())
document.addEventListener('click', (e) => (tipBtn(e) ? showTip(tipBtn(e)) : inTip(e) || hideTip()))
document.addEventListener('keydown', (e) => e.key == 'Escape' && hideTip())
window.addEventListener('scroll', hideTip, true)

// ---------- Wiki hover descriptions ----------
// Hovering any bg3.wiki link shows the first sentence of that page's intro in a small floating box.
// Uses the MediaWiki API (origin=* enables anonymous cross-origin reads). Results are cached per page.
const WIKI_API = 'https://bg3.wiki/w/api.php'
const WIKI_SEL = 'a[href*="bg3.wiki/wiki/"]'
const wikiCache = new Map()
const wikiTitle = (href) => {
  const m = String(href).match(/\/wiki\/([^?#]+)/)?.[1] || ''
  try {
    return decodeURIComponent(m).replace(/_/g, ' ')
  } catch (e) {
    return m.replace(/_/g, ' ')
  }
}
// Fetch the page intro, take the first real paragraph and cut it to one sentence (max 160 chars)
const wikiDesc = (title) => {
  if (!wikiCache.has(title)) {
    const qs = new URLSearchParams({
      action: 'parse',
      page: title,
      prop: 'text',
      section: '0',
      redirects: '1',
      disableeditsection: '1',
      disablelimitreport: '1',
      format: 'json',
      formatversion: '2',
      origin: '*',
    })
    wikiCache.set(
      title,
      fetch(WIKI_API + '?' + qs)
        .then((r) => r.json())
        .then((d) => {
          const doc = new DOMParser().parseFromString(d.parse.text, 'text/html')
          doc.querySelectorAll('table, sup, style, script').forEach((x) => x.remove())
          for (const p of doc.querySelectorAll('p')) {
            const t = p.textContent.replace(/\s+/g, ' ').trim()
            if (t.length < 20) continue
            // const s = t.match(/^.+?[.!?](?=\s|$)/)?.[0] || t
            // console.log({ text: s, all: doc })
            return t.length > 255 ? t.slice(0, 252).trimEnd() + '…' : t
          }
          return ''
        })
        .catch(() => {
          wikiCache.delete(title) // allow a retry on the next hover
          return ''
        }),
    )
  }
  return wikiCache.get(title)
}
const wikiEl = document.createElement('div')
wikiEl.id = 'wikitip'
wikiEl.setAttribute('role', 'tooltip')
wikiEl.hidden = true
document.body.appendChild(wikiEl)
let wikiA = null,
  wikiTimer
const hideWiki = () => {
  clearTimeout(wikiTimer)
  wikiA = null
  wikiEl.hidden = true
}
const showWiki = (a, text) => {
  wikiEl.textContent = text
  wikiEl.style.left = wikiEl.style.top = '0px'
  wikiEl.hidden = false
  const vw = document.documentElement.clientWidth,
    vh = document.documentElement.clientHeight
  const r = a.getBoundingClientRect(),
    w = wikiEl.offsetWidth,
    h = wikiEl.offsetHeight
  // Below the link, or above it if there is no room; kept inside the viewport horizontally
  wikiEl.style.left = Math.max(8, Math.min(r.left, vw - w - 8)) + 'px'
  wikiEl.style.top = (r.bottom + 6 + h <= vh - 8 ? r.bottom + 6 : Math.max(8, r.top - h - 6)) + 'px'
}
document.addEventListener('mouseover', (e) => {
  const a = e.target.closest?.(WIKI_SEL)
  if (!a || a === wikiA) return
  hideWiki()
  wikiA = a
  // Small delay so merely passing the pointer over a link doesn't fire a request
  wikiTimer = setTimeout(() => wikiDesc(wikiTitle(a.href)).then((t) => wikiA === a && t && showWiki(a, t)), 250)
})
document.addEventListener('mouseout', (e) => wikiA && !e.relatedTarget?.closest?.(WIKI_SEL) && hideWiki())
document.addEventListener('keydown', (e) => e.key == 'Escape' && hideWiki())
window.addEventListener('scroll', hideWiki, true)

// ---------- State ----------
// S = { cur: current profile name, profiles: { name: profile } }, loaded from localStorage
let S
try {
  S = JSON.parse(localStorage.getItem(KEY))
} catch (e) {}
if (!S || !S.profiles) S = { cur: 'Default', profiles: {} }
// A fresh profile:
//   done: task id -> 1 when checked      col: area id -> true when collapsed
//   hideDone: hide completed tasks       off: tag id -> true when that tag filter is active (name is historical)
//   tab: selected act (or Options)       sub: act index -> selected subact id
//   or: tag filters match ANY active tag (OR) instead of ALL of them (AND)
//   skip: task id -> 1 when skipped (uncompletable); skipped tasks are left out of the counts
//   lact / lsub: act index and subact id selected on the Loot tab ('' = all)
//   wish: loot url -> 1 when that item is wishlisted (a preference, so it survives 'Reset this profile')
//   next: ordered array of task ids shown in the floating "Next steps" panel (survives 'Reset this profile')
//   nextSide: 'left' | 'right', which edge the panel floats at
//   nextCol: true when the panel is collapsed
//   nextPin: true = docked to the screen edge (the page makes room), false = hovering over the page and draggable
//   nextV: 'top' | 'bottom' edge ('' = automatic: top on desktop, bottom on phones)
//   nextW / nextH: panel size in px chosen with the resize grabber (0 = automatic)
//   nextPos: { x, y } in px where the unpinned panel was dragged to (null = at its edge)
const blank = () => ({
  done: {},
  skip: {},
  col: {},
  hideDone: false,
  off: {},
  or: false,
  tab: 0,
  sub: {},
  lact: '',
  lsub: '',
  wish: {},
  next: [],
  nextSide: 'right',
  nextCol: false,
  nextPin: true,
  nextV: '',
  nextW: 0,
  nextH: 0,
  nextPos: null,
})
// Current profile (missing fields are filled in from blank(), so old saves keep working)
const P = () => (S.profiles[S.cur] = Object.assign(blank(), S.profiles[S.cur]))
// Optional features, switched on/off on the Options tab. This is a UI preference, so it lives in S (not in a profile):
// it applies to every profile and is part of the export file. Turning a feature off only stops its buttons / panels from
// being drawn; the data behind it (skipped tasks, the next-steps list, the wishlist...) is kept.
const FEATURES = [
  { id: 'loot', name: 'Loot', desc: 'Loot tab, the chest button on tasks and the wishlist highlight' },
  { id: 'skip', name: 'Skip', desc: 'Skip / restore button on tasks' },
  { id: 'next', name: 'Next steps', desc: 'Bookmark button on tasks and the floating Next steps panel' },
  { id: 'undo', name: 'Undo', desc: 'Undo button in the toolbar (and the Ctrl+Z shortcut)' },
  { id: 'reqs', name: 'Requirements', desc: '“Requires: …” line under tasks' },
  { id: 'tips', name: 'Info tips', desc: 'The ⓘ buttons on tasks and loot items' },
  { id: 'bulk', name: 'Check all / Clear', desc: 'Buttons in each area header' },
]
// Current settings (everything is on unless switched off, so old saves keep working)
const F = () => (S.features = Object.assign(Object.fromEntries(FEATURES.map((x) => [x.id, true])), S.features))
// Persist state; ignore errors (e.g. storage blocked in private mode)
const save = () => {
  try {
    localStorage.setItem(KEY, JSON.stringify(S))
  } catch (e) {}
}
// With no active tag filters everything shows; otherwise AND (default) needs every active tag, OR needs at least one
const vis = (p, it) => {
  // Active tag filters
  const fil = Object.entries(p.off).reduce((acc, [x, y]) => {
    if (y) return acc.concat(x)
    return acc
  }, [])
  // OR mode: tasks that contain at least one active filter
  if (p.or) return !fil.length || fil.some((z) => it.g.includes(z))
  // AND mode: only tasks that contain all active filters
  return fil.every((z) => it.g.includes(z))
}

// HTML for the "Requires: ..." line under a task; ticks the ones already done
const reqs = (p, n) =>
  n.req.length
    ? `<div class="req">Requires: ${n.req
        .map((k) =>
          BY[k]
            ? `<a href="#" data-goto="${esc(k)}" class="${p.done[k] ? 'met' : p.skip[k] ? 'skipped' : ''}">${p.done[k] ? '✓ ' : p.skip[k] ? '✗ ' : ''}${esc(plain(BY[k].n.t))}</a>`
            : `<span title="No task has this id">unknown “${esc(k)}”</span>`,
        )
        .join(', ')}</div>`
    : ''

// HTML for the Options tab: profile management and import/export
function opts() {
  return `<section class="area pad"><h3>Profiles</h3><p><select id="prof">${Object.keys(S.profiles)
    .map((n) => `<option ${n == S.cur ? 'selected' : ''}>${esc(n)}</option>`)
    .join('')}</select>
<button data-act="add">Add</button> <button data-act="ren">Rename</button> <button data-act="del">Delete</button></p>
<h3>Features</h3><p class="mu">Turn off what you don't use. Only the buttons and panels are hidden; your data is kept.</p>
<div class="feats">${FEATURES.map((x) => `<label><input type="checkbox" data-feat="${x.id}" ${F()[x.id] ? 'checked' : ''}><span>${esc(x.name)} <small class="mu">${esc(x.desc)}</small></span></label>`).join('')}</div>
<h3>Data</h3><p><button data-act="exp">Export JSON</button> <button data-act="imp">Import JSON</button>
<button data-act="reset">Reset this profile</button></p>
<p class="mu">Progress is saved in this browser's localStorage (key <code>${KEY}</code>). Clearing site data erases it, so export a backup now and then.</p>
<input type="file" id="file" accept=".json" hidden></section>`
}

// Loot tab: one row per notable item (an item found in several tasks shows once per task).
// The checkbox mirrors the state of the task it comes from: ticked = done, crossed = skipped.
// Clicking a card jumps to the task in its own act tab; the name opens the wiki page; ⓘ shows the note.
function lootView(p, q) {
  const ft = F()
  const ai = ACTS[p.lact] ? +p.lact : -1
  const subs = [...new Set(ACTS.filter((_, i) => ai < 0 || i == ai).flatMap((a) => a.subs))]
  const cs = subs.includes(p.lsub) ? p.lsub : ''
  // Tab counter: all items from tasks that are not skipped
  const live = LOOTS.filter((r) => !p.skip[r.n.k])
  const n = live.length,
    d = live.filter((r) => p.done[r.n.k]).length
  const filters =
    `<label class="mu">Act <select id="lact"><option value="">All</option>${ACTS.map((a, i) => `<option value="${i}" ${i == ai ? 'selected' : ''}>${esc(a.name)}</option>`).join('')}</select></label>` +
    (subs.length
      ? `<label class="mu">Subact <select id="lsub"><option value="">All</option>${subs.map((s) => `<option value="${esc(s)}" ${s == cs ? 'selected' : ''}>${esc(subLabel(s))}</option>`).join('')}</select></label>`
      : '')
  const rows = LOOTS.filter((r) => (ai < 0 || r.ai == ai) && (!cs || r.ar.sub == cs) && (!p.hideDone || !(p.done[r.n.k] || p.skip[r.n.k])) && (!q || r.hay.includes(q)))
  // Wishlisted items are pulled out into their own section at the top; the rest is grouped by area
  const wished = (r) => !!p.wish[r.x.url]
  const wrows = rows.filter(wished)
  // Group consecutive rows by area
  const groups = []
  let g
  rows
    .filter((r) => !wished(r))
    .forEach((r) => {
      if (!g || g.ar !== r.ar) groups.push((g = { ar: r.ar, ai: r.ai, rows: [] }))
      g.rows.push(r)
    })
  const item = ({ n, x, name }) => {
    const k = String(x.r || '').toLowerCase(),
      r = RARITY[k],
      dn = !!p.done[n.k],
      sk = !!p.skip[n.k],
      link = /^https?:\/\//i.test(x.url || '')
    // The whole card jumps to the task; only the name (wiki link) do something else
    const w = !!p.wish[x.url]
    return `<li class="lootcard ${dn ? 'done' : sk ? 'skip' : ''} ${r ? 'r-' + k : ''}${w ? ' wish' : ''}" data-goto="${esc(n.k)}"><div class="row"><div class="lootrow">
    <input type="checkbox" disabled tabindex="-1" aria-label="${dn ? 'Task done' : sk ? 'Task skipped' : 'Task not done'}" ${dn ? 'checked' : ''}>
    ${link ? `<a class="ln" href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">${name}</a>` : `<span class="ln">${name}</span>`}${r ? `<em class="tg">${r[0]}</em>` : ''}
    <a href="#" class="lt" data-goto="${esc(n.k)}" title="Show task">${esc(plain(n.t))}</a></div>
    ${x.note && ft.tips ? `<button type="button" class="tipbtn" data-tip="${esc(x.note)}" aria-label="${esc(x.note)}">ⓘ</button>` : ''}
    <button type="button" class="star" data-wish="${esc(x.url)}" aria-pressed="${w}" title="${w ? 'Remove from wishlist' : 'Add to wishlist'}" aria-label="${w ? 'Remove from wishlist' : 'Add to wishlist'}">${STAR}</button></div></li>`
  }
  // One collapsible section: header with done counter, then its cards
  const section = (id, head, list, cls = '') => {
    const open = q || !p.col[id],
      v = list.filter((r) => !p.skip[r.n.k]),
      c = v.filter((r) => p.done[r.n.k]).length
    return `<section class="area ${cls}"><h3 data-col="${esc(id)}"><span>${open ? '▾' : '▸'} ${head}</span>
    <b class="${v.length && c == v.length ? 'ok' : ''}">${v.length && c == v.length ? 'Done' : c + '/' + v.length}</b></h3>${open ? '<ul>' + list.map(item).join('') + '</ul>' : ''}</section>`
  }
  const body = rows.length
    ? `<p class="mu">${rows.length} of ${LOOTS.length} items${wrows.length ? ` · ${wrows.length} wishlisted` : ''}</p>` +
      (wrows.length ? section('loot:*wishlist', `<span class="ws">★</span> Wishlist`, wrows, 'wishlist') : '') +
      groups.map(({ ar, ai, rows }) => section('loot:' + ar.id, `${esc(ar.name)} <small class="mu">${esc(ACTS[ai].name)}</small>`, rows)).join('')
    : '<p class="mu">No items match the current filters.</p>'
  return { body, filters, n, d }
}

// ---------- Next steps panel ----------
// Floating, ordered list of tracked tasks. Hidden while empty. Clicking a title jumps to the task.
// Order is changed with the arrow buttons (touch / keyboard) or by dragging the grip (mouse).
const phoneMQ = matchMedia('(max-width: 820px)')
const clamp = (v, lo, hi) => Math.max(lo, Math.min(v, hi))
// Where the unpinned panel should be drawn: its saved spot, kept on screen (the saved value itself is left alone,
// so a small window does not permanently move it). Returns null when the panel sits at its edge.
function freePos(p, el) {
  const s = p.nextPos
  if (p.nextPin !== false || !s || !Number.isFinite(s.x) || !Number.isFinite(s.y)) return null
  const vw = document.documentElement.clientWidth,
    vh = document.documentElement.clientHeight
  return { x: clamp(s.x, 0, Math.max(0, vw - el.offsetWidth)), y: clamp(s.y, 0, Math.max(0, vh - el.offsetHeight)) }
}
// Place the panel at its dragged spot or back at its edge, and say which corner holds the resize grabber
function applyNextPos() {
  const el = $('next'),
    pos = freePos(P(), el)
  el.classList.toggle('free', !!pos)
  if (pos) Object.assign(el.style, { left: pos.x + 'px', top: pos.y + 'px', right: 'auto', bottom: 'auto' })
  else Object.assign(el.style, { left: '', top: '', right: '', bottom: '' })
  // The grabber sits away from the anchored edges (bottom-right once the panel has been dragged free)
  el.dataset.c = pos ? 'br' : (el.classList.contains('b') ? 't' : 'b') + (el.classList.contains('r') ? 'l' : 'r')
}
function applyNextSize() {
  const el = $('next'),
    p = P(),
    w = +p.nextW || 0,
    h = +p.nextH || 0,
    sized = !!h && !p.nextCol // a collapsed panel always shrinks to its header
  el.style.width = w ? w + 'px' : ''
  el.style.height = sized ? h + 'px' : ''
  el.classList.toggle('sized', sized)
  // The page makes room beside a wide panel using this width (see the CSS)
  document.documentElement.style.setProperty('--nxw', (w || 280) + 'px')
  applyNextPos()
}
function renderNext(p) {
  const el = $('next')
  p.next = p.next.filter((k) => BY[k]) // forget ids that no longer exist in the data
  const on = F().next && p.next.length > 0,
    side = p.nextSide == 'left' ? 'l' : 'r',
    edge = p.nextV || (phoneMQ.matches ? 'bottom' : 'top'),
    pinned = p.nextPin !== false,
    col = !!p.nextCol
  el.hidden = !on
  el.className = side + ' ' + (edge == 'bottom' ? 'b' : 't') + (pinned ? '' : ' hov')
  applyNextSize()
  // Wide-but-not-huge screens shift the page over to make room (see the CSS), unless the panel is collapsed or hovering
  document.body.classList.toggle('nx-l', on && pinned && side == 'l' && !col)
  document.body.classList.toggle('nx-r', on && pinned && side == 'r' && !col)
  if (!on) {
    el.innerHTML = ''
    return
  }
  const keep = el.querySelector('ol')?.scrollTop || 0
  const last = p.next.length - 1
  const items = p.next
    .map((k, i) => {
      const { n, ar, act } = BY[k],
        e = esc(k),
        st = p.done[k] ? 'nd' : p.skip[k] ? 'ns' : ''
      return `<li class="${st}" data-nk="${e}">
    <span class="ng" draggable="true" data-ndrag="${e}" title="Drag to reorder" aria-hidden="true">${GRIP}</span>
    <span class="nn" aria-hidden="true">${i + 1}</span>
    <a href="#" class="nt" data-goto="${e}" title="Show task"><b>${esc(plain(n.t))}</b><small>${esc(ACTS[act].name)} · ${esc(ar.name)}</small></a>
    <span class="nxc"><button type="button" class="nxm" data-nup="${e}" title="Move up" aria-label="Move up" ${i == 0 ? 'disabled' : ''}>${UP}</button><button type="button" class="nxm" data-ndown="${e}" title="Move down" aria-label="Move down" ${i == last ? 'disabled' : ''}>${DOWN}</button></span>
    <button type="button" class="nxb nxrm" data-nrm="${e}" title="Remove from next steps" aria-label="Remove from next steps">${CLOSE}</button></li>`
    })
    .join('')
  const to = p.nextSide == 'left' ? 'right' : 'left'
  el.innerHTML =
    `<div class="nxh"><h2>Next steps</h2><b>${p.next.length}</b>
    <button type="button" class="nxb" data-npin="1" aria-pressed="${pinned}" title="${pinned ? 'Unpin: let it hover and drag it anywhere' : 'Pin to the screen edge'}" aria-label="${pinned ? 'Unpin panel' : 'Pin panel to the screen edge'}">${TACK}</button>
    <button type="button" class="nxb" data-nside="1" title="Move panel to the ${to}" aria-label="Move panel to the ${to}">${SWAP}</button>
    <button type="button" class="nxb" data-nv="1" title="Move panel to the ${edge == 'bottom' ? 'top' : 'bottom'}" aria-label="Move panel to the ${edge == 'bottom' ? 'top' : 'bottom'}">${VSWAP}</button>
    <button type="button" class="nxb glyph" data-ncol="1" aria-expanded="${!col}" title="${col ? 'Expand' : 'Collapse'}" aria-label="${col ? 'Expand' : 'Collapse'} next steps">${col ? '▸' : '▾'}</button></div>` +
    (col ? '' : `<ol>${items}</ol><div class="rz" data-nresize="1" title="Drag to resize (double-click to reset)" aria-hidden="true">${RESIZE}</div>`)
  const ol = el.querySelector('ol')
  if (ol) ol.scrollTop = keep
  applyNextPos()
}

// Clicks on the pin buttons and inside the panel. Returns undefined when the click is not ours,
// otherwise a CSS selector for the element to focus after the redraw ('' for none).
function nextClick(d, p) {
  let el
  if ((el = d('data-next'))) {
    const k = el.dataset.next,
      i = p.next.indexOf(k)
    if (i < 0) p.next.push(k)
    else p.next.splice(i, 1)
    return ''
  }
  if ((el = d('data-nrm'))) {
    p.next = p.next.filter((k) => k != el.dataset.nrm)
    return ''
  }
  if ((el = d('data-nup') || d('data-ndown'))) {
    const up = el.dataset.nup != null,
      k = el.dataset.nup ?? el.dataset.ndown,
      i = p.next.indexOf(k),
      j = up ? i - 1 : i + 1
    if (i >= 0 && j >= 0 && j < p.next.length) [p.next[i], p.next[j]] = [p.next[j], p.next[i]]
    // Keep keyboard focus on the moved item's arrow (or the other arrow when it reached an end)
    const sel = (a) => `[data-${a}="${CSS.escape(k)}"]:not(:disabled)`
    return sel(up ? 'nup' : 'ndown') + ',' + sel(up ? 'ndown' : 'nup')
  }
  // Pinning, or picking a different edge, sends the panel back to its edge position
  if (d('data-npin')) {
    p.nextPin = p.nextPin === false
    p.nextPos = null
    return ''
  }
  if (d('data-nside')) {
    p.nextSide = p.nextSide == 'left' ? 'right' : 'left'
    p.nextPos = null
    return ''
  }
  if (d('data-nv')) {
    p.nextV = (p.nextV || (phoneMQ.matches ? 'bottom' : 'top')) == 'top' ? 'bottom' : 'top'
    p.nextPos = null
    return ''
  }
  if (d('data-ncol')) {
    p.nextCol = !p.nextCol
    return ''
  }
}

// Re-draw the whole page from the current state. Called after every change.
function render() {
  hideTip()
  hideWiki()
  const p = P(),
    q = $('q').value.trim().toLowerCase()
  const ft = F()
  if (p.tab > OPTS_TAB || (!ft.loot && p.tab == LOOT_TAB)) p.tab = 0
  const onOpts = p.tab == OPTS_TAB,
    onLoot = p.tab == LOOT_TAB
  // tabs/subs/body collect HTML; all/alld are overall totals (tasks / done) for the progress bar
  let tabs = '',
    subs = '',
    body = '',
    all = 0,
    alld = 0
  // Loop over acts: build the tab button, and (for the selected act) the subact selector and areas
  ACTS.forEach((a, i) => {
    // n/d = tasks/done in this act, h = this act's area HTML
    let n = 0,
      d = 0,
      h = ''
    // cs = selected subact (or '' for all), sc = per-subact task/done counts
    const cs = a.subs.includes(p.sub[i]) ? p.sub[i] : '',
      sc = {}
    a.areas.forEach((ar) => {
      // v = tasks passing the tag filters and not skipped, c = how many of those are done (counts ignore search/hide-completed)
      const v = ar.list.filter((it) => vis(p, it) && !p.skip[it.k]),
        c = v.filter((it) => p.done[it.k]).length
      n += v.length
      d += c
      const s = (sc[ar.sub] = sc[ar.sub] || { n: 0, d: 0 })
      s.n += v.length
      s.d += c
      // Only build HTML for the selected act, and only for areas in the selected subact
      if (i != p.tab || (cs && ar.sub != cs)) return
      // A row shows if it matches the filters, or if any of its subtasks does.
      const row = (it) => {
        const sub = it.sub.map(row).join('')
        const ok =
          vis(p, it) &&
          (!p.hideDone || !(p.done[it.k] || p.skip[it.k])) &&
          (!q || (it.t + ' ' + ar.name + ' ' + it.loot.map((x) => [escUrl(x.url), x.alias].filter(Boolean).join(' ')).join(' ')).toLowerCase().includes(q))
        if (!ok && !sub) return ''
        const sk = !!p.skip[it.k]
        const wl = ft.loot && it.loot.some((x) => p.wish[x.url])
        return `<li class="${p.done[it.k] ? 'done' : sk ? 'skip' : ''}${wl ? ' wish' : ''}"><div class="row"><label>
    <input type="checkbox" data-k="${esc(it.k)}" ${p.done[it.k] ? 'checked' : ''}><span class="tx">${fmt(it.t)}</span>
    ${it.g.map((t) => `<em class="tag tg ${esc(t)}">${esc(TAGS[t] || t)}</em>`).join('')}</label>
    ${it.tip && ft.tips ? `<button type="button" class="tipbtn" data-tip="${esc(it.tip)}" aria-label="${esc(it.tip)}">ⓘ</button>` : ''}
    ${it.loot.length && ft.loot ? `<button type="button" class="lootbtn" data-loot="${esc(it.k)}" aria-label="Notable items (${it.loot.length})">${CHEST}</button>` : ''}
    ${ft.next ? `<button type="button" class="pin" data-next="${esc(it.k)}" aria-pressed="${p.next.includes(it.k)}" title="${p.next.includes(it.k) ? 'Remove from next steps' : 'Add to next steps'}" aria-label="${p.next.includes(it.k) ? 'Remove from next steps' : 'Add to next steps'}">${PIN}</button>` : ''}
    ${ft.skip ? `<button class="del" data-skip="${esc(it.k)}" aria-pressed="${sk}" title="${sk ? 'Restore task' : 'Skip task (uncompletable)'}" aria-label="${sk ? 'Restore task' : 'Skip task'}">${TRASH}</button>` : ''}</div>${ft.reqs ? reqs(p, it) : ''}${sub ? `<ul class="sub">${sub}</ul>` : ''}</li>`
      }
      // Skip areas with nothing to show; collapsed areas show only their header (a search forces them open)
      const rows = ar.tree.map(row).join('')
      if (!rows) return
      const open = q || !p.col[ar.id],
        id = esc(ar.id)
      h += `<section class="area"><h3 data-col="${id}"><span>${open ? '▾' : '▸'} ${esc(ar.name)}</span>
    <span>${ft.bulk ? `<button data-all="${id}">Check all</button> <button data-none="${id}">Clear</button>` : ''}
    <b class="${c == v.length ? 'ok' : ''}">${c == v.length ? 'Done' : c + '/' + v.length}</b></span></h3>`
      if (open) h += '<ul>' + rows + '</ul>'
      h += '</section>'
    })
    all += n
    alld += d
    tabs += `<button data-tab="${i}" class="${i == p.tab ? 'on' : ''}">${esc(a.name)} <small>${d}/${n}</small></button>`
    if (i == p.tab) {
      body = h || '<p class="mu">Nothing to show with the current filters.</p>'
      if (a.subs.length > 1)
        subs =
          `<button data-sub="" class="${cs ? '' : 'on'}">All <small>${d}/${n}</small></button>` +
          a.subs.map((s) => `<button data-sub="${esc(s)}" class="${s == cs ? 'on' : ''}">${esc(subLabel(s))} <small>${sc[s].d}/${sc[s].n}</small></button>`).join('')
    }
  })
  // Loot tab: its own act/subact selectors replace the subact buttons
  const lv = lootView(p, q)
  if (onLoot) {
    body = lv.body
    subs = lv.filters
  }
  // Write everything into the page
  $('tabs').innerHTML =
    tabs +
    (ft.loot ? `<button data-tab="${LOOT_TAB}" class="${onLoot ? 'on' : ''}">Loot <small>${lv.d}/${lv.n}</small></button>` : '') +
    `<button data-tab="${OPTS_TAB}" class="${onOpts ? 'on' : ''}">Options</button>`
  $('q').placeholder = onLoot ? 'Filter loot…' : 'Filter points of interest…'
  $('tags').hidden = onLoot
  $('subs').innerHTML = onOpts ? '' : subs
  $('subs').hidden = onOpts || !subs
  $('tools').hidden = onOpts
  // Tag filter chips (struck through when off), the toggle-all button and the AND/OR switch
  $('tags').innerHTML =
    Object.keys(TAGS)
      .map((t) => `<button class="chip tg ${esc(t)} ${!p.off[t] ? 'off' : 'on'}" data-tag="${esc(t)}">${esc(TAGS[t])}</button>`)
      .join('') +
    `<button class="chip" data-tag-all="1" title="Toggle all tag filters">${Object.keys(TAGS).every((t) => p.off[t]) ? 'Disable all' : 'Enable all'}</button>` +
    `<button class="mode" role="switch" aria-checked="${!!p.or}" data-mode="1" title="Match tasks with ALL active tags (AND) or ANY of them (OR)"><span class="${p.or ? '' : 'on'}">AND</span><span class="${p.or ? 'on' : ''}">OR</span></button>`
  $('hd').checked = p.hideDone
  renderUndo(p)
  $('app').innerHTML = onOpts ? opts() : body
  $('tot').textContent = alld + '/' + all
  $('pb').style.width = (all ? (100 * alld) / all : 0) + '%'
  renderNext(p)
}

// ---------- Undo for checked and skipped tasks ----------
// Kept in memory only (not in the save file). One entry per user action: checking a task, skipping a task, or a whole
// "Check all" (which then undoes in one go). Newest last, kept per profile. Each task remembers how it was before
// (checked / skipped), because skipping clears a checkmark and checking a skipped task restores it.
const UNDO_MAX = 50
const undoStack = {}
// Call before the change is made. type: 'check' (tasks about to be checked) or 'skip' (tasks about to be skipped);
// tasks that are already in that state are not part of the entry
function logAction(p, type, keys) {
  const g = keys.filter((k) => !(type == 'check' ? p.done[k] : p.skip[k])).map((k) => ({ k, a: type, d: !!p.done[k], s: !!p.skip[k] }))
  if (!g.length) return
  const st = (undoStack[S.cur] = undoStack[S.cur] || [])
  st.push(g)
  if (st.length > UNDO_MAX) st.shift()
}
// Entries that still have something to undo (a task changed back by hand, or by a reset, is dropped from its entry)
const undoable = (p) => (undoStack[S.cur] || []).map((g) => g.filter((e) => (e.a == 'check' ? p.done[e.k] : p.skip[e.k]))).filter((g) => g.length)
function renderUndo(p) {
  const u = undoable(p),
    last = u.length ? u[u.length - 1] : [],
    b = $('undo')
  b.hidden = !F().undo
  b.disabled = !u.length
  b.innerHTML = UNDO + ' Undo' + (u.length ? ` <b>${u.length}</b>` : '')
  b.title =
    (!u.length
      ? 'Nothing to undo'
      : last.length > 1
        ? `Uncheck the last ${last.length} tasks that were checked together`
        : last[0].a == 'skip'
          ? 'Restore the last skipped task'
          : 'Uncheck the last checked task') + ' (Ctrl+Z)'
}
function undoLast() {
  const p = P(),
    st = undoStack[S.cur] || []
  while (st.length) {
    const g = st.pop().filter((e) => (e.a == 'check' ? p.done[e.k] : p.skip[e.k]))
    if (!g.length) continue
    g.forEach((e) => {
      // Put the task back the way it was before the action
      if (e.d) p.done[e.k] = 1
      else delete p.done[e.k]
      if (e.s) p.skip[e.k] = 1
      else delete p.skip[e.k]
    })
    save()
    render()
    if (!flash(g[0].k)) jump(g[0].k) // not on screen (other tab, collapsed area, filtered out): bring it into view
    return
  }
}

// Scroll to a task on screen and highlight it. Returns false when it is not currently shown.
function flash(k) {
  const box = [...document.querySelectorAll('input[data-k]')].find((x) => x.dataset.k == k)
  const li = box && box.closest('li')
  if (!li) return false
  li.scrollIntoView({ block: 'center' })
  li.classList.add('flash')
  setTimeout(() => li.classList.remove('flash'), 1600)
  return true
}

// Jump to a task: switch act, expand its area, drop filters that would hide it, then highlight it.
function jump(k) {
  const b = BY[k],
    p = P()
  if (!b) return
  p.tab = b.act
  // Check current subact tab for the act of the referenced task, if its '' or undefined, leave it
  // otherwise, set the subact of referenced task
  if (!!p.sub[b.act]) p.sub[b.act] = b.ar.sub
  p.col[b.ar.id] = false
  $('q').value = ''
  if (p.done[k] || p.skip[k]) p.hideDone = false
  if (!vis(p, b.n)) Object.keys(p.off).forEach((t) => b.n.g.includes(t) || delete p.off[t])
  save()
  render()
  flash(k)
}

// Handlers for the buttons on the Options tab: add/rename/delete profile, reset, export/import
function act(a) {
  const names = Object.keys(S.profiles)
  if (a == 'add') {
    const n = (prompt('Profile name') || '').trim()
    if (n && !S.profiles[n]) S.cur = n
  }
  if (a == 'ren') {
    const n = (prompt('New name', S.cur) || '').trim()
    if (n && !S.profiles[n]) {
      S.profiles[n] = S.profiles[S.cur]
      delete S.profiles[S.cur]
      S.cur = n
    }
  }
  if (a == 'del' && names.length > 1 && confirm('Delete profile “' + S.cur + '”?')) {
    delete S.profiles[S.cur]
    S.cur = Object.keys(S.profiles)[0]
  }
  if (a == 'reset' && confirm('Reset all progress in this profile?')) Object.assign(P(), { done: {}, skip: {} })
  if (a == 'exp') {
    const el = document.createElement('a')
    el.href = URL.createObjectURL(new Blob([JSON.stringify(S)], { type: 'application/json' }))
    el.download = 'bg3-checklist-' + new Date().toISOString().slice(0, 10) + '.json'
    el.click()
    URL.revokeObjectURL(el.href)
    return
  }
  if (a == 'imp') return $('file').click()
  save()
  render()
}

// One click handler for every button. Buttons carry data-* attributes saying what they do;
// d(attr) finds the clicked element (or an ancestor) with that attribute.
document.onclick = (e) => {
  // Wiki links (item names) keep their own behaviour, they must not trigger a card's jump
  if (e.target.closest('a.ln, .tipbtn')) return
  const d = (x) => e.target.closest('[' + x + ']'),
    p = P()
  let el, rf
  // Wishlist star (checked first: it lives inside a card that would otherwise jump to the task)
  if ((el = d('data-wish'))) {
    const u = el.dataset.wish
    if (p.wish[u]) delete p.wish[u]
    else p.wish[u] = 1
  } else if ((el = d('data-goto'))) {
    e.preventDefault()
    return jump(el.dataset.goto)
  }
  // Next steps: pin button on tasks and the buttons inside the floating panel
  else if ((rf = nextClick(d, p)) !== undefined) {
    // handled by nextClick
  } else if ((el = d('data-tab'))) p.tab = +el.dataset.tab
  else if ((el = d('data-sub'))) p.sub[p.tab] = el.dataset.sub
  // Toggle all tag filters: if every tag is on, turn them all off; otherwise turn them all on
  else if ((el = d('data-tag-all'))) {
    const allOn = Object.keys(TAGS).every((t) => p.off[t])
    Object.keys(TAGS).forEach((t) => (p.off[t] = !allOn))
  } else if ((el = d('data-tag'))) p.off[el.dataset.tag] = !p.off[el.dataset.tag]
  // AND / OR switch for the tag filters
  else if ((el = d('data-mode'))) p.or = !p.or
  // Skip / restore a task (trash button): skipping clears its checkmark
  else if ((el = d('data-skip'))) {
    const k = el.dataset.skip
    if (p.skip[k]) delete p.skip[k]
    else {
      logAction(p, 'skip', [k])
      p.skip[k] = 1
      delete p.done[k]
    }
  }
  // Check all / Clear: only affects tasks visible under the current tag filters (Check all leaves skipped tasks alone)
  else if ((el = d('data-all') || d('data-none'))) {
    const ar = AREAS.find((x) => x.id == (el.dataset.all || el.dataset.none))
    const list = ar.list.filter((it) => vis(p, it) && !(el.dataset.all && p.skip[it.k]))
    if (el.dataset.all)
      logAction(
        p,
        'check',
        list.map((it) => it.k),
      )
    list.forEach((it) => (el.dataset.all ? (p.done[it.k] = 1) : delete p.done[it.k]))
  }
  // Collapse / expand an area
  else if ((el = d('data-col'))) p.col[el.dataset.col] = !p.col[el.dataset.col]
  // Undo the last check / skip
  else if (d('data-undo')) return undoLast()
  // Options tab buttons
  else if ((el = d('data-act'))) return act(el.dataset.act)
  else return // not a button we care about
  save()
  render()
  if (rf) document.querySelector(rf)?.focus()
}

// Drag and drop reordering in the Next steps panel (grip = drag source, any row = drop target)
{
  const nx = $('next')
  let dragK = null
  const clearMarks = () => nx.querySelectorAll('.ov-a, .ov-b, .dragging').forEach((x) => x.classList.remove('ov-a', 'ov-b', 'dragging'))
  nx.addEventListener('dragstart', (e) => {
    const g = e.target.closest?.('[data-ndrag]')
    if (!g) return
    dragK = g.dataset.ndrag
    const li = g.closest('li')
    e.dataTransfer.effectAllowed = 'move'
    e.dataTransfer.setData('text/plain', dragK)
    e.dataTransfer.setDragImage(li, 16, 16)
    setTimeout(() => li.classList.add('dragging'), 0)
  })
  nx.addEventListener('dragover', (e) => {
    const li = e.target.closest?.('li[data-nk]')
    if (dragK == null || !li) return
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
    const r = li.getBoundingClientRect(),
      after = e.clientY > r.top + r.height / 2
    nx.querySelectorAll('.ov-a, .ov-b').forEach((x) => x.classList.remove('ov-a', 'ov-b'))
    if (li.dataset.nk != dragK) li.classList.add(after ? 'ov-a' : 'ov-b')
  })
  nx.addEventListener('drop', (e) => {
    const li = e.target.closest?.('li[data-nk]'),
      k = dragK
    dragK = null
    if (k == null || !li || li.dataset.nk == k) return clearMarks()
    e.preventDefault()
    const p = P(),
      after = li.classList.contains('ov-a')
    p.next.splice(p.next.indexOf(k), 1)
    p.next.splice(p.next.indexOf(li.dataset.nk) + (after ? 1 : 0), 0, k)
    save()
    render()
  })
  document.addEventListener('dragend', () => {
    dragK = null
    clearMarks()
  })
}

// Resize grabber and, while unpinned, dragging by the header.
// The grabber sits in the corner away from the anchored edges (nx.dataset.c), so the drag direction is flipped to match.
{
  const nx = $('next')
  // Shared pointer-drag plumbing: calls move(ev) until the pointer is released
  const track = (el, e, move) => {
    e.preventDefault()
    el.setPointerCapture?.(e.pointerId)
    document.body.classList.add('nx-drag')
    const end = () => {
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerup', end)
      el.removeEventListener('pointercancel', end)
      document.body.classList.remove('nx-drag')
      save() // size / position are part of the profile
    }
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerup', end)
    el.addEventListener('pointercancel', end)
  }
  nx.addEventListener('pointerdown', (e) => {
    if (e.button) return
    const g = e.target.closest?.('[data-nresize]')
    if (g) {
      const r = nx.getBoundingClientRect(),
        free = nx.classList.contains('free'),
        sx = nx.dataset.c[1] == 'r' ? 1 : -1, // grabber on the right: dragging right widens
        sy = nx.dataset.c[0] == 'b' ? 1 : -1, // grabber at the bottom: dragging down heightens
        vw = document.documentElement.clientWidth,
        vh = document.documentElement.clientHeight,
        gap = phoneMQ.matches ? 20 : 28 // sideways distance kept to the screen edge
      return track(g, e, (ev) => {
        const p = P()
        p.nextW = Math.round(clamp(r.width + sx * (ev.clientX - e.clientX), 260, free ? vw - r.left : Math.min(640, vw - gap)))
        p.nextH = Math.round(clamp(r.height + sy * (ev.clientY - e.clientY), 120, free ? vh - r.top : vh - (phoneMQ.matches ? 20 : 32)))
        applyNextSize()
      })
    }
    // Header = drag handle, but only while the panel is unpinned (hovering)
    const hd = e.target.closest?.('.nxh')
    if (!hd || e.target.closest('button') || P().nextPin !== false) return
    const r = nx.getBoundingClientRect()
    // P() hands out a fresh profile object each call, so it is called again wherever the profile is changed
    P().nextPos = { x: r.left, y: r.top }
    applyNextPos()
    track(hd, e, (ev) => {
      // Stored already kept on screen (using the panel's current size)
      P().nextPos = { x: r.left + ev.clientX - e.clientX, y: r.top + ev.clientY - e.clientY }
      P().nextPos = freePos(P(), nx)
      applyNextPos()
    })
  })
  // Double-click the grabber to go back to the automatic size
  nx.addEventListener('dblclick', (e) => {
    if (!e.target.closest?.('[data-nresize]')) return
    Object.assign(P(), { nextW: 0, nextH: 0 })
    save()
    applyNextSize()
  })
  // Keep a dragged panel on screen when the window shrinks; the phone breakpoint changes the default edge
  window.addEventListener('resize', () => nx.hidden || applyNextPos())
  phoneMQ.addEventListener?.('change', () => render())
}

// Ctrl+Z (Cmd+Z on a Mac) = Undo button. Left alone in text fields (native text undo), on the Options tab
// (where the button is hidden) and when there is nothing to undo.
document.addEventListener('keydown', (e) => {
  if (!(e.ctrlKey || e.metaKey) || e.altKey || e.shiftKey || e.key.toLowerCase() != 'z') return
  const t = e.target
  if (t.isContentEditable || t.closest?.('textarea') || (t.matches?.('input') && !/^(checkbox|radio|button|submit|reset)$/.test(t.type))) return
  if ($('tools').hidden || !F().undo || !undoable(P()).length) return
  e.preventDefault()
  undoLast()
})

// Handler for checkboxes, the profile dropdown and the import file picker
document.onchange = (e) => {
  const t = e.target,
    p = P()
  if (t.dataset.k) {
    // task checkbox
    // checking a skipped task restores it
    if (t.checked) {
      logAction(p, 'check', [t.dataset.k])
      p.done[t.dataset.k] = 1
      delete p.skip[t.dataset.k]
    } else delete p.done[t.dataset.k]
  } else if (t.dataset.feat) F()[t.dataset.feat] = t.checked
  else if (t.id == 'lact') {
    p.lact = t.value
    p.lsub = ''
  } else if (t.id == 'lsub') p.lsub = t.value
  else if (t.id == 'hd') p.hideDone = t.checked
  else if (t.id == 'prof') S.cur = t.value
  // Import: read the chosen JSON file and replace all profiles after confirmation
  else if (t.id == 'file' && t.files[0]) {
    const fr = new FileReader()
    fr.onload = () => {
      try {
        const d = JSON.parse(fr.result)
        if (!d.profiles || !confirm('Replace all current profiles with the imported file?')) return
        const feat = S.features
        S = d
        if (!S.features) S.features = feat // files from before the toggles existed keep the current settings
        S.cur = S.profiles[S.cur] ? S.cur : Object.keys(S.profiles)[0]
        save()
        render()
      } catch (err) {
        alert('Invalid file: ' + err.message)
      }
    }
    fr.readAsText(t.files[0])
    return
  } else return
  save()
  render()
  // The selectors are redrawn, so give focus back to the one just used
  if (t.id == 'lact' || t.id == 'lsub') $(t.id)?.focus()
}

// Re-render as the search box changes, then draw the page for the first time
$('q').oninput = render
render()
