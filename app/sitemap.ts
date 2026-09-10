import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://divanshu.doctunes.io'
  const routes = ['', '/docs', '/playground', '/pricing', '/showcase', '/starters']
  const languages = ['fr', 'hi', 'de']

  return routes.map((route) => {
    const alternatesLanguages: Record<string, string> = {
      'x-default': `${baseUrl}${route}`,
    }

    languages.forEach((lang) => {
      alternatesLanguages[lang] = `https://${lang}.divanshu.doctunes.io${route}`
    })

    return {
      url: `${baseUrl}${route}`,
      lastModified: new Date(),
      changeFrequency: (route === '' ? 'daily' : 'weekly') as 'daily' | 'weekly',
      priority: route === '' ? 1.0 : route === '/docs' ? 0.9 : 0.8,
      alternates: {
        languages: alternatesLanguages,
      },
    }
  })
}
