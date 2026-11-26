<script lang="ts" setup>
import { object2class } from 'lew-ui/utils'
import { radioEmits } from './emits'
import { radioProps } from './props'

const props = defineProps(radioProps)

const emit = defineEmits(radioEmits)

function setChecked() {
  emit('change')
}

const getRadioClassName = computed(() => {
  const { block, checked, iconable, size, disabled, round, readonly } = props
  const unicon = !iconable && block
  return object2class('lew-radio', {
    block,
    checked,
    unicon,
    size,
    disabled,
    round,
    readonly,
  })
})
</script>

<template>
  <div class="lew-radio" :class="getRadioClassName" @click.stop="setChecked">
    <div v-if="iconable || (!iconable && !block)" class="lew-radio-icon-box">
      <span class="lew-radio-dot" />
    </div>
    <span v-if="label" class="lew-radio-label"> {{ label }}</span>
  </div>
</template>

<style lang="scss" scoped>
.lew-radio {
  // 组件级 CSS 变量定义
  --lew-radio-icon-bg: var(--lew-radio-bgcolor);
  --lew-radio-icon-border: var(--lew-radio-border-color);
  --lew-radio-icon-color: transparent;
  --lew-radio-icon-bg-hover: var(--lew-radio-bgcolor-hover);
  --lew-radio-icon-border-hover: var(--lew-radio-border-color-hover);

  // checked：外圈和圆心都用主色，底保持表面色，形成单选圆点
  --lew-radio-dot-size: 8px;
  --lew-radio-checked-icon-bg: var(--lew-radio-bgcolor);
  --lew-radio-checked-icon-border: var(--lew-color-radio-primary-checked-icon-border);
  --lew-radio-checked-icon-color: var(--lew-color-radio-primary-checked-icon-border);
  --lew-radio-checked-icon-bg-hover: var(--lew-radio-bgcolor);
  --lew-radio-checked-icon-border-hover: var(--lew-color-radio-primary-checked-icon-border-hover);
  --lew-radio-checked-icon-color-hover: var(--lew-color-radio-primary-checked-icon-border-hover);

  // block 模式 checked 状态
  --lew-radio-block-checked-bg: var(--lew-color-radio-primary-block-checked-bg);
  --lew-radio-block-checked-border: var(--lew-color-radio-primary-block-checked-border);
  --lew-radio-block-checked-color: var(--lew-color-radio-primary-block-checked-color);
  --lew-radio-block-checked-icon-bg: var(--lew-radio-block-bgcolor);
  --lew-radio-block-checked-icon-border: var(--lew-color-radio-primary-block-checked-icon-color);
  --lew-radio-block-checked-icon-color: var(--lew-color-radio-primary-block-checked-icon-color);

  display: inline-flex;
  align-items: center;
  user-select: none;
  cursor: pointer;
  color: var(--lew-text-color-1);
  font-size: 0px;
  transition:
    background-color var(--lew-form-transition-ease),
    color var(--lew-form-transition-ease),
    border-color var(--lew-form-transition-ease);
  white-space: nowrap;
  box-sizing: border-box;
  border: var(--lew-form-border-width) transparent solid;

  .lew-radio-icon-box {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 18px;
    height: 18px;
    border: var(--lew-form-border-width) var(--lew-radio-icon-border) solid;
    box-sizing: border-box;
    border-radius: 50%;
    transition:
      background-color var(--lew-form-transition-ease),
      border-color var(--lew-form-transition-ease);
    background-color: var(--lew-radio-icon-bg);
    box-shadow: var(--lew-form-box-shadow);

    .lew-radio-dot {
      width: var(--lew-radio-dot-size);
      height: var(--lew-radio-dot-size);
      border-radius: 50%;
      background-color: var(--lew-radio-icon-color);
      transform: scale(0);
      opacity: 0;
      transition:
        transform var(--lew-form-transition-bezier),
        opacity var(--lew-form-transition-ease),
        background-color var(--lew-form-transition-ease);
    }
  }

  .lew-radio-label {
    margin-left: 6px;
  }
}

.lew-radio-size-small {
  --lew-radio-dot-size: 6px;

  .lew-radio-label {
    font-size: 13px;
  }

  .lew-radio-icon-box {
    width: 16px;
    height: 16px;
  }
}

.lew-radio-size-medium {
  --lew-radio-dot-size: 8px;

  .lew-radio-label {
    font-size: 14px;
  }

  .lew-radio-icon-box {
    width: 18px;
    height: 18px;
  }
}

.lew-radio-size-large {
  --lew-radio-dot-size: 10px;

  .lew-radio-label {
    font-size: 15px;
  }

  .lew-radio-icon-box {
    width: 20px;
    height: 20px;
  }
}

.lew-radio-size-small.lew-radio-block {
  --lew-radio-dot-size: 5px;
  height: var(--lew-form-item-height-small);
  padding: 3px 8px 3px 7px;

  .lew-radio-icon-box {
    width: 13px;
    height: 13px;
  }
}

.lew-radio-size-medium.lew-radio-block {
  --lew-radio-dot-size: 6px;
  height: var(--lew-form-item-height-medium);
  padding: 3px 10px 3px 8px;

  .lew-radio-icon-box {
    width: 14px;
    height: 14px;
  }
}

.lew-radio-size-large.lew-radio-block {
  --lew-radio-dot-size: 7px;
  height: var(--lew-form-item-height-large);
  padding: 3px 12px 3px 9px;

  .lew-radio-icon-box {
    width: 15px;
    height: 15px;
  }
}

.lew-radio-unicon.lew-radio-block {
  padding: 4px 12px;

  .lew-radio-label {
    margin-left: 0px;
  }
}

.lew-radio-unicon.lew-radio-checked.lew-radio-block {
  .lew-radio-label {
    color: var(--lew-radio-color);
  }
}

.lew-radio:hover {
  .lew-radio-icon-box {
    border: var(--lew-form-border-width) var(--lew-radio-icon-border-hover) solid;
    background: var(--lew-radio-icon-bg-hover);
  }
}

.lew-radio-block {
  background: transparent;
  border: var(--lew-form-border-width) var(--lew-form-border-color) solid;
  border-radius: var(--lew-border-radius-small);
  box-shadow: var(--lew-form-box-shadow);

  .lew-radio-icon-box {
    box-shadow: none;
    background-color: var(--lew-radio-block-bgcolor);
  }

  .lew-radio-label {
    margin-left: 4px;
  }
}

.lew-radio-checked.lew-radio-block {
  border: var(--lew-form-border-width) var(--lew-radio-block-checked-border) solid;
  background: var(--lew-radio-block-checked-bg);
  color: var(--lew-radio-block-checked-color);
}

.lew-radio-checked.lew-radio-block:hover {
  border: var(--lew-form-border-width) var(--lew-radio-block-checked-border) solid;
  background: var(--lew-radio-block-checked-bg);
}

.lew-radio-round {
  border-radius: 50px;

  .lew-radio-icon-box {
    border-radius: 50%;
  }
}

.lew-radio-block:hover:not(.lew-radio-checked) {
  background: transparent;
  border-color: var(--lew-form-border-color-hover);

  .lew-radio-icon-box {
    border-color: var(--lew-form-border-color-hover);
    background: transparent;
  }
}

.lew-radio-checked:not(.lew-radio-block) {
  // 单选逻辑：选中后不允许取消，移除 cursor 指针效果
  cursor: default;

  .lew-radio-icon-box {
    border: var(--lew-form-border-width) var(--lew-radio-checked-icon-border) solid;
    background: var(--lew-radio-checked-icon-bg);

    .lew-radio-dot {
      transform: scale(1);
      opacity: 1;
      background-color: var(--lew-radio-checked-icon-color);
    }
  }
}

.lew-radio-checked:not(.lew-radio-block):hover {
  .lew-radio-icon-box {
    // 单选逻辑：选中后不允许取消，移除 hover 效果
    border: var(--lew-form-border-width) var(--lew-radio-checked-icon-border) solid;
    background: var(--lew-radio-checked-icon-bg);

    .lew-radio-dot {
      background-color: var(--lew-radio-checked-icon-color);
    }
  }
}

.lew-radio-block.lew-radio-checked {
  // 单选逻辑：选中后不允许取消，移除 cursor 指针效果
  cursor: default;

  .lew-radio-icon-box {
    border: var(--lew-form-border-width) var(--lew-radio-block-checked-icon-border) solid;
    background: var(--lew-radio-block-checked-icon-bg);

    .lew-radio-dot {
      transform: scale(1);
      opacity: 1;
      background-color: var(--lew-radio-block-checked-icon-color);
    }
  }
}

.lew-radio-block.lew-radio-checked:hover {
  // 单选逻辑：选中后不允许取消，移除 hover 效果
  border: var(--lew-form-border-width) var(--lew-radio-block-checked-border) solid;
  background: var(--lew-radio-block-checked-bg);

  .lew-radio-icon-box {
    border: var(--lew-form-border-width) var(--lew-radio-block-checked-icon-border) solid;
  }
}

.lew-radio-disabled {
  opacity: var(--lew-disabled-opacity);
  pointer-events: none; //鼠标点击不可修改
}

.lew-radio-readonly {
  pointer-events: none; //鼠标点击不可修改
}
</style>
