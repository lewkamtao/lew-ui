export default {
  title: 'Methods',
  columnsKey: 'methods',
  orderNum: 999,
  data: [
    {
      name: 'getForm',
      description: '获取表单值',
      type: '() => {}',
    },
    {
      name: 'setForm',
      description: '设置表单值',
      type: '() => {}',
    },
    {
      name: 'validate',
      description: '校验表单',
      type: '() => Promise<boolean>',
    },
    {
      name: 'resetError',
      description: '清空校验错误',
      type: '() => void',
    },
    {
      name: 'toggleGroup',
      description: '切换分组折叠状态',
      type: '(key: string, collapsed?: boolean) => void',
    },
  ],
}
