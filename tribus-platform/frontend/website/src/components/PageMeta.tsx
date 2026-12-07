import { useEffect } from 'react'
import { socialLinks } from '../data/company'

type PageMetaProps = {
    title: string
    description: string
    path: string
    noindex?: boolean
}

const siteOrigin = 'https://titusgithub.github.io'
function setMeta(attribute: 'name' | 'property', key: string, content: string) {
    let element = document.head.querySelector<HTMLMetaElement>(
        `meta[${attribute}="${key}"]`,
    )

    if (!element) {
        element = document.createElement('meta')
        element.setAttribute(attribute, key)
        document.head.appendChild(element)
    }

    element.content = content
}

export default function PageMeta({
    title,
    description,
    path,
    noindex = false,
}: PageMetaProps) {
    useEffect(() => {
        const canonicalUrl = `${siteOrigin}${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`
        const imageUrl = `${siteOrigin}${import.meta.env.BASE_URL}images/tribus-logo.png`

        document.title = title
        setMeta('name', 'description', description)
        if (noindex) {
            setMeta('name', 'robots', 'noindex, nofollow')
        } else {
            document.head.querySelector('meta[name="robots"]')?.remove()
        }
        setMeta('property', 'og:title', title)
        setMeta('property', 'og:description', description)
        setMeta('property', 'og:type', 'website')
        setMeta('property', 'og:url', canonicalUrl)
        setMeta('property', 'og:image', imageUrl)
        setMeta('name', 'twitter:card', 'summary')
        setMeta('name', 'twitter:title', title)
        setMeta('name', 'twitter:description', description)

        let canonical = document.head.querySelector<HTMLLinkElement>(
            'link[rel="canonical"]',
        )
        if (!canonical) {
            canonical = document.createElement('link')
            canonical.rel = 'canonical'
            document.head.appendChild(canonical)
        }
        canonical.href = canonicalUrl

        let schema = document.head.querySelector<HTMLScriptElement>(
            'script[data-organization-schema]',
        )
        if (!schema) {
            schema = document.createElement('script')
            schema.type = 'application/ld+json'
            schema.dataset.organizationSchema = 'true'
            document.head.appendChild(schema)
        }
        schema.textContent = JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: 'Tribus TSG',
            url: `${siteOrigin}${import.meta.env.BASE_URL}`,
            logo: imageUrl,
            sameAs: socialLinks.map((link) => link.href),
        })
    }, [description, noindex, path, title])

    return null
}
