export default {
  title: 'FormGroup',
  columnsKey: 'props',
  orderNum: 11,
  data: [
    {
      name: 'key',
      description: '分组唯一标识，用于 toggleGroup 控制折叠',
      type: 'string',
      default: '-',
    },
    {
      name: 'title',
      description: '分组标题',
      type: 'string',
      default: '-',
    },
    {
      name: 'description',
      description: '分组描述',
      type: 'string',
      default: '-',
    },
    {
      name: 'columns',
      description: '分组内每行显示的表单项数量，不设置时继承表单 columns',
      type: 'number',
      default: '-',
    },
    {
      name: 'collapsible',
      description: '分组是否可折叠',
      type: 'boolean',
      default: 'false',
    },
    {
      name: 'collapsed',
      description: '可折叠分组的初始折叠状态',
      type: 'boolean',
      default: 'false',
    },
    {
      name: 'visible',
      description: '分组是否显示，支持布尔值、表达式字符串或函数',
      type: 'boolean | string | (formData) => boolean',
      default: 'true',
    },
    {
      name: 'options',
      description: '分组内的表单项配置',
      type: 'LewFormOption[]',
      default: '[]',
    },
  ],
}
