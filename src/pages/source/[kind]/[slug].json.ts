import type { APIRoute, GetStaticPaths } from 'astro'
import { BLOCKS_LIST, CARDS_LIST, type PropDoc, type SourcePayload } from '@/docs/data/catalog'
import { highlightCode } from '@/docs/lib/shiki'

interface Props {
  sourceCode: string
  props: PropDoc[]
}

/**
 * Prerendered source + prop table for one card / block, highlighted with Shiki at build time.
 * The "源码" dialogs fetch this on demand instead of bundling every source file (and a
 * client-side Shiki) into the index pages.
 */
export const getStaticPaths = (() => [
  ...CARDS_LIST.map((card) => ({
    params: { kind: 'cards', slug: card.slug },
    props: { sourceCode: card.sourceCode, props: card.props },
  })),
  ...BLOCKS_LIST.map((block) => ({
    params: { kind: 'blocks', slug: block.slug },
    props: { sourceCode: block.sourceCode, props: block.props },
  })),
]) satisfies GetStaticPaths

export const GET: APIRoute<Props> = async ({ props }) => {
  const payload: SourcePayload = {
    html: await highlightCode(props.sourceCode, 'tsx'),
    props: props.props,
  }
  return Response.json(payload)
}
