import type { LewDirection, LewFormGroup, LewFormOption, LewSize } from 'lew-ui'
import dayjs from 'dayjs'
import { Parser } from 'expr-eval-fork'
import * as Yup from 'yup'

export const DESIGNER_ITEM_TYPES = [
  'input',
  'textarea',
  'input-number',
  'input-tag',
  'select',
  'radio-group',
  'checkbox-group',
  'checkbox',
  'switch',
  'date-picker',
  'date-range-picker',
  'tabs',
  'cascader',
  'tree-select',
  'slider',
  'slider-range',
  'rate',
  'color-picker',
] as const

export interface DesignerFormProps {
  columns?: number
  direction?: LewDirection
  size?: LewSize
  labelWidth?: string
  options?: LewFormOption[]
  groups?: LewFormGroup[]
}

export interface DesignerSchema {
  title: string
  description?: string
  form: DesignerFormProps
}

export interface DesignerStats {
  groups: number
  fields: number
}

export interface DesignerMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  status?: 'pending' | 'done' | 'error' | 'stopped'
  errorCode?: string
  reasoning?: string
  received?: number
  stats?: DesignerStats
  snapshot?: DesignerSchema
}

const FIELD_PATTERN = /^[a-z_$][\w$]*(?:\.[a-z_$][\w$]*)*$/i
const KEY_PATTERN = /^[a-z_$][\w$]*$/i
const GRID_AREA_PART_PATTERN = /^(?:auto|\d+|span\s+\d+)$/i
const LABEL_WIDTH_PATTERN = /^(?:auto|\d+(?:px)?)$/
const UNSAFE_RULE_PATTERN
  = /=>|\bfunction\b|\bnew\b|constructor|prototype|__proto__|\bimport\b|\brequire\b|window|document|globalThis|\beval\b|fetch|XMLHttpRequest|Storage|cookie|location|setTimeout|setInterval|[`;]/
const DROPPED_PROP_KEYS = new Set([
  'request',
  'initMethod',
  'initMethodId',
  'searchMethod',
  'searchMethodId',
  'loadMethod',
  'loadMethodId',
  'formatTooltip',
  'uploadHelper',
  'uploadHelperId',
  'change',
  'click',
])
const CHOICE_TYPES = new Set(['select', 'radio-group', 'checkbox-group', 'tabs'])
const expressionParser = new Parser()

function isPlainObject(value: unknown): value is Record<string, any> {
  return Object.prototype.toString.call(value) === '[object Object]'
}

function toText(value: unknown, maxLength = 200) {
  if (typeof value === 'number')
    return String(value)
  return typeof value === 'string' ? value.trim().slice(0, maxLength) : ''
}

function toInteger(value: unknown, min: number, max: number) {
  const num = Number(value)
  if (!Number.isInteger(num) || num < min || num > max)
    return undefined
  return num
}

function sanitizeValue(value: unknown, depth = 0): unknown {
  if (depth > 8)
    return undefined
  if (typeof value === 'string' || typeof value === 'boolean' || value === null)
    return value
  if (typeof value === 'number')
    return Number.isFinite(value) ? value : undefined
  if (Array.isArray(value)) {
    return value
      .map(item => sanitizeValue(item, depth + 1))
      .filter(item => item !== undefined)
  }
  if (isPlainObject(value)) {
    const result: Record<string, unknown> = {}
    for (const [key, item] of Object.entries(value)) {
      if (DROPPED_PROP_KEYS.has(key))
        continue
      const sanitized = sanitizeValue(item, depth + 1)
      if (sanitized !== undefined)
        result[key] = sanitized
    }
    return result
  }
  return undefined
}

function normalizeChoiceValue(value: unknown) {
  if (typeof value === 'number' && Number.isFinite(value))
    return value
  if (typeof value === 'boolean')
    return String(value)
  return toText(value)
}

function normalizeChoiceOptions(list: unknown) {
  if (!Array.isArray(list))
    return []
  return list
    .map((item) => {
      if (typeof item === 'string' || typeof item === 'number')
        return { label: String(item), value: item }
      if (!isPlainObject(item))
        return null
      const label = toText(item.label ?? item.value)
      if (!label)
        return null
      const value = normalizeChoiceValue(item.value ?? item.label)
      return item.disabled === true ? { label, value, disabled: true } : { label, value }
    })
    .filter(Boolean)
}

function normalizeTreeOptions(list: unknown, keyName: 'value' | 'key', depth = 0): Record<string, any>[] {
  if (!Array.isArray(list) || depth > 6)
    return []
  return list
    .map((item) => {
      if (!isPlainObject(item))
        return null
      const label = toText(item.label)
      if (!label)
        return null
      const node: Record<string, any> = {
        label,
        [keyName]: toText(item[keyName] ?? item.value ?? item.key ?? item.label),
      }
      const children = normalizeTreeOptions(item.children, keyName, depth + 1)
      if (children.length)
        node.children = children
      return node
    })
    .filter((item): item is Record<string, any> => Boolean(item))
}

function normalizeRule(rule: unknown) {
  if (typeof rule !== 'string')
    return undefined
  const source = rule.trim()
  if (!source.startsWith('Yup.') || source.length > 600 || UNSAFE_RULE_PATTERN.test(source))
    return undefined
  try {
    const schema = new Function('Yup', `return ${source}`)(Yup)
    return Yup.isSchema(schema) ? source : undefined
  }
  catch {
    return undefined
  }
}

function normalizeCondition(value: unknown) {
  if (typeof value === 'boolean')
    return value
  if (typeof value !== 'string')
    return undefined
  const source = value.trim()
  if (!source || source.length > 300)
    return undefined
  try {
    expressionParser.parse(source)
    return source
  }
  catch {
    return undefined
  }
}

function normalizeGridArea(value: unknown) {
  if (typeof value !== 'string')
    return undefined
  const parts = value.split('/').map(part => part.trim())
  if (parts.length > 4 || !parts.every(part => GRID_AREA_PART_PATTERN.test(part)))
    return undefined
  return parts.join(' / ')
}

function normalizeItemProps(as: string, rawProps: unknown, label: string) {
  const props = (isPlainObject(rawProps) ? sanitizeValue(rawProps) : {}) as Record<string, any>

  if (CHOICE_TYPES.has(as)) {
    props.options = normalizeChoiceOptions(props.options)
  }
  if (as === 'tabs') {
    if (props.width === '100%' && (!props.itemWidth || props.itemWidth === 'auto'))
      delete props.width
    if (props.itemWidth === 'auto')
      delete props.itemWidth
  }
  if (as === 'cascader') {
    props.options = normalizeTreeOptions(props.options, 'value')
  }
  if (as === 'tree-select') {
    props.dataSource = normalizeTreeOptions(props.dataSource ?? props.options, 'key')
    delete props.options
  }
  if (as === 'input-number' && !props.width) {
    props.width = '100%'
  }
  if (as === 'checkbox' && !props.label && label) {
    props.label = label
  }
  return props
}

interface NormalizeContext {
  usedFields: Set<string>
  index: number
}

function getUniqueField(field: string, usedFields: Set<string>) {
  let result = field
  let suffix = 2
  while (usedFields.has(result)) {
    result = `${field}${suffix}`
    suffix++
  }
  usedFields.add(result)
  return result
}

function normalizeItem(raw: unknown, context: NormalizeContext): LewFormOption | null {
  if (!isPlainObject(raw))
    return null
  const as = toText(raw.as)
  if (!(DESIGNER_ITEM_TYPES as readonly string[]).includes(as))
    return null

  context.index++
  const rawField = toText(raw.field)
  const field = getUniqueField(
    FIELD_PATTERN.test(rawField) ? rawField : `field${context.index}`,
    context.usedFields,
  )
  const label = toText(raw.label, 60)
  const item: LewFormOption = { field, label, as: as as LewFormOption['as'] }

  const tips = toText(raw.tips)
  if (tips)
    item.tips = tips
  const gridArea = normalizeGridArea(raw.gridArea)
  if (gridArea)
    item.gridArea = gridArea
  const rule = normalizeRule(raw.rule)
  if (rule)
    item.rule = rule
  for (const key of ['visible', 'disabled', 'readonly'] as const) {
    const condition = normalizeCondition(raw[key])
    if (condition !== undefined)
      item[key] = condition
  }

  const props = normalizeItemProps(as, raw.props, label)
  if (Object.keys(props).length)
    item.props = props
  return item
}

function normalizeItems(list: unknown, context: NormalizeContext) {
  if (!Array.isArray(list))
    return []
  return list
    .map(item => normalizeItem(item, context))
    .filter((item): item is LewFormOption => Boolean(item))
}

function normalizeGroup(raw: unknown, index: number, usedKeys: Set<string>, context: NormalizeContext): LewFormGroup | null {
  if (!isPlainObject(raw))
    return null
  const options = normalizeItems(raw.options, context)
  if (!options.length)
    return null

  const rawKey = toText(raw.key)
  const group: LewFormGroup = {
    key: getUniqueField(KEY_PATTERN.test(rawKey) ? rawKey : `group${index + 1}`, usedKeys),
    title: toText(raw.title, 60),
    options,
  }
  const description = toText(raw.description)
  if (description)
    group.description = description
  const columns = toInteger(raw.columns, 1, 4)
  if (columns)
    group.columns = columns
  if (raw.collapsible === true) {
    group.collapsible = true
    if (raw.collapsed === true)
      group.collapsed = true
  }
  const visible = normalizeCondition(raw.visible)
  if (visible !== undefined)
    group.visible = visible
  return group
}

export function normalizeFormProps(raw: unknown): DesignerFormProps {
  const source = isPlainObject(raw) ? raw : {}
  const context: NormalizeContext = { usedFields: new Set(), index: 0 }
  const usedGroupKeys = new Set<string>()
  const form: DesignerFormProps = {}

  const columns = toInteger(source.columns, 1, 4)
  if (columns)
    form.columns = columns
  if (source.direction === 'x' || source.direction === 'y')
    form.direction = source.direction
  if (['small', 'medium', 'large'].includes(source.size))
    form.size = source.size
  const labelWidth = toText(source.labelWidth)
  if (LABEL_WIDTH_PATTERN.test(labelWidth))
    form.labelWidth = /^\d+$/.test(labelWidth) ? `${labelWidth}px` : labelWidth

  form.options = normalizeItems(source.options, context)
  form.groups = Array.isArray(source.groups)
    ? source.groups
        .map((group, index) => normalizeGroup(group, index, usedGroupKeys, context))
        .filter((group): group is LewFormGroup => Boolean(group))
    : []
  return form
}

export function normalizeSchema(raw: unknown, fallbackTitle = ''): DesignerSchema {
  const source = isPlainObject(raw) ? raw : {}
  const schema: DesignerSchema = {
    title: toText(source.title, 60) || fallbackTitle,
    form: normalizeFormProps(isPlainObject(source.form) ? source.form : source),
  }
  const description = toText(source.description)
  if (description)
    schema.description = description
  return schema
}

export function parseAIResponse(text: string): Record<string, any> {
  const source = text
    .trim()
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/```\s*$/, '')
  const start = source.indexOf('{')
  const end = source.lastIndexOf('}')
  if (start === -1 || end <= start)
    throw new SyntaxError('No JSON object found')

  const json = source.slice(start, end + 1)
  try {
    return JSON.parse(json)
  }
  catch {
    // 模型偶尔会在正则里输出未转义的反斜杠（如 \d），补一次转义后再解析
    return JSON.parse(json.replace(/\\(?!["\\/bfnrtu])/g, '\\\\'))
  }
}

export function getSchemaStats(form: DesignerFormProps): DesignerStats {
  const groups = form.groups || []
  return {
    groups: groups.length,
    fields: (form.options || []).length + groups.reduce((total, group) => total + group.options.length, 0),
  }
}

export function getExportFileName(title: string) {
  const name = title.trim().replace(/[\\/:*?"<>|\s]+/g, '_') || 'form'
  return `${name}_${dayjs().format('YYYYMMDD_HHmmss')}.json`
}

const zhTemplate: DesignerSchema = {
  title: '员工入职登记',
  description: '用于新员工入职信息采集，可在右侧描述需求，让 AI 重新设计或调整这张表单',
  form: {
    direction: 'y',
    columns: 2,
    size: 'medium',
    options: [],
    groups: [
      {
        key: 'basic',
        title: '基本信息',
        description: '用于办理入职手续与身份核验',
        columns: 3,
        options: [
          { field: 'name', label: '姓名', as: 'input', rule: 'Yup.string().required(\'请输入姓名\')', props: { placeholder: '请输入姓名', clearable: true } },
          { field: 'gender', label: '性别', as: 'radio-group', rule: 'Yup.string().required(\'请选择性别\')', props: { options: [{ label: '男', value: 'male' }, { label: '女', value: 'female' }] } },
          { field: 'birthday', label: '出生日期', as: 'date-picker', props: { placeholder: '请选择出生日期' } },
          { field: 'idNumber', label: '身份证号', as: 'input', gridArea: 'auto / span 2', rule: 'Yup.string().required(\'请输入身份证号\').matches(/^\\d{17}[\\dXx]$/, \'身份证号格式不正确\')', props: { placeholder: '请输入 18 位身份证号', maxLength: 18, clearable: true } },
          { field: 'education', label: '最高学历', as: 'select', props: { placeholder: '请选择学历', options: [{ label: '高中及以下', value: 'high_school' }, { label: '大专', value: 'college' }, { label: '本科', value: 'bachelor' }, { label: '硕士', value: 'master' }, { label: '博士', value: 'doctor' }] } },
        ],
      },
      {
        key: 'contact',
        title: '联系方式',
        columns: 2,
        options: [
          { field: 'phone', label: '手机号', as: 'input', rule: 'Yup.string().required(\'请输入手机号\').matches(/^1[3-9]\\d{9}$/, \'手机号格式不正确\')', props: { placeholder: '请输入手机号', clearable: true } },
          { field: 'email', label: '个人邮箱', as: 'input', rule: 'Yup.string().email(\'邮箱格式不正确\')', props: { placeholder: '请输入个人邮箱', clearable: true } },
          { field: 'address', label: '现居住地址', as: 'textarea', gridArea: 'auto / span 2', props: { placeholder: '请输入详细地址', maxLength: 200, showCount: true } },
        ],
      },
      {
        key: 'job',
        title: '岗位信息',
        description: '由 HR 填写，试用期仅全职员工可见',
        columns: 2,
        options: [
          { field: 'employmentType', label: '用工类型', as: 'tabs', gridArea: 'auto / span 2', props: { options: [{ label: '全职', value: 'fulltime' }, { label: '兼职', value: 'parttime' }, { label: '实习', value: 'intern' }] } },
          { field: 'department', label: '所属部门', as: 'select', rule: 'Yup.string().required(\'请选择部门\')', props: { placeholder: '请选择部门', options: [{ label: '研发中心', value: 'rd' }, { label: '产品设计部', value: 'design' }, { label: '市场部', value: 'marketing' }, { label: '人力行政部', value: 'hr' }] } },
          { field: 'position', label: '岗位名称', as: 'input', rule: 'Yup.string().required(\'请输入岗位名称\')', props: { placeholder: '例如：前端工程师' } },
          { field: 'entryDate', label: '入职日期', as: 'date-picker', rule: 'Yup.string().required(\'请选择入职日期\')', props: { placeholder: '请选择入职日期' } },
          { field: 'probation', label: '试用期', as: 'select', visible: 'employmentType == \'fulltime\'', props: { placeholder: '请选择试用期', options: [{ label: '无试用期', value: '0' }, { label: '1 个月', value: '1' }, { label: '3 个月', value: '3' }, { label: '6 个月', value: '6' }] } },
        ],
      },
      {
        key: 'emergency',
        title: '紧急联系人',
        collapsible: true,
        columns: 3,
        options: [
          { field: 'emergencyName', label: '联系人姓名', as: 'input', rule: 'Yup.string().required(\'请输入联系人姓名\')', props: { placeholder: '请输入姓名' } },
          { field: 'emergencyRelation', label: '关系', as: 'select', props: { placeholder: '请选择关系', options: [{ label: '父母', value: 'parent' }, { label: '配偶', value: 'spouse' }, { label: '子女', value: 'child' }, { label: '朋友', value: 'friend' }] } },
          { field: 'emergencyPhone', label: '联系电话', as: 'input', rule: 'Yup.string().required(\'请输入联系电话\')', props: { placeholder: '请输入联系电话' } },
        ],
      },
      {
        key: 'other',
        title: '其他信息',
        description: '选填',
        collapsible: true,
        collapsed: true,
        columns: 1,
        options: [
          { field: 'skills', label: '技能标签', as: 'input-tag', props: { placeholder: '输入后回车添加' } },
          { field: 'remark', label: '备注', as: 'textarea', props: { placeholder: '其他需要说明的情况', maxLength: 300, showCount: true } },
        ],
      },
    ],
  },
}

const enTemplate: DesignerSchema = {
  title: 'Employee Onboarding',
  description: 'Collect information for new hires. Describe your needs on the right and let AI redesign or adjust this form.',
  form: {
    direction: 'y',
    columns: 2,
    size: 'medium',
    options: [],
    groups: [
      {
        key: 'basic',
        title: 'Basic Information',
        description: 'Used for onboarding paperwork and identity verification',
        columns: 3,
        options: [
          { field: 'name', label: 'Full Name', as: 'input', rule: 'Yup.string().required(\'Please enter the full name\')', props: { placeholder: 'Enter full name', clearable: true } },
          { field: 'gender', label: 'Gender', as: 'radio-group', rule: 'Yup.string().required(\'Please select a gender\')', props: { options: [{ label: 'Male', value: 'male' }, { label: 'Female', value: 'female' }] } },
          { field: 'birthday', label: 'Date of Birth', as: 'date-picker', props: { placeholder: 'Select date of birth' } },
          { field: 'idNumber', label: 'ID Number', as: 'input', gridArea: 'auto / span 2', rule: 'Yup.string().required(\'Please enter the ID number\')', props: { placeholder: 'Enter ID number', clearable: true } },
          { field: 'education', label: 'Education', as: 'select', props: { placeholder: 'Select education', options: [{ label: 'High School', value: 'high_school' }, { label: 'Associate', value: 'associate' }, { label: 'Bachelor', value: 'bachelor' }, { label: 'Master', value: 'master' }, { label: 'Doctorate', value: 'doctorate' }] } },
        ],
      },
      {
        key: 'contact',
        title: 'Contact',
        columns: 2,
        options: [
          { field: 'phone', label: 'Phone', as: 'input', rule: 'Yup.string().required(\'Please enter the phone number\')', props: { placeholder: 'Enter phone number', clearable: true } },
          { field: 'email', label: 'Personal Email', as: 'input', rule: 'Yup.string().email(\'Please enter a valid email\')', props: { placeholder: 'Enter personal email', clearable: true } },
          { field: 'address', label: 'Home Address', as: 'textarea', gridArea: 'auto / span 2', props: { placeholder: 'Enter full address', maxLength: 200, showCount: true } },
        ],
      },
      {
        key: 'job',
        title: 'Employment',
        description: 'Filled in by HR. Probation is only shown for full-time employees',
        columns: 2,
        options: [
          { field: 'employmentType', label: 'Employment Type', as: 'tabs', gridArea: 'auto / span 2', props: { options: [{ label: 'Full-time', value: 'fulltime' }, { label: 'Part-time', value: 'parttime' }, { label: 'Intern', value: 'intern' }] } },
          { field: 'department', label: 'Department', as: 'select', rule: 'Yup.string().required(\'Please select a department\')', props: { placeholder: 'Select department', options: [{ label: 'Engineering', value: 'rd' }, { label: 'Design', value: 'design' }, { label: 'Marketing', value: 'marketing' }, { label: 'HR & Admin', value: 'hr' }] } },
          { field: 'position', label: 'Position', as: 'input', rule: 'Yup.string().required(\'Please enter the position\')', props: { placeholder: 'e.g. Frontend Engineer' } },
          { field: 'entryDate', label: 'Start Date', as: 'date-picker', rule: 'Yup.string().required(\'Please select the start date\')', props: { placeholder: 'Select start date' } },
          { field: 'probation', label: 'Probation', as: 'select', visible: 'employmentType == \'fulltime\'', props: { placeholder: 'Select probation period', options: [{ label: 'None', value: '0' }, { label: '1 month', value: '1' }, { label: '3 months', value: '3' }, { label: '6 months', value: '6' }] } },
        ],
      },
      {
        key: 'emergency',
        title: 'Emergency Contact',
        collapsible: true,
        columns: 3,
        options: [
          { field: 'emergencyName', label: 'Contact Name', as: 'input', rule: 'Yup.string().required(\'Please enter the contact name\')', props: { placeholder: 'Enter name' } },
          { field: 'emergencyRelation', label: 'Relationship', as: 'select', props: { placeholder: 'Select relationship', options: [{ label: 'Parent', value: 'parent' }, { label: 'Spouse', value: 'spouse' }, { label: 'Child', value: 'child' }, { label: 'Friend', value: 'friend' }] } },
          { field: 'emergencyPhone', label: 'Contact Phone', as: 'input', rule: 'Yup.string().required(\'Please enter the contact phone\')', props: { placeholder: 'Enter phone number' } },
        ],
      },
      {
        key: 'other',
        title: 'Other',
        description: 'Optional',
        collapsible: true,
        collapsed: true,
        columns: 1,
        options: [
          { field: 'skills', label: 'Skills', as: 'input-tag', props: { placeholder: 'Press Enter to add' } },
          { field: 'remark', label: 'Remark', as: 'textarea', props: { placeholder: 'Anything else we should know', maxLength: 300, showCount: true } },
        ],
      },
    ],
  },
}

export function getTemplateSchema(locale: string): DesignerSchema {
  return structuredClone(locale === 'zh' ? zhTemplate : enTemplate)
}
