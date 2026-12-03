import type { TaskSummary } from '~~/shared/types/content'

interface Response {
  taskCollection: {
    items: ({ sys: { id: string }, name: string | null, slug: string | null } | null)[]
  }
}

const QUERY = /* GraphQL */ `
  query TasksByCategory($type: String!) {
    taskCollection(where: { tackType: { slug: $type } }, limit: 100) {
      items { sys { id } name slug }
    }
  }
`

export default defineCachedEventHandler(async (event): Promise<TaskSummary[]> => {
  const type = getRouterParam(event, 'type')
  if (!type) throw createError({ statusCode: 400, statusMessage: 'Missing category' })

  const data = await contentfulQuery<Response>(QUERY, { type })
  return compact(data.taskCollection.items)
    .filter(item => item.slug)
    .map(item => ({ id: item.sys.id, name: item.name ?? item.slug!, slug: item.slug! }))
    .sort(byNameNatural)
}, { ...contentCache, name: 'category-tasks', getKey: event => getRouterParam(event, 'type') ?? '' })
