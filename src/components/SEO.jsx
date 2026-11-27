import { useEffect } from 'react'

/**
 * Reusable SEO component for Thinktivity Media
 * Dynamically manages document head metadata, Open Graph, Twitter Cards,
 * canonical URLs, robots directives, and JSON-LD structured data.
 */
export default function SEO({
  title,
  description,
  canonicalPath = '',
  ogType = 'website',
  ogImage = '/images/hero-creator-review.jpg',
  noindex = false,
  structuredData = null,
  breadcrumbs = null
}) {
  const siteName = 'Thinktivity Media'
  const defaultTitle = 'Thinktivity Media | Influencer Marketing Agency'
  const fullTitle = title ? `${title}` : defaultTitle

  // Configurable base URL: reads VITE_SITE_URL or falls back to production domain placeholder
  // Never emits localhost as canonical URL
  const configuredSiteUrl = (import.meta.env?.VITE_SITE_URL || '').replace(/\/+$/, '')
  const isLocal = typeof window !== 'undefined' && (
    window.location.hostname === 'localhost' ||
    window.location.hostname === '127.0.0.1'
  )
  
  // Only build absolute canonical URL if a valid production site URL is set or not localhost
  const currentOrigin = configuredSiteUrl || (!isLocal && typeof window !== 'undefined' ? window.location.origin : '')
  const canonicalUrl = currentOrigin ? `${currentOrigin}${canonicalPath}` : ''
  const absoluteImageUrl = currentOrigin && ogImage.startsWith('/') ? `${currentOrigin}${ogImage}` : ogImage

  useEffect(() => {
    // 1. Title
    document.title = fullTitle

    // Helper to update or create a meta tag
    const setMeta = (attrName, attrValue, content) => {
      if (!content) return
      let element = document.querySelector(`meta[${attrName}="${attrValue}"]`)
      if (!element) {
        element = document.createElement('meta')
        element.setAttribute(attrName, attrValue)
        document.head.appendChild(element)
      }
      element.setAttribute('content', content)
    }

    // 2. Standard Meta Tags
    if (description) {
      setMeta('name', 'description', description)
    }

    // 3. Robots
    const robotsContent = noindex ? 'noindex, nofollow' : 'index, follow'
    setMeta('name', 'robots', robotsContent)

    // 4. Open Graph Tags
    setMeta('property', 'og:site_name', siteName)
    setMeta('property', 'og:title', fullTitle)
    if (description) setMeta('property', 'og:description', description)
    setMeta('property', 'og:type', ogType)
    if (canonicalUrl) setMeta('property', 'og:url', canonicalUrl)
    if (absoluteImageUrl) setMeta('property', 'og:image', absoluteImageUrl)

    // 5. Twitter Card Tags
    setMeta('name', 'twitter:card', 'summary_large_image')
    setMeta('name', 'twitter:title', fullTitle)
    if (description) setMeta('name', 'twitter:description', description)
    if (absoluteImageUrl) setMeta('name', 'twitter:image', absoluteImageUrl)

    // 6. Canonical Link (Only if canonicalUrl is resolved)
    let canonicalLink = document.querySelector('link[rel="canonical"]')
    if (canonicalUrl) {
      if (!canonicalLink) {
        canonicalLink = document.createElement('link')
        canonicalLink.setAttribute('rel', 'canonical')
        document.head.appendChild(canonicalLink)
      }
      canonicalLink.setAttribute('href', canonicalUrl)
    } else if (canonicalLink) {
      canonicalLink.remove()
    }

    // 7. Structured Data (JSON-LD)
    const scriptId = 'thinktivity-seo-schema'
    let scriptElement = document.getElementById(scriptId)
    if (!scriptElement) {
      scriptElement = document.createElement('script')
      scriptElement.id = scriptId
      scriptElement.type = 'application/ld+json'
      document.head.appendChild(scriptElement)
    }

    // Base Organization Schema
    const organizationSchema = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: siteName,
      tagline: 'Strategy • Creativity • Impact',
      description: 'Influencer marketing agency connecting brands with creators for strategic campaigns.',
      email: 'thinktivitymedia01@gmail.com',
      sameAs: [
        'https://www.instagram.com/thinktivity.media/'
      ],
      knowsAbout: [
        'Influencer Marketing',
        'Creator Collaborations',
        'User-Generated Content',
        'Product Promotions',
        'Campaign Strategy',
        'Review and Unboxing Videos'
      ]
    }

    // WebSite Schema
    const websiteSchema = {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: siteName,
      description: 'Strategy • Creativity • Impact — Influencer Marketing Agency',
      publisher: {
        '@type': 'Organization',
        name: siteName
      }
    }

    const schemas = [organizationSchema, websiteSchema]

    // Breadcrumbs Schema if provided
    if (breadcrumbs && breadcrumbs.length > 0) {
      const breadcrumbSchema = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((crumb, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: crumb.name,
          item: currentOrigin ? `${currentOrigin}${crumb.path}` : crumb.path
        }))
      }
      schemas.push(breadcrumbSchema)
    }

    // Page-specific schema if provided
    if (structuredData) {
      schemas.push(structuredData)
    }

    scriptElement.textContent = JSON.stringify(schemas)

    return () => {
      // Clean up JSON-LD on unmount
      const existingScript = document.getElementById(scriptId)
      if (existingScript) {
        existingScript.remove()
      }
    }
  }, [fullTitle, description, canonicalUrl, absoluteImageUrl, ogType, noindex, structuredData, breadcrumbs, currentOrigin])

  return null
}
