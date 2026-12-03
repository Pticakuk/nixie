/**
 * Minimal Contentful GraphQL client (Content Delivery API, read-only).
 * Runs only on the server, so the access token stays in runtimeConfig and out of the client bundle.
 */
interface GraphqlResponse<T> {
  data?: T
  errors?: { message: string }[]
}

export async function contentfulQuery<T>(query: string, variables: Record<string, unknown> = {}): Promise<T> {
  const { spaceId, accessToken, environment } = useRuntimeConfig().contentful

  if (!spaceId || !accessToken) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Contentful is not configured: set NUXT_CONTENTFUL_SPACE_ID and NUXT_CONTENTFUL_ACCESS_TOKEN',
    })
  }

  const res = await $fetch<GraphqlResponse<T>>(
    `https://graphql.contentful.com/content/v1/spaces/${spaceId}/environments/${environment}`,
    {
      method: 'POST',
      headers: { Authorization: `Bearer ${accessToken}` },
      body: { query, variables },
    },
  )

  if (res.errors?.length) {
    throw createError({ statusCode: 502, statusMessage: `Contentful: ${res.errors.map(e => e.message).join('; ')}` })
  }
  if (!res.data) {
    throw createError({ statusCode: 502, statusMessage: 'Contentful: empty response' })
  }
  return res.data
}

/** Unpublished entries come back as `null` items in GraphQL collections. */
export function compact<T>(items: (T | null | undefined)[] | undefined): T[] {
  return (items ?? []).filter((item): item is T => item != null)
}

/** Natural order for names like "Читання 2" < "Читання 10". */
export function byNameNatural(a: { name: string }, b: { name: string }): number {
  return a.name.localeCompare(b.name, 'uk', { numeric: true })
}

/**
 * Short cache in production so the CMS is not hit on every page view; 1 s in dev for near-instant edits.
 * Not 0: Nitro treats maxAge 0 as "never expires".
 * No swr in dev: it would serve the stale copy first, so a CMS edit showed only on the second load.
 */
export const contentCache = {
  maxAge: import.meta.dev ? 1 : 60,
  swr: !import.meta.dev,
}
