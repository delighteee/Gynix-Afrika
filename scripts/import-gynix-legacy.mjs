import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { spawnSync } from 'node:child_process'
import { setTimeout as delay } from 'node:timers/promises'
import { Window } from 'happy-dom'
import sharp from 'sharp'

const origin = 'https://gynixafrika.com'
const cdn = 'https://cdn.cmsfly.com/'
const directory = path.resolve('.data/legacy')
const originals = path.join(directory, 'original-images')
const input = path.join(directory, 'source')
const collections = { blog: 'article', Project: 'story', Interview: 'interview' }
const options = new Set(process.argv.slice(2))
const limit = Number([...options].find((arg) => arg.startsWith('--limit='))?.split('=')[1] ?? Infinity)
const report = { entries: [], missingPages: [], failedImages: [], skipped: [] }
const window = new Window({
  settings: {
    disableJavaScriptEvaluation: true,
    disableJavaScriptFileLoading: true,
    disableCSSFileLoading: true,
    disableIframePageLoading: true,
  },
})
const parse = (html) => new window.DOMParser().parseFromString(html, 'text/html')

class HtmlDocument {
  constructor(html) {
    this.window = { document: parse(html) }
  }
}

function get(url, output) {
  const temporary = `${output}.tmp`
  const result = spawnSync('curl', ['--fail', '--silent', '--show-error', '--location', '--proto', '=https',
    '--max-time', '50', '--max-filesize', '8388608', '--output', temporary, url], { encoding: 'utf8' })
  if (result.status !== 0) {
    rmSync(temporary, { force: true })
    throw new Error(result.stderr.trim() || `Download failed for ${url}`)
  }
  renameSync(temporary, output)
}

function cleanText(text) {
  return (text ?? '').replace(/\s+/g, ' ').trim()
}

function assetUrl(source) {
  if (typeof source !== 'string' || !source.trim()) return null
  try {
    const url = new URL(source.trim(), cdn)
    if (url.protocol !== 'https:') return null
    return url.href
  } catch {
    return null
  }
}

function cleanBody(body, pageURL) {
  for (const node of [...body.querySelectorAll('script, style, iframe, object, embed, form, video, audio')]) node.remove()
  for (const node of [...body.querySelectorAll('*')]) {
    const href = node.getAttribute('href')
    const src = node.getAttribute('src') || node.getAttribute('data-src')
    const alt = node.getAttribute('alt')
    const start = node.getAttribute('start')
    const alignment = node.style?.textAlign
    for (const name of node.getAttributeNames()) node.removeAttribute(name)
    if (node.tagName === 'IMG' && src) {
      node.setAttribute('src', src)
      if (alt) node.setAttribute('alt', alt)
    }
    if (node.tagName === 'A' && href) {
      try {
        const url = new URL(href, pageURL)
        if (['https:', 'http:', 'mailto:', 'tel:'].includes(url.protocol)) {
          node.setAttribute('href', url.origin === origin ? url.pathname + url.search + url.hash : url.href)
        }
      } catch {
        // The label is preserved if its original destination is malformed.
      }
    }
    if (node.tagName === 'OL' && start) node.setAttribute('start', start)
    if (['center', 'right', 'justify'].includes(alignment)) node.style.textAlign = alignment
  }
}

function splitEntry(pageURL, type, html) {
  const source = parse(html)
  const hydration = JSON.parse(source.querySelector('#__NEXT_DATA__')?.textContent ?? 'null')
  const queries = hydration?.props?.pageProps?.dehydratedState?.queries ?? []
  const legacy = queries.find((query) =>
    ['getPostBySlug', 'getCollectionItemByItemSlug'].includes(query.queryKey[0]))?.state.data?.data
  if (legacy?.status !== 'PUBLISHED' || legacy?.visibilityType !== 'PUBLIC') {
    throw new Error('No public, published CMS record in the page.')
  }
  const pathname = new URL(pageURL).pathname
  const sections = [...source.querySelectorAll('section.dorik-section')].filter((node) => !node.className.includes('symbol--'))
  const titleNode = sections.flatMap((section) => [...section.querySelectorAll('h1,h2')])
    .find((node) => cleanText(node.textContent) && !node.closest('.dorik-text'))
  const title = cleanText(titleNode?.textContent) || legacy.title || legacy.name
  const titleSection = titleNode?.closest('section')
  if (!title || !titleSection) throw new Error('No visible article title.')
  const start = sections.indexOf(titleSection)
  const headerNodes = [...titleSection.querySelectorAll('.dorik-text, [class*="dorik-iconText-"][class$="-wrapper "], h6')]
  const credit = headerNodes.find((node) => /^(?:written\s*\/\s*edited\s*by\s*:|written by\s*:|by\s+)/i.test(cleanText(node.textContent)))
  const writtenBy = cleanText(credit?.textContent).replace(/^(?:written\s*\/\s*edited\s*by\s*:|written by\s*:|by\s+)/i, '').trim()
  const byline = writtenBy || legacy.Writtenby || (type === 'interview' ? legacy.Author : '') || legacy.author?.name || undefined
  const dateLabel = headerNodes.find((node) => /^Published\s*:|^\d{1,2}\s+[A-Za-z]+,?\s+\d{4}$/i.test(cleanText(node.textContent)))
  const dateText = cleanText(dateLabel?.textContent).replace(/^Published\s*:\s*/i, '')
  const date = legacy.publishedAt || (/\b\d{4}\b/.test(dateText) ? `${dateText} UTC` : null)
  const publishedAt = date && Number.isFinite(Date.parse(date)) ? new Date(date).toISOString() : undefined

  const cssImages = sections.slice(0, start).flatMap((section) => [...section.querySelectorAll('img')])
  const titleImages = [...titleSection.querySelectorAll('img')]
  const cover = cssImages[0] ?? (type === 'article' ? titleImages[0] : null)
  const banner = assetUrl(cover?.getAttribute('src') || legacy.bannerImage || legacy.Image1 || legacy.Image5 || legacy.image)
  const thumbnail = assetUrl(legacy.thumbnailImage || (type === 'story' ? legacy.image : null))
  const assets = new Map()
  function addImage(url, alt) {
    if (url && (!assets.has(url) || alt)) assets.set(url, cleanText(alt) || title)
  }
  addImage(banner, cover?.getAttribute('alt'))
  addImage(thumbnail)
  for (const key of ['bannerImage', 'thumbnailImage', 'image', 'Image1', 'Image2', 'Image3', 'Image4', 'Image5']) {
    addImage(assetUrl(legacy[key]))
  }

  const body = source.createElement('div')
  for (const section of sections.slice(type === 'article' ? start + 1 : start)) {
    if ([...section.querySelectorAll('h2,h3,h4')].some((heading) =>
      !heading.closest('.dorik-text') && /^(other articles|more interviews|other projects|related (posts|articles))$/i.test(cleanText(heading.textContent)))) break
    for (const element of section.querySelectorAll('.dorik-text,h1,h2,h3,h4,h5,h6,img,hr')) {
      if (element === titleNode || element === cover || element === dateLabel || element === credit) continue
      if (element.parentElement?.closest('.dorik-text')) continue
      if (element.tagName === 'H6' && cleanText(element.textContent) === byline) continue
      if (element.matches('.dorik-text')) {
        if (cleanText(element.textContent) || element.querySelector('img')) {
          for (const child of [...element.childNodes]) body.appendChild(child.cloneNode(true))
        }
      } else if (element.matches('img,hr') || cleanText(element.textContent)) body.appendChild(element.cloneNode(true))
    }
  }
  cleanBody(body, pageURL)
  for (const image of body.querySelectorAll('img')) {
    const original = assetUrl(image.getAttribute('src'))
    if (!original) throw new Error('An inline image does not have a usable original URL.')
    image.setAttribute('src', original)
    addImage(original, image.getAttribute('alt'))
  }

  const visibleText = cleanText(body.textContent)
  if (!visibleText) throw new Error('No original article body.')
  const seoTitle = cleanText(source.querySelector('meta[property="og:title"]')?.getAttribute('content')) || undefined
  const seoDescription = cleanText(source.querySelector('meta[name="description"]')?.getAttribute('content')) || undefined
  const excerpt = legacy.excerpt || legacy.Except || legacy.description || cleanText(body.querySelector('p')?.textContent).slice(0, 350) || title
  const slug = pathname.split('/').at(-1).toLowerCase()
  if (!/^[a-z\d]+(?:-[a-z\d]+)*$/.test(slug)) throw new Error('Legacy slug needs an explicit mapping.')
  return {
    pathname, slug, type, title, byline, publishedAt, excerpt, seoTitle, seoDescription,
    banner, thumbnail, assets: [...assets], richHTML: body.innerHTML, visibleText,
    categoryNames: (legacy.categories ?? []).map(({ name }) => name),
  }
}

function getPages() {
  const pages = []
  for (const [collection, type] of Object.entries(collections)) {
    const file = path.join(input, `${collection}_sitemap.xml`)
    for (const [, rawURL] of readFileSync(file, 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)) {
      const url = new URL(rawURL)
      if (url.origin !== origin || !url.pathname.startsWith(`/${collection}/`)) continue
      const sourceFile = path.join(input, url.pathname.slice(1).replaceAll('/', '_'))
      pages.push({ type, url, sourceFile })
    }
  }
  return pages
}

function saveReport() {
  writeFileSync(path.join(directory, 'migration-report.json'), JSON.stringify(report, null, 2) + '\n')
}

async function cacheMedia(entries) {
  const files = new Map()
  const assets = new Map(entries.flatMap(({ assets }) => assets))
  for (const [url, alt] of assets) {
    const source = new URL(url)
    if (!['cdn.cmsfly.com', 'cdn.dorik.com', 'gynixafrika.com'].includes(source.hostname)) {
      report.failedImages.push({ url, error: 'External image host needs source verification.' })
      continue
    }
    const digest = createHash('sha256').update(url).digest('hex').slice(0, 12)
    const rawFile = path.join(originals, digest)
    try {
      if (!existsSync(rawFile)) {
        try {
          get(url, rawFile)
        } finally {
          await delay(950)
        }
      }
      const meta = await sharp(rawFile).metadata()
      const formats = { jpeg: ['jpg', 'image/jpeg'], png: ['png', 'image/png'], webp: ['webp', 'image/webp'], heif: ['avif', 'image/avif'] }
      const format = formats[meta.format]
      if (!format || (meta.format === 'heif' && meta.compression !== 'av1')) throw new Error('Image format is outside the current media upload rules.')
      const [extension, mime] = format
      const basename = path.basename(source.pathname, path.extname(source.pathname)).replace(/[^a-z\d-]+/gi, '-').slice(0, 85)
      files.set(url, { filename: `legacy-${digest}-${basename}.${extension}`, mime, alt, rawFile })
    } catch (error) {
      report.failedImages.push({ url, error: error.message })
    }
  }
  return files
}

async function applyEntries(entries, files) {
  if (process.env.DATABASE_URL || process.env.S3_BUCKET) throw new Error('This migration applies to local SQLite and local media only.')
  const { getPayload } = await import('payload')
  const { convertHTMLToLexical, editorConfigFactory } = await import('@payloadcms/richtext-lexical')
  const config = (await import('../src/payload.config.ts')).default
  const cms = await getPayload({ config })
  try {
    const editor = await editorConfigFactory.default({ config: cms.config })
    const mediaDocuments = new Map()
    const findMedia = async ({ filename, mime, alt, rawFile }) => {
      if (mediaDocuments.has(filename)) return mediaDocuments.get(filename)
      const { docs: [existing] } = await cms.find({ collection: 'media', where: { filename: { equals: filename } }, limit: 1, depth: 0 })
      const data = readFileSync(rawFile)
      const media = existing ?? await cms.create({
        collection: 'media', data: { alt }, file: { name: filename, mimetype: mime, data, size: data.length },
      })
      mediaDocuments.set(filename, media.id)
      return media.id
    }

    let applied = 0
    for (const entry of entries) {
      if (applied >= limit) break
      const { pathname, richHTML, visibleText, assets, banner, thumbnail, categoryNames, ...fields } = entry
      const existing = await cms.find({
        collection: 'posts', draft: true, limit: 1, depth: 0,
        where: { or: [{ legacyPath: { equals: pathname } }, { slug: { equals: fields.slug } }] },
      })
      if (existing.docs.length) {
        const post = existing.docs[0]
        if (post.legacyPath === pathname) {
          report.entries.find((item) => item.sourcePath === pathname).importedId = post.id
          if (categoryNames.length && !post.sourceCategory && post._status === 'published') {
            await cms.update({ collection: 'posts', id: post.id, data: { sourceCategory: categoryNames[0] } })
            await delay(120)
          }
        } else {
          report.skipped.push({ path: pathname, reason: 'Slug belongs to an existing post' })
        }
        continue
      }
      const unavailable = assets.filter(([url]) => !files.has(url))
      if (unavailable.length) {
        report.skipped.push({ path: pathname, reason: 'An original image is unavailable', images: unavailable.map(([url]) => url) })
        continue
      }

      const media = new Map()
      for (const [url] of assets) media.set(url, await findMedia(files.get(url)))
      const document = parse(richHTML)
      const inline = [...document.querySelectorAll('img')]
      for (const image of inline) {
        image.setAttribute('data-lexical-upload-id', String(media.get(image.getAttribute('src'))))
        image.setAttribute('data-lexical-upload-relation-to', 'media')
      }
      const body = convertHTMLToLexical({ editorConfig: editor, html: document.body.innerHTML, JSDOM: HtmlDocument })
      let uploaded = 0
      function readNode(node) {
        if (node.type === 'upload') {
          uploaded++
          node.value = Number(node.value)
          return ''
        }
        if (node.text !== undefined) return node.text
        return node.children?.map(readNode).join('') ?? ''
      }
      const stored = readNode(body.root)
      if (uploaded !== inline.length || stored.replace(/\s/g, '') !== visibleText.replace(/\s/g, '')) {
        report.skipped.push({ path: pathname, reason: 'Rich-text conversion did not preserve all visible text or images', before: visibleText.length, after: stored.length, inlineImages: inline.length, uploaded })
        continue
      }
      const { id } = await cms.create({
        collection: 'posts',
        data: {
          ...fields, legacyPath: pathname, sourceCategory: categoryNames[0],
          cover: media.get(banner), thumbnail: media.get(thumbnail), body, _status: 'published',
        },
      })
      applied++
      const record = report.entries.find((item) => item.sourcePath === pathname)
      record.importedId = id
      console.log(`Imported ${pathname}`)
      saveReport()
      await delay(400)
    }

    // Payload can re-encode WebP uploads. Keep the exact CDN bytes in local storage.
    for (const { filename, rawFile } of files.values()) {
      const { docs: [media] } = await cms.find({
        collection: 'media', where: { filename: { equals: filename } }, limit: 1, depth: 0,
      })
      if (!media) continue
      const target = path.resolve('.data/media', filename)
      const original = readFileSync(rawFile)
      if (!existsSync(target) || !readFileSync(target).equals(original)) {
        const temporary = `${target}.original`
        writeFileSync(temporary, original)
        renameSync(temporary, target)
      }
      if (media.filesize !== original.length) {
        await cms.update({ collection: 'media', id: media.id, data: { filesize: original.length } })
        await delay(120)
      }
    }
  } finally {
    await cms.destroy()
  }
}

async function main() {
  mkdirSync(input, { recursive: true })
  mkdirSync(originals, { recursive: true })
  if (options.has('--capture')) {
    for (const name of Object.keys(collections)) {
      const file = path.join(input, `${name}_sitemap.xml`)
      if (!existsSync(file)) {
        get(`${origin}/${name}/sitemap.xml`, file)
        await delay(1250)
      }
    }
  }
  const pages = getPages()
  const entries = []
  for (const { type, url, sourceFile } of pages) {
    try {
      let entry
      try {
        entry = splitEntry(url.href, type, readFileSync(sourceFile, 'utf8'))
      } catch (error) {
        if (!options.has('--capture')) throw error
        try {
          get(url.href, sourceFile)
          entry = splitEntry(url.href, type, readFileSync(sourceFile, 'utf8'))
        } finally {
          await delay(1250)
        }
      }
      entries.push(entry)
    } catch (error) {
      if (error.code !== 'ENOENT' || !options.has('--partial')) report.missingPages.push({ url: url.href, error: error.message })
    }
  }
  for (const { richHTML, visibleText, assets, pathname, ...content } of entries) {
    report.entries.push({ ...content, sourcePath: pathname, originalImages: assets.map(([url]) => url) })
  }
  const files = options.has('--inventory') ? new Map() : await cacheMedia(Number.isFinite(limit) ? entries.slice(0, limit) : entries)
  report.sourceEntries = pages.length
  report.downloadedImageCount = files.size
  saveReport()
  if (options.has('--apply')) await applyEntries(Number.isFinite(limit) ? entries.slice(0, limit) : entries, files)
  saveReport()
  console.log(`Read ${entries.length}/${pages.length} public records. Cached ${files.size} original images. ${report.missingPages.length} page and ${report.failedImages.length} image issues.`)
}

try {
  await main()
} finally {
  await window.close()
}
