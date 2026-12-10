import type { Category } from '~~/shared/types/content'

interface Response {
  taskTypeCollection: {
    items: ({ sys: { id: string }, name: string | null, slug: string, active: boolean | null } | null)[]
  }
}

const QUERY = /* GraphQL */ `
  query Categories {
    taskTypeCollection(limit: 50) {
      items { sys { id } name slug active }
    }
  }
`

export default defineCachedEventHandler(async (): Promise<Category[]> => {
  const data = await contentfulQuery<Response>(QUERY)
  return compact(data.taskTypeCollection.items).map(item => ({
    id: item.sys.id,
    // Normalise the Latin "A" typed in "Aудіювання" in the CMS
    name: (item.name ?? item.slug).replace(/^A/, 'А'),
    slug: item.slug,
    active: Boolean(item.active),
  })).sort(byCategoryOrder)
}, { ...contentCache, name: 'categories' })
