self.KSWE_RELEASE_PROJECT = "anfu-2036"
const SW_GENERATION = 'kswe-sw-v4'
const CACHE_SHELL = 'kswe-game-shell-v4'
const CACHE_PACKS_BASE = 'kswe-game-packs-v4'
const LEGACY_CACHE_PREFIXES = ['kswe-game-shell-v3', 'kswe-game-packs-v3::']
const MAX_PACK_ENTRIES = 48
const MAX_SHELL_ENTRIES = 36
const PROJECT_ID_RE = /^[a-z0-9][a-z0-9_-]{1,40}$/
const CORE_PROTECTED_SUFFIXES = [
  '/city-packs/d58a5bc7e11d.pack', // kuro_r718.glb (kuro-web/03-final)
  '/bike-assets/muxi.glb.gz',      // real Muxi 2-wheel bicycle
  '/bike-assets/pedal.glb.gz',     // real Kuro seated pedaling animation
  '/city-packs/f31c3e62034d.pack', // LOOP-BUS-36.glb
  '/mounts/registry.json',
]
const PACK_PATH_RE = /\/(?:city-packs|city-tiles|studio-edition|donggu-cast|fauna|edition07|bike-assets|mounts)\/|\/visual-baseline\/arc\.glb$/
const SHELL_PATH_RE = /\/game\/|\/builds\/|\/projects\/|\/exports\/|\/plan07-faces\.json$|\/api\/plan07-faces$/

const activeSiteProtectedByProject = new Map()
const expectedUrlByPathPerProject = new Map()
const clientProjectMap = new Map()
const inFlightFetches = new Map()
let cachedExportDefaultProject = null

function sanitizeProjectId(raw) {
  if (typeof raw !== 'string') return null
  const v = raw.trim().toLowerCase()
  return PROJECT_ID_RE.test(v) ? v : null
}

function projectFromUrl(urlObj) {
  if (!urlObj) return null
  const q = sanitizeProjectId(urlObj.searchParams.get('project'))
  if (q) return q
  const m = urlObj.pathname.match(/\/projects\/([a-z0-9][a-z0-9_-]{1,40})\//i)
  if (m) return sanitizeProjectId(m[1])
  return null
}

function exportMetaUrl() {
  return new URL('./__kswe_export_default_project__.json', self.registration.scope).href
}

async function saveExportDefaultProject(projectId) {
  const safe = sanitizeProjectId(projectId)
  if (!safe) return
  cachedExportDefaultProject = safe
  try {
    const cache = await caches.open(CACHE_SHELL)
    await cache.put(
      exportMetaUrl(),
      new Response(JSON.stringify({ projectId: safe }), {
        headers: { 'Content-Type': 'application/json' },
      }),
    )
  } catch {
    // non-fatal
  }
}

async function readExportDefaultProject() {
  if (cachedExportDefaultProject) return cachedExportDefaultProject
  try {
    const cache = await caches.open(CACHE_SHELL)
    const metaResp = await cache.match(exportMetaUrl())
    if (metaResp && metaResp.ok) {
      const data = await metaResp.json()
      const safe = sanitizeProjectId(data?.projectId)
      if (safe) {
        cachedExportDefaultProject = safe
        return safe
      }
    }
    const htmlUrl = new URL(self.KSWE_RELEASE_PROJECT ? './game/game.html' : './game.html', self.registration.scope).href
    const htmlResp = (await cache.match(htmlUrl)) || (await cache.match(self.registration.scope))
    if (htmlResp && htmlResp.ok) {
      const html = await htmlResp.text()
      const m = html.match(/<meta\s+name="kswe-default-project"\s+content="([^"]+)"/i)
      const safe = m ? sanitizeProjectId(m[1]) : null
      if (safe) {
        cachedExportDefaultProject = safe
        return safe
      }
    }
  } catch {
    // non-fatal
  }
  return null
}

async function resolveProjectIdForEvent(event, url) {
  const fromReq = projectFromUrl(url)
  if (fromReq) return fromReq

  const cid = event.clientId || event.resultingClientId || ''
  if (cid) {
    const mapped = clientProjectMap.get(cid)
    if (mapped) return mapped
    try {
      const client = await self.clients.get(cid)
      if (client?.url) {
        const fromClient = projectFromUrl(new URL(client.url))
        if (fromClient) {
          clientProjectMap.set(cid, fromClient)
          return fromClient
        }
      }
    } catch {
      // ignore client lookup error
    }
  }

  if (event.request.referrer) {
    try {
      const fromRef = projectFromUrl(new URL(event.request.referrer))
      if (fromRef) return fromRef
    } catch {
      // ignore invalid referrer
    }
  }

  const fromExport = await readExportDefaultProject()
  if (fromExport) return fromExport

  return 'anfu-2036'
}

function isCoreProtected(pathname, projectId) {
  if (projectId !== 'anfu-2036') return false
  return CORE_PROTECTED_SUFFIXES.some((s) => pathname.endsWith(s))
}

function packCacheNameFor(projectId) {
  const safe = (sanitizeProjectId(projectId) || 'anfu-2036').replace(/[^a-z0-9_-]/g, '_')
  return `${CACHE_PACKS_BASE}::${safe}`
}

function getProtectedSet(projectId) {
  return activeSiteProtectedByProject.get(projectId || 'anfu-2036') ?? new Set()
}

function getExpectedUrlMap(projectId) {
  return expectedUrlByPathPerProject.get(projectId || 'anfu-2036') ?? null
}

async function fetchOnceAndCache(url, cache, cacheTag, pruneAfter, projectId, bypassBrowserCache = true) {
  const existing = await cache.match(url)
  if (existing) return existing
  const key = `${cacheTag}:${url}`
  let p = inFlightFetches.get(key)
  if (!p) {
    p = (async () => {
      try {
        const resp = await fetch(url, bypassBrowserCache ? { cache: 'no-cache' } : undefined)
        if (resp && resp.ok) {
          await cache.put(url, resp.clone())
          if (pruneAfter) await prunePackCache(projectId)
        }
        return resp
      } finally {
        inFlightFetches.delete(key)
      }
    })()
    inFlightFetches.set(key, p)
  }
  const res = await p
  return res ? res.clone() : res
}

self.addEventListener('install', (event) => {
  event.waitUntil(self.skipWaiting())
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      // Retire obsolete v3 caches on SW upgrade so old unhashed fixed-path assets (R1 arc.glb / Vinyl.pack)
      // can never shadow versioned v4 assets. Never touches localStorage or saves!
      const names = await caches.keys()
      for (const n of names) {
        if (LEGACY_CACHE_PREFIXES.some((p) => n === p || n.startsWith(p))) {
          await caches.delete(n)
        }
      }
      await self.clients.claim()
      const allClients = await self.clients.matchAll({ type: 'window', includeUncontrolled: false })
      for (const client of allClients) {
        client.postMessage({ type: 'SW_ACTIVATED', swGen: SW_GENERATION })
      }
    })(),
  )
})

async function pruneShellCache(keepUrls = []) {
  const cache = await caches.open(CACHE_SHELL)
  const keys = await cache.keys()
  const keepSet = new Set()
  keepSet.add(exportMetaUrl())
  for (const u of keepUrls || []) {
    try {
      keepSet.add(new URL(u, self.registration.scope).href)
    } catch {
      // ignore invalid url
    }
  }
  // Always evict superseded /builds/<old>/bundle.json when an active bundle.json is present in keepSet
  const activeBundleUrls = new Set([...keepSet].filter((href) => new URL(href).pathname.endsWith('/bundle.json')))
  if (activeBundleUrls.size > 0) {
    for (const req of keys) {
      const p = new URL(req.url).pathname
      if (p.endsWith('/bundle.json') && !activeBundleUrls.has(req.url)) {
        await cache.delete(req)
      }
    }
  }
  const afterBundleKeys = await cache.keys()
  if (afterBundleKeys.length <= MAX_SHELL_ENTRIES) return
  let excess = afterBundleKeys.length - MAX_SHELL_ENTRIES
  for (const req of afterBundleKeys) {
    if (excess <= 0) break
    if (keepSet.has(req.url)) continue
    const p = new URL(req.url).pathname
    if (CORE_PROTECTED_SUFFIXES.some((s) => p.endsWith(s))) continue
    await cache.delete(req)
    excess--
  }
}

async function prunePackCache(projectId = 'anfu-2036') {
  const cache = await caches.open(packCacheNameFor(projectId))
  const keys = await cache.keys()
  if (keys.length <= MAX_PACK_ENTRIES) return
  let excess = keys.length - MAX_PACK_ENTRIES
  const protectedSet = getProtectedSet(projectId)
  for (const req of keys) {
    if (excess <= 0) break
    const p = new URL(req.url).pathname
    if (isCoreProtected(p, projectId) || protectedSet.has(p)) continue
    await cache.delete(req)
    excess--
  }
}

/**
 * Reconciles cached assets for ONE project against its active ContentBundle's versioned URLs:
 * - Matching `?v=<sha12>` entries stay cached (zero redundant downloads on rollback/unchanged assets).
 * - Stale or unversioned entries for the SAME pathname with a DIFFERENT `?v=` are evicted immediately!
 * - Other projects and player saves are NEVER touched.
 */
async function syncProjectVersion(rawProjectId, assetUrls, isExportMode = false, contentVersion = '') {
  const projectId = sanitizeProjectId(rawProjectId) || 'anfu-2036'
  if (isExportMode) {
    await saveExportDefaultProject(projectId)
  }
  const expectedByPath = new Map()
  for (const u of assetUrls || []) {
    try {
      const abs = new URL(u, self.registration.scope)
      expectedByPath.set(abs.pathname, abs.href)
    } catch {
      // ignore invalid url
    }
  }
  expectedUrlByPathPerProject.set(projectId, expectedByPath)

  let evicted = 0
  const reconcileCache = async (cacheName) => {
    const cache = await caches.open(cacheName)
    const keys = await cache.keys()
    for (const req of keys) {
      const u = new URL(req.url)
      const wantHref = expectedByPath.get(u.pathname)
      if (wantHref && req.url !== wantHref) {
        await cache.delete(req)
        evicted++
      }
    }
  }

  await reconcileCache(packCacheNameFor(projectId))
  if (projectId === 'anfu-2036') {
    await reconcileCache(CACHE_SHELL)
  }
  return { ok: true, swGen: SW_GENERATION, projectId, contentVersion: contentVersion || '', evicted }
}

async function networkFirst(request, cacheName) {
  const cache = await caches.open(cacheName)
  try {
    // Revalidate with server ETag/If-None-Match (304 if unchanged, 200 on same-origin upgrade!)
    const resp = await fetch(request, { cache: 'no-cache' })
    if (resp && resp.ok) {
      await cache.put(request, resp.clone()).catch(() => {})
    }
    return resp
  } catch {
    const exact = await cache.match(request)
    if (exact) return exact
    if (request.mode === 'navigate') {
      const navFallback = await cache.match(request, { ignoreSearch: true })
      if (navFallback) return navFallback
    }
    return new Response('Offline: resource not cached', { status: 503, statusText: 'Offline' })
  }
}

async function cachePack(request, pathname, projectId) {
  const isCore = isCoreProtected(pathname, projectId)
  const cacheName = isCore ? CACHE_SHELL : packCacheNameFor(projectId)
  const cache = await caches.open(cacheName)
  const expectedMap = getExpectedUrlMap(projectId)
  const expectedHref = expectedMap?.get(pathname)

  // If the client requested an exact versioned URL matching the active build (or an immutable unmapped pack),
  // exact-URL cache hit is guaranteed fresh and works offline!
  const cached = (await cache.match(request)) || (await cache.match(request.url))
  const staleForActiveBuild = Boolean(expectedHref && request.url !== expectedHref)
  if (cached && !staleForActiveBuild) return cached

  try {
    const resp = await fetchOnceAndCache(request.url, cache, cacheName, !isCore, projectId, true)
    if (resp && resp.ok) return resp
    if (cached) return cached
    return resp
  } catch {
    if (cached && !staleForActiveBuild) return cached
    return new Response('Offline: chunk not cached', { status: 503, statusText: 'Offline' })
  }
}

async function verifyCachedShellResponse(cached, pathname, projectId, contentVersion) {
  if (!cached || !cached.ok || cached.status !== 200) return false
  try {
    const clone = cached.clone()
    if (pathname.endsWith('bundle.json')) {
      const data = await clone.json()
      if (!data || typeof data !== 'object') return false
      if (data.projectId && data.projectId !== projectId) return false
      if (contentVersion && data.contentVersion && data.contentVersion !== contentVersion) return false
      return Array.isArray(data.sites) && data.sites.length > 0
    }
    if (pathname.endsWith('manifest.json')) {
      const data = await clone.json()
      if (!data || typeof data !== 'object') return false
      if (data.projectId && data.projectId !== projectId) return false
      const mv = data.activeContentVersion || data.contentVersion || ''
      if (contentVersion && mv && mv !== contentVersion) return false
      return true
    }
    if (pathname.endsWith('plan07-faces.json')) {
      const data = await clone.json()
      return Boolean(data && typeof data === 'object')
    }
    const buf = await clone.arrayBuffer()
    return buf.byteLength > 0
  } catch {
    return false
  }
}

async function warmCacheEntries(shellUrls, packUrls, activeSiteUrls, rawProjectId = 'anfu-2036', isExportMode = false, contentVersion = '') {
  const projectId = sanitizeProjectId(rawProjectId) || 'anfu-2036'
  if (isExportMode) {
    await saveExportDefaultProject(projectId)
  }
  const shellCache = await caches.open(CACHE_SHELL)
  const packCacheName = packCacheNameFor(projectId)
  const packCache = await caches.open(packCacheName)
  if (Array.isArray(activeSiteUrls)) {
    activeSiteProtectedByProject.set(
      projectId,
      new Set(activeSiteUrls.map((u) => new URL(u, self.registration.scope).pathname)),
    )
  }
  let shellCount = 0
  let packCount = 0
  let cachedFallbackCount = 0
  let onlineRefreshed = true
  const missingUrls = []

  for (const u of shellUrls || []) {
    try {
      const absUrl = new URL(u, self.registration.scope).href
      const pathname = new URL(absUrl).pathname
      // Always attempt revalidation for mutable manifest.json / bundle.json / game.html during warm;
      // on genuine offline reopen (network unreachable), verify exact CacheStorage copy (200 + project/version match)!
      const isMutableShell =
        pathname.endsWith('.html') ||
        pathname.endsWith('/') ||
        pathname.endsWith('manifest.json') ||
        pathname.endsWith('bundle.json') ||
        pathname.endsWith('plan07-faces.json')
      if (!isMutableShell) {
        const existing = await shellCache.match(absUrl)
        if (existing && existing.ok) {
          shellCount++
          continue
        }
      }
      try {
        const resp = await fetch(absUrl, { cache: 'no-cache' })
        if (resp && resp.ok) {
          await shellCache.put(absUrl, resp.clone())
          shellCount++
          continue
        }
      } catch {
        // Offline or unreachable origin — fall through to strict CacheStorage verification
      }
      onlineRefreshed = false
      const cached =
        (await shellCache.match(absUrl)) ||
        (pathname.endsWith('.html') ? await shellCache.match(absUrl, { ignoreSearch: true }) : null)
      const validCached = await verifyCachedShellResponse(cached, pathname, projectId, contentVersion)
      if (validCached) {
        shellCount++
        cachedFallbackCount++
      } else {
        missingUrls.push(absUrl)
      }
    } catch {
      onlineRefreshed = false
      missingUrls.push(u)
    }
  }

  for (const u of packUrls || []) {
    try {
      const absUrl = new URL(u, self.registration.scope).href
      const pathname = new URL(absUrl).pathname
      const isCore = isCoreProtected(pathname, projectId)
      const target = isCore ? shellCache : packCache
      const targetName = isCore ? CACHE_SHELL : packCacheName
      const existing = await target.match(absUrl)
      if (existing && existing.ok) {
        packCount++
        continue
      }
      const resp = await fetchOnceAndCache(absUrl, target, targetName, !isCore, projectId, true)
      if (resp && resp.ok) {
        packCount++
      } else {
        onlineRefreshed = false
        missingUrls.push(absUrl)
      }
    } catch {
      onlineRefreshed = false
      missingUrls.push(u)
    }
  }
  await pruneShellCache(shellUrls)
  await prunePackCache(projectId)
  return {
    ok: missingUrls.length === 0,
    offlineReady: missingUrls.length === 0,
    onlineRefreshed: missingUrls.length === 0 && onlineRefreshed,
    cachedFallbackCount,
    swGen: SW_GENERATION,
    projectId,
    contentVersion: contentVersion || '',
    shellCount,
    packCount,
    missingUrls,
  }
}

self.addEventListener('message', (event) => {
  const data = event.data
  if (!data) return
  if (data.type === 'SYNC_PROJECT_VERSION') {
    const projectId = sanitizeProjectId(data.projectId) || 'anfu-2036'
    if (event.source && 'id' in event.source && event.source.id) {
      clientProjectMap.set(event.source.id, projectId)
    }
    event.waitUntil(
      syncProjectVersion(projectId, data.assetUrls, Boolean(data.isExportMode), data.contentVersion || '').then((result) => {
        event.source?.postMessage({ type: 'SYNC_PROJECT_VERSION_DONE', seq: data.seq ?? 0, ...result })
      }),
    )
    return
  }
  if (data.type !== 'WARM_FIRST_VISIT') return
  const projectId = sanitizeProjectId(data.projectId) || 'anfu-2036'
  if (event.source && 'id' in event.source && event.source.id) {
    clientProjectMap.set(event.source.id, projectId)
  }
  event.waitUntil(
    warmCacheEntries(
      data.shellUrls,
      data.packUrls,
      data.activeSiteUrls,
      projectId,
      Boolean(data.isExportMode),
      data.contentVersion || '',
    ).then((result) => {
      event.source?.postMessage({ type: 'WARM_DONE', seq: data.seq ?? 0, ...result })
    }),
  )
})

self.addEventListener('fetch', (event) => {
  const req = event.request
  if (req.method !== 'GET') return
  const url = new URL(req.url)
  if (url.origin !== self.location.origin) return
  if (url.pathname.startsWith('/studio/') || url.pathname.startsWith('/play/')) return

  if (self.KSWE_RELEASE_PROJECT && req.mode === 'navigate') {
    const root = new URL(self.registration.scope)
    if (url.pathname === root.pathname || url.pathname === root.pathname + 'index.html') {
      event.respondWith(fetch(req).catch(() => {
        const entry = new URL('game/game.html', root)
        entry.search = url.search
        entry.searchParams.set('project', self.KSWE_RELEASE_PROJECT)
        return Response.redirect(entry.href, 302)
      }))
      return
    }
  }

  if (PACK_PATH_RE.test(url.pathname)) {
    event.respondWith(
      resolveProjectIdForEvent(event, url).then((projectId) => cachePack(req, url.pathname, projectId)),
    )
    return
  }

  // Only the district actor requested by the current schedule. Fingerprinted
  // motion payloads never change in place. An offline miss uses the base pack.
  if (/\/game\/assets\/[A-Za-z]+-[\w-]+\.bin$/.test(url.pathname)) {
    event.respondWith(caches.open(CACHE_SHELL).then(async cache =>
      (await cache.match(req)) || networkFirst(req,CACHE_SHELL)))
    return
  }

  if (SHELL_PATH_RE.test(url.pathname)) {
    event.respondWith(networkFirst(req, CACHE_SHELL))
  }
})
