'use client'

import { Map, type MapProps } from '../map'
import { northMacedoniaMapData } from '../map-data/north-macedonia'

export type RegionId = (typeof northMacedoniaMapData)['regions'][number]['id']

export interface NorthMacedoniaMapProps extends Omit<MapProps, 'data'> {}

export function NorthMacedoniaMap(props: NorthMacedoniaMapProps) {
  return <Map data={northMacedoniaMapData} {...props} />
}
