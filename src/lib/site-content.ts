import { ObjectId, type Document } from 'mongodb';
import { unstable_cache, revalidateTag } from 'next/cache';
import { getDb } from '@/lib/mongodb';
import {
  blogPosts as fallbackBlogPosts,
  slugify,
  type BlogPost,
} from '@/components/blog-page/blogData';
import {
  projects as fallbackProjects,
  featuredProject as fallbackFeaturedProject,
  type Project,
} from '@/components/portfolio/portfolioData';
import {
  services as fallbackServices,
  type Service,
} from '@/components/services/servicesData';
import {
  serviceDetails as fallbackServiceDetails,
  type ServiceDetail,
} from '@/components/services-page/servicesData';
import { contentSchemaForCollection, siteSettingsSchema } from '@/lib/validators';

export interface SiteSettings {
  brandName: string;
  hero: {
    badge: string;
    titleLine1Before: string;
    titleLine1Accent: string;
    titleLine2Before: string;
    titleLine2Accent: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
  };
  contact: {
    email: string;
    phone: string;
    address: string;
  };
}

export interface ContactSubmission {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  budget: string;
  details: string;
  status: 'new' | 'read';
  createdAt: string;
}

interface ContentDocument extends Document {
  key: string;
  value: unknown;
  published: boolean;
  updatedAt: Date;
}

/**
 * Content reads go through Next's data cache rather than hitting MongoDB on
 * every render. Without this the home page paid the database round trip on
 * every request, which measured ~1.3s when the database was slow and ~4s when
 * it was unreachable.
 *
 * Entries are tagged per collection so an admin save can invalidate exactly
 * the affected one, giving both static-speed delivery and instant edits.
 */
const contentTag = (key: string) => `content:${key}`;

/** Serialisable shape — Mongo documents carry ObjectId/Date we cannot cache. */
type CachedDocument = {
  value: unknown;
  published: boolean;
} | null;

async function readContentFromDb(key: string): Promise<CachedDocument> {
  try {
    const db = await getDb();
    if (!db) return null;
    const document = await db
      .collection<ContentDocument>('content')
      .findOne({ key, published: { $ne: false } });
    if (!document) return null;
    return { value: document.value, published: document.published !== false };
  } catch {
    return null;
  }
}

/** One cached wrapper per key, so the cache key parts stay stable. */
const cachedReaders = new Map<string, () => Promise<CachedDocument>>();

function cachedReader(key: string): () => Promise<CachedDocument> {
  let reader = cachedReaders.get(key);
  if (!reader) {
    reader = unstable_cache(() => readContentFromDb(key), ['weblign-content', key], {
      tags: [contentTag(key)],
      revalidate: 3600,
    });
    cachedReaders.set(key, reader);
  }
  return reader;
}

/** Called after an admin save so editors see their change immediately. */
export function invalidateContentCache(key?: string): void {
  if (key) {
    // `{ expire: 0 }` forces immediate expiry. Admin edits go through a Route
    // Handler, and an editor should see their own change on the next load.
    revalidateTag(contentTag(key), { expire: 0 });
    return;
  }
  // There is no wildcard tag, so every known collection is listed explicitly.
  for (const name of contentCollectionNames) {
    revalidateTag(contentTag(name), { expire: 0 });
  }
}

interface SubmissionDocument extends Document {
  fullName: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  budget: string;
  details: string;
  status: 'new' | 'read';
  createdAt: Date;
}

export const defaultSiteSettings: SiteSettings = {
  brandName: 'Weblign',
  hero: {
    badge: 'Trusted by Innovative Founders',
    titleLine1Before: 'Build',
    titleLine1Accent: 'Digital Experiences',
    titleLine2Before: 'That',
    titleLine2Accent: 'Grow Your Business',
    description:
      'We craft beautiful, high-performance digital products that drive real results. From web applications to complete digital ecosystems, we transform your vision into reality.',
    primaryCta: 'Get Free Consultation',
    secondaryCta: 'View Our Work',
  },
  contact: {
    email: 'info.weblign@gmail.com',
    phone: '+91 9315051726',
    address: 'Noida, Uttar Pradesh',
  },
};

function mergeSettings(value: Partial<SiteSettings> | null | undefined): SiteSettings {
  return {
    ...defaultSiteSettings,
    ...value,
    hero: { ...defaultSiteSettings.hero, ...value?.hero },
    contact: { ...defaultSiteSettings.contact, ...value?.contact },
  };
}

async function getContentDocument(
  key: string,
  includeUnpublished = false,
): Promise<ContentDocument | null> {
  // Admin previews must always read through so drafts stay accurate.
  if (includeUnpublished) {
    try {
      const db = await getDb();
      if (!db) return null;
      return await db.collection<ContentDocument>('content').findOne({ key });
    } catch {
      return null;
    }
  }

  const cached = await cachedReader(key)();
  if (!cached) return null;
  return {
    key,
    value: cached.value,
    published: cached.published,
    updatedAt: new Date(),
  } as ContentDocument;
}

export async function getSiteSettings(): Promise<SiteSettings> {
  const document = await getContentDocument('site-settings');
  const value = document?.value;
  const parsed = siteSettingsSchema.safeParse(value);
  return mergeSettings(parsed.success ? parsed.data : undefined);
}

export async function saveSiteSettings(settings: SiteSettings): Promise<boolean> {
  try {
    const db = await getDb();
    if (!db) return false;

    await db.collection<ContentDocument>('content').updateOne(
      { key: 'site-settings' },
      {
        $set: {
          key: 'site-settings',
          value: settings,
          published: true,
          updatedAt: new Date(),
        },
      },
      { upsert: true },
    );
    invalidateContentCache('site-settings');
    return true;
  } catch {
    return false;
  }
}

async function getCollection<T>(key: string, fallback: T[]): Promise<T[]> {
  const document = await getContentDocument(key);
  if (!Array.isArray(document?.value) || document.value.length === 0) {
    return fallback;
  }

  const parsed = contentSchemaForCollection(key).safeParse(document.value);
  return parsed.success ? (parsed.data as T[]) : fallback;
}

export async function saveCollection(
  key: string,
  value: unknown,
  published = true,
): Promise<boolean> {
  try {
    const db = await getDb();
    if (!db) return false;

    await db.collection<ContentDocument>('content').updateOne(
      { key },
      {
        $set: { key, value, published, updatedAt: new Date() },
      },
      { upsert: true },
    );
    // Editors expect their save to show up on the next page load.
    invalidateContentCache(key);
    return true;
  } catch {
    return false;
  }
}

export async function getProjects(): Promise<Project[]> {
  return getCollection('projects', fallbackProjects);
}

export async function getFeaturedProject(): Promise<Project> {
  const projects = await getProjects();
  return (
    projects.find((project) => project.id === 'icfei-portal') ??
    projects.find(
      (project) =>
        project.id === 'vidya-vriddhi' ||
        project.id === 'featured-vidya-vriddhi',
    ) ??
    projects[0] ??
    fallbackFeaturedProject
  );
}

export async function getBlogPosts(): Promise<BlogPost[]> {
  return getCollection('blog-posts', fallbackBlogPosts);
}

/**
 * Resolves a blog post from a URL segment. Tries, in order:
 *   1. the post's explicit `slug`
 *   2. a slugified title (covers older admin-saved posts)
 *   3. the numeric `id` — keeps legacy `/blog/7` links working
 */
export async function getBlogPost(slug: string): Promise<BlogPost | null> {
  const normalizedSlug = decodeURIComponent(slug).toLowerCase().trim();
  const posts = await getBlogPosts();

  const matches = (value: string) => value.toLowerCase().trim() === normalizedSlug;

  return (
    posts.find((post) => post.slug && matches(post.slug)) ??
    posts.find((post) => matches(slugify(post.title))) ??
    posts.find((post) => matches(post.id)) ??
    null
  );
}

export async function getServices(): Promise<Service[]> {
  return getCollection('services', fallbackServices);
}

export async function getServiceDetails(): Promise<ServiceDetail[]> {
  const services = await getServices();
  const merged = fallbackServiceDetails.map((detail) => {
    const editable = services.find((service) => service.id === detail.id);
    return editable
      ? {
          ...detail,
          title: editable.title || detail.title,
          description: editable.description || detail.description,
          longDescription: editable.description || detail.longDescription,
          features: editable.features?.length ? editable.features : detail.features,
          icon: (editable.iconKey as ServiceDetail['icon']) || detail.icon,
        }
      : detail;
  });

  const base = fallbackServiceDetails[0];
  for (const service of services) {
    if (!merged.some((detail) => detail.id === service.id)) {
      merged.push({
        ...base,
        id: service.id,
        title: service.title,
        heroHeadline: service.title,
        description: service.description,
        longDescription: service.description,
        whoNeeds: [],
        problems: [],
        solutions: [],
        deliverables: [],
        benefits: [],
        features: service.features || [],
        developmentProcess: base.developmentProcess,
        pricingFactors: [],
        faqs: [],
        technologies: [],
        relatedServiceIds: [],
        visuals: [],
        icon: service.iconKey,
      });
    }
  }

  return merged;
}

export async function getServiceDetail(slug: string): Promise<ServiceDetail | null> {
  const normalizedSlug = decodeURIComponent(slug).toLowerCase().trim();
  const services = await getServiceDetails();
  return (
    services.find((service) => service.id.toLowerCase() === normalizedSlug) ??
    services.find(
      (service) =>
        service.title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)/g, '') === normalizedSlug,
    ) ??
    null
  );
}

export async function getAdminCollection(
  key: string,
): Promise<unknown | null> {
  const document = await getContentDocument(key, true);
  return document?.value ?? null;
}

export async function getAdminCollectionState(key: string): Promise<{
  value: unknown | null;
  published: boolean;
}> {
  const document = await getContentDocument(key, true);
  return {
    value: document?.value ?? null,
    published: document?.published !== false,
  };
}

function serializeSubmission(document: SubmissionDocument): ContactSubmission {
  return {
    id: document._id.toString(),
    fullName: document.fullName,
    email: document.email,
    phone: document.phone,
    company: document.company,
    service: document.service,
    budget: document.budget,
    details: document.details,
    status: document.status,
    createdAt: document.createdAt.toISOString(),
  };
}

export async function saveContactSubmission(input: {
  fullName: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  budget: string;
  details: string;
}): Promise<boolean> {
  try {
    const db = await getDb();
    if (!db) return false;

    await db.collection<SubmissionDocument>('contact_submissions').insertOne({
      ...input,
      status: 'new',
      createdAt: new Date(),
    });
    return true;
  } catch {
    return false;
  }
}

export async function getContactSubmissions(): Promise<ContactSubmission[]> {
  try {
    const db = await getDb();
    if (!db) return [];

    const documents = await db
      .collection<SubmissionDocument>('contact_submissions')
      .find({})
      .sort({ createdAt: -1 })
      .limit(100)
      .toArray();

    return documents.map(serializeSubmission);
  } catch {
    return [];
  }
}

export async function updateContactSubmission(
  id: string,
  status: 'new' | 'read',
): Promise<boolean> {
  try {
    const db = await getDb();
    if (!db || !ObjectId.isValid(id)) return false;

    const result = await db.collection<SubmissionDocument>('contact_submissions').updateOne(
      { _id: new ObjectId(id) },
      { $set: { status } },
    );
    return result.modifiedCount === 1;
  } catch {
    return false;
  }
}

export async function deleteContactSubmission(id: string): Promise<boolean> {
  try {
    const db = await getDb();
    if (!db || !ObjectId.isValid(id)) return false;

    const result = await db.collection<SubmissionDocument>('contact_submissions').deleteOne({
      _id: new ObjectId(id),
    });
    return result.deletedCount === 1;
  } catch {
    return false;
  }
}

export async function getAdminStats(): Promise<{
  projects: number;
  services: number;
  blogPosts: number;
  newInquiries: number;
  mongoConnected: boolean;
}> {
  try {
    const db = await getDb();
    if (!db) {
      return {
        projects: fallbackProjects.length,
        services: fallbackServices.length,
        blogPosts: fallbackBlogPosts.length,
        newInquiries: 0,
        mongoConnected: false,
      };
    }

    const [contentDocuments, newInquiries] = await Promise.all([
      db
        .collection<ContentDocument>('content')
        .find({
          key: { $in: ['projects', 'services', 'blog-posts'] },
          published: { $ne: false },
        })
        .toArray(),
      db.collection('contact_submissions').countDocuments({ status: 'new' }),
    ]);

    const countEntries = (key: string, fallbackLength: number) => {
      const value = contentDocuments.find((document) => document.key === key)?.value;
      return Array.isArray(value) ? value.length : fallbackLength;
    };

    return {
      projects: countEntries('projects', fallbackProjects.length),
      services: countEntries('services', fallbackServices.length),
      blogPosts: countEntries('blog-posts', fallbackBlogPosts.length),
      newInquiries,
      mongoConnected: true,
    };
  } catch {
    return {
      projects: fallbackProjects.length,
      services: fallbackServices.length,
      blogPosts: fallbackBlogPosts.length,
      newInquiries: 0,
      mongoConnected: false,
    };
  }
}

export const contentCollectionNames = ['projects', 'blog-posts', 'services'] as const;
export type ContentCollectionName = (typeof contentCollectionNames)[number];

export function isContentCollectionName(value: string): value is ContentCollectionName {
  return contentCollectionNames.includes(value as ContentCollectionName);
}
