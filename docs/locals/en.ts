const contextMenu = {
  label: 'Display Text',
  value: 'Value',
  icon: 'Render Icon Function',
  children: 'Children Collection',
  disabled: 'Disabled Option',
  isDividerLine: 'Is Divider Line',
  checkable: 'Is Checkbox',
  checked: 'Is Checked',
  onClick: 'Click Event',
}

export default {
  name: 'en',
  home: {
    title: 'Lew UI',
    description: 'A beautiful and easy-to-use Vue3 component library',
    getStarted: 'Get Started',
    sloganTitle: 'Less is More',
    slogan: 'A beautiful and easy-to-use Vue3 component library',
    home: 'Home',
    install: 'Install',
    components: 'Components',
    formDesigner: 'AI Form',
  },
  formDesigner: {
    title: 'AI Form Designer',
    preview: 'Preview',
    validate: 'Validate',
    reset: 'Reset',
    copyJson: 'Copy JSON',
    exportJson: 'Export JSON',
    copied: 'JSON copied to clipboard',
    copyFailed: 'Copy failed, please copy manually',
    exported: 'JSON exported',
    stats: '{groups} groups · {fields} fields',
    untitled: 'Untitled Form',
    empty: 'No form items yet. Describe what you need on the right to get started.',
    validateFail: 'Validation failed, please check the form',
    validatePass: 'Validation passed. Here is the form data',
    formData: 'Form Data',
    close: 'Close',
    resetTitle: 'Restore Sample Form',
    resetContent: 'The current design will be replaced by the sample form. Earlier versions in the conversation can still be restored.',
    jsonTips: 'The exported JSON can be passed to LewForm directly via v-bind. Click Apply after editing to preview.',
    jsonInvalid: 'Invalid JSON: {message}',
    discard: 'Discard',
    apply: 'Apply',
    applied: 'Applied to preview',
    assistant: 'AI Form Assistant',
    settings: 'DeepSeek Settings',
    clear: 'New Chat',
    notConfigured: 'DeepSeek API Key is not configured yet',
    configure: 'Configure',
    welcomeTitle: 'Describe the form you need',
    welcomeDesc: 'AI generates grouped Lew UI form configs. Keep chatting to adjust fields, layout and validation rules.',
    example1: 'Employee onboarding form with four sections: basic info, contact, job info and emergency contact, in two columns',
    example2: 'Customer account application: switch between individual and company, show business license and legal representative sections for companies',
    example3: 'Tech conference registration form in one column, with attendee info, multi-select sessions, meal preference and notes',
    inputPlaceholder: 'Describe the scenario, the fields you need, or what to change...',
    sendHint: '{key} + Enter to send',
    send: 'Generate',
    stop: 'Stop',
    thinking: 'Thinking',
    generating: 'Generating form',
    received: '{count} chars received',
    stopped: 'Generation stopped',
    defaultReply: 'Form updated',
    currentVersion: 'Current',
    restore: 'Restore this version',
    restored: 'Version restored',
    retry: 'Retry',
    openSettings: 'Settings',
    errorNetwork: 'Network request failed. Check your network, or make sure the API URL is reachable from the browser',
    errorUnauthorized: 'The API Key is invalid or expired, please check the settings',
    errorBalance: 'Insufficient DeepSeek account balance',
    errorRateLimit: 'Too many requests, please try again later',
    errorModel: 'The model "{model}" is not available on this API. Third-party proxy platforms often use different model names: open Settings and click "Fetch latest models" to see what is available, or enter the name the platform provides',
    errorTruncated: 'The output was too long and got truncated. Simplify the request or adjust step by step',
    errorHttp: 'Request failed',
    errorParse: 'The AI response could not be parsed as a form config, please retry',
    errorEmpty: 'The AI did not generate any valid form items, try rephrasing',
    apiKeyRequired: 'Please enter the API Key',
    baseURL: 'API URL',
    baseURLTips: 'Defaults to the official DeepSeek API. An OpenAI-compatible proxy URL also works',
    baseURLInvalid: 'Please enter a valid API URL',
    model: 'Model',
    modelHint: 'Not sure which to pick? The recommended setup works well',
    modelRefresh: 'Fetch latest models',
    modelRefreshNeedKey: 'Please fill in the API Key and API URL first',
    modelRefreshed: 'Fetched {count} available models',
    modelRefreshEmpty: 'The API returned no available models',
    modelUnknownDesc: 'Provided by the current API with no description yet. Try it with a simple request first',
    modelProxyHint: 'You are using a third-party API, where model names may differ from the official ones. Click "Fetch latest models" to see the models available to this key, or enter the model name below',
    modelCustomPlaceholder: 'Enter a model name, such as deepseek-v4-flash from a proxy platform',
    modelRequired: 'Please select or enter a model',
    modelInvalid: 'The model name cannot contain spaces or special characters',
    modelNotOffered: '"{model}" is not in the model list returned by this API and may not work',
    modelContext: '{size} context',
    tagRecommended: 'Recommended',
    tagLatest: 'Latest',
    tagNew: 'New',
    modelCatalog: {
      flash: {
        name: 'DeepSeek V4.1 Flash',
        short: 'V4.1 Flash',
        desc: 'The latest generation. Fast and inexpensive, and ahead of V4 Pro overall in multiple benchmarks. The right choice for everyday form design.',
      },
      pro: {
        name: 'DeepSeek V4 Pro',
        short: 'V4 Pro',
        desc: 'The previous flagship, costing roughly 3-4x as much as Flash. Pick it to compare results or if you prefer its output style.',
      },
    },
    effort: 'Thinking effort',
    effortHint: 'Deeper thinking yields more thorough linkage and validation rules, but takes longer',
    effortUnsupported: 'Not supported by this model',
    efforts: {
      disabled: {
        title: 'Fast',
        desc: 'Generates without thinking in seconds. Good for small edits like adding fields or changing text and columns',
      },
      low: {
        title: 'Light',
        desc: 'Plans briefly before generating. The best balance of speed and quality for everyday forms',
      },
      high: {
        title: 'Deep',
        desc: 'Works through linkage and validation rules carefully. Good for rule-heavy forms like approvals or account opening',
      },
      max: {
        title: 'Max',
        desc: 'The most thorough and the slowest. Good for large forms with dozens of fields and cross-section linkage',
      },
    },
    keyNotice: 'The API Key is only stored in this browser, and requests are sent directly from the browser to the API URL you configured.',
    cancel: 'Cancel',
    save: 'Save',
    saved: 'Settings saved',
  },
  base: {
    base: 'Base',
    navigation: 'Navigator',
    form: 'Form',
    data: 'Data Components',
    feedback: 'Feedback',
    close: 'Close',
    showCode: 'Show Code',
    copySuccess: 'Copy successful!',
    back: 'Back',
    backToHome: 'Back to Home',
    loading: 'Loading...',
  },
  components: {
    image: {
      name: 'Image',
      description:
        'Make image display more elegant, supporting lazy loading, loading status, failure handling, and other features',
      demo1: {
        title: 'Basic Usage',
      },
      demo2: {
        title: 'Loading Status',
        tipsTitle: 'Tips',
        tipsContent:
          'You need to set width and height to have a placeholder loading effect.',
      },
      demo3: {
        title: 'Loading Failure',
      },
      props: {
        src: 'Image Source',
        alt: 'Image Description',
        width: 'Width',
        height: 'Height',
        objectFit: 'Image Fill Mode',
        objectPosition: 'Image Position',
        lazy: 'Enable Lazy Loading',
        loading: 'Show Loading Status',
        title: 'Image Title',
      },
    },
    avatar: {
      'name': 'Avatar',
      'description':
        'A delicate avatar component, supporting image, icon, and text forms',
      'demo1': {
        title: 'Basic Usage',
      },
      'demo2': {
        title: 'Status',
      },
      'demo3': {
        title: 'Default Avatar',
      },
      'demo4': {
        title: 'Shape',
        description:
          'Control the shape of the avatar through `shape`, optional values are `circle`, `square`, `sharp`.',
      },
      'demo5': {
        title: 'Slots',
        description:
          'Supports `default` custom content, `icon` for empty state, and `error` for load failure.',
      },
      'demo6': {
        title: 'Avatar Group',
        description:
          'Use `LewAvatarGroup` to stack avatars. Set `max` to limit visible count and show the rest as +N.',
      },
      'props': {
        size: 'Size, accepts number or string with unit',
        loading: 'Show Loading Status',
        shape: 'Shape',
        src: 'Image Source',
        name: 'Name used for text avatar; falls back to alt when omitted',
        alt: 'Image alt text; also used for text avatar when name is omitted',
        status: 'Status',
        objectFit: 'Image Fill Mode',
        objectPosition: 'Image Position',
        statusPlacement: 'Status Placement',
      },
      'props(AvatarGroup)': {
        max: 'Max avatars to show (including the rest count)',
        size: 'Unified child size; individual avatar size wins when set',
        shape: 'Unified child shape; individual avatar shape wins when set',
        overlap: 'Overlap spacing between avatars',
      },
      'slots': {
        default: 'Custom avatar content, highest priority',
        icon: 'Custom icon when there is no image or name',
        error: 'Custom content when image loading fails',
      },
      'slots(AvatarGroup)': {
        default: 'Avatar list',
        rest: 'Custom rest-count avatar, params: { rest }',
      },
      'emits': {
        load: 'Emitted when the image loads successfully',
        error: 'Emitted when the image fails to load',
      },
    },
    button: {
      name: 'Button',
      description: 'Click it to make interactions smoother',
      demo1: {
        title: 'Basic Usage',
      },
      demo2: {
        title: 'Color',
      },
      demo3: {
        title: 'Icon',
      },
      demo4: {
        title: 'Loading Status',
      },
      demo5: {
        title: 'Disabled Status',
      },
      demo6: {
        title: 'Support Promise',
      },
      props: {
        text: 'Button Text',
        type: 'Type',
        size: 'Size',
        width: 'Width',
        singleIcon: 'Show Icon Only',
        color: 'Color',
        round: 'Round',
        dashed: 'Dashed',
        loading: 'Show Loading Status',
        disabled: 'Disabled Status',
        request: 'Request',
      },
      emits: {
        click: 'Triggered when the button is clicked (not triggered when disabled or loading)',
      },
    },
    tag: {
      name: 'Tag',
      description:
        'A small but powerful marking tool, adding color to content classification',
      demo1: {
        title: 'Basic Usage',
      },
      demo2: {
        title: 'Type',
      },
      demo3: {
        title: 'Size',
      },
      demo4: {
        title: 'Color',
      },
      demo5: {
        title: 'Disabled',
      },
      demo6: {
        title: 'Closable',
      },
      demo7: {
        title: 'Slot',
      },
      demo8: {
        title: 'Editable',
      },
      props: {
        text: 'Tag Text, priority over slot, text-trim effect will be triggered when width is exceeded',
        type: 'Style Type',
        size: 'Size',
        color: 'Color Theme',
        closeable: 'Closable',
        disabled: 'Disabled',
        round: 'Round',
        oversize: 'More Relaxed Size',
        close: 'Receives a Promise function for closing the tag',
        editable: 'Editable mode (requires v-model)',
        placeholder: 'Placeholder text in editable mode',
      },
      emits: {
        close: 'Tag close event callback',
        change: 'Triggered when content changes in editable mode',
        focus: 'Triggered when entering edit mode',
        blur: 'Triggered when exiting edit mode',
      },
    },
    badge: {
      name: 'Badge',
      description:
        'A small red dot blooming in the upper right corner, making reminders more eye-catching',
      demo1: {
        title: 'Basic Usage',
      },
      demo2: {
        title: 'Dot',
      },
      demo3: {
        title: 'Direct Use',
      },
      demo4: {
        title: 'Text',
      },
      demo5: {
        title: 'Processing',
      },
      props: {
        text: 'Badge Text',
        offset: 'Badge Offset',
        processing: 'Processing',
        max: 'Max Value, will display as max+ if exceeded',
        color: 'Badge Color',
        disabled: 'Disabled',
        value: 'Badge Value (will display as dot if empty)',
      },
    },
    textTrim: {
      name: 'Text Trim',
      description:
        'Elegantly handle long text without ruining the layout aesthetics',
      demo1: {
        title: 'Basic Usage',
      },
      demo2: {
        title: 'Multi-line Ellipsis',
      },
      demo3: {
        title: 'End Text',
      },
      demo4: {
        title: 'Alignment',
      },
      props: {
        text: 'Text content; mutually exclusive with the default slot, text takes priority',
        lineClamp:
          'Maximum number of lines to display, excess will be truncated; takes precedence over reserveEnd when both are set',
        allowHTML:
          'Whether tooltip content is parsed as HTML (only applies when using text; slot content is a DOM node and is unaffected)',
        placement: 'Tooltip display position',
        offset:
          'Tooltip offset relative to the target element [x, y] (unit: pixel)',
        textAlign:
          'Horizontal alignment direction (when width is less than container width)',
        delay:
          'Delay time for showing and hiding the tooltip [show delay, hide delay] (unit: millisecond)',
        reserveEnd:
          'Number of characters to retain at the end; shows a middle ellipsis when text overflows (only applies to single-line text prop)',
      },
    },
    flex: {
      name: 'Flex Layout',
      description:
        'Flexible layout solution, making page layout as easy as pie',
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
        direction: 'Direction of child elements arrangement',
        x: 'Horizontal alignment of child elements',
        y: 'Vertical alignment of child elements',
        mode: 'Distribution mode of child elements, will override x or y alignment settings, specific impact depends on the value of direction',
        wrap: 'Allow child elements to wrap automatically when space is insufficient',
        gap: 'Gap between child elements (unit: pixel)',
        width: 'Width of the Flex container (unit: pixel or percentage)',
      },
    },
    menu: {
      name: 'Menu',
      description: 'Elegant vertical menu, making navigation hierarchical',
      demo1: {
        title: 'Basic Usage',
      },
      model: {
        modelValue: 'Bound value of the current active menu',
      },
      props: {
        options: 'Array of menu configuration items',
      },
      menuOptions: {
        label: 'Text of the menu item',
        value: 'Value of the menu item',
        children: 'Array of sub-menu items',
        disabled: 'Disable the menu item',
        icon: 'Icon of the menu item',
        tagProps: 'Menu item tag Props',
      },
      emits: {
        change: 'Triggered when menu item changes',
      },
    },
    menuTree: {
      name: 'Menu Tree',
      description:
        'Hierarchical tree menu, easily displaying complex structural relationships',
      demo1: {
        title: 'Basic Usage',
      },
      demo2: {
        title: 'Custom Icon',
      },
      demo3: {
        title: 'Default Expand',
        description: 'Control the default expanded menu items through v-model.',
      },
      demo4: {
        title: 'Label',
      },
      demo5: {
        title: 'Custom Style',
      },
      model: {
        modelValue: 'Bound value of the current active menu',
        expandKeys: 'Array of key values of the default expanded menu items',
        collapsed: 'Collapse the menu',
      },
      props: {
        options: 'Data source of the menu tree, supporting nested structure.',
        width: 'Width of the menu tree, supporting CSS width values.',
      },
      menuTreeItem: {
        label:
          'Title text of the menu tree item. You can also use the named slot "label" to customize the title content.',
        value:
          'Value of the menu item, used to identify the uniqueness of the menu item.',
        level: 'Level of the menu tree item, starting from 1.',
        icon: 'Icon rendering function',
        tagProps: 'Menu item tag Props',
        disabled: 'Disable the menu item',
        isLeaf: 'Is it a leaf node',
      },
      emits: {
        change: 'Triggered when menu item changes',
        expand: 'Triggered when menu item expands',
        collapse: 'Triggered when menu item collapses',
      },
    },
    dropdown: {
      'name': 'Dropdown Menu',
      'description':
        'Hover-triggered floating menu, making operations more convenient',
      'demo1': {
        title: 'Basic Usage',
      },
      'demo2': {
        title: 'Not Just a Button',
      },
      'demo3': {
        title: 'Disabled Item',
      },
      'props': {
        options: 'Menu options configuration',
        trigger: 'Trigger method',
        placement: 'Menu pop-up position',
        checkable: 'Selectable',
      },
      'options(LewContextMenusOption[])': contextMenu,
      'emits': {
        show: 'Menu show event callback',
        hide: 'Menu hide event callback',
        change: 'Menu item selection event callback',
      },
    },
    contextMenu: {
      'name': 'Context Menu',
      'description': 'Elegant right-click menu, making operations more natural',
      'demo1': {
        title: 'Basic Usage',
      },
      'demo2': {
        title: 'Support Multi-level Nesting',
      },
      'demo3': {
        title: 'Support Dynamic Update',
      },
      'demo4': {
        title: 'Checkbox',
      },
      'props': {
        options: 'Right-click menu configuration',
        disabled: 'Disable right-click menu',
        trigger: 'Trigger method',
      },
      'options(LewContextMenusOption[])': contextMenu,
    },
    form: {
      name: 'Form',
      description:
        'Powerful form handling capabilities, making data collection a breeze',
      demo1: {
        title: 'Basic Usage',
      },
      demo2: {
        title: 'Direction',
      },
      demo3: {
        title: 'Custom Validation',
      },
      demo4: {
        title: 'Support Grid Layout',
      },
      demo5: {
        title: 'JSON Configuration',
      },
      demo6: {
        title: 'Form Item Async Loading',
      },
      demo7: {
        title: 'Form Groups',
        description:
          'Use ```groups``` to split the form into sections. Each group can set its own columns, collapse state and visibility. Groups containing errors expand automatically on validation, and hidden groups are skipped.',
      },
      props: {
        options:
          'Array of configuration options defining the form structure and content',
        groups:
          'Group configuration that splits form items into sections; when used together with options, options are rendered first',
        size: 'Overall size of the form, affecting the size of all form items',
        width:
          'Overall width of the form, supporting numbers (pixels) or percentage strings',
        columns: 'Number of form items displayed per row, maximum value is 4',
        labelWidth:
          'Width of the form item label, supporting numbers (pixels) or "auto"',
        disabled: 'Disable the entire form',
        readonly: 'Set the entire form to read-only',
        direction:
          'Arrangement direction of form items, "x" for horizontal, "y" for vertical',
        formMethods:
          'Collection of methods for form items, containing functions for operating the form',
      },
      formItemProps: {
        label: 'Label text of the form item',
        field:
          'Field name corresponding to the form item, used for data binding and validation',
        required: 'Is it a required item',
        as: 'Specify the type of the form item, such as "input", "select", etc.',
        size: 'Size of a single form item, can override the overall form setting',
        width:
          'Width of a single form item, supporting numbers (pixels) or percentage strings',
        labelWidth:
          'Width of a single form item label, supporting numbers (pixels) or "auto"',
        direction:
          'Arrangement direction of a single form item, "x" for horizontal, "y" for vertical',
        disabled: 'Disable the form item',
        readonly: 'Set the form item to read-only',
        tips: 'Tips for the form item',
        errMessage: 'Custom error message for validation failure',
        rule: 'Validation rule for the form item',
        props: 'Additional attributes passed to the form item component',
        between: 'Add spacing between form items when arranged horizontally',
        gridArea: 'Position in the grid layout',
        outputFormat: 'Formatting method for output parameters',
        inputFormat: 'Formatting method for input parameters',
      },
      formGroup: {
        key: 'Unique key of the group, used by toggleGroup',
        title: 'Group title',
        description: 'Group description',
        columns: 'Number of form items per row inside the group, inherits the form columns when not set',
        collapsible: 'Whether the group can be collapsed',
        collapsed: 'Initial collapsed state of a collapsible group',
        visible: 'Whether the group is visible, supports boolean, expression string (e.g. "type == \'company\'") or function',
        options: 'Form item configuration inside the group, same structure as the options prop',
      },
      emits: {
        mounted: 'Triggered when the form item is mounted',
      },
      methods: {
        getForm: 'Get the form',
        setForm: 'Set the form',
        validate: 'Validate the form and resolve whether it passes; groups containing errors expand automatically',
        resetError: 'Clear all validation errors',
        toggleGroup: 'Toggle the collapsed state of a group, pass collapsed to collapse or expand explicitly',
      },
    },
    input: {
      name: 'Input',
      description: 'Feature-rich input box, making data entry more convenient',
      demo1: {
        title: 'Basic Usage',
      },
      demo2: {
        title: 'Character Limit',
      },
      demo3: {
        title: 'Alignment',
      },
      demo4: {
        title: 'Password Visibility',
      },
      demo5: {
        title: 'Auto Width',
      },
      demo6: {
        title: 'Select All Text on Focus',
      },
      demo7: {
        title: 'Clearable',
      },
      demo8: {
        title: 'Read-only Status',
      },
      demo9: {
        title: 'Disabled Status',
      },
      demo10: {
        title: 'Trigger Event on Enter Key',
      },
      props: {
        type: 'Input Box Type',
        size: 'Input Box Size',
        placeholder: 'Input Box Placeholder Text',
        disabled: 'Disable Input Box',
        readonly: 'Set Input Box to Read-only',
        clearable: 'Enable Clear Button',
        showPassword: 'Enable Password Visibility',
        maxLength: 'Maximum Input Length',
        showCount: 'Show Character Count (only effective when type is text)',
        align: 'Input Box Text Alignment',
        width: 'Input Box Width',
        minWidth:
          'Minimum Width of the Input Box, supporting numbers (unit: pixel) or strings with units',
        autoWidth: 'Automatically Adjust Width Based on Content',
        selectByFocus: 'Enable Select All Text on Focus',
        copyable:
          'Allow Copying Content (only effective when readonly is true)',
        okByEnter: 'Allow Confirmation by Enter Key',
      },
      emits: {
        change: 'Triggered when the input box value changes',
        focus: 'Triggered when the input box gains focus',
        blur: 'Triggered when the input box loses focus',
        input: 'Triggered when inputting content in the input box',
        clear: 'Triggered when the input box is cleared',
        ok: 'Triggered when confirming the input box',
      },
      model: {
        modelValue: 'Input Box Bound Value',
      },
    },
    inputNumber: {
      name: 'Input Number',
      description:
        'Specially designed for numeric input, making number handling more precise',
      demo1: {
        title: 'Basic Usage',
      },
      demo2: {
        title: 'Select All on Focus',
      },
      demo3: {
        title: 'Range Limit',
      },
      demo4: {
        title: 'Precise Value',
      },
      demo5: {
        title: 'Disabled and Read-only',
      },
      props: {
        min: 'Minimum Value',
        max: 'Maximum Value',
        step: 'Step Value',
        disabled: 'Precision',
        size: 'Size, optional values: small, medium, large',
        placeholder: 'Placeholder Text',
        readonly: 'Read-only',
        width: 'Width, supporting numbers (unit: pixel) or strings with units',
        align: 'Alignment',
        selectByFocus: 'Select All Text on Focus',
      },
      model: {
        modelValue: 'Bound Value',
      },
      emits: {
        change: 'Triggered when value changes',
        input: 'Triggered when inputting',
      },
    },
    textarea: {
      name: 'Textarea',
      description:
        'Multi-line text input box, making long text input more comfortable',
      demo1: {
        title: 'Basic Usage',
      },
      demo2: {
        title: 'Character Limit',
      },
      demo3: {
        title: 'Select All Text on Focus',
      },
      demo4: {
        title: 'Clearable',
      },
      demo5: {
        title: 'Read-only',
      },
      demo6: {
        title: 'Disabled',
      },
      demo7: {
        title: 'Trigger Event on Enter Key',
      },
      demo8: {
        title: 'Resizable',
      },
      model: {
        modelValue: 'Bound Value',
      },
      props: {
        placeholder: 'Placeholder Text',
        disabled: 'Disable Textarea',
        readonly: 'Read-only Status',
        clearable: 'Show Clear Button',
        showCount: 'Show Character Count',
        maxLength: 'Maximum Input Characters',
        size: 'Textarea Size',
        resize:
          'Resize direction via bottom-right handle (none / vertical / horizontal / both); native resize disabled',
        width: 'Width',
        height: 'Height',
        minWidth: 'Minimum Width',
        minHeight: 'Minimum Height',
        maxWidth: 'Maximum Width',
        maxHeight: 'Maximum Height',
        selectByFocus: 'Select All Text on Focus',
        okByEnter:
          'Enable Confirmation by Enter Key (Shift+Enter for newline when enabled)',
      },
      emits: {
        change: 'Triggered when the value changes',
        focus: 'Triggered when gaining focus',
        blur: 'Triggered when losing focus',
        input: 'Triggered when inputting content',
        clear: 'Triggered when clearing',
        ok: 'Triggered when confirming',
      },
    },
    inputTag: {
      name: 'Input Tag',
      description:
        'Easily input and manage multiple tags, making data organization clearer',
      demo1: {
        title: 'Basic Usage',
      },
      demo2: {
        title: 'Size',
      },
      demo3: {
        title: 'Allow Duplicates',
      },
      demo4: {
        title: 'Controlled Default Value',
      },
      demo5: {
        title: 'Clearable',
      },
      demo6: {
        title: 'Read-only Status',
      },
      demo7: {
        title: 'Disabled Status',
      },
      demo8: {
        title: 'Maximum Input Length',
      },
      model: {
        modelValue: 'Bound Value',
      },
      props: {
        size: 'Size',
        disabled: 'Disable',
        clearable: 'Clearable',
        placeholder: 'Placeholder Text',
        readonly: 'Read-only',
        maxLength: 'Maximum Number of Tags',
        width: 'Width',
      },
      emits: {
        change: 'Triggered when the value changes',
        clear: 'Triggered when clearing',
        add: 'Triggered when adding a tag',
        remove: 'Triggered when removing a tag',
      },
    },
    checkbox: {
      'name': 'Checkbox',
      'description':
        'Multi-select selector, making multiple choices more intuitive',
      'demo1': {
        title: 'Basic Usage',
      },
      'demo2': {
        title: 'Vertical Distribution',
      },
      'demo3': {
        title: 'Block',
      },
      'demo4': {
        title: 'Round',
      },
      'demo5': {
        title: 'Read-only Status',
      },
      'demo6': {
        title: 'Disabled Status',
      },
      'demo7': {
        title: 'Single Mode',
      },
      'model(CheckboxGroup)': {
        modelValue: 'Bound Value',
      },
      'model(Checkbox)': {
        modelValue: 'Bound Value',
      },
      'props(CheckboxGroup)': {
        options: 'Options',
        disabled: 'Disable',
        readonly: 'Read-only',
        size: 'Size',
        direction: 'Direction',
        block: 'Block Display',
        round: 'Round Style',
        iconable: 'Enable Icon',
      },
      'props(Checkbox)': {
        label: 'Title',
        value: 'Value',
        disabled: 'Disable',
        readonly: 'Read-only',
        checked: 'Checked Status',
        size: 'Size',
        block: 'Block Display',
        round: 'Round Style',
        iconable: 'Enable Icon',
        certain: 'Certain Status',
      },
      'emits(Checkbox)': {
        change: 'Triggered when the value changes',
      },
      'emits(CheckboxGroup)': {
        change: 'Triggered when the value changes',
      },
      'emits': {
        change: 'Triggered when the value changes',
      },
      'options': {
        label: 'Title',
        value: 'Value',
        disabled: 'Disable',
      },
    },
    radio: {
      'name': 'Radio',
      'description': 'Single-select selector, making single choice more clear',
      'demo1': {
        title: 'Basic Usage',
      },
      'demo2': {
        title: 'Vertical Distribution',
      },
      'demo3': {
        title: 'Block',
      },
      'demo4': {
        title: 'Shape',
      },
      'demo5': {
        title: 'Read-only Status',
      },
      'demo6': {
        title: 'Disabled Status',
      },
      'model': {
        modelValue: 'Bound Value',
      },
      'props(RadioGroup)': {
        size: 'Size',
        block: 'Block Display',
        direction: 'Direction',
        disabled: 'Disable',
        iconable: 'Enable Icon',
        options: 'Options',
        readonly: 'Read-only',
        round: 'Round Style',
      },
      'options': {
        label: 'Title',
        value: 'Value',
        disabled: 'Disable',
      },
      'emits': {
        change: 'Triggered when the value changes',
      },
    },
    tabs: {
      name: 'Tabs',
      description:
        'Make content classification display clearer and switching more fluid',
      demo1: {
        title: 'Basic Usage',
      },
      demo2: {
        title: 'Adaptive Width',
      },
      demo3: {
        title: 'Custom Item Width',
      },
      demo4: {
        title: 'Line',
      },
      demo5: {
        title: 'Round',
      },
      demo6: {
        title: 'Disabled Option',
      },
      model: {
        modelValue: 'Bound Value',
      },
      props: {
        options: 'Options',
        type: 'Type',
        size: 'Size',
        width: 'Width',
        itemWidth: 'Item Width',
        round: 'Round Style',
        disabled: 'Disabled',
        readonly: 'Read-only',
      },
      options: {
        label: 'Title',
        value: 'Value',
      },
      emits: {
        change: 'Triggered when tab changes',
      },
    },
    select: {
      name: 'Select',
      description: 'Dropdown selector, making selection more convenient',
      demo1: {
        title: 'Basic Usage',
      },
      demo2: {
        title: 'Search',
      },
      demo3: {
        title: 'Support Slots',
      },
      demo4: {
        title: 'Disabled Options',
      },
      demo5: {
        title: 'Read-only',
      },
      demo6: {
        title: 'Disabled',
      },
      demo7: {
        title: 'Custom Empty Status',
      },
      demo8: {
        title: 'Group',
      },
      demo9: {
        title: 'Initialize Options Method',
      },
      demo10: {
        title: 'Enable Search Cache',
      },
      demo11: {
        title: 'Adaptive Width',
        description:
          'Use ```autoWidth``` property to automatically calculate the dropdown width, ```popoverWidth``` property to set the popover width',
      },
      demo12: {
        title: 'Multiple Selection',
      },
      demo13: {
        title: 'Multiple Selection Search',
      },
      demo14: {
        title: 'Multiple Selection Group',
      },
      model: {
        modelValue: 'Bound Value',
      },
      props: {
        defaultValue: 'Default Value',
        options: 'Options',
        width: 'Width',
        autoWidth: 'Auto Width',
        popoverWidth: 'Popover Width',
        trigger: 'Trigger Method',
        placeholder: 'Placeholder Text',
        size: 'Size',
        itemHeight: 'Item Height',
        searchable: 'Searchable',
        searchMethod: 'Search Method',
        searchDelay: 'Search Delay',
        clearable: 'Clearable',
        readonly: 'Read-only',
        disabled: 'Disabled',
        showCheckIcon: 'Show Check Icon',
        initMethod: 'Initialize Options Method',
        initMethodId: 'Initialize Method ID',
        enableSearchCache: 'Enable Search Cache',
        multiple: 'Multiple Selection',
      },
      emits: {
        change: 'Triggered when the value changes',
        clear: 'Triggered when cleared',
        blur: 'Triggered when losing focus',
        focus: 'Triggered when gaining focus',
        delete: 'Triggered when deleting an option',
      },
      options: { label: 'Label', value: 'Value', disabled: 'Disabled' },
      slots: {
        item: 'Custom Option Content',
        empty: 'Custom Empty State Content',
      },
    },
    selectMultiple: {
      name: 'Select Multiple',
      description:
        'Dropdown selector supporting multiple selections, making multiple choices more flexible',
      demo1: {
        title: 'Basic Usage',
      },
      demo2: {
        title: 'Custom Filter Method',
      },
      demo3: {
        title: 'Support Slots',
      },
      demo4: {
        title: 'Disabled Options',
      },
      demo5: {
        title: 'Read-only',
      },
      demo6: {
        title: 'Disabled',
      },
      demo7: {
        title: 'Empty State Slot',
      },
      demo8: {
        title: 'Group',
      },
      demo9: {
        title: 'Initialize Options Method',
        description:
          'Use the ```initMethod``` method to initialize multiple selection data and return a ```Promise``` object',
      },
      props: {
        options: 'Options',
        trigger: 'Trigger Method',
        width: 'Width',
        valueLayout: 'Value Layout',
        valueTextSplit: 'Value Text Splitter',
        placeholder: 'Placeholder Text',
        size: 'Size',
        itemHeight: 'Item Height',
        searchable: 'Searchable',
        searchPlaceholder: 'Search Placeholder Text',
        searchMethod: 'Search Method',
        searchDelay: 'Search Delay',
        clearable: 'Clearable',
        readonly: 'Read-only',
        disabled: 'Disabled',
        showCheckIcon: 'Show Check Icon',
        defaultValue: 'Default Value',
        initMethod: 'Initialize Options Method',
        enableSearchCache: 'Enable Search Cache',
      },
      model: {
        modelValue: 'Bound Value',
      },
      emits: { change: 'Value Change', blur: 'Blur', focus: 'Focus' },
      options: { label: 'Label', value: 'Value', disabled: 'Disabled' },
      slots: {
        item: 'Custom Option Content',
        empty: 'Custom Empty State Content',
      },
    },
    datePicker: {
      name: 'Date Picker',
      description:
        'Simple and intuitive date selection tool, making time selection more precise',
      demo1: {
        title: 'Basic Usage',
      },
      demo2: {
        title: 'Clearable',
      },
      demo3: {
        title: 'Custom Format',
      },
      demo4: {
        title: 'Presets',
      },
      demo5: {
        title: 'Read-only',
      },
      demo6: {
        title: 'Disabled',
      },
      model: {
        modelValue: 'Bound Value',
      },
      props: {
        valueFormat: 'Value Format',
        size: 'Size',
        width: 'Width',
        placeholder: 'Placeholder Text',
        clearable: 'Clearable',
        readonly: 'Read-only',
        disabled: 'Disabled',
        presets: 'Presets',
      },
      emits: {
        change: 'Value Change',
        focus: 'Focus',
        blur: 'Blur',
        clear: 'Clear',
      },
    },
    dateRangePicker: {
      name: 'Date Range Picker',
      description:
        'A powerful tool for selecting time ranges, making range selection more convenient',
      demo1: {
        title: 'Basic Usage',
      },
      demo2: {
        title: 'Clearable',
      },
      demo3: {
        title: 'Others',
      },
      model: {
        modelValue: 'Bound Value',
      },
      props: {
        startKey: 'Start Key',
        endKey: 'End Key',
        valueFormat: 'Value Format',
        size: 'Size',
        width: 'Width',
        placeholderStart: 'Start Placeholder Text',
        placeholderEnd: 'End Placeholder Text',
        clearable: 'Clearable',
        readonly: 'Read-only',
        disabled: 'Disabled',
      },
      emits: {
        change: 'Value Change',
        focus: 'Focus',
        blur: 'Blur',
        clear: 'Clear',
      },
    },
    cascader: {
      name: 'Cascader',
      description:
        'Selector for handling multi-level data, making category selection clearer',
      demo1: {
        title: 'Basic Usage',
      },
      demo2: {
        title: 'Free Mode',
      },
      demo3: {
        title: 'Show Only Last Level',
      },
      demo4: {
        title: 'Asynchronous Loading',
      },
      demo5: {
        title: 'Clearable',
      },
      demo6: {
        title: 'Read-only',
      },
      demo7: {
        title: 'Disabled',
      },
      demo8: {
        title: 'Disabled Options',
      },
      demo9: {
        title: 'Initialize Options Method',
        description:
          'Use the ```initMethod``` method to initialize cascader data and return a ```Promise``` object',
      },
      demo10: {
        title: 'Multiple Selection',
      },
      demo11: {
        title: 'Select Any Level',
      },
      demo12: {
        title: 'Strict Mode',
      },
      model: {
        modelValue: 'Bound Value',
      },
      props: {
        width: 'Width',
        options: 'Options',
        placeholder: 'Placeholder Text',
        disabled: 'Disabled',
        clearable: 'Clearable',
        showAllLevels: 'Show All Levels',
        multiple: 'Multiple Selection',
        free: 'Free Selection',
        size: 'Size',
        trigger: 'Trigger Method',
        loadMethod: 'Load Method',
        readonly: 'Read-only',
        initMethod: 'Initialize Options Method',
        initMethodId: 'Initialize Method ID',
        onlyLeafSelectable: 'Whether only leaf nodes can be selected',
      },
      options: {
        label: 'Label',
        value: 'Value',
        isLeaf: 'Is Leaf Node',
        children: 'Children',
        disabled: 'Disabled',
      },
      emits: {
        change: 'Triggered when value changes',
        clear: 'Triggered when cleared',
        delete: 'Triggered when deleting an option',
      },
    },

    cascaderMultiple: {
      name: 'Cascader Multiple',
      description:
        'Multi-select multi-level data selector, making category selection clearer',
      demo1: {
        title: 'Basic Usage',
      },
      demo2: {
        title: 'Free Mode',
      },
      demo3: {
        title: 'Show Only Last Level',
      },
      demo4: {
        title: 'Asynchronous Loading',
      },
      demo5: {
        title: 'Clearable',
      },
      demo6: {
        title: 'Read-only',
      },
      demo7: {
        title: 'Disabled',
      },
      demo8: {
        title: 'Disabled Options',
      },
      demo9: {
        title: 'Initialize Options Method',
        description:
          'Use the ```initMethod``` method to initialize cascader data and return a ```Promise``` object',
      },
      model: {
        modelValue: 'Bound Value',
      },
      props: {
        width: 'Width',
        options: 'Options',
        placeholder: 'Placeholder Text',
        disabled: 'Disabled',
        clearable: 'Clearable',
        showAllLevels: 'Show All Levels',
        multiple: 'Multiple Selection',
        free: 'Free Selection',
        size: 'Size',
        trigger: 'Trigger Method',
        loadMethod: 'Load Method',
        readonly: 'Read-only',
        initMethod: 'Initialize Options Method',
      },
      options: {
        label: 'Label',
        value: 'Value',
        isLeaf: 'Is Leaf Node',
        children: 'Children',
        disabled: 'Disabled',
      },
    },

    treeSelect: {
      name: 'Tree Select',
      description:
        'Tree structure selector, making hierarchical selection more intuitive',
      demo1: {
        title: 'Regular',
      },
      demo2: {
        title: 'Asynchronous Data Loading',
      },
      demo3: {
        title: 'Custom Slots',
      },
      demo4: {
        title: 'Disabled Items',
      },
      demo5: {
        title: 'Expand All by Default',
      },
      demo6: {
        title: 'Searchable',
      },
      demo7: {
        title: 'Empty State Slot',
      },
      demo8: {
        title: 'Others',
      },
      demo9: {
        title: 'Read-only',
      },
      demo10: {
        title: 'Disabled',
      },
      demo11: {
        title: 'Initialize Data',
        description:
          'Use the ```initMethod``` method to initialize tree data and return a ```Promise``` object',
      },
      demo12: {
        title: 'Multiple Selection',
      },
      demo13: {
        title: 'Select Any Level',
      },
      demo14: {
        title: 'Strict Mode',
      },
      model: {
        modelValue: 'Bound Value',
      },
      props: {
        dataSource: 'Tree Data Source',
        defaultValue: 'Default Selected Value',
        placeholder: 'Placeholder Text',
        width: 'Width',
        size: 'Component Size',
        disabled: 'Disabled',
        clearable: 'Clearable',
        checkable: 'Show Checkbox',
        showAllLevels: 'Show All Levels',
        showCheckIcon: 'Show Check Icon',
        showLine: 'Show Connection Line',
        expandAll: 'Expand All Nodes',
        searchable: 'Searchable',
        searchDelay: 'Search Delay (ms)',
        readonly: 'Read-only',
        free: 'Free Mode (Parent-child node selection status not linked)',
        align: 'Text Alignment',
        trigger: 'Child Node Trigger Method',
        keyField: 'Node Key Field',
        labelField: 'Node Label Field',
        disabledField: 'Disabled Node Field',
        initMethod: 'Initialize Tree Nodes Method',
        initMethodId: 'Initialize Method ID',
        loadMethod: 'Asynchronous Load Child Nodes Method',
      },
      slots: {
        handle: 'Slot Name',
      },
      emits: {
        change: 'Triggered when value changes',
        clear: 'Triggered when cleared',
      },
    },
    switch: {
      name: 'Switch',
      description: 'Simple switch selector, making state switching clearer',
      demo1: {
        title: 'Basic Usage',
      },
      demo2: {
        title: 'Square',
      },
      demo3: {
        title: 'Simulate Request',
      },
      demo4: {
        title: 'Read-only',
      },
      demo5: {
        title: 'Disabled',
      },
      model: {
        modelValue: 'Parameter Name',
      },
      props: {
        size: 'Size',
        round: 'Round',
        readonly: 'Read-only',
        disabled: 'Disabled',
        request: 'Request',
        loading: 'Loading',
      },
      emits: {
        change: 'Event Name',
      },
    },
    slider: {
      name: 'Slider',
      description:
        'Select values by dragging, making value selection more intuitive',
      demo1: {
        title: 'Size',
      },
      demo2: {
        title: 'Different Step Lengths',
      },
      demo3: {
        title: 'Limit Range',
      },
      demo4: {
        title: 'Read-only',
      },
      demo5: {
        title: 'Disabled',
      },
      demo6: {
        title: 'Configuration Items',
      },
      model: {
        modelValue: 'Parameter Name',
      },
      props: {
        size: 'Size',
        width: 'Width',
        min: 'Minimum Value',
        max: 'Maximum Value',
        step: 'Step Length',
        readonly: 'Read-only',
        disabled: 'Disabled',
        options: 'Options',
        formatTooltip: 'Format Tooltip',
      },
      emits: {
        change: 'Triggered when value changes',
      },
    },
    sliderRange: {
      name: 'Slider Range',
      description:
        'Slider for selecting value ranges, making range selection more flexible',
      demo1: {
        title: 'Size',
      },
      demo2: {
        title: 'Different Step Lengths',
      },
      demo3: {
        title: 'Limit Range',
      },
      demo4: {
        title: 'Read-only',
      },
      demo5: {
        title: 'Disabled',
      },
      demo6: {
        title: 'Configuration Items',
      },
      model: {
        modelValue: 'Parameter Name',
      },
      props: {
        size: 'Size',
        width: 'Width',
        min: 'Minimum Value',
        max: 'Maximum Value',
        step: 'Step Length',
        readonly: 'Read-only',
        disabled: 'Disabled',
        options: 'Options',
        formatTooltip: 'Format Tooltip',
      },
      emits: {
        change: 'Triggered when value changes',
      },
    },
    rate: {
      name: 'Rate',
      description:
        'Star rating component, making scoring more vivid and interesting',
      demo1: {
        title: 'Basic Usage',
      },
      demo2: {
        title: 'Read-only',
      },
      demo3: {
        title: 'Disabled',
      },
      demo4: {
        title: 'Tips',
      },
      model: {
        modelValue: 'Parameter Name',
      },
      props: {
        size: 'Size',
        count: 'Count',
        tips: 'Tips',
        readonly: 'Read-only',
        disabled: 'Disabled',
      },
      emits: {
        change: 'Triggered when value changes',
      },
    },
    colorPicker: {
      name: 'Color Picker',
      description:
        'Rich color selection tool, making color matching more precise',
      demo1: {
        title: 'Basic Usage',
      },
      demo2: {
        title: 'Different Sizes',
      },
      demo3: {
        title: 'Custom Width',
      },
      demo4: {
        title: 'Disabled State',
      },
      demo5: {
        title: 'Read-only State',
      },
      model: {
        modelValue: 'Parameter Name',
      },
      props: {
        size: 'Size',
        width: 'Width',
        placeholder: 'Placeholder',
        disabled: 'Disabled',
        readonly: 'Read-only',
      },
      emits: {
        change: 'Triggered when value changes',
      },
    },
    upload: {
      name: 'Upload',
      description: 'File upload component, making file handling simpler',
      demo1: {
        title: 'Regular',
      },
      demo2: {
        title: 'Limit Format and Size',
      },
      demo3: {
        title: 'Upload Image',
      },
      demo4: {
        title: 'Custom Tips',
      },
      demo5: {
        title: 'Photo Wall',
      },
      demo6: {
        title: 'Do Not Upload',
      },
      demo7: {
        title: 'Echo',
      },
      model: {
        modelValue: 'Bound Value',
      },
      props: {
        accept: 'Accepted File Types',
        immediate: 'Immediate Upload',
        multiple: 'Multiple File Upload',
        disabled: 'Disabled',
        readonly: 'Read-only',
        limit: 'File Quantity Limit',
        maxFileSize: 'Maximum File Size',
        size: 'Size',
        tips: 'Tips',
        uploadHelper: 'Upload Helper',
        viewMode: 'View Mode',
        beforeDelete: 'Hook function before deletion',
      },
      emits: {
        change: 'Triggered when value changes',
        delete: 'Triggered when deleting a file',
      },
    },
    table: {
      name: 'Table',
      description: 'Powerful table component, making data display clearer',
      model: {
        modelValue: 'Parameter Name',
        selectedKeys: 'Selected Keys',
        sortValue: 'Sort Value',
      },
      demo1: {
        title: 'Regular',
      },
      demo2: {
        title: 'Fixed Rows and Columns',
      },
      demo3: {
        title: 'Custom Operations',
      },
      demo4: {
        title: 'Slots',
      },
      demo5: {
        title: 'Custom Styles',
      },
      demo6: {
        title: 'Selection',
      },
      demo7: {
        title: 'Sortable',
      },
      demo8: {
        title: 'Custom Rendering',
      },
      demo9: {
        title: 'Full Functionality',
      },
      demo10: {
        title: 'No Data',
      },
      demo11: {
        title: 'Grouped Headers',
        tipsTitle: 'Limitation Note',
        tipsContent:
          'If you want the grouped headers to have fixed columns, you need to set the width for all fixed column headers, including all parent nodes, otherwise misalignment may occur.',
      },
      demo12: {
        title: 'Drag Sort',
      },
      demo13: {
        title: 'Virtual Scroll',
        description:
          'Enable ```virtual``` for 100,000 rows with fixed columns and selection. Row height is fixed under virtual scroll; without it, rows still grow with content.',
      },
      props: {
        columns: 'Columns',
        dataSource: 'Data Source',
        bordered: 'Bordered',
        size: 'Size',
        checkable: 'Checkable',
        maxHeight: 'Max Height',
        multiple: 'Multiple',
        rowKey: 'Row Key',
        sortTooltipCustomRender: 'Sort Tooltip Custom Render',
        sortable: 'Sortable',
        focusable: 'Whether rows can be focused',
        virtual:
          'Virtual scroll: true to force on, false to force off; by default auto-enables when maxHeight is set and row count exceeds the threshold. When enabled, row height is fixed by size',
      },
      tableColumns: {
        field: 'Field',
        fixed: 'Fixed',
        title: 'Title',
        type: 'Type',
        width: 'Width',
        x: 'X-axis',
        customRender: 'Custom Render',
      },
      emits: {
        sortChange: 'Triggered when sort changes',
        selectChange: 'Triggered when selection changes',
        dragSort: 'Triggered when drag sorting',
      },
    },
    pagination: {
      name: 'Pagination',
      description:
        'Full-width three-zone layout: summary on the left, page controls and jump in the center, segmented page-size tabs on the right',
      demo1: {
        title: 'Basic Usage',
      },
      demo2: {
        title: 'Huge Amount',
      },
      demo3: {
        title: 'Simulate Asynchronous',
      },
      model: {
        total: 'Total',
        currentPage: 'Current Page',
        pageSize: 'Page Size',
      },
      props: {
        size: 'Size',
        pageSizeOptions: 'Page Size Options',
        visiblePagesCount: 'Visible Pages Count',
        showSummary: 'Show summary (current page, total pages, total items)',
      },
      emits: {
        change: 'Change Event',
      },
    },
    magicNumber: {
      name: 'Magic Number',
      description:
        'Animation component for displaying numbers more vividly and interestingly',
    },
    tree: {
      name: 'Tree',
      description:
        'A powerful tool for displaying hierarchical data structures, making data hierarchy clearer',
      demo1: {
        title: 'Regular',
      },
      demo2: {
        title: 'Show Checkbox',
      },
      demo3: {
        title: 'Multiple Selection',
      },
      demo4: {
        title: 'Parent-child Node Association Mode',
      },
      demo5: {
        title: 'Asynchronous Request',
      },
      demo6: {
        title: 'Expand All by Default',
      },
      demo7: {
        title: 'Show Auxiliary Line',
      },
      demo8: {
        title: 'Slots',
      },
      model: {
        modelValue: 'Parameter Name',
        expandedKeys: 'Expanded Node Keys',
      },
      props: {
        dataSource: 'Data Source',
        multiple: 'Multiple Selection',
        height: 'Height',
        searchable: 'Searchable',
        checkable: 'Show Checkbox',
        expandAll: 'Expand All by Default',
        free: 'Free Selection',
        showLine: 'Show Connection Line',
        trigger: 'Trigger Method',
        placeholder: 'Placeholder Text',
        keyField: 'Node Key Field',
        labelField: 'Node Label Field',
        disabledField: 'Disabled Node Field',
        initMethod: 'Initialize Tree Nodes Method',
        loadMethod: 'Asynchronous Load Child Nodes Method',
        isSelect: 'Is Selected',
        onlyLeafSelectable: 'Whether only leaf nodes can be selected',
      },
      slots: {
        handle: 'Slot Name',
      },
      treeDataSource: {
        label: 'Label',
        key: 'Key',
        isLeaf: 'Is Leaf Node',
        children: 'Children',
        disabled: 'Disabled',
      },
      emits: {
        change: 'Triggered when value changes',
        expand: 'Triggered when node expands',
        loadStart: 'Triggered when loading starts',
        loadEnd: 'Triggered when loading ends',
      },
    },
    collapse: {
      'name': 'Collapse',
      'description':
        'Collapsible and expandable content area, making information display more organized',
      'demo1': {
        title: 'Basic Usage',
      },
      'demo2': {
        title: 'Title Slot',
      },
      'demo3': {
        title: 'Accordion',
      },
      'model': {
        modelValue: 'Parameter Name',
      },
      'model(CollapseItem)': {
        modelValue: 'Parameter Name',
      },
      'props': {
        width: 'Width',
      },
      'props(CollapseItem)': {
        collapseKey: 'Collapse Key',
        title: 'Title',
        radius: 'Radius',
      },
      'emits': {
        change: 'Triggered when collapse panel expands/collapses',
      },
      'emits(CollapseItem)': {
        change: 'Triggered when collapse item expands/collapses',
      },
    },
    desc: {
      name: 'Description List',
      description:
        'Neatly display multiple fields, making information display more standardized',
      demo1: {
        title: 'Basic Usage',
      },
      demo2: {
        title: 'Direction',
      },
      demo3: {
        title: 'Rich',
      },
      demo4: {
        title: 'Support Online Configuration',
      },
      props: {
        options: 'Options',
        dataSource: 'Data Source',
        size: 'Size',
        labelX: 'Label X',
        valueX: 'Value X',
        gap: 'Gap',
        width: 'Width',
        columns: 'Columns',
        labelWidth: 'Label Width',
        direction: 'Direction',
        bordered: 'Bordered',
      },
      descItemProps: {
        label: 'Label',
        field: 'Field',
        size: 'Size',
        bordered: 'Bordered',
        width: 'Width',
        labelWidth: 'Label Width',
        direction: 'Direction',
        tips: 'Tips',
        type: 'Type',
        labelX: 'Label X',
        valueX: 'Value X',
        gridArea: 'Grid Area',
        customRender: 'Custom Render',
      },
    },
    alert: {
      name: 'Alert',
      description:
        'Eye-catching information prompt box, making warnings more gentle',
      demo1: {
        title: 'Basic Usage',
      },
      demo2: {
        title: 'Support Slots',
      },
      demo3: {
        title: 'More Scenarios',
      },
      props: {
        type: 'Type',
        title: 'Title',
        content: 'Content',
        closeable: 'Closeable',
        footer: 'Footer',
      },
    },
    message: {
      name: 'Message',
      description: 'Lightweight feedback that stays while you are reading',
      demo1: {
        title: 'Basic Usage',
      },
      demo2: {
        title: 'Controllable',
      },
      demo3: {
        title: 'Simulate Request',
      },
      demo4: {
        title: 'Several Messages',
      },
      emits: {
        close: 'Triggered when closed',
      },
      methods: {
        close: 'Close a message by id',
        request: 'Show a loading message, then replace it in place with the result',
      },
      props: {
        type: 'Type',
        content: 'Content',
        duration: 'Time before auto close, in ms. 0 keeps it until dismissed',
        id: 'Message id. The same id updates the existing message',
        onClose: 'Called after this message closes',
      },
    },
    notification: {
      name: 'Notification',
      description:
        'Elegant notification reminder, making message pushing more friendly',
      demo1: {
        title: 'Basic Usage',
      },
      demo2: {
        title: 'Custom Display Time',
      },
      demo3: {
        title: 'Async close',
      },
      demo4: {
        title: 'Customized content',
      },
      demo5: {
        title: 'Manual close',
      },
      props: {
        title: 'Title',
        content: 'Content',
        delay: 'Delay',
        width: 'Width',
        showProgress: 'Show Progress Bar',
      },
    },
    drawer: {
      name: 'Drawer',
      description:
        'Panel sliding out from the edge of the screen, making temporary operations smoother',
      demo1: {
        title: 'Basic Usage',
      },
      demo2: {
        title: 'Asynchronous Close',
      },
      demo3: {
        title: 'Async close',
      },
      demo4: {
        title: 'Listen for open and close',
      },
      demo5: {
        title: 'Custom header and footer',
      },
      demo6: {
        title: 'Customized position',
      },
      model: {
        visible: 'Visible',
      },
      props: {
        title: 'Title',
        width: 'Width',
        position: 'Position',
        height: 'Height',
        closeOnClickOverlay: 'Close on Click Overlay',
        closeByEsc: 'Close by ESC',
        hideFooter: 'Hide Footer',
        footerButtons:
          'Footer buttons (LewButton props per item, incl. request and optional emitOk); default single Confirm closes',
        zIndex: 'Z Index',
      },
      emits: {
        close: 'When the layer closes (overlay, ESC, header close, footer action, etc.)',
        ok: 'When the primary footer action completes and closes (default single Confirm, or item with emitOk; last button in multi-button layout)',
      },
    },
    dialog: {
      name: 'Dialog',
      description:
        'Modal dialog box, making important information interaction more prominent',
      demo1: {
        title: 'Basic Usage',
      },
      demo2: {
        title: 'Simple',
      },
      demo3: {
        title: 'Async close',
      },
      demo4: {
        title: 'Customized content',
      },
      demo5: {
        title: 'Hide Icon',
      },
      demo6: {
        title: 'Custom Icon',
      },
      demo7: {
        title: 'Custom footer buttons',
      },
      props: {
        type: 'Type',
        width: 'Width',
        trigger: 'Trigger',
        title: 'Title',
        content: 'Content',
        footerButtons:
          'Footer buttons (LewButton props per item, incl. request; return false keeps open); default single Confirm',
        closeOnClickOverlay: 'Close on Click Overlay',
        closeByEsc: 'Close by ESC',
        transformOrigin: 'Transform Origin',
        icon: 'Custom Icon',
        hideIcon: 'Hide Icon',
      },
      emits: {
        ok: 'When the primary footer action completes and closes',
        close: 'When the dialog layer closes',
      },
    },
    modal: {
      name: 'Modal',
      description:
        'More flexible modal window, making popup interaction richer',
      demo1: {
        title: 'Basic Usage',
      },
      demo2: {
        title: 'Asynchronous Close',
      },
      demo3: {
        title: 'Custom Header and Footer',
      },
      demo4: {
        title: 'Allow ESC to Close',
      },
      demo5: {
        title: 'Nested Modal',
      },
      demo6: {
        title: 'Modal and Drawer Nesting',
        description:
          'Complex multi-layer nesting scenario, supports opening drawer from modal, modal from drawer, up to 4 levels of nesting.',
      },
      demo7: {
        title: 'footerButtons footer',
      },
      model: {
        visible: 'Visible',
      },
      props: {
        title: 'Title',
        width: 'Width',
        top: 'Top',
        hideFooter: 'Hide Footer',
        footerButtons:
          'Footer buttons (LewButton props per item, incl. request and optional emitOk); default single Confirm closes',
        closeByEsc: 'Close by ESC',
        closeOnClickOverlay: 'Close on Click Overlay',
        zIndex: 'Z Index',
        maxHeight: 'Max Height',
      },
      emits: {
        close: 'When the layer closes',
        ok: 'When the primary footer action completes and closes',
      },
    },
    popok: {
      name: 'Popok',
      description:
        'Lightweight confirmation prompt, making operation confirmation more convenient',
      demo1: {
        title: 'Basic Usage',
      },
      demo2: {
        title: 'Trigger Method',
      },
      demo3: {
        title: 'Hide Icon',
      },
      demo4: {
        title: 'Custom Icon',
      },
      demo5: {
        title: 'Custom Content',
      },
      demo6: {
        title: 'Custom footer buttons',
      },
      props: {
        type: 'Type',
        width: 'Width',
        trigger: 'Trigger',
        title: 'Title',
        content: 'Content',
        placement: 'Placement',
        footerButtons:
          'Footer buttons (LewButton props per item, incl. request, optional emitOk; return false keeps open); default single Confirm',
        icon: 'Custom Icon',
        hideIcon: 'Hide Icon',
      },
      emits: {
        close: 'When the popover hides',
        ok: 'When the primary footer action completes and closes',
      },
    },
    popover: {
      name: 'Popover',
      description:
        'A pop-up card that provides additional information or actions',
      demo1: {
        title: 'Basic Usage',
      },
      demo2: {
        title: 'Placement',
      },
      demo3: {
        title: 'Trigger method',
      },
      demo4: {
        title: 'With arrow',
      },
      demo5: {
        title: 'Disabled',
      },
      props: {
        trigger: 'Trigger method',
        placement: 'Popover display position',
        delay: 'Delay time',
        disabled: 'Disabled',
        loading: 'Loading',
        clickOutsideToHide: 'Whether to close when clicking outside popover layer',
        hideOnClick: 'Hide on Click',
        offset: 'Offset',
        triggerWidth: 'Popup width',
        popoverBodyClassName: 'Popover Body Class Name',
        triggerTarget: 'Trigger Target',
      },
      slots: {
        'trigger': 'Trigger Slot',
        'popover-body': 'Popover Body Slot',
      },
      emits: {
        show: 'Triggered when showing',
        hide: 'Triggered when hiding',
      },
    },
    tooltip: {
      name: 'Tooltip',
      description: 'Simple text prompt bubble, making prompts lighter',
      demo1: {
        title: 'Basic Usage',
      },
      demo2: {
        title: 'With arrow',
      },
      demo3: {
        title: 'Placement',
      },
      demo4: {
        title: 'Dark mode',
      },
      props: {
        content: 'Tooltip content',
        placement: 'Placement',
        trigger: 'Trigger',
        allowHTML: 'Allow HTML',
        delay: 'Delay',
      },
    },
    loading: {
      name: 'Loading',
      description: 'Elegant loading effect, making waiting easier',
      demo1: {
        title: 'Basic Usage',
      },
      demo2: {
        title: 'Custom icon and text',
      },
      demo3: {
        title: 'Full screen loading',
      },
      props: {
        tip: 'Tip',
        iconSize: 'Icon size',
        visible: 'Is it visible',
      },
    },
    result: {
      name: 'Result',
      description:
        'Used to feedback operation results, making result display more complete',
      demo1: {
        title: 'Basic Usage',
      },
      props: {
        type: 'Type',
        title: 'Title',
        content: 'Content',
      },
      slots: {
        handle: 'Handle Slot',
      },
    },
    actionBox: {
      name: 'Action Box',
      description: 'Flexible action buttons for quick user operations',
      demo1: {
        title: 'Basic Usage',
      },
      demo2: {
        title: 'Dropdown Menu',
      },
      demo3: {
        title: 'Custom Icons',
      },
      demo4: {
        title: 'Custom Styles',
      },
      props: {
        options: 'Action button configuration',
        dropdownThreshold: 'Dropdown menu threshold',
        dropdownLabel: 'Dropdown menu text',
        dropdownIcon: 'Dropdown menu icon',
        divider: 'Show divider',
        iconOnly: 'Icon Only',
        x: 'Horizontal alignment',
      },
      options: {
        label: 'Action button text',
        icon: 'Action button icon',
        onClick: 'Action button click event',
        customRender: 'Custom render content',
      },
      emits: {
        click: 'Triggered when action button is clicked',
      },
    },
  },
}
