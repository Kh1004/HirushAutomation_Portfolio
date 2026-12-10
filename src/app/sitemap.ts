import { MetadataRoute } from 'next';
import { site } from '@/data/site';

const routes = ['', '/about', '/services', '/products', '/projects', '/trainings', '/contact'];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((path) => ({
    url: `${site.url}${path}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: path ? 0.8 : 1.0,
  }));
}
