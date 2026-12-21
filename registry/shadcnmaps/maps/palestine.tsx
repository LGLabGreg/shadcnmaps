'use client'

import { Map, type MapProps } from '../map'
import { palestineMapData } from '../map-data/palestine'

export type RegionId = (typeof palestineMapData)['regions'][number]['id']

export interface PalestineMapProps extends Omit<MapProps, 'data'> {}

export function PalestineMap(props: PalestineMapProps) {
  return <Map data={palestineMapData} {...props} />
}
