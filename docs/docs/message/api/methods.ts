export default {
  title: 'Methods',
  columnsKey: 'methods',
  orderNum: 2,
  data: [
    {
      name: 'close',
      description: '按 id 关闭一条消息',
      type: '({ id: string }) => void',
    },
    {
      name: 'request',
      description: '展示加载提示，结束后在原位置替换为结果',
      type: '(options, asyncFn) => Promise<void>',
    },
  ],
}
