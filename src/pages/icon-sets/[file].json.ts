import type { APIRoute, GetStaticPaths } from 'astro'
import { ICON_SETS, type IconSetId } from '@/docs/data/icon-sets'
import { iconSetIndex, iconSetShapes } from '../../../scripts/icon-sets.mjs'

interface Props {
  id: IconSetId
  style?: string
}

/** `/icon-sets/<id>.json` lists a library; `/icon-sets/<id>-<style>.json` holds its shapes in one style (UI icon libraries only). */
export const getStaticPaths = (() =>
  ICON_SETS.flatMap((set) => [
    { params: { file: set.id }, props: { id: set.id } },
    ...(set.role === 'feature' ? [] : set.styles).map((style) => ({ params: { file: `${set.id}-${style}` }, props: { id: set.id, style } })),
  ])) satisfies GetStaticPaths

export const GET: APIRoute<Props> = async ({ props }) =>
  Response.json(props.style ? await iconSetShapes(props.id, props.style) : await iconSetIndex(props.id))
