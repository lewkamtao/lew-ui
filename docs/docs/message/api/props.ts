export default {
  title: 'Props',
  columnsKey: 'props',
  orderNum: 1,
  data: [
    {
      name: 'type',
      description: '消息类型',
      type: 'success | warning | error | info | normal | loading',
      default: '\'normal\'',
    },
    {
      name: 'content',
      description: '消息文字',
      type: 'string',
      default: '--',
    },
    {
      name: 'duration',
      description: '自动关闭时间（毫秒），0 表示不自动关闭',
      type: 'number',
      default: '3000',
    },
    {
      name: 'id',
      description: '消息 id，相同 id 会更新原消息',
      type: 'string',
      default: '--',
    },
    {
      name: 'onClose',
      description: '关闭后的回调',
      type: '() => void',
      default: '--',
    },
  ],
}
