<script setup lang="ts">
import type { LewFormGroup, LewFormOption } from 'lew-ui/types'
import { useDebounceFn } from '@vueuse/core'
import { Parser } from 'expr-eval-fork'
import CommonIcon from 'lew-ui/_components/CommonIcon.vue'
import { LewCollapseTransition } from 'lew-ui/components/data/collapse'
import {
  any2px,
  formatFormByMap,
  getFormItemRequired,
  retrieveNestedFieldValue,
} from 'lew-ui/utils'
import { ref } from 'vue'
import { object } from 'yup'
import * as Yup from 'yup'
import { formEmits } from './emits'
import LewFormItem from './LewFormItem.vue'
import LewGetLabelWidth from './LewGetLabelWidth.vue'
import { formProps } from './props'

const props = defineProps(formProps)
const emit = defineEmits(formEmits)

const formMap = ref<Record<string, any>>({})
const formLabelRef = ref()
const autoLabelWidth = ref(0)
const formItemRefMap = ref<Record<string, any>>({})
const parser = new Parser()

const componentOptions = computed<LewFormOption[]>(() => props.options || [])
const formGroups = computed<LewFormGroup[]>(() => props.groups || [])
const hasGroups = computed(() => formGroups.value.length > 0)

const allOptions = computed<LewFormOption[]>(() => {
  if (!hasGroups.value)
    return componentOptions.value
  return [
    ...componentOptions.value,
    ...formGroups.value.flatMap(group => group.options || []),
  ]
})

const normalizePropCache = new Map<
  string | boolean | ((formData: Record<string, any>) => boolean),
  (formData: Record<string, any>) => boolean
>()

function normalizeProp(
  value: string | boolean | ((formData: Record<string, any>) => boolean) | undefined,
) {
  if (value === undefined) {
    return () => false
  }

  if (normalizePropCache.has(value)) {
    return normalizePropCache.get(value)!
  }

  const normalized = (formData: Record<string, any>) => {
    if (typeof value === 'function') {
      return value(formData)
    }
    if (typeof value === 'string') {
      try {
        return Boolean(parser.evaluate(value, formData))
      }
      catch {
        return false
      }
    }
    return Boolean(value)
  }

  normalizePropCache.set(value, normalized)
  return normalized
}

let formSchemaCacheKey = ''
let cachedFormSchema: any = null

function createFormSchema(options: LewFormOption[]) {
  const schemaMap = options.reduce<Record<string, any>>((acc, item) => {
    if (item.field && item.rule) {
      acc[item.field]
        = typeof item.rule === 'string'
          ? new Function('Yup', `return ${item.rule}`)(Yup)
          : item.rule
    }
    return acc
  }, {})

  return object().shape(schemaMap)
}

const formSchema = computed(() => {
  const options = allOptions.value
  const keyParts: string[] = []

  for (const item of options) {
    if (item.field && item.rule) {
      keyParts.push(
        `${item.field}:${typeof item.rule === 'string' ? item.rule : 'object'}`,
      )
    }
  }

  const currentKey = keyParts.join('|')
  if (currentKey === formSchemaCacheKey && cachedFormSchema) {
    return cachedFormSchema
  }

  const schema = createFormSchema(options)
  formSchemaCacheKey = currentKey
  cachedFormSchema = schema
  return schema
})

const gridTemplateColumns = computed(() => `repeat(${props.columns}, minmax(0, 1fr))`)

function getForm() {
  const formData = formatFormByMap(toRaw(formMap.value))
  const result: Record<string, any> = { ...formData }

  for (const item of allOptions.value) {
    if (item.outputFormat && item.field && result[item.field] !== undefined) {
      const _value = item.outputFormat({ item, value: result[item.field] })
      if (typeof _value === 'object' && _value !== null && !Array.isArray(_value)) {
        delete result[item.field]
        Object.assign(result, _value)
      }
      else {
        result[item.field] = _value
      }
    }
  }
  return result
}

function setForm(value: any = {}) {
  for (const item of allOptions.value) {
    if (!item.field)
      continue
    let v = retrieveNestedFieldValue(value, item.field)
    if (item.inputFormat) {
      v = item.inputFormat({ item, value: v })
    }
    resetFieldError(item.field, true)
    formMap.value[item.field] = v
  }
}

function resetError() {
  for (const field of Object.keys(formItemRefMap.value)) {
    resetFieldError(field)
  }
}

function resetFieldError(field: string, ignore = false) {
  const ref = formItemRefMap.value[field]
  if (!ref)
    return
  ref.setIgnoreValidate(ignore)
  ref.setError('')
}

function getGroupKey(group: LewFormGroup, index: number) {
  return group.key || `__lew_form_group_${index}`
}

const collapsedMap = ref<Record<string, boolean>>({})

watch(
  formGroups,
  (groups) => {
    const next: Record<string, boolean> = {}
    groups.forEach((group, index) => {
      const key = getGroupKey(group, index)
      next[key] = collapsedMap.value[key] ?? Boolean(group.collapsible && group.collapsed)
    })
    collapsedMap.value = next
  },
  { immediate: true },
)

function isGroupCollapsed(group: LewFormGroup, index: number) {
  return Boolean(group.collapsible) && Boolean(collapsedMap.value[getGroupKey(group, index)])
}

function isGroupVisible(group: LewFormGroup) {
  return group.visible === undefined || normalizeProp(group.visible)(formMap.value)
}

function toggleGroup(key: string, collapsed?: boolean) {
  if (!(key in collapsedMap.value))
    return
  collapsedMap.value[key] = collapsed ?? !collapsedMap.value[key]
}

function handleGroupToggle(group: LewFormGroup, index: number) {
  if (group.collapsible) {
    toggleGroup(getGroupKey(group, index))
  }
}

const fieldMetaMap = computed(() => {
  const map = new Map<string, { item: LewFormOption, group?: LewFormGroup, groupKey?: string }>()
  for (const item of componentOptions.value) {
    if (item.field)
      map.set(item.field, { item })
  }
  formGroups.value.forEach((group, index) => {
    const groupKey = getGroupKey(group, index)
    for (const item of group.options || []) {
      if (item.field)
        map.set(item.field, { item, group, groupKey })
    }
  })
  return map
})

// 隐藏的表单项（或其所在分组隐藏）不参与校验结果，避免出现用户看不到的错误
function isFieldVisible(field: string) {
  const meta = fieldMetaMap.value.get(field)
  if (!meta)
    return true
  if (meta.group && !isGroupVisible(meta.group))
    return false
  return meta.item.visible === undefined || normalizeProp(meta.item.visible)(formMap.value)
}

function validate() {
  return new Promise<boolean>((resolve) => {
    const refMap = formItemRefMap.value

    for (const field of Object.keys(refMap)) {
      resetFieldError(field, false)
    }

    formSchema.value
      .validate(formMap.value, { abortEarly: false })
      .then(() => resolve(true))
      .catch((error: any) => {
        const inner: any[] = Array.isArray(error?.inner) ? error.inner : []
        if (!inner.length) {
          resolve(false)
          return
        }

        let valid = true
        for (const item of inner) {
          const path = String(item.path || '').replace(/^\["?|"?\]$/g, '')
          if (!isFieldVisible(path))
            continue
          valid = false
          refMap[path]?.setError(item.message)
          const groupKey = fieldMetaMap.value.get(path)?.groupKey
          if (groupKey)
            toggleGroup(groupKey, false)
        }
        resolve(valid)
      })
  })
}

onMounted(() => {
  if (props.labelWidth === 'auto') {
    autoLabelWidth.value = formLabelRef.value?.getWidth() ?? 0
  }
  emit('mounted')
})

provide('formMethods', props.formMethods)
provide('formSchema', formSchema)
provide('formData', formMap)

watch(
  [() => props.size, allOptions],
  () => {
    if (props.labelWidth === 'auto') {
      nextTick(() => {
        autoLabelWidth.value = formLabelRef.value?.getWidth() ?? 0
      })
    }
  },
  { flush: 'post' },
)

const GAP_MAP: Record<string, string> = {
  small: '24px',
  medium: '26px',
  large: '28px',
}

const GROUP_GAP_MAP: Record<string, string> = {
  small: '32px',
  medium: '36px',
  large: '40px',
}

const getFormStyle = computed(() => {
  if (hasGroups.value) {
    return {
      width: any2px(props.width),
      minWidth: '320px',
      gap: GROUP_GAP_MAP[props.size] || '36px',
    }
  }
  return {
    width: any2px(props.width),
    minWidth: '320px',
    gap: GAP_MAP[props.size] || '26px',
    gridTemplateColumns: gridTemplateColumns.value,
  }
})

function getGridStyle(columns?: number) {
  return {
    gap: GAP_MAP[props.size] || '26px',
    gridTemplateColumns: `repeat(${columns || props.columns}, minmax(0, 1fr))`,
  }
}

const getLabelWidth = computed(() => {
  if (props.labelWidth === 'auto') {
    return any2px(autoLabelWidth.value || 'auto')
  }
  return any2px(props.labelWidth)
})

function setItemRef(field: string, el: any) {
  if (el) {
    formItemRefMap.value[field] = el
  }
  else {
    delete formItemRefMap.value[field]
  }
}

const itemPropsCache = new Map<string, any>()

// 预创建默认函数，避免每次调用 getItemProps 时重复创建
const defaultDisabledFn = () => Boolean(props.disabled)
const defaultReadonlyFn = () => Boolean(props.readonly)
const defaultVisibleFn = () => true

function getItemProps(item: LewFormOption) {
  const fieldKey = item.field || `__index_${allOptions.value.indexOf(item)}`
  const currentLabelWidth = getLabelWidth.value
  const cacheKeyFull = `${fieldKey}_${props.direction}_${props.size}_${currentLabelWidth}`

  const cached = itemPropsCache.get(cacheKeyFull)
  if (cached) {
    return cached
  }

  const baseProps: any = {
    direction: props.direction,
    size: props.size,
    labelWidth: currentLabelWidth,
    ...item,
    required: getFormItemRequired(item),
    disabled: item.disabled ? normalizeProp(item.disabled) : defaultDisabledFn,
    readonly: item.readonly ? normalizeProp(item.readonly) : defaultReadonlyFn,
    visible: item.visible !== undefined ? normalizeProp(item.visible) : defaultVisibleFn,
  }

  itemPropsCache.set(cacheKeyFull, baseProps)

  // LRU 策略：缓存超过 100 条时删除最早的
  if (itemPropsCache.size > 100) {
    const firstKey = itemPropsCache.keys().next().value
    if (firstKey) {
      itemPropsCache.delete(firstKey)
    }
  }

  return baseProps
}

const handleChange = useDebounceFn(() => {
  emit('change', getForm())
}, 100)

// 合并 watch：当影响 itemProps 缓存的依赖变化时清理缓存
watch(
  [() => props.direction, () => props.size, getLabelWidth, allOptions],
  () => {
    itemPropsCache.clear()
  },
  { deep: false },
)

defineExpose({ getForm, setForm, resetError, validate, toggleGroup })
</script>

<template>
  <form
    class="lew-form"
    :class="{ 'lew-form-grouped': hasGroups }"
    :style="getFormStyle"
    novalidate
    @submit.prevent
  >
    <LewGetLabelWidth
      v-if="labelWidth === 'auto'"
      ref="formLabelRef"
      :size="size"
      :options="allOptions"
    />
    <template v-if="hasGroups">
      <div
        v-if="componentOptions.length"
        class="lew-form-grid"
        :style="getGridStyle()"
      >
        <LewFormItem
          v-for="item in componentOptions"
          :ref="(el: any) => setItemRef(item.field, el)"
          :key="item.field"
          v-model="formMap[item.field]"
          v-bind="getItemProps(item)"
          @change="handleChange"
        />
      </div>
      <section
        v-for="(group, index) in formGroups"
        v-show="isGroupVisible(group)"
        :key="getGroupKey(group, index)"
        class="lew-form-group"
        :class="[
          `lew-form-group-size-${size}`,
          {
            'lew-form-group-collapsible': group.collapsible,
            'lew-form-group-collapsed': isGroupCollapsed(group, index),
            'lew-form-group-headless': !group.title && !group.description && !group.collapsible,
          },
        ]"
      >
        <div
          v-if="group.title || group.description || group.collapsible"
          class="lew-form-group-header"
          :role="group.collapsible ? 'button' : undefined"
          :tabindex="group.collapsible ? 0 : undefined"
          :aria-expanded="group.collapsible ? !isGroupCollapsed(group, index) : undefined"
          @click="handleGroupToggle(group, index)"
          @keydown.enter.space.prevent="handleGroupToggle(group, index)"
        >
          <div class="lew-form-group-heading">
            <div v-if="group.title" class="lew-form-group-title">
              {{ group.title }}
            </div>
            <div v-if="group.description" class="lew-form-group-description">
              {{ group.description }}
            </div>
          </div>
          <CommonIcon
            v-if="group.collapsible"
            class="lew-form-group-arrow"
            type="chevron-down"
            :size="16"
          />
        </div>
        <LewCollapseTransition>
          <div v-show="!isGroupCollapsed(group, index)" class="lew-form-group-body">
            <div class="lew-form-grid" :style="getGridStyle(group.columns)">
              <LewFormItem
                v-for="item in group.options"
                :ref="(el: any) => setItemRef(item.field, el)"
                :key="item.field"
                v-model="formMap[item.field]"
                v-bind="getItemProps(item)"
                @change="handleChange"
              />
            </div>
          </div>
        </LewCollapseTransition>
      </section>
    </template>
    <template v-else>
      <LewFormItem
        v-for="item in componentOptions"
        :ref="(el: any) => setItemRef(item.field, el)"
        :key="item.field"
        v-model="formMap[item.field]"
        v-bind="getItemProps(item)"
        @change="handleChange"
      />
    </template>
  </form>
</template>

<style lang="scss" scoped>
.lew-form {
  width: 100%;
  display: grid;
  flex-shrink: 0;
  margin: 0;
}

.lew-form-grouped {
  display: flex;
  flex-direction: column;
}

.lew-form-grid {
  width: 100%;
  display: grid;
}

.lew-form-group {
  width: 100%;

  .lew-form-group-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding-bottom: 12px;
    border-bottom: var(--lew-border);
    user-select: none;
  }

  .lew-form-group-heading {
    display: flex;
    flex-direction: column;
    gap: 4px;
    min-width: 0;
  }

  .lew-form-group-title {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    color: var(--lew-text-color-1);
    font-weight: 600;
    line-height: 1.5;

    &::before {
      content: '';
      flex-shrink: 0;
      width: 3px;
      height: 0.9em;
      border-radius: 2px;
      background-color: var(--lew-color-primary);
    }
  }

  .lew-form-group-description {
    color: var(--lew-text-color-5);
    line-height: 1.5;
  }

  .lew-form-group-arrow {
    flex-shrink: 0;
    color: var(--lew-text-color-5);
    transition: transform var(--lew-form-transition-bezier);
  }
}

.lew-form-group-collapsible {
  .lew-form-group-header {
    cursor: pointer;
    border-radius: var(--lew-border-radius-mini);
    outline: none;

    &:focus-visible {
      box-shadow: 0 0 0 2px var(--lew-color-primary-light);
    }

    &:hover .lew-form-group-arrow {
      color: var(--lew-text-color-1);
    }
  }
}

.lew-form-group-collapsed {
  .lew-form-group-arrow {
    transform: rotate(-90deg);
  }
}

.lew-form-group-size-small {
  .lew-form-group-title {
    font-size: 14px;
  }

  .lew-form-group-description {
    font-size: 12px;
  }

  .lew-form-group-body {
    padding-top: 20px;
  }
}

.lew-form-group-size-medium {
  .lew-form-group-title {
    font-size: 15px;
  }

  .lew-form-group-description {
    font-size: 13px;
  }

  .lew-form-group-body {
    padding-top: 24px;
  }
}

.lew-form-group-size-large {
  .lew-form-group-title {
    font-size: 16px;
  }

  .lew-form-group-description {
    font-size: 14px;
  }

  .lew-form-group-body {
    padding-top: 28px;
  }
}

.lew-form-group.lew-form-group-headless .lew-form-group-body {
  padding-top: 0;
}
</style>
