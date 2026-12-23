import type { IconSetId, IconSetIndex, IconShapes } from '../src/docs/data/icon-sets'

export declare function iconSetIndex(id: IconSetId): Promise<IconSetIndex>
export declare function iconSetCount(id: IconSetId): Promise<number>
export declare function iconSetShapes(id: IconSetId, style: string): Promise<IconShapes>
