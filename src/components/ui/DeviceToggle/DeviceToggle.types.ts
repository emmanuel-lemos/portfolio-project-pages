export type DeviceType =
  | 'desktop'
  | 'mobile'

export interface DeviceToggleProps {

  value: DeviceType

  onChange: (
    value: DeviceType
  ) => void

}