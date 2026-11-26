<script lang="ts" setup>
import CloseIcon from 'lew-ui/_components/CloseIcon.vue'
import CommonIcon from 'lew-ui/_components/CommonIcon.vue'
import { locale } from 'lew-ui/locals'

const props = defineProps<{
  type: string
  content: string
  count: number
  duration: number
}>()

const emit = defineEmits<{
  close: []
}>()

const textRef = ref<HTMLElement | null>(null)

const dismissible = computed(() => props.duration > 0 && props.type !== 'loading')

function handleClose() {
  emit('close')
}

function handleClick(event: MouseEvent) {
  if (!dismissible.value)
    return
  const target = event.target
  if (target instanceof Element && target.closest('.lew-message-close'))
    return
  const text = textRef.value
  if (text && text.scrollHeight > text.clientHeight + 1)
    return
  if (window.getSelection?.()?.toString())
    return
  emit('close')
}
</script>

<template>
  <div
    class="lew-message"
    :class="[
      `lew-message-${type}`,
      {
        'is-dismissible': dismissible,
        'is-persistent': duration <= 0,
      },
    ]"
    :role="type === 'error' || type === 'warning' ? 'alert' : 'status'"
    @click="handleClick"
  >
    <div class="lew-message-main">
      <span class="lew-message-icon" aria-hidden="true">
        <CommonIcon
          :type="type"
          :size="18"
          :stroke-width="type === 'loading' ? 2.5 : 2"
          :loading="type === 'loading'"
        />
      </span>
      <div ref="textRef" class="lew-message-text lew-scrollbar-hover">
        {{ content }}
      </div>
      <span
        v-if="count > 1"
        class="lew-message-count"
        :aria-label="locale.t('message.repeated', { count })"
      >×{{ count > 99 ? '99+' : count }}</span>
      <CloseIcon
        size="small"
        class="lew-message-close"
        role="button"
        tabindex="0"
        :aria-label="locale.t('message.close')"
        @click="handleClose"
        @keydown.enter.prevent="handleClose"
        @keydown.space.prevent="handleClose"
      />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.lew-message {
  position: relative;
  width: max-content;
  max-width: min(480px, calc(100vw - 32px));
  overflow: hidden;
  pointer-events: auto;
  background-color: var(--lew-pop-bgcolor);
  border: var(--lew-pop-border);
  border-radius: 12px;
  box-shadow: var(--lew-pop-shadow);

  &.is-dismissible {
    cursor: pointer;
  }
}

.lew-message-main {
  display: flex;
  gap: 8px;
  align-items: center;
  padding: 10px 8px 10px 14px;
}

.lew-message-icon {
  display: flex;
  flex-shrink: 0;
  user-select: none;
}

.lew-message-text {
  min-width: 0;
  max-width: min(420px, calc(100vw - 148px));
  max-height: 132px;
  overflow: auto;
  font-size: 14px;
  font-weight: 400;
  line-height: 1.5;
  color: var(--lew-text-color-1);
  overflow-wrap: anywhere;
  white-space: pre-wrap;
  user-select: text;
}

.lew-message-count {
  flex-shrink: 0;
  padding: 0 6px;
  font-size: 12px;
  font-variant-numeric: tabular-nums;
  line-height: 18px;
  color: var(--lew-text-color-2);
  user-select: none;
  background: var(--lew-bgcolor-2);
  border-radius: 999px;
}

.lew-message-close {
  --lew-form-icon-opacity: 0.45;

  flex-shrink: 0;
  align-self: center;
  color: var(--lew-text-color-3);
  user-select: none;

  &:focus-visible {
    --lew-form-icon-opacity: 1;

    outline: 2px solid var(--lew-color-primary);
    outline-offset: -2px;
  }
}

.lew-message:hover .lew-message-close,
.lew-message.is-persistent .lew-message-close {
  --lew-form-icon-opacity: 1;
}
</style>
