'use client'

import { Map, type MapProps } from '../map'
import { macedoniaMunicipalitiesMapData } from '../map-data/macedonia-municipalities'

export type RegionId =
  (typeof macedoniaMunicipalitiesMapData)['regions'][number]['id']

export interface MacedoniaMunicipalitiesMapProps extends Omit<
  MapProps,
  'data'
> {}

export function MacedoniaMunicipalitiesMap(
  props: MacedoniaMunicipalitiesMapProps
) {
  return <Map data={macedoniaMunicipalitiesMapData} {...props} />
}
