import type { Riddle, Task } from '~~/shared/types/content'

interface RichTextNode {
  nodeType: string
  value?: string
  content?: RichTextNode[]
}

type RawRiddle
  = | {
    __typename: 'ReadingRiddle'
    sys: { id: string }
    question: string | null
    riddle: { json: RichTextNode } | null
    answer: { url: string, title: string | null, width: number | null, height: number | null } | null
  }
  | {
    __typename: 'ListeningRiddle'
    sys: { id: string }
    word: string | null
    translation: string | null
    audio: { url: string } | null
    answer: { url: string, title: string | null, width: number | null, height: number | null } | null
  }
  | {
    __typename: 'SpellingRiddle'
    sys: { id: string }
    word: string | null
    extraSyllables: string[] | null
    gap: string | null
    choices: string[] | null
    answer: { url: string, title: string | null, width: number | null, height: number | null } | null
  }
  | {
    __typename: 'CountingRiddle'
    sys: { id: string }
    count: number | null
    picture: { url: string, title: string | null, width: number | null, height: number | null } | null
  }
  | {
    __typename: 'MathsRiddle'
    sys: { id: string }
    firstNumber: number | null
    sign: string | null
    secondNumber: number | null
  }

interface Response {
  taskCollection: {
    items: ({
      sys: { id: string }
      name: string | null
      slug: string
      cartoonUrl: string | null
      level: number | null
      finishMessage: string | null
      tackType: { name: string | null, slug: string } | null
      riddlesCollection: { items: (RawRiddle | null)[] }
    } | null)[]
  }
}

const QUERY = /* GraphQL */ `
  query Task($slug: String!) {
    taskCollection(where: { slug: $slug }, limit: 1) {
      items {
        sys { id }
        name
        slug
        cartoonUrl
        level
        finishMessage
        tackType { name slug }
        riddlesCollection(limit: 100) {
          items {
            __typename
            ... on ReadingRiddle {
              sys { id }
              question
              riddle { json }
              answer {
                url(transform: { width: 480, format: WEBP, quality: 80 })
                title
                width
                height
              }
            }
            ... on ListeningRiddle {
              sys { id }
              word
              translation
              audio { url }
              answer {
                url(transform: { width: 480, format: WEBP, quality: 80 })
                title
                width
                height
              }
            }
            ... on SpellingRiddle {
              sys { id }
              word
              extraSyllables
              gap
              choices
              answer {
                url(transform: { width: 480, format: WEBP, quality: 80 })
                title
                width
                height
              }
            }
            ... on CountingRiddle {
              sys { id }
              count
              picture {
                url(transform: { width: 200, format: WEBP, quality: 80 })
                title
                width
                height
              }
            }
            ... on MathsRiddle {
              sys { id }
              firstNumber
              sign
              secondNumber
            }
          }
        }
      }
    }
  }
`

/** Paragraph texts of a Contentful RichText document (line breaks inside a paragraph are kept). */
function richTextParagraphs(doc: RichTextNode | undefined): string[] {
  const text = (node: RichTextNode): string =>
    node.nodeType === 'text' ? node.value ?? '' : (node.content ?? []).map(text).join('')
  return (doc?.content ?? []).map(text).map(t => t.trim()).filter(Boolean)
}

function mapRiddle(raw: RawRiddle): Riddle | null {
  if (raw.__typename === 'ReadingRiddle') {
    if (!raw.question) return null
    return {
      kind: 'reading',
      id: raw.sys.id,
      question: raw.question,
      riddleLines: richTextParagraphs(raw.riddle?.json),
      answer: raw.answer
        ? { url: raw.answer.url, title: raw.answer.title ?? '', width: raw.answer.width, height: raw.answer.height }
        : null,
    }
  }
  if (raw.__typename === 'ListeningRiddle') {
    if (!raw.word) return null
    return {
      kind: 'listening',
      id: raw.sys.id,
      word: raw.word.trim(),
      translation: raw.translation?.trim() ?? '',
      audioUrl: raw.audio?.url ?? null,
      answer: raw.answer
        ? { url: raw.answer.url, title: raw.answer.title ?? '', width: raw.answer.width, height: raw.answer.height }
        : null,
    }
  }
  if (raw.__typename === 'SpellingRiddle') {
    if (!raw.word) return null
    return {
      kind: 'spelling',
      id: raw.sys.id,
      word: raw.word.trim(),
      extraSyllables: (raw.extraSyllables ?? []).map(s => s.trim()).filter(Boolean),
      gap: raw.gap?.trim() ?? '',
      choices: (raw.choices ?? []).map(s => s.trim()).filter(Boolean),
      answer: raw.answer
        ? { url: raw.answer.url, title: raw.answer.title ?? '', width: raw.answer.width, height: raw.answer.height }
        : null,
    }
  }
  if (raw.__typename === 'CountingRiddle') {
    if (!raw.count || !raw.picture) return null
    return {
      kind: 'counting',
      id: raw.sys.id,
      count: raw.count,
      picture: { url: raw.picture.url, title: raw.picture.title ?? '', width: raw.picture.width, height: raw.picture.height },
    }
  }
  if (raw.firstNumber == null || raw.secondNumber == null) return null
  return {
    kind: 'maths',
    id: raw.sys.id,
    firstNumber: raw.firstNumber,
    sign: raw.sign ?? '+',
    secondNumber: raw.secondNumber,
  }
}

export default defineCachedEventHandler(async (event): Promise<Task> => {
  const slug = getRouterParam(event, 'slug')
  if (!slug) throw createError({ statusCode: 400, statusMessage: 'Missing task slug' })

  const data = await contentfulQuery<Response>(QUERY, { slug })
  const item = compact(data.taskCollection.items)[0]
  if (!item) throw createError({ statusCode: 404, statusMessage: 'Task not found' })

  // The same riddle is sometimes linked twice in a task (e.g. "ри-ба" in Читання 1):
  // keep one, otherwise the same picture shows up twice among the options.
  const seen = new Set<string>()
  const riddles = compact(item.riddlesCollection.items)
    .filter(r => !seen.has(r.sys.id) && seen.add(r.sys.id))
    .map(mapRiddle)
    .filter((r): r is Riddle => r !== null)

  return {
    id: item.sys.id,
    name: item.name ?? item.slug,
    slug: item.slug,
    cartoonUrl: item.cartoonUrl ?? '',
    category: item.tackType ? { name: item.tackType.name ?? item.tackType.slug, slug: item.tackType.slug } : null,
    level: item.level ?? 1,
    riddles,
    finishMessage: item.finishMessage?.trim() ?? '',
  }
}, { ...contentCache, name: 'task', getKey: event => getRouterParam(event, 'slug') ?? '' })
