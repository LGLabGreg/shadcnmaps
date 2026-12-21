'use client'

import { Map, type MapProps } from '../map'
import { northMacedoniaMunicipalitiesMapData } from '../map-data/north-macedonia-municipalities'

export type RegionId =
  (typeof northMacedoniaMunicipalitiesMapData)['regions'][number]['id']

export interface NorthMacedoniaMunicipalitiesMapProps extends Omit<
  MapProps,
  'data'
> {}

export function NorthMacedoniaMunicipalitiesMap(
  props: NorthMacedoniaMunicipalitiesMapProps
) {
  return <Map data={northMacedoniaMunicipalitiesMapData} {...props} />
}
