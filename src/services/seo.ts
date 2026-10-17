/**
 * Serviço de Otimização para Motores de Busca (SEO) & Metadados Dinâmicos
 * Atualiza etiquetas meta, Open Graph, Twitter Cards, canonical URL e Schema.org Breadcrumbs
 */

export interface RouteSeoMeta {
  title: string
  description?: string
  keywords?: string
  canonicalPath?: string
  ogTitle?: string
  ogDescription?: string
}

const BASE_URL = 'https://www.projetoentrenos.pt'
const DEFAULT_IMAGE = `${BASE_URL}/og-image.jpg`
const DEFAULT_IMAGE_ALT = 'EntreNós — Voluntariado Intergeracional em Sermonde · Diocese do Porto'

function getOrCreateMeta(attrName: 'name' | 'property', attrValue: string): HTMLMetaElement {
  let element = document.querySelector<HTMLMetaElement>(`meta[${attrName}="${attrValue}"]`)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attrName, attrValue)
    document.head.appendChild(element)
  }
  return element
}

function getOrCreateCanonical(): HTMLLinkElement {
  let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (!link) {
    link = document.createElement('link')
    link.setAttribute('rel', 'canonical')
    document.head.appendChild(link)
  }
  return link
}

function updateBreadcrumbSchema(title: string, canonicalUrl: string) {
  const schemaId = 'dynamic-breadcrumb-schema'
  let scriptEl = document.getElementById(schemaId) as HTMLScriptElement | null

  if (canonicalUrl === `${BASE_URL}/`) {
    if (scriptEl) scriptEl.remove()
    return
  }

  if (!scriptEl) {
    scriptEl = document.createElement('script')
    scriptEl.id = schemaId
    scriptEl.type = 'application/ld+json'
    document.head.appendChild(scriptEl)
  }

  const breadcrumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Início',
        item: BASE_URL
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: title.split('|')[0].trim(),
        item: canonicalUrl
      }
    ]
  }

  scriptEl.textContent = JSON.stringify(breadcrumbs)
}

export function updatePageSeo(meta: RouteSeoMeta, path: string) {
  if (typeof document === 'undefined') return

  // 1. Title
  document.title = meta.title

  // 2. Canonical URL
  const canonicalUrl = `${BASE_URL}${path === '/' ? '/' : path.replace(/\/$/, '')}`
  const canonicalEl = getOrCreateCanonical()
  canonicalEl.setAttribute('href', canonicalUrl)

  // 3. Description
  if (meta.description) {
    getOrCreateMeta('name', 'description').setAttribute('content', meta.description)
  }

  // 4. Keywords
  if (meta.keywords) {
    getOrCreateMeta('name', 'keywords').setAttribute('content', meta.keywords)
  }

  // 5. Open Graph
  getOrCreateMeta('property', 'og:type').setAttribute('content', 'website')
  getOrCreateMeta('property', 'og:site_name').setAttribute('content', 'EntreNós')
  getOrCreateMeta('property', 'og:locale').setAttribute('content', 'pt_PT')
  getOrCreateMeta('property', 'og:title').setAttribute('content', meta.ogTitle || meta.title)
  if (meta.description) {
    getOrCreateMeta('property', 'og:description').setAttribute(
      'content',
      meta.ogDescription || meta.description
    )
  }
  getOrCreateMeta('property', 'og:url').setAttribute('content', canonicalUrl)
  getOrCreateMeta('property', 'og:image').setAttribute('content', DEFAULT_IMAGE)
  getOrCreateMeta('property', 'og:image:secure_url').setAttribute('content', DEFAULT_IMAGE)
  getOrCreateMeta('property', 'og:image:type').setAttribute('content', 'image/jpeg')
  getOrCreateMeta('property', 'og:image:width').setAttribute('content', '1200')
  getOrCreateMeta('property', 'og:image:height').setAttribute('content', '630')
  getOrCreateMeta('property', 'og:image:alt').setAttribute('content', DEFAULT_IMAGE_ALT)

  // 6. Twitter Card
  getOrCreateMeta('name', 'twitter:card').setAttribute('content', 'summary_large_image')
  getOrCreateMeta('name', 'twitter:title').setAttribute('content', meta.ogTitle || meta.title)
  if (meta.description) {
    getOrCreateMeta('name', 'twitter:description').setAttribute(
      'content',
      meta.ogDescription || meta.description
    )
  }
  getOrCreateMeta('name', 'twitter:image').setAttribute('content', DEFAULT_IMAGE)
  getOrCreateMeta('name', 'twitter:image:alt').setAttribute('content', DEFAULT_IMAGE_ALT)

  // 7. Schema.org Breadcrumbs
  updateBreadcrumbSchema(meta.title, canonicalUrl)
}
