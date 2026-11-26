import type { Property } from 'csstype'
import type { LewButtonProps } from '../components/general/button'
import type { LewTagProps } from '../components/general/tag'
import type { LewComponentSource, LewDirection, LewSize, LewXAlignment, LewYAlignment } from './base'

export type LewButtonType = 'fill' | 'light' | 'ghost' | 'text'

export type LewButtonSize = 'mini' | 'small' | 'medium' | 'large'

export type LewTagType = 'fill' | 'light' | 'ghost'

export type LewAvatarPlacement = 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'

export type LewAvatarStatus = 'online' | 'processing' | 'away' | 'offline' | 'busy'

export type LewAvatarShape = 'circle' | 'square' | 'sharp'

export type LewImageObjectFit = 'fill' | 'contain' | 'cover' | 'none' | 'scale-down'

export type LewImageObjectPosition = 'center' | 'top' | 'bottom' | 'left' | 'right' | 'top left' | 'top right' | 'bottom left' | 'bottom right'

export type LewInputType = 'text' | 'password'

export type LewTextareaResize = 'none' | 'both' | 'horizontal' | 'vertical'

export type LewTabsType = 'block' | 'line'

export type LewUploadStatus = 'success' | 'fail' | 'uploading' | 'complete' | 'wrong_type' | 'wrong_size' | 'pending'

export type LewFormItemAs = 'input' | 'textarea' | 'input-tag' | 'checkbox-group' | 'radio-group' | 'checkbox' | 'select' | 'date-picker' | 'date-range-picker' | 'tabs' | 'cascader' | 'switch' | 'button' | 'upload' | 'input-number' | 'slider' | 'slider-range' | 'color-picker' | 'rate' | 'tree-select'

export type LewSelectMultipleValueLayout = 'tag' | 'text'

export type LewTagClose = () => Promise<boolean>

export type LewPopokType = 'error' | 'warning' | 'success' | 'info' | 'normal'

export type LewDrawerPosition = 'left' | 'right' | 'top' | 'bottom'

/**
 * 弹层底部按钮：每项 `props` 透传 LewButton（含 `request` 异步等）。
 * `request` 执行后默认关闭；若返回 `false` 则保持打开。
 * `emitOk` 控制该按钮成功关闭时是否触发组件的 `ok` 事件，未设时单按钮视为确认，多按钮时仅最后一项为确认（右侧主操作）。
 */
export interface LewModalFooterButtonItem {
  props?: Partial<LewButtonProps>
  /** 为 true 时该按钮在 request 成功并关闭时触发 `ok`；为 false 不触发；未设时按单按钮 / 最末项推断 */
  emitOk?: boolean
}

/** Dialog / Popok 与 Modal 共用同一底部按钮项类型 */
export type LewDialogPopokFooterButtonItem = LewModalFooterButtonItem

export interface LewActionBoxOption {
  label: LewComponentSource
  icon?: LewComponentSource
  customRender?: LewComponentSource
  onClick?: (event?: MouseEvent) => void
}

export interface LewTabsOption {
  label: string
  value: string
  disabled?: boolean
}

export interface LewMenuOption {
  label: string
  value?: string
  icon?: LewComponentSource
  disabled?: boolean
  children?: LewMenuOption[]
  tagProps?: LewTagProps
}

export interface LewMenuTreeOption {
  label: LewComponentSource
  value: string
  icon?: LewComponentSource
  active?: boolean
  disabled?: boolean
  children?: LewMenuTreeOption[]
  tagProps?: LewTagProps
}

export interface LewContextMenusOption {
  label?: LewComponentSource
  value?: string
  icon?: LewComponentSource
  disabled?: boolean
  checkable?: boolean
  checked?: boolean
  isDividerLine?: boolean
  level?: number
  children?: LewContextMenusOption[]
  hideMenuOnClick?: boolean
  onClick?: (item: LewContextMenusOption, options: LewContextMenusOption[], instance: any) => void
  [key: string]: any
}

export interface LewTableColumn {
  title: string
  field?: string
  fixed?: 'left' | 'right'
  width?: number
  x?: LewXAlignment
  y?: LewYAlignment
  columnStyle?: string
  sortable?: boolean
  type?: 'text-trim'
  customRender?: (ctx: { row: Record<string, unknown>, column: LewTableColumn, text: unknown }) => unknown
  children?: LewTableColumn[]
}

export interface LewDescOption {
  label: string
  field: string
  direction?: LewDirection
  size?: LewSize
  width?: string
  labelWidth?: string
  tips?: string
  type?: 'text-trim'
  gridArea?: string
  labelX?: Property.TextAlign
  valueX?: Property.TextAlign
  customRender?: LewComponentSource
}

export interface LewFormOption {
  label?: string
  field: string
  as?: LewFormItemAs | ''
  size?: LewSize
  width?: Property.Width
  labelWidth?: Property.Width
  direction?: LewDirection
  disabled?: boolean | string | ((formData: Record<string, any>) => boolean) | undefined
  readonly?: boolean | string | ((formData: Record<string, any>) => boolean) | undefined
  tips?: string
  errMessage?: string
  rule?: any | string
  props?: Record<string, any> | ((formData: Record<string, any>) => Record<string, any>)
  between?: boolean
  gridArea?: string
  id?: string
  outputFormat?: (params: { value: unknown, item?: LewFormOption }) => unknown
  inputFormat?: (params: { value: unknown, item?: LewFormOption }) => unknown
  visible?: boolean | string | ((formData: Record<string, any>) => boolean) | undefined
  dependencies?: string[]
}

export interface LewFormGroup {
  key?: string
  title?: string
  description?: string
  columns?: number
  collapsible?: boolean
  collapsed?: boolean
  visible?: boolean | string | ((formData: Record<string, any>) => boolean)
  options: LewFormOption[]
}

export interface LewSelectOption {
  label: string
  value: string
  disabled?: boolean
  isGroup?: boolean
  groupValue?: string
  groupLabel?: string
}

export interface LewTreeSelectOption {
  label: string
  value: string
  level: number
  labelPaths?: string[]
  keysPaths?: string[]
  isLeaf?: boolean
  loading?: boolean
  disabled?: boolean
  parentLabelPaths?: string[]
  parentKeysPaths?: string[]
  parentChildren?: LewTreeSelectOption[]
  children?: LewTreeSelectOption[]
}

export interface LewSelectMultipleOption {
  label: string
  value: string
  disabled?: boolean
  isGroup?: boolean
  groupValue?: string
  groupLabel?: string
}

export interface LewCheckboxOption {
  label: string
  value: string
  disabled?: boolean
}

export interface LewRadioOption {
  label: string
  value: string
  disabled?: boolean
}

export interface LewSliderOption {
  label: string
  value: number
}

export interface LewSliderRangeOption {
  label: string
  value: number
}

export interface LewDatePickerPresetsOption {
  label: string
  value: string
}

export interface LewCascaderOption {
  label: string
  key: string
  value: string
  level?: number
  labelPaths?: string[]
  valuePaths?: string[]
  isLeaf?: boolean
  loading?: boolean
  disabled?: boolean
  parentLabelPaths?: string[]
  parentValuePaths?: string[]
  children?: LewCascaderOption[]
}

export interface LewTreeDataSource {
  label: string
  key: string
  level: number
  isLeaf?: boolean
  loading?: boolean
  disabled?: boolean
  parentKey?: string
  treeIndex?: number
  labelPaths?: string[]
  valueKeys?: string[]
  parentKeyPaths?: string[]
  parentLabelPaths?: string[]
  allNodeValues: string[]
  leafNodeValues: string[]
  children?: LewTreeDataSource[]
}

export interface LewUploadFileItem {
  key: string
  name?: string
  url?: string
  status?: LewUploadStatus
  percent?: number
  file?: File
  size?: number
  type?: string
  lastModifiedDate?: string
  lastModified?: number
}

export interface LewSelectSearchMethodParams {
  options?: LewSelectOption[]
  keyword?: string
}

export interface LewTreeSelectSearchMethodParams {
  item?: LewTreeDataSource
  keyword?: string
}

export interface LewSelectSearchMultipleMethodParams {
  options?: LewSelectMultipleOption[]
  keyword?: string
}
