const contextMenu = {
  label: '显示文本',
  value: '值',
  icon: '渲染图标函数',
  children: '子节点集合',
  disabled: '禁用选项',
  isDividerLine: '是否是分割线',
  checkable: '是否是复选框',
  checked: '是否选中',
  onClick: '点击事件',
}

export default {
  name: 'zh',
  home: {
    title: 'Lew UI',
    description: '一个好看易用的 Vue3 组件库',
    getStarted: '立即开始',
    sloganTitle: '少即是多',
    slogan: '一个好看易用的 Vue3 组件库',
    home: '首页',
    install: '安装',
    components: '组件',
    formDesigner: 'AI 表单',
  },
  formDesigner: {
    title: 'AI 表单设计',
    preview: '预览',
    validate: '校验',
    reset: '重置',
    copyJson: '复制 JSON',
    exportJson: '导出 JSON',
    copied: 'JSON 已复制到剪贴板',
    copyFailed: '复制失败，请手动复制',
    exported: 'JSON 已导出',
    stats: '{groups} 个分组 · {fields} 个字段',
    untitled: '未命名表单',
    empty: '还没有表单项，在右侧描述你的需求开始生成',
    validateFail: '校验未通过，请检查表单',
    validatePass: '校验通过，以下是表单数据',
    formData: '表单数据',
    close: '关闭',
    resetTitle: '恢复示例表单',
    resetContent: '当前设计将被替换为示例表单，对话中的历史版本仍可回退。',
    jsonTips: '导出的 JSON 可通过 v-bind 直接传给 LewForm 使用，修改后点击「应用」即可预览',
    jsonInvalid: 'JSON 格式错误：{message}',
    discard: '撤销修改',
    apply: '应用',
    applied: '已应用到预览',
    assistant: 'AI 表单助手',
    settings: 'DeepSeek 配置',
    clear: '新对话',
    notConfigured: '尚未配置 DeepSeek API Key',
    configure: '去配置',
    welcomeTitle: '描述你想要的表单',
    welcomeDesc: 'AI 会生成带分组的 Lew UI 表单配置，你可以继续对话调整字段、布局与校验规则',
    example1: '员工入职登记表，包含基本信息、联系方式、岗位信息和紧急联系人四个板块，两列布局',
    example2: '企业客户开户申请：区分个人和企业两种类型，选择企业时显示营业执照与法人信息板块',
    example3: '技术大会报名表，单列布局，包含参会人信息、参会场次多选、餐饮偏好和备注',
    inputPlaceholder: '描述业务场景、需要的字段，或想调整的地方…',
    sendHint: '{key} + Enter 发送',
    send: '生成',
    stop: '停止',
    thinking: '正在思考',
    generating: '正在生成表单',
    received: '已接收 {count} 字符',
    stopped: '已停止生成',
    defaultReply: '表单已更新',
    currentVersion: '当前版本',
    restore: '回退到此版本',
    restored: '已回退到该版本',
    retry: '重试',
    openSettings: '修改配置',
    errorNetwork: '网络请求失败，请检查网络，或确认接口地址可以在浏览器中直接访问',
    errorUnauthorized: 'API Key 无效或已过期，请检查配置',
    errorBalance: 'DeepSeek 账户余额不足',
    errorRateLimit: '请求过于频繁，请稍后再试',
    errorModel: '当前接口无法使用模型「{model}」。如果用的是第三方中转平台，模型名通常和官方不同：点「修改配置」→「获取最新模型」查看可用模型，或手动填写平台提供的模型名',
    errorTruncated: '输出内容过长被截断，请精简需求或分步调整',
    errorHttp: '请求失败',
    errorParse: 'AI 返回的内容无法解析为表单配置，请重试',
    errorEmpty: 'AI 未生成有效的表单项，请换个说法试试',
    apiKeyRequired: '请输入 API Key',
    baseURL: '接口地址',
    baseURLTips: '默认为 DeepSeek 官方地址，也可以填写兼容 OpenAI 协议的代理地址',
    baseURLInvalid: '请输入有效的接口地址',
    model: '模型',
    modelHint: '不确定选哪个？保持推荐配置即可',
    modelRefresh: '获取最新模型',
    modelRefreshNeedKey: '请先填写 API Key 和接口地址',
    modelRefreshed: '已获取 {count} 个可用模型',
    modelRefreshEmpty: '接口没有返回可用的模型',
    modelUnknownDesc: '由当前接口提供的模型，暂无介绍，建议先用简单需求试试效果',
    modelProxyHint: '你使用的是第三方接口，平台上的模型名可能和官方不同。建议先点「获取最新模型」查看这个 Key 可用的模型，或在下方手动填写平台提供的模型名',
    modelCustomPlaceholder: '手动填写模型名，如中转平台提供的 deepseek-v4-flash',
    modelRequired: '请选择或填写模型',
    modelInvalid: '模型名不能包含空格或特殊字符',
    modelNotOffered: '当前接口返回的模型中没有「{model}」，可能无法调用',
    modelContext: '上下文 {size}',
    tagRecommended: '推荐',
    tagLatest: '最新',
    tagNew: '新上线',
    modelCatalog: {
      flash: {
        name: 'DeepSeek V4.1 Flash',
        short: 'V4.1 Flash',
        desc: '最新一代模型，生成快、费用低，多方评测中综合表现已超过 V4 Pro。日常设计表单选它就够了。',
      },
      pro: {
        name: 'DeepSeek V4 Pro',
        short: 'V4 Pro',
        desc: '上一代旗舰模型，费用约为 Flash 的 3~4 倍。想对比效果，或更习惯它的输出风格时再选。',
      },
    },
    effort: '思考强度',
    effortHint: '思考越深，字段联动和校验规则越周全，但等待时间也越长',
    effortUnsupported: '当前模型不支持该强度',
    efforts: {
      disabled: {
        title: '快速',
        desc: '不思考直接生成，几秒出结果。适合加字段、改文案、调列数等小改动',
      },
      low: {
        title: '轻度思考',
        desc: '先简单规划再生成，速度和质量最均衡，适合日常设计表单',
      },
      high: {
        title: '深度思考',
        desc: '仔细推敲联动和校验规则，适合审批、开户等规则较多的业务表单',
      },
      max: {
        title: '极致思考',
        desc: '思考最充分、耗时最长，适合几十个字段、多板块联动的大型表单',
      },
    },
    keyNotice: 'API Key 仅保存在当前浏览器本地，请求会直接从浏览器发送到你配置的接口地址。',
    cancel: '取消',
    save: '保存',
    saved: '配置已保存',
  },
  base: {
    base: '基础',
    navigation: '导航',
    form: '表单',
    data: '数据组件',
    feedback: '反馈',
    close: '关闭',
    showCode: '显示源码',
    copySuccess: '复制成功！',
    back: '返回',
    backToHome: '返回首页',
    loading: '加载中...',
  },
  components: {
    image: {
      name: '图片 Image',
      description: '让图片展示更优雅，支持懒加载、加载状态、失败处理等特性',
      demo1: {
        title: '基础用法',
      },
      demo2: {
        title: '加载状态',
        tipsTitle: '提示',
        tipsContent: '需要设置 width 和 height，才会有占位加载效果。',
      },
      demo3: {
        title: '加载失败',
      },
      props: {
        src: '图片地址',
        alt: '图片描述',
        width: '宽度',
        height: '高度',
        objectFit: '图片填充模式',
        objectPosition: '图片位置',
        lazy: '是否开启懒加载',
        loading: '是否显示加载中状态',
        title: '图片标题',
      },
    },
    avatar: {
      'name': '头像 Avatar',
      'description': '一个精致的头像组件，支持图片、图标和文字三种形式',
      'demo1': {
        title: '基础用法',
      },
      'demo2': {
        title: '状态',
      },
      'demo3': {
        title: '默认头像',
      },
      'demo4': {
        title: '形状',
        description:
          '通过 shape 控制头像的形状, 可选值为 ```circle``` ```square``` ```sharp```。',
      },
      'demo5': {
        title: '插槽',
        description:
          '支持 ```default``` 自定义内容、```icon``` 默认图标、```error``` 加载失败内容。',
      },
      'demo6': {
        title: '头像组',
        description:
          '使用 ```LewAvatarGroup``` 叠放展示多个头像，可通过 ```max``` 限制数量并显示剩余计数。',
      },
      'props': {
        size: '尺寸，支持数字或带单位字符串',
        loading: '是否显示加载中状态',
        shape: '形状',
        src: '图片地址',
        name: '名称，用于生成文字头像；未传时回退到 alt',
        alt: '图片无障碍描述；未传 name 时也可用于生成文字头像',
        status: '状态',
        objectFit: '图片填充模式',
        objectPosition: '图片位置',
        statusPlacement: '状态位置',
      },
      'props(AvatarGroup)': {
        max: '最多显示的头像数量（含剩余计数）',
        size: '统一设置子头像尺寸，子项单独设置时优先生效',
        shape: '统一设置子头像形状，子项单独设置时优先生效',
        overlap: '头像重叠间距',
      },
      'slots': {
        default: '自定义头像内容，优先级最高',
        icon: '无图片且无名称时的自定义图标',
        error: '图片加载失败时的自定义内容',
      },
      'slots(AvatarGroup)': {
        default: '头像列表',
        rest: '自定义剩余数量头像，参数为 { rest }',
      },
      'emits': {
        load: '图片加载成功时触发',
        error: '图片加载失败时触发',
      },
    },
    button: {
      name: '按钮 Button',
      description: '点击它,让交互更加丝滑流畅',
      demo1: {
        title: '基础用法',
      },
      demo2: {
        title: '色彩',
      },
      demo3: {
        title: '图标',
      },
      demo4: {
        title: '加载状态',
      },
      demo5: {
        title: '禁用状态',
      },
      demo6: {
        title: '支持 Promise',
      },
      props: {
        text: '按钮文字',
        type: '类型',
        size: '尺寸',
        width: '宽度',
        singleIcon: '是否只显示图标',
        color: '颜色',
        round: '是否圆角',
        dashed: '是否虚线',
        loading: '是否显示加载中状态',
        disabled: '是否禁用状态',
        request: '是否请求',
      },
      emits: {
        click: '点击按钮时触发（禁用或加载状态下不触发）',
      },
    },
    tag: {
      name: '标签 Tag',
      description: '小巧而强大的标记利器，为内容分类添姿添彩',
      demo1: {
        title: '基础用法',
      },
      demo2: {
        title: '类型',
      },
      demo3: {
        title: '尺寸',
      },
      demo4: {
        title: '色彩',
      },
      demo5: {
        title: '禁用',
      },
      demo6: {
        title: '可关闭',
      },
      demo7: {
        title: '插槽',
      },
      demo8: {
        title: '可编辑',
      },
      props: {
        text: '标签文本，优先级大于插槽，超出宽度会触发 text-trim 效果',
        type: '样式类型',
        size: '尺寸',
        color: '颜色主题',
        closeable: '是否可关闭',
        disabled: '是否禁用',
        round: '是否圆角',
        oversize: '更宽松的尺寸',
        close: '接收一个 Promise 函数，用于关闭标签',
        editable: '是否可编辑（需配合 v-model 使用）',
        placeholder: '可编辑模式下的占位文本',
      },
      emits: {
        close: '关闭标签事件回调',
        change: '可编辑模式下内容变更时触发',
        focus: '进入编辑状态时触发',
        blur: '退出编辑状态时触发',
      },
    },
    badge: {
      name: '徽章 Badge',
      description: '在右上角绽放的小红点，让提醒更加醒目',
      demo1: {
        title: '基础用法',
      },
      demo2: {
        title: '点',
      },
      demo3: {
        title: '直接使用',
      },
      demo4: {
        title: '文本',
      },
      demo5: {
        title: '处理中',
      },
      props: {
        text: '标签文字',
        offset: '徽章的偏移量',
        processing: '是否处理中',
        max: '最大值，超过最大值会显示为 max+',
        color: '徽章颜色',
        disabled: '是否禁用',
        value: '徽章值（为空时，会显示为点）',
      },
    },
    textTrim: {
      name: '文本截断 TextTrim',
      description: '优雅地处理过长文本，不让它破坏布局的美感',
      demo1: {
        title: '基础用法',
      },
      demo2: {
        title: '多行省略',
      },
      demo3: {
        title: '末端文本',
      },
      demo4: {
        title: '对齐方式',
      },
      props: {
        text: '文本内容；与默认插槽二选一，优先使用 text',
        lineClamp: '文本显示的最大行数，超出部分将被截断；与 reserveEnd 同时使用时以多行截断为准',
        allowHTML: '提示框内容是否按 HTML 解析（仅在使用 text 时生效；插槽内容为 DOM 节点不受此影响）',
        placement: '提示框的显示位置',
        offset: '提示框相对于目标元素的偏移量 [x, y]（单位：像素）',
        textAlign: 'x轴对齐方向（当宽度小于容器宽度时）',
        delay: '显示和隐藏提示框的延迟时间 [显示延迟, 隐藏延迟]（单位：毫秒）',
        reserveEnd:
          '保留末尾的字符数量，当文本溢出时会在中间显示省略号，保留开头和指定数量的末尾字符（仅单行且使用 text 时生效）',
      },
    },
    flex: {
      name: '弹性布局 Flex',
      description: '灵活的布局方案，让页面排版如臂使指',
      demo1: {
        title: 'Row',
      },
      demo2: {
        title: 'Column',
      },
      demo3: {
        title: 'Mode',
      },
      props: {
        direction: '子元素的排列方向',
        x: '子元素在水平方向上的对齐方式',
        y: '子元素在垂直方向上的对齐方式',
        mode: '子元素的分布模式，会覆盖 x 或 y 的对齐设置，具体影响取决于 direction 的值',
        wrap: '是否允许子元素在空间不足时自动换行',
        gap: '子元素之间的间距（单位：像素）',
        width: 'Flex 容器的宽度（单位：像素或百分比）',
      },
    },
    menu: {
      name: '菜单 Menu',
      description: '优雅的垂直菜单，让导航层次分明',
      demo1: {
        title: '基础用法',
      },
      model: {
        modelValue: '当前激活菜单的绑定值',
      },
      props: {
        options: '菜单配置项数组',
      },
      menuOptions: {
        label: '菜单项的文本',
        value: '菜单项的值',
        children: '子菜单项数组',
        disabled: '是否禁用菜单项',
        icon: '菜单项的图标',
        tagProps: '菜单项标签 Props',
      },
      emits: {
        change: '菜单项切换时触发',
      },
    },
    menuTree: {
      name: '菜单树 MenuTree',
      description: '层级分明的树形菜单，轻松展示复杂的结构关系',
      demo1: {
        title: '基础用法',
      },
      demo2: {
        title: '自定义图标',
      },
      demo3: {
        title: '默认展开',
        description: '通过 v-model 控制默认展开的菜单项。',
      },
      demo4: {
        title: '标签',
      },
      demo5: {
        title: '自定义样式',
      },
      model: {
        modelValue: '当前激活菜单的绑定值',
        expandKeys: '默认展开的菜单项的 key 值数组',
        collapsed: '是否折叠菜单',
      },
      props: {
        options: '菜单树的数据源，支持嵌套结构。',
        width: '菜单树的宽度，支持 CSS 宽度值。',
      },
      menuTreeItem: {
        label:
          '菜单树项的标题文本。也可以使用具名插槽 "label" 自定义标题内容。',
        value: '菜单项的值，用于标识菜单项的唯一性。',
        level: '菜单树项的层级，从 1 开始。',
        icon: '图标渲染函数',
        tagProps: '菜单项标签 Props',
        disabled: '是否禁用菜单项',
        isLeaf: '是否为叶子节点',
      },
      emits: {
        change: '菜单项切换时触发',
        expand: '菜单项展开时触发',
        collapse: '菜单项折叠时触发',
      },
    },
    dropdown: {
      'name': '下拉菜单 Dropdown',
      'description': '点击触发的悬浮菜单，让操作更加便捷',
      'demo1': {
        title: '基础用法',
      },
      'demo2': {
        title: '不仅仅是按钮',
      },
      'demo3': {
        title: '禁用项',
      },

      'props': {
        options: '菜单选项配置',
        trigger: '触发方式',
        placement: '菜单弹出位置',
        checkable: '是否可选择',
      },
      'options(LewContextMenusOption[])': contextMenu,
      'emits': {
        show: '菜单显示事件回调',
        hide: '菜单隐藏事件回调',
        change: '菜单项选择事件回调',
      },
    },
    contextMenu: {
      'name': '上下文菜单 ContextMenu',
      'description': '优雅的右键菜单，让操作更加自然',
      'demo1': {
        title: '基础用法',
      },
      'demo2': {
        title: '支持多级嵌套',
      },
      'demo3': {
        title: '支持动态更新',
      },
      'demo4': {
        title: 'Checkbox',
      },
      'props': {
        options: '右键菜单配置',
        disabled: '是否禁用右键菜单',
        trigger: '触发方式',
      },
      'options(LewContextMenusOption[])': contextMenu,
    },
    actionBox: {
      name: '操作按钮 ActionBox',
      description: '灵活的操作按钮，让用户可以快速进行操作',
      demo1: {
        title: '基础用法',
      },
      demo2: {
        title: '下拉菜单',
      },
      demo3: {
        title: '自定义图标',
      },
      demo4: {
        title: '自定义样式',
      },
      props: {
        options: '操作按钮配置',
        dropdownThreshold: '下拉菜单的阈值',
        dropdownLabel: '下拉菜单的文本',
        dropdownIcon: '下拉菜单的图标',
        divider: '是否显示分割线',
        iconOnly: '是否只显示图标',
        x: '水平方向上的对齐方式',
      },
      options: {
        label: '操作按钮的文本',
        icon: '操作按钮的图标',
        onClick: '操作按钮的点击事件',
        customRender: '自定义渲染内容',
      },
      emits: {
        click: '操作按钮点击时触发',
      },
    },
    form: {
      name: '表单 Form',
      description: '强大的表单处理能力，让数据收集得心应手',
      demo1: {
        title: '基础用法',
      },
      demo2: {
        title: '方向',
      },
      demo3: {
        title: '自定义校验',
      },
      demo4: {
        title: '支持网格布局',
      },
      demo5: {
        title: 'JSON 配置',
      },
      demo6: {
        title: '表单项异步加载',
      },
      demo7: {
        title: '表单分组',
        description:
          '通过 ```groups``` 将表单划分为多个板块，每个分组可单独设置列数、折叠和显隐；校验失败时会自动展开包含错误的分组，隐藏的分组不参与校验。',
      },
      props: {
        options: '定义表单结构和内容的配置选项数组',
        groups: '分组配置，将表单项划分为多个板块，与 options 同时存在时 options 渲染在最前',
        size: '表单整体尺寸，影响所有表单项大小',
        width: '表单整体宽度，支持数字（像素）或百分比字符串',
        columns: '每行显示的表单项数量，最大值为4',
        labelWidth: '表单项标签宽度，支持数字（像素）或 "auto"',
        disabled: '是否禁用整个表单',
        readonly: '是否将整个表单设为只读',
        direction: '表单项排列方向，"x" 为水平，"y" 为垂直',
        formMethods: '表单项的方法集合，包含用于操作表单的函数',
      },
      formItemProps: {
        label: '表单项的标签文本',
        field: '表单项对应的字段名，用于数据绑定和验证',
        required: '是否为必填项',
        as: '指定表单项的类型，如 "input"、"select" 等',
        size: '单个表单项的尺寸，可覆盖表单整体设置',
        width: '单个表单项的宽度，支持数字（像素）或百分比字符串',
        labelWidth: '单个表单项标签宽度，支持数字（像素）或 "auto"',
        direction: '单个表单项的排列方向，"x" 为水平，"y" 为垂直',
        disabled: '是否禁用该表单项',
        readonly: '是否将该表单项设为只读',
        tips: '表单项的提示信息',
        errMessage: '自定义验证失败时的错误提示',
        rule: '表单项的验证规则',
        props: '传递给表单项组件的额外属性',
        between: '水平排列时是否在表单项之间添加间隔',
        gridArea: '在网格布局中的位置',
        outputFormat: '出参时的格式化方法',
        inputFormat: '入参时的格式化方法',
      },
      formGroup: {
        key: '分组唯一标识，用于 toggleGroup 控制折叠',
        title: '分组标题',
        description: '分组描述',
        columns: '分组内每行显示的表单项数量，不设置时继承表单 columns',
        collapsible: '分组是否可折叠',
        collapsed: '可折叠分组的初始折叠状态',
        visible: '分组是否显示，支持布尔值、表达式字符串（如 "type == \'company\'"）或函数',
        options: '分组内的表单项配置，与 options 属性结构一致',
      },
      emits: {
        mounted: '表单项挂载时触发',
      },

      methods: {
        getForm: '获取表单',
        setForm: '设置表单',
        validate: '校验表单，返回是否通过；会自动展开包含错误的分组',
        resetError: '清空所有校验错误',
        toggleGroup: '切换分组折叠状态，传入 collapsed 可直接指定折叠或展开',
      },
    },
    input: {
      name: '输入框 Input',
      description: '功能丰富的输入框，让数据录入更加便捷',
      demo1: {
        title: '基础用法',
      },
      demo2: {
        title: '字数限制',
      },
      demo3: {
        title: '对齐方式',
      },
      demo4: {
        title: '密码可见',
      },
      demo5: {
        title: '宽度自适应',
      },
      demo6: {
        title: '聚焦后选择全部文本',
      },
      demo7: {
        title: '可清空的',
      },
      demo8: {
        title: '只读状态',
      },
      demo9: {
        title: '禁用状态',
      },
      demo10: {
        title: '按下回车键触发事件',
      },
      props: {
        type: '输入框类型',
        size: '输入框尺寸',
        width: '输入框宽度',
        placeholder: '输入框占位文本',
        disabled: '是否禁用输入框',
        readonly: '是否将输入框设为只读',
        clearable: '是否启用清除按钮',
        showPassword: '是否启用密码可见',
        maxLength: '最大输入长度',
        showCount: '是否显示字符计数（仅在 type 为 text 时有效）',
        align: '输入框文本对齐方式',
        minWidth: '输入框最小宽度，支持数字（单位：像素）或带单位的字符串',
        autoWidth: '是否根据内容自动调整宽度',
        selectByFocus: '是否启用聚焦后选择全部文本',
        copyable: '是否允许复制内容（仅在 readonly 为 true 时生效）',
        okByEnter: '是否允许通过回车键确认输入',
      },
      emits: {
        change: '值发生变化时触发',
        focus: '获得焦点时触发',
        blur: '失去焦点时触发',
        input: '输入内容时触发',
        clear: '清空时触发',
        ok: '确认时触发',
      },
      model: {
        modelValue: '输入框的绑定值',
      },
    },
    inputNumber: {
      name: '数字输入框 InputNumber',
      description: '专门用于数字输入的框，让数字处理更加精准',
      demo1: {
        title: '基础用法',
      },
      demo2: {
        title: '聚焦时全选',
      },
      demo3: {
        title: '限制范围',
      },
      demo4: {
        title: '精确数值',
      },
      demo5: {
        title: '禁用和只读',
      },
      props: {
        min: '最小值',
        max: '最大值',
        step: '步进值',
        disabled: '精度',
        size: '尺寸大小，可选值：small、medium、large',
        placeholder: '占位提示文本',
        readonly: '是否只读',
        width: '宽度，支持数字（单位：像素）或带单位的字符串',
        align: '对齐方式',
        selectByFocus: '聚焦后选择全部文本',
      },
      model: {
        modelValue: '绑定值',
      },
      emits: {
        change: '值发生变化时触发',
        input: '输入内容时触发',
      },
    },
    textarea: {
      name: '文本域 Textarea',
      description: '多行文本输入框，让长文本输入更加舒适',

      demo1: {
        title: '基础用法',
      },
      demo2: {
        title: '字数限制',
      },
      demo3: {
        title: '聚焦后选择全部文本',
      },
      demo4: {
        title: '可清空的',
      },
      demo5: {
        title: '只读',
      },
      demo6: {
        title: '禁用',
      },
      demo7: {
        title: '按下回车键触发事件',
      },
      demo8: {
        title: '可缩放的',
      },
      model: {
        modelValue: '绑定值',
      },
      props: {
        placeholder: '占位提示文本',
        disabled: '是否禁用文本域',
        readonly: '是否为只读状态',
        clearable: '是否显示清空按钮',
        showCount: '是否显示字符计数',
        maxLength: '最大输入字符数',
        size: '文本域尺寸',
        resize:
          '右下角拖动手柄调整尺寸方向（none / vertical / horizontal / both），已禁用原生缩放',
        width: '宽度',
        height: '高度',
        minWidth: '最小宽度',
        minHeight: '最小高度',
        maxWidth: '最大宽度',
        maxHeight: '最大高度',
        selectByFocus: '聚焦后选择全部文本',
        okByEnter: '是否启用回车键确认（启用后，Shift+Enter可换行）',
      },
      emits: {
        change: '值发生变化时触发',
        focus: '获得焦点时触发',
        blur: '失去焦点时触发',
        input: '输入内容时触发',
        clear: '清空时触发',
        ok: '确认时触发',
      },
    },
    inputTag: {
      name: '标签输入框 InputTag',
      description: '轻松输入和管理多个标签，让数据整理更加清晰',
      demo1: {
        title: '基础用法',
      },
      demo2: {
        title: '尺寸',
      },
      demo3: {
        title: '是否允许重复',
      },
      demo4: {
        title: '受控默认值',
      },
      demo5: {
        title: '可清空的',
      },
      demo6: {
        title: '只读状态',
      },
      demo7: {
        title: '禁用状态',
      },
      demo8: {
        title: '最大输入长度',
      },
      model: {
        modelValue: '绑定值',
      },
      props: {
        size: '尺寸大小',
        disabled: '是否禁用',
        clearable: '是否可清空',
        placeholder: '占位提示文本',
        readonly: '是否只读',
        maxLength: '允许添加标签的最大数量',
        width: '宽度',
      },
      emits: {
        change: '值发生变化时触发',
        clear: '清空时触发',
        add: '添加标签时触发',
        remove: '删除标签时触发',
      },
    },
    checkbox: {
      'name': '复选框 Checkbox',
      'description': '支持多选的选择器，让多项选择更加直观',
      'demo1': {
        title: '基础用法',
      },
      'demo2': {
        title: '垂直分布',
      },
      'demo3': {
        title: '块状',
      },
      'demo4': {
        title: '圆形',
      },
      'demo5': {
        title: '只读状态',
      },
      'demo6': {
        title: '禁用状态',
      },
      'demo7': {
        title: '单个模式',
      },
      'model(CheckboxGroup)': {
        modelValue: '绑定值',
      },
      'model(Checkbox)': {
        modelValue: '绑定值',
      },
      'props(CheckboxGroup)': {
        options: '选项',
        disabled: '是否禁用',
        readonly: '是否只读',
        size: '尺寸大小',
        direction: '排列方向',
        block: '块状显示',
        round: '圆角样式',
        iconable: '是否可使用图标',
      },
      'props(Checkbox)': {
        label: '标题',
        value: '值',
        disabled: '禁用',
        readonly: '只读',
        checked: '选中状态',
        size: '尺寸',
        block: '块状显示',
        round: '圆角样式',
        iconable: '是否可使用图标',
        certain: '确定状态',
      },
      'emits(Checkbox)': {
        change: '值发生变化时触发',
      },
      'emits(CheckboxGroup)': {
        change: '值发生变化时触发',
      },
      'emits': {
        change: '值发生变化时触发',
      },
      'options': {
        label: '标题',
        value: '值',
        disabled: '禁用',
      },
    },
    radio: {
      'name': '单选框 Radio',
      'description': '只能选择一项的选择器，让单项选择更加明确',
      'demo1': {
        title: '基础用法',
      },
      'demo2': {
        title: '垂直分布',
      },
      'demo3': {
        title: '块状',
      },
      'demo4': {
        title: '形状',
      },
      'demo5': {
        title: '只读状态',
      },
      'demo6': {
        title: '禁用状态',
      },
      'model': {
        modelValue: '绑定值',
      },
      'props(RadioGroup)': {
        size: '尺寸大小',
        block: '块状显示',
        direction: '排列方向',
        disabled: '是否禁用',
        iconable: '是否可使用图标',
        options: '选项',
        readonly: '是否只读',
        round: '圆角样式',
      },
      'options': {
        label: '标题',
        value: '值',
        disabled: '禁用',
      },
      'emits': {
        change: '值发生变化时触发',
      },
    },
    tabs: {
      name: '标签页 Tabs',
      description: '让内容分类展示更加清晰，切换更加流畅',
      demo1: {
        title: '基础用法',
      },
      demo2: {
        title: '自适应宽度',
      },
      demo3: {
        title: '自定义item宽度',
      },
      demo4: {
        title: '线',
      },
      demo5: {
        title: '圆角的',
      },
      demo6: {
        title: '禁用选项',
      },
      model: {
        modelValue: '绑定值',
      },
      props: {
        options: '选项',
        type: '类型',
        size: '尺寸大小',
        width: '宽度',
        itemWidth: '项宽度',
        round: '圆角样式',
        disabled: '禁用状态',
        readonly: '只读状态',
      },
      options: {
        label: '标题',
        value: '值',
      },
      emits: {
        change: '标签页切换时触发',
      },
    },
    select: {
      name: '选择器 Select',
      description: '下拉选择框，让选择更加便捷',
      demo1: {
        title: '基础用法',
      },
      demo2: {
        title: '搜索',
      },
      demo3: {
        title: '支持插槽',
      },
      demo4: {
        title: '禁用选项',
      },
      demo5: {
        title: '只读',
      },
      demo6: {
        title: '禁用',
      },
      demo7: {
        title: '自定义空状态',
      },
      demo8: {
        title: '分组',
      },
      demo9: {
        title: '初始化选项方法',
      },
      demo10: {
        title: '启用搜索缓存',
      },
      demo11: {
        title: '自适应宽度',
        description:
          '使用 ```autoWidth``` 属性，自动计算下拉框的宽度，```popoverWidth``` 属性设置弹窗宽度',
      },
      demo12: {
        title: '多选',
      },
      demo13: {
        title: '多选搜索',
      },
      demo14: {
        title: '多选分组',
      },
      model: {
        modelValue: '绑定值',
      },
      props: {
        defaultValue: '默认值',
        options: '选项',
        autoWidth: '是否自动宽度',
        width: '宽度',
        popoverWidth: '弹窗宽度',
        trigger: '触发方式',
        placeholder: '占位提示文本',
        size: '尺寸大小',
        itemHeight: '项高度',
        searchable: '是否可搜索',
        searchMethod: '搜索方法',
        searchDelay: '搜索延迟',
        clearable: '是否可清空',
        readonly: '只读状态',
        disabled: '禁用状态',
        showCheckIcon: '显示勾选图标',
        initMethod: '初始化选项方法',
        initMethodId: '初始化方法ID',
        enableSearchCache: '是否启用搜索缓存',
        multiple: '是否多选',
      },
      emits: {
        change: '值发生变化时触发',
        clear: '清空时触发',
        blur: '失去焦点时触发',
        focus: '获得焦点时触发',
        delete: '删除选项时触发',
      },
      options: { label: '标题', value: '值', disabled: '禁用' },
      slots: { item: '自定义选项内容', empty: '自定义空状态内容' },
    },
    selectMultiple: {
      name: '多选选择器 SelectMultiple',
      description: '支持多选的下拉框，让多项选择更加灵活',
      demo1: {
        title: '基础用法',
      },
      demo2: {
        title: '自定义过滤方法',
      },
      demo3: {
        title: '支持插槽',
      },
      demo4: {
        title: '禁用选项',
      },
      demo5: {
        title: '只读',
      },
      demo6: {
        title: '禁用',
      },
      demo7: {
        title: '空状态插槽',
      },
      demo8: {
        title: '分组',
      },
      demo9: {
        title: '初始化选项方法',
        description:
          '使用 ```initMethod``` 方法，初始化多选数据，并返回一个 ```Promise``` 对象',
      },
      props: {
        options: '选项',
        trigger: '触发方式',
        width: '宽度',
        valueLayout: '值布局',
        valueTextSplit: '值文本分隔符',
        placeholder: '占位提示文本',
        size: '尺寸大小',
        itemHeight: '项高度',
        searchable: '是否可搜索',
        searchPlaceholder: '搜索占位提示文本',
        searchMethod: '搜索方法',
        searchDelay: '搜索延迟',
        clearable: '是否可清空',
        readonly: '只读',
        disabled: '禁用',
        showCheckIcon: '显示勾选图标',
        defaultValue: '默认值',
        initMethod: '初始化选项方法',
        enableSearchCache: '是否启用搜索缓存',
      },
      model: {
        modelValue: '绑定值',
      },
      emits: { change: '值变化', blur: '失去焦点', focus: '获得焦点' },
      options: { label: '标签', value: '值', disabled: '禁用' },
      slots: { item: '自定义选项内容', empty: '自定义空状态内容' },
    },
    datePicker: {
      name: '日期选择器 DatePicker',
      description: '简单直观的日期选择工具，让时间选择更加精确',
      demo1: {
        title: '基础用法',
      },
      demo2: {
        title: '可清空的',
      },
      demo3: {
        title: '自定义格式',
      },
      demo4: {
        title: '预设',
      },
      demo5: {
        title: '只读',
      },
      demo6: {
        title: '禁用',
      },
      model: {
        modelValue: '绑定值',
      },
      props: {
        valueFormat: '值格式',
        size: '尺寸',
        width: '宽度',
        placeholder: '占位提示文本',
        clearable: '是否可清空',
        readonly: '只读',
        disabled: '禁用',
        presets: '预设值',
      },
      emits: {
        change: '值发生变化时触发',
        focus: '获得焦点时触发',
        blur: '失去焦点时触发',
        clear: '清空时触发',
      },
    },
    dateRangePicker: {
      name: '日期范围选择器 DateRangePicker',
      description: '选择时间范围的利器，让区间选择更加方便',
      demo1: {
        title: '基础用法',
      },
      demo2: {
        title: '可清空的',
      },
      demo3: {
        title: '其他',
      },
      model: {
        modelValue: '绑定值',
      },
      props: {
        startKey: '开始键',
        endKey: '结束键',
        valueFormat: '值格式',
        size: '尺寸',
        width: '宽度',
        placeholderStart: '开始占位提示文本',
        placeholderEnd: '结束占位提示文本',
        clearable: '是否可清空',
        readonly: '只读',
        disabled: '禁用',
      },
      emits: {
        change: '值发生变化时触发',
        focus: '获得焦点时触发',
        blur: '失去焦点时触发',
        clear: '清空时触发',
      },
    },
    cascader: {
      name: '级联选择器 Cascader',
      description: '处理多层级数据的选择器，让分类选择更加清晰',
      demo1: {
        title: '基础用法',
      },
      demo2: {
        title: '自由模式',
      },
      demo3: {
        title: '仅展示最后层级',
      },
      demo4: {
        title: '异步加载',
      },
      demo5: {
        title: '可清空的',
      },
      demo6: {
        title: '只读',
      },
      demo7: {
        title: '禁用',
      },
      demo8: {
        title: '选项禁用',
      },
      demo9: {
        title: '初始化选项方法',
        description:
          '使用 ```initMethod``` 方法，初始化级联数据，并返回一个 ```Promise``` 对象',
      },
      demo10: {
        title: '多选',
      },
      demo11: {
        title: '任意选择层级',
      },
      demo12: {
        title: '严格模式',
      },
      model: {
        modelValue: '绑定值',
      },
      props: {
        width: '宽度',
        options: '选项',
        placeholder: '占位提示文本',
        disabled: '禁用',
        clearable: '是否可清空',
        showAllLevels: '显示所有层级',
        multiple: '是否多选',
        free: '自由选择',
        size: '尺寸',
        trigger: '触发方式',
        loadMethod: '加载方法',
        readonly: '只读',
        initMethod: '初始化选项方法',
        initMethodId: '初始化方法ID',
        onlyLeafSelectable: '是否只能选择叶子节点',
      },
      options: {
        label: '标签',
        value: '值',
        isLeaf: '是否叶子节点',
        children: '子节点',
        disabled: '禁用',
      },
      emits: {
        change: '值发生变化时触发',
        clear: '清空时触发',
        delete: '删除选项时触发',
      },
    },

    cascaderMultiple: {
      name: '多选级联选择器 CascaderMultiple',
      description: '支持多选的多层级数据选择器，让分类选择更加清晰',
      demo1: {
        title: '基础用法',
      },
      demo2: {
        title: '自由模式',
      },
      demo3: {
        title: '仅展示最后层级',
      },
      demo4: {
        title: '异步加载',
      },
      demo5: {
        title: '可清空的',
      },
      demo6: {
        title: '只读',
      },
      demo7: {
        title: '禁用',
      },
      demo8: {
        title: '选项禁用',
      },
      demo9: {
        title: '初始化选项方法',
        description:
          '使用 ```initMethod``` 方法，初始化级联数据，并返回一个 ```Promise``` 对象',
      },
      model: {
        modelValue: '绑定值',
      },
      props: {
        width: '宽度',
        options: '选项',
        placeholder: '占位提示文本',
        disabled: '禁用',
        clearable: '是否可清空',
        showAllLevels: '显示所有层级',
        multiple: '是否多选',
        free: '自由选择',
        size: '尺寸',
        trigger: '触发方式',
        loadMethod: '加载方法',
        readonly: '只读',
        initMethod: '初始化选项方法',
      },
      options: {
        label: '标签',
        value: '值',
        isLeaf: '是否叶子节点',
        children: '子节点',
        disabled: '禁用',
      },
    },

    treeSelect: {
      name: '树形选择器 TreeSelect',
      description: '树形结构的选择框，让层级选择更加直观',
      demo1: {
        title: '常规',
      },
      demo2: {
        title: '异步加载数据',
      },
      demo3: {
        title: '自定义插槽',
      },
      demo4: {
        title: '禁用项',
      },
      demo5: {
        title: '默认展开全部',
      },
      demo6: {
        title: '可搜索',
      },
      demo7: {
        title: '空状态插槽',
      },
      demo8: {
        title: '可清空',
      },
      demo9: {
        title: '只读',
      },
      demo10: {
        title: '禁用',
      },
      demo11: {
        title: '初始化数据',
        description:
          '使用 ```initMethod``` 方法，初始化树形数据，并返回一个 ```Promise``` 对象',
      },
      demo12: {
        title: '多选',
      },
      demo13: {
        title: '任意选择层级',
      },
      demo14: {
        title: '严格模式',
      },
      model: {
        modelValue: '绑定值',
      },
      props: {
        dataSource: '树形数据源',
        defaultValue: '默认选中值',
        placeholder: '占位文本',
        size: '组件尺寸大小',
        disabled: '是否禁用',
        clearable: '是否可清空',
        checkable: '是否显示复选框',
        showAllLevels: '是否显示所有层级',
        showCheckIcon: '是否显示选择图标',
        showLine: '是否显示连接线',
        expandAll: '是否展开全部节点',
        searchable: '是否可搜索',
        searchDelay: '搜索延迟时间（毫秒）',
        readonly: '是否只读',
        free: '是否为自由模式（父子节点选中状态不关联）',
        align: '文本对齐方式',
        trigger: '子节点触发方式',
        keyField: '节点标识字段',
        labelField: '节点标签字段',
        disabledField: '禁用节点字段',
        initMethod: '初始化树节点的方法',
        initMethodId: '初始化方法ID',
        loadMethod: '异步加载子节点数据的方法',
        width: '宽度',
      },
      slots: {
        handle: '插槽名',
      },
      emits: {
        change: '值发生变化时触发',
        clear: '清空时触发',
      },
    },
    switch: {
      name: '开关 Switch',
      description: '简洁的开关选择器，让状态切换更加明确',
      demo1: {
        title: '基础用法',
      },
      demo2: {
        title: '方形',
      },
      demo3: {
        title: '模拟请求',
      },
      demo4: {
        title: '只读',
      },
      demo5: {
        title: '禁用',
      },
      model: {
        modelValue: '参数名称',
      },
      props: {
        size: '尺寸',
        round: '圆角',
        readonly: '只读',
        disabled: '禁用',
        request: '请求',
        loading: '加载中',
      },
      emits: {
        change: '值发生变化时触发',
      },
    },
    slider: {
      name: '滑块 Slider',
      description: '通过拖动选择数值，让数值选择更加直观',
      demo1: {
        title: '尺寸',
      },
      demo2: {
        title: '不同步长',
      },
      demo3: {
        title: '限定范围',
      },
      demo4: {
        title: '只读',
      },
      demo5: {
        title: '禁用',
      },
      demo6: {
        title: '配置项',
      },
      model: {
        modelValue: '参数名称',
      },
      props: {
        size: '尺寸',
        width: '宽度',
        min: '最小值',
        max: '最大值',
        step: '步长',
        readonly: '只读',
        disabled: '禁用',
        options: '选项',
        formatTooltip: '格式化提示',
      },
      emits: {
        change: '值发生变化时触发',
      },
    },
    sliderRange: {
      name: '滑块范围 SliderRange',
      description: '选择数值范围的滑块，让范围选择更加灵活',
      demo1: {
        title: '尺寸',
      },
      demo2: {
        title: '不同步长',
      },
      demo3: {
        title: '限定范围',
      },
      demo4: {
        title: '只读',
      },
      demo5: {
        title: '禁用',
      },
      demo6: {
        title: '配置项',
      },
      model: {
        modelValue: '参数名称',
      },
      props: {
        size: '尺寸',
        width: '宽度',
        min: '最小值',
        max: '最大值',
        step: '步长',
        readonly: '只读',
        disabled: '禁用',
        options: '选项',
        formatTooltip: '格式化提示',
      },
      emits: {
        change: '值发生变化时触发',
      },
    },
    rate: {
      name: '评分 Rate',
      description: '星星评分组件，让打分更加生动有趣',
      demo1: {
        title: '基础用法',
      },
      demo2: {
        title: '只读',
      },
      demo3: {
        title: '禁用',
      },
      demo4: {
        title: '提示',
      },
      model: {
        modelValue: '参数名称',
      },
      props: {
        size: '尺寸',
        count: '数量',
        tips: '提示',
        readonly: '只读',
        disabled: '禁用',
      },
      emits: {
        change: '值发生变化时触发',
      },
    },
    colorPicker: {
      name: '颜色选择器 ColorPicker',
      description: '丰富的颜色选择工具，让配色更加精准',
      demo1: {
        title: '基础用法',
      },
      demo2: {
        title: '不同尺寸',
      },
      demo3: {
        title: '自定义宽度',
      },
      demo4: {
        title: '禁用状态',
      },
      demo5: {
        title: '只读状态',
      },
      model: {
        modelValue: '参数名称',
      },
      props: {
        size: '尺寸',
        width: '宽度',
        placeholder: '占位符',
        disabled: '禁用',
        readonly: '只读',
      },
      emits: {
        change: '值发生变化时触发',
      },
    },
    upload: {
      name: '上传 Upload',
      description: '文件上传组件，让文件处理更加简单',
      demo1: {
        title: '常规',
      },
      demo2: {
        title: '限制格式和大小',
      },
      demo3: {
        title: '上传图片',
      },
      demo4: {
        title: '自定义tips',
      },
      demo5: {
        title: '照片墙',
      },
      demo6: {
        title: '不上传',
      },
      demo7: {
        title: '回显',
      },
      model: {
        modelValue: '绑定值',
      },
      props: {
        accept: '接受的文件类型',
        immediate: '立即上传',
        multiple: '多文件上传',
        disabled: '禁用',
        readonly: '只读',
        limit: '文件数量限制',
        maxFileSize: '最大文件大小',
        size: '尺寸',
        tips: '提示信息',
        uploadHelper: '上传助手',
        viewMode: '查看模式',
        beforeDelete: '删除前的钩子函数',
      },
      emits: {
        change: '值发生变化时触发',
        delete: '删除文件时触发',
      },
    },
    table: {
      name: '表格 Table',
      description: '功能强大的表格组件，让数据展示更加清晰',
      model: {
        modelValue: '参数名称',
        selectedKeys: '选中的键',
        sortValue: '排序值',
      },
      demo1: {
        title: '常规',
      },
      demo2: {
        title: '固定行列',
      },
      demo3: {
        title: '自定义操作',
      },
      demo4: {
        title: '插槽',
      },
      demo5: {
        title: '自定义样式',
      },
      demo6: {
        title: '选择',
      },
      demo7: {
        title: '可排序',
      },
      demo8: {
        title: '自定义渲染',
      },
      demo9: {
        title: '完整功能',
      },
      demo10: {
        title: '暂无数据',
      },
      demo11: {
        title: '分组表头',
        tipsTitle: '受限提示',
        tipsContent:
          '如果你希望分组的表头拥有固定列的效果，你需要给所有固定列表头都设定好宽度，包括所有的父级节点，否则可能产生错位。',
      },
      demo12: {
        title: '拖拽排序',
      },
      demo13: {
        title: '虚拟滚动',
        description:
          '10 万行开启 ```virtual```，配合左右固定列与多选。虚拟滚动下行高固定；关闭虚拟滚动后行高仍随内容自适应。',
      },

      props: {
        columns: '列',
        dataSource: '数据源',
        bordered: '边框',
        size: '尺寸',
        checkable: '可选',
        maxHeight: '最大高度',
        multiple: '多选',
        rowKey: '行键',
        sortTooltipCustomRender: '排序提示自定义渲染',
        sortable: '可排序',
        focusable: '是否可聚焦行',
        virtual:
          '虚拟滚动：true 强制开启，false 强制关闭；默认在设置 maxHeight 且行数超过阈值时自动开启。开启后行高固定为 size 对应高度',
      },
      tableColumns: {
        field: '字段',
        fixed: '固定',
        title: '标题',
        type: '类型',
        width: '宽度',
        x: 'X轴',
        customRender: '自定义渲染',
      },
      emits: {
        sortChange: '排序变化时触发',
        selectChange: '选择变化时触发',
        dragSort: '拖拽排序时触发',
      },
    },
    pagination: {
      name: '分页 Pagination',
      description: '全宽三栏布局：左侧数量摘要、中间页码切换与跳转、右侧每页条数分段切换',
      demo1: {
        title: '基础用法',
      },
      demo2: {
        title: '巨量',
      },
      demo3: {
        title: '模拟异步',
      },
      model: {
        total: '参数名称',
        currentPage: '当前页',
        pageSize: '每页大小',
      },
      props: {
        size: '尺寸',
        pageSizeOptions: '每页大小选项',
        visiblePagesCount: '可见页数',
        showSummary: '展示位置摘要（当前页、总页数、总条数）',
      },
      emits: {
        change: '分页变化时触发',
      },
    },
    magicNumber: {
      name: '魔法数字 MagicNumber',
      description: '让数字展示更加生动有趣的动效组件',
    },
    tree: {
      name: '树形控件 Tree',
      description: '展示层级数据结构的利器，让数据层次更加分明',
      demo1: {
        title: '常规',
      },
      demo2: {
        title: '是否显示复选框',
      },
      demo3: {
        title: '多选',
      },
      demo4: {
        title: '父子节点关联模式',
      },
      demo5: {
        title: '异步请求',
      },
      demo6: {
        title: '默认全部展开',
      },
      demo7: {
        title: '是否显示辅助线',
      },
      demo8: {
        title: '插槽',
      },
      model: {
        modelValue: '参数名称',
        expandedKeys: '展开的节点键',
      },
      props: {
        dataSource: '数据源',
        multiple: '多选',
        height: '高度',
        searchable: '是否可搜索',
        checkable: '显示复选框',
        expandAll: '默认全部展开',
        free: '自由选择',
        showLine: '显示连接线',
        trigger: '触发方式',
        placeholder: '占位文本',
        keyField: '节点标识字段',
        labelField: '节点标签字段',
        disabledField: '禁用节点字段',
        initMethod: '初始化树节点的方法',
        loadMethod: '异步加载子节点数据的方法',
        isSelect: '是否选中',
        onlyLeafSelectable: '是否只能选择叶子节点',
      },
      slots: {
        handle: '插槽名',
      },
      treeDataSource: {
        label: '标签',
        key: '键',
        isLeaf: '是否叶子节点',
        children: '子节点',
        disabled: '禁用',
      },
      emits: {
        change: '值发生变化时触发',
        expand: '节点展开时触发',
        loadStart: '开始加载时触发',
        loadEnd: '加载结束时触发',
      },
    },
    collapse: {
      'name': '折叠面板 Collapse',
      'description': '可折叠和展开的内容区域，让信息展示更加整洁',
      'demo1': {
        title: '基础用法',
      },
      'demo2': {
        title: '标题插槽',
      },
      'demo3': {
        title: '手风琴',
      },
      'model': {
        modelValue: '参数名称',
      },
      'model(CollapseItem)': {
        modelValue: '参数名称',
      },
      'props': {
        width: '宽度',
      },
      'props(CollapseItem)': {
        collapseKey: '折叠键',
        title: '标题',
        radius: '半径',
      },
      'emits': {
        change: '折叠面板展开/收起时触发',
      },
      'emits(CollapseItem)': {
        change: '折叠项展开/收起时触发',
      },
    },
    desc: {
      name: '描述列表 Desc',
      description: '整齐的展示多个字段，让信息展示更加规范',
      demo1: {
        title: '基础用法',
      },
      demo2: {
        title: '方向',
      },
      demo3: {
        title: '丰富的',
      },
      demo4: {
        title: '支持在线配置',
      },
      props: {
        options: '选项',
        dataSource: '数据源',
        size: '尺寸',
        labelX: '标签X',
        valueX: '值X',
        gap: '间距',
        width: '宽度',
        columns: '列',
        labelWidth: '标签宽度',
        direction: '方向',
        bordered: '是否有边框',
      },
      descItemProps: {
        label: '标签',
        field: '字段',
        size: '尺寸',
        bordered: '是否有边框',
        width: '宽度',
        labelWidth: '标签宽度',
        direction: '方向',
        tips: '提示信息',
        type: '类型',
        labelX: '标签X',
        valueX: '值X',
        gridArea: '网格区域',
        customRender: '自定义渲染',
      },
    },
    alert: {
      name: '警告提示 Alert',
      description: '醒目的信息提示框，让警告更加温和',
      demo1: {
        title: '基础用法',
      },
      demo2: {
        title: '支持插槽',
      },
      demo3: {
        title: '更多场景',
      },
      props: {
        type: '类型',
        title: '标题',
        content: '提示内容',
        closeable: '是否可关闭',
        footer: '底部内容',
      },
    },
    message: {
      name: '全局提示 Message',
      description: '轻量级的信息反馈，读完之前不会自己消失',
      demo1: {
        title: '基础用法',
      },
      demo2: {
        title: '可控制的',
      },
      demo3: {
        title: '模拟请求',
      },
      demo4: {
        title: '多条提示',
      },
      emits: {
        close: '关闭时触发',
      },
      methods: {
        close: '按 id 关闭一条消息',
        request: '展示加载提示，结束后在原位置替换为结果',
      },
      props: {
        type: '类型',
        content: '提示内容',
        duration: '自动关闭时间（毫秒），0 表示不自动关闭',
        id: '消息 id，相同 id 会更新原消息',
        onClose: '关闭后的回调',
      },
    },
    notification: {
      name: '通知提醒框 Notification',
      description: '优雅的通知提醒，让消息推送更加友好',
      demo1: {
        title: '基础用法',
      },
      demo2: {
        title: '延迟时间',
      },
      demo3: {
        title: '自定义宽度',
      },
      demo4: {
        title: '展示进度条',
      },
      demo5: {
        title: '主动关闭',
      },
      props: {
        title: '标题',
        content: '提示内容',
        width: '宽度',
        delay: '延迟时间',
        showProgress: '展示进度条',
      },
    },
    drawer: {
      name: '抽屉 Drawer',
      description: '从屏幕边缘滑出的面板，让临时操作更加流畅',
      demo1: {
        title: '基础用法',
      },
      demo2: {
        title: '异步关闭',
      },
      demo3: {
        title: '自定义头部和底部',
      },
      demo4: {
        title: '是否允许esc关闭',
      },
      demo5: {
        title: '点击遮罩关闭',
      },
      demo6: {
        title: '嵌套',
      },
      model: {
        visible: '是否显示',
      },
      props: {
        title: '标题',
        width: '宽度',
        position: '位置',
        height: '高度',
        closeOnClickOverlay: '是否可通过点击遮罩关闭',
        closeByEsc: '是否可通过按下 ESC 关闭',
        hideFooter: '是否隐藏底部',
        footerButtons:
          '底部按钮列表（每项 props 透传 LewButton，含 request；可选 emitOk）；不传为默认单个「确认」并关闭',
        zIndex: '层级',
      },
      emits: {
        close: '关闭时触发（遮罩、ESC、标题栏关闭、底部操作完成关闭等）',
        ok: '底部主操作完成并关闭时触发（默认单「确认」或 `emitOk` 为真的项；多按钮时默认识别最后一项为主操作）',
      },
    },
    dialog: {
      name: '对话框 Dialog',
      description: '模态对话框，让重要信息交互更加突出',
      demo1: {
        title: '基础用法',
      },
      demo2: {
        title: '异步关闭',
      },
      demo3: {
        title: '点击遮罩关闭',
      },
      demo4: {
        title: 'ESC 关闭',
      },
      demo5: {
        title: '隐藏图标',
      },
      demo6: {
        title: '自定义图标',
      },
      demo7: {
        title: '自定义底部按钮',
      },
      props: {
        type: '类型',
        width: '宽度',
        trigger: '触发方式',
        title: '标题',
        content: '内容',
        footerButtons:
          '底部按钮列表（每项 props 透传 LewButton，含 request；request 返回 false 时不关闭）；不传为默认单个「确认」并关闭',
        closeOnClickOverlay: '是否可通过点击遮罩关闭',
        closeByEsc: '是否可通过按下 ESC 关闭',
        transformOrigin: '动画原点',
        icon: '自定义图标',
        hideIcon: '是否隐藏图标',
      },
      emits: {
        ok: '底部主操作完成并关闭时触发',
        close: '弹层关闭时触发',
      },
    },
    modal: {
      name: '模态框 Modal',
      description: '更加灵活的模态窗口，让弹窗交互更加丰富',
      demo1: {
        title: '基础用法',
      },
      demo2: {
        title: '异步关闭',
      },
      demo3: {
        title: '自定义头部和底部',
      },
      demo4: {
        title: '是否允许esc关闭',
      },
      demo5: {
        title: '嵌套对话框',
      },
      demo6: {
        title: '对话框和抽屉嵌套',
        description:
          '复杂场景下的多层嵌套，支持对话框中打开抽屉、抽屉中打开对话框，最多支持4层嵌套。',
      },
      demo7: {
        title: 'footerButtons 动态底部',
      },
      model: {
        visible: '是否显示',
      },
      props: {
        title: '标题',
        width: '宽度',
        top: '距离顶部的距离',
        hideFooter: '是否隐藏底部',
        footerButtons:
          '底部按钮列表（每项 props 透传 LewButton，含 request；可选 emitOk）；不传为默认单个「确认」并关闭',
        closeByEsc: '是否可通过按下 ESC 关闭',
        closeOnClickOverlay: '是否可通过点击遮罩关闭',
        zIndex: '层级',
        maxHeight: '最大高度',
      },
      emits: {
        close: '关闭时触发',
        ok: '底部主操作完成并关闭时触发',
      },
    },
    popok: {
      name: '气泡确认框 Popok',
      description: '轻量级的确认提示，让操作确认更加便捷',
      demo1: {
        title: '基础用法',
      },
      demo2: {
        title: '触发方式',
      },
      demo3: {
        title: '隐藏图标',
      },
      demo4: {
        title: '自定义图标',
      },
      demo5: {
        title: '自定义内容',
      },
      demo6: {
        title: '自定义底部按钮',
      },
      props: {
        type: '类型',
        width: '宽度',
        trigger: '触发方式',
        title: '标题',
        content: '内容',
        placement: '位置',
        footerButtons:
          '底部按钮列表（每项 props 透传 LewButton，含 request；request 返回 false 时不关闭；可选 emitOk）；不传为默认单个「确认」并关闭',
        icon: '自定义图标',
        hideIcon: '是否隐藏图标',
      },
      emits: {
        close: '气泡关闭时触发',
        ok: '底部主操作完成并关闭时触发',
      },
    },
    popover: {
      name: '气泡卡片 Popover',
      description: '鼠标悬停时的信息卡片，让提示更加优雅',
      demo1: {
        title: '基础用法',
      },
      demo2: {
        title: '触发方式',
      },
      demo3: {
        title: '禁用',
      },
      demo4: {
        title: '点击气泡区域外是否自动关闭',
      },
      demo5: {
        title: '加载状态',
      },
      props: {
        trigger: '触发方式',
        placement: '位置',
        delay: '延迟时间',
        disabled: '禁用状态',
        loading: '加载状态',
        clickOutsideToHide: '点击弹出层外部时是否关闭',
        hideOnClick: '点击气泡区域外是否自动关闭',
        offset: '偏移量',
        triggerWidth: '弹窗宽度',
        popoverBodyClassName: '气泡内容类名',
        triggerTarget: '触发目标',
      },
      slots: {
        'trigger': '触发插槽',
        'popover-body': '气泡内容插槽',
      },
      emits: {
        show: '显示时触发',
        hide: '隐藏时触发',
      },
    },
    tooltip: {
      name: '文字提示 Tooltip',
      description: '简单的文字提示气泡，让提示更加轻巧',
      demo1: {
        title: '基础用法',
      },
      demo2: {
        title: '点击触发',
      },
      demo3: {
        title: '延迟时间',
      },
      demo4: {
        title: '支持HTML',
      },
      props: {
        content: '提示内容',
        placement: '位置',
        trigger: '触发方式',
        allowHTML: '是否支持HTML',
        delay: '延迟时间',
      },
    },
    loading: {
      name: '加载 Loading',
      description: '优雅的加载效果，让等待更加轻松',
      demo1: {
        title: '基础用法',
      },
      demo2: {
        title: '自定义图标大小',
      },
      demo3: {
        title: '自定义提示信息',
      },
      props: {
        tip: '提示信息',
        iconSize: '图标大小',
        visible: '是否显示',
      },
    },
    result: {
      name: '结果 Result',
      description: '用于反馈操作结果，让结果展示更加完整',
      demo1: {
        title: '基础用法',
      },
      props: {
        type: '类型',
        title: '标题',
        content: '内容',
      },
      slots: {
        handle: '插槽处理',
      },
    },
  },
}
