<script setup lang="ts">
import type { LewTabsOption } from 'lew-ui/types'
import { useDebounceFn } from '@vueuse/core'
import { any2px, object2class } from 'lew-ui/utils'
import { tabsEmits } from './emits'
import { tabsProps } from './props'

const props = defineProps(tabsProps)
const emit = defineEmits(tabsEmits)
const tabsValue: Ref<string> = defineModel({
  required: true,
})

const tabsRef = ref()
const itemRef = ref([] as any)

const state = reactive({
  activeItemStyle: {} as any,
  curIndex: (props.options || []).findIndex(
    (e: LewTabsOption) => tabsValue.value === e.value,
  ),
  hidLine: 'all',
  isInit: false,
  isFirstRender: true, // 标记首次渲染，用于禁用初始滚动动画
})

watch(
  () => tabsValue.value,
  (v: string | number | undefined) => {
    nextTick(() => {
      selectItem(v, 'watch')
      init()
    })
  },
  { deep: true },
)

function initActiveItemStyle(index: number) {
  const activeRef = itemRef.value[index]

  // 确保 tabsRef 存在，避免访问 null 的属性
  if (!tabsRef.value || !activeRef) {
    return
  }

  if (
    tabsRef.value.scrollWidth > tabsRef.value.clientWidth
    && activeRef?.offsetLeft >= 0
  ) {
    const scrollLeft
      = activeRef?.offsetLeft
        - tabsRef.value.clientWidth / 2
        + activeRef?.offsetWidth / 2

    // 首次渲染使用 instant 滚动，后续使用 smooth 滚动
    if (state.isFirstRender) {
      tabsRef.value.scrollTo({ left: scrollLeft, behavior: 'instant' })
    }
    else {
      tabsRef.value.scrollLeft = scrollLeft
    }
  }

  state.activeItemStyle = {
    width: `${activeRef?.offsetWidth}px`,
    height: props.type === 'line' ? '' : `${activeRef?.offsetHeight}px`,
    transform: `translate(${activeRef?.offsetLeft}px,-50%)`,
  }
}

watch(
  () => props.size,
  () => {
    nextTick(() => {
      setTimeout(() => {
        const index = props.options.findIndex(
          e => tabsValue.value === e.value,
        )
        initActiveItemStyle(index)
      }, 250)
    })
  },
)

function init() {
  const index = props.options.findIndex(e => e.value === tabsValue.value)
  if (index >= 0) {
    initActiveItemStyle(index)
  }
  tabsScroll()
  setTimeout(() => {
    state.isInit = true
    state.isFirstRender = false // 首次渲染完成后，后续滚动使用 smooth 效果
  }, 100)
}

function selectItem(value: string | number | undefined, type?: string) {
  const index = props.options.findIndex(e => value === e.value)
  if (index >= 0) {
    const _item = props.options[index]
    if (tabsValue.value !== _item.value) {
      tabsValue.value = _item.value
    }
    initActiveItemStyle(index)
    if (type !== 'watch' && value !== tabsValue.value) {
      emit('change', _item.value, _item)
    }
    state.curIndex = index
  }
}

const debouncedInit = useDebounceFn(() => {
  init()
}, 250)

const getTabsWrapperClassName = computed(() => {
  const { type, round, disabled, readonly } = props
  return object2class('lew-tabs-wrapper', {
    type,
    round,
    hidLine: state.hidLine || !state.isInit,
    disabled,
    readonly,
  })
})

const getTabsClassName = computed(() => {
  const { type, round, size } = props
  return object2class('lew-tabs', {
    type,
    round,
    size,
  })
})

function tabsScroll() {
  // 确保 tabsRef 存在，避免访问 null 的属性
  if (!tabsRef.value) {
    return
  }

  if (tabsRef.value.scrollWidth > tabsRef.value.clientWidth) {
    if (tabsRef.value.scrollLeft > 5) {
      if (
        tabsRef.value.scrollLeft
        >= tabsRef.value.scrollWidth - tabsRef.value.clientWidth - 5
      ) {
        state.hidLine = 'right'
      }
      else {
        state.hidLine = ''
      }
    }
    else {
      state.hidLine = 'left'
    }
  }
  else {
    state.hidLine = 'all'
  }
}

onMounted(() => {
  nextTick(() => {
    init()
  })
  window.addEventListener('resize', debouncedInit, false)
})

const getItemStyle = computed(() => {
  if (!props.itemWidth || props.itemWidth === 'auto')
    return undefined
  return `width:${any2px(props.itemWidth)}`
})

const getTabsStyle = computed(() => {
  const width = any2px(props.width)
  if (!width || width === 'auto')
    return undefined
  // 没有固定项宽时，100% 只会把轨道背景拉满，标签仍按文字宽度
  if (width === '100%' && (!props.itemWidth || props.itemWidth === 'auto'))
    return undefined
  return `width:${width}`
})

onUnmounted(() => {
  window.removeEventListener('resize', debouncedInit)
})
</script>

<template>
  <div
    :style="getTabsStyle"
    class="lew-tabs-wrapper"
    :class="getTabsWrapperClassName"
  >
    <div :style="getTabsStyle" class="lew-tabs" :class="getTabsClassName">
      <div
        ref="tabsRef"
        class="lew-tabs-main hidden-scrollbar"
        @scroll="tabsScroll"
      >
        <div
          v-if="tabsValue"
          :style="state.activeItemStyle"
          class="lew-tabs-item-animation-active"
          :class="{ 'lew-tabs-item-isInit': state.isInit }"
        />
        <div
          v-for="item in props.options"
          :key="String(item.value)"
          :ref="(el: any) => itemRef.push(el)"
          class="lew-tabs-item"
          :style="getItemStyle"
          :class="{
            'lew-tabs-item-active': tabsValue === item.value,
            'lew-tabs-item-disabled': item.disabled,
          }"
          @click="selectItem(item.value)"
        >
          {{ item.label }}
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.lew-tabs-wrapper {
  display: inline-flex;
  position: relative;
  width: fit-content;
  max-width: 100%;
  border-radius: var(--lew-border-radius-small);
  box-shadow: var(--lew-form-box-shadow);
  overflow: hidden;
}

.lew-tabs-wrapper-round {
  border-radius: 35px;
}

.lew-tabs-wrapper::after {
  position: absolute;
  right: 0px;
  top: 0px;
  height: 100%;
  width: 10px;
  z-index: 9;
  content: '';
  opacity: 1;
  transition: opacity 0.2s;
  background: linear-gradient(to right, rgba(0, 0, 0, 0), rgba(0, 0, 0, 0.1));
}

.lew-tabs-wrapper::before {
  position: absolute;
  left: 0px;
  top: 0px;
  height: 100%;
  width: 12px;
  content: '';
  z-index: 9;
  opacity: 1;
  transition: opacity 0.2s;
  background: linear-gradient(to left, rgba(0, 0, 0, 0), rgba(0, 0, 0, 0.1));
}

.lew-tabs-wrapper-type-line {
  border-radius: 0px;
}

.lew-tabs-wrapper-type-line::before,
.lew-tabs-wrapper-type-line::after {
  display: none;
}

.lew-tabs-wrapper-hidLine-left::before,
.lew-tabs-wrapper-hidLine-all::after,
.lew-tabs-wrapper-hidLine-all::before,
.lew-tabs-wrapper-hidLine-right::after {
  opacity: 0;
}

.lew-tabs {
  display: inline-flex;
  align-items: center;
  position: relative;
  background: var(--lew-form-fill-bgcolor);
  border-radius: var(--lew-border-radius-small);
  user-select: none;
  width: max-content;
  max-width: 100%;
  height: 100%;
  box-sizing: border-box;
  overflow-x: auto;
  overflow-y: hidden;

  .lew-tabs-main {
    position: relative;
    display: inline-flex;
    align-items: center;
    width: max-content;
    max-width: 100%;
    height: 100%;
    gap: 3px;
    overflow-x: auto;
    overflow-y: hidden;
    scroll-behavior: smooth;
    padding: 0px 3px;
  }

  .lew-tabs-item {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    z-index: 9;
    box-sizing: border-box;
    border-radius: 6px;
    color: var(--lew-text-color-1);
    white-space: nowrap;
    cursor: pointer;
    flex-shrink: 0;
    height: calc(100% - 6px);
    transition:
      background-color 0.15s ease,
      color 0.15s ease;
  }

  .lew-tabs-item:hover:not(.lew-tabs-item-active) {
    background-color: var(--lew-tabs-hover-bgcolor, var(--lew-form-fill-bgcolor-hover));
    color: var(--lew-tabs-hover-text-color, var(--lew-text-color-1));
  }

  .lew-tabs-item-active {
    background-color: rgba(0, 0, 0, 0);
    color: var(--lew-tabs-active-text-color, var(--lew-text-color-1));
  }

  .lew-tabs-item-active:hover {
    background-color: rgba(0, 0, 0, 0);
    color: var(--lew-tabs-active-text-color, var(--lew-text-color-1));
  }

  .lew-tabs-item-disabled {
    opacity: var(--lew-disabled-opacity);
    pointer-events: none;
  }

  .lew-tabs-item-animation-active {
    position: absolute;
    top: 50%;
    left: 0px;
    z-index: 7;
    border-radius: 6px;
    background: var(--lew-tabs-active-color);
    box-shadow: 0px 0px 5px rgba(0, 0, 0, 0.08);
    transform: translateX(5px);
    box-sizing: border-box;
  }

  .lew-tabs-item-isInit {
    transition:
      transform var(--lew-form-transition-bezier),
      width var(--lew-form-transition-bezier),
      background-color var(--lew-form-transition-ease);
  }
}

.lew-tabs-size-small {
  height: var(--lew-form-item-height-small);

  .lew-tabs-item {
    padding: var(--lew-form-input-padding-small);
    min-width: var(--lew-form-item-height-small);
    font-size: var(--lew-form-font-size-small);
  }
}

.lew-tabs-size-medium {
  height: var(--lew-form-item-height-medium);

  .lew-tabs-item {
    padding: var(--lew-form-input-padding-medium);
    min-width: var(--lew-form-item-height-medium);
    font-size: 14px;
  }
}

.lew-tabs-size-large {
  height: var(--lew-form-item-height-large);

  .lew-tabs-item {
    padding: var(--lew-form-input-padding-large);
    min-width: var(--lew-form-item-height-large);
    font-size: 15px;
  }
}

.lew-tabs-wrapper-type-line {
  box-shadow: none;

  .lew-tabs-type-line {
    position: relative;
    background: none;
    border: none;
    border-radius: 0px;

    .lew-tabs-main {
      padding-bottom: 5px;
    }

    .lew-tabs-item:hover:not(.lew-tabs-item-active) {
      background: var(--lew-tabs-hover-bgcolor, var(--lew-form-fill-bgcolor-hover));
    }

    .lew-tabs-item-active {
      background: transparent;
      color: var(--lew-tabs-line-active-text-color, var(--lew-color-primary));
    }

    .lew-tabs-item-active:hover {
      background: transparent;
      color: var(--lew-tabs-line-active-text-color, var(--lew-color-primary));
      transition:
        background-color 0.15s ease,
        color 0.15s ease;
    }

    .lew-tabs-item-animation-active {
      position: absolute;
      top: auto;
      bottom: 1px;
      left: 0px;
      z-index: 9;
      height: 2px;
      border-radius: 0px;
      background: var(--lew-color-primary);
      transform: translateX(3px);
    }
  }
}

.lew-tabs-type-line:after {
  position: absolute;
  content: '';
  bottom: 2px;
  left: 3px;
  height: 2px;
  background-color: var(--lew-form-fill-bgcolor-hover);
  width: calc(100% - 6px);
}

.lew-tabs-round {
  border-radius: 35px;

  .lew-tabs-item {
    border-radius: 35px;
  }

  .lew-tabs-item-animation-active {
    border-radius: 35px;
  }
}

.lew-tabs-wrapper-disabled {
  opacity: var(--lew-disabled-opacity);
  pointer-events: none; //鼠标点击不可修改
}

.lew-tabs-wrapper-readonly {
  pointer-events: none; //鼠标点击不可修改
}
</style>
