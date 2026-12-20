'use client'

import { Map, type MapProps } from '../map'
import { macedoniaMapData } from '../map-data/macedonia'

export type RegionId = (typeof macedoniaMapData)['regions'][number]['id']

export interface MacedoniaMapProps extends Omit<MapProps, 'data'> {}

export function MacedoniaMap(props: MacedoniaMapProps) {
  return <Map data={macedoniaMapData} {...props} />
}
