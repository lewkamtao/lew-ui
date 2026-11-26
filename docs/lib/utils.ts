import { LewTag } from 'lew-ui'
import { h } from 'vue'

export function convertProps(json: any) {
  const props = []
  for (const key in json) {
    if (Object.hasOwn(json, key)) {
      let type = ''
      if (Array.isArray(json[key].type)) {
        type = json[key].type
          .map((item: any) =>
            item ? item.toString().match(/function\s+(\w+)/)[1] : '',
          )
          .filter((item: any) => item !== '')
          .join(' | ')
      }
      else {
        type
          = json[key].type !== null
            ? json[key].type.toString().match(/function\s+(\w+)/)[1]
            : ''
      }
      if (!json[key].hidden) {
        const prop = {
          ...json[key],
          name: key,
          description: json[key].description,
          type,
          default: JSON.stringify(json[key].default),
        }
        props.push(prop)
      }
    }
  }
  return props
}

export function convertEmits(emits: Record<string, (...args: any[]) => any>) {
  const emitsList = []
  for (const key in emits) {
    if (Object.hasOwn(emits, key)) {
      const emitFn = emits[key]
      const fnString = emitFn.toString()

      // 提取函数参数，包括类型信息
      // 匹配整个函数签名，例如: (item: LewMenuOption) => item
      const arrowIndex = fnString.indexOf('=>')
      let argument = '-'

      if (arrowIndex > 0) {
        const beforeArrow = fnString.substring(0, arrowIndex)
        const parenMatch = beforeArrow.match(/\(([^)]*)\)/)

        if (parenMatch && parenMatch[1].trim()) {
          const paramsString = parenMatch[1].trim()
          // 分割参数，但保持类型信息
          const params = paramsString.split(',').map(p => p.trim()).filter(p => p)

          if (params.length > 0) {
            argument = params.map((param) => {
              // 处理参数类型，例如: item: LewMenuOption
              const colonIndex = param.indexOf(':')
              if (colonIndex > 0) {
                const paramName = param.substring(0, colonIndex).trim()
                const paramType = param.substring(colonIndex + 1).trim()
                return `${paramName}: ${paramType}`
              }
              return param
            }).join(', ')
          }
        }
      }

      const emitItem = {
        name: key,
        argument,
        description: '', // 描述会通过国际化文件获取
      }
      emitsList.push(emitItem)
    }
  }
  return emitsList
}

/**
 * 将对象转成文件并下载
 * @param {object} data - 要转成文件的对象数据
 * @param {string} filename - 下载的文件名
 * @param {number} space - JSON 缩进空格数，不传则输出压缩格式
 */
export function downloadObjectAsFile(data: any, filename: string, space?: number) {
  // 创建一个Blob对象，Blob表示一个不可变的原始数据的类文件对象，将对象转成JSON字符串
  const blob = new Blob([JSON.stringify(data, null, space)], { type: 'application/json' })

  // 创建一个临时URL对象，用于生成下载链接
  const url = URL.createObjectURL(blob)

  // 创建一个<a>标签并设置下载链接和文件名，模拟点击实现文件下载
  const a = document.createElement('a')
  a.href = url
  a.download = filename

  // 将<a>标签添加到文档中并触发点击事件，开始下载文件
  document.body.appendChild(a)
  a.click()

  // 下载完成后移除临时URL和<a>标签
  URL.revokeObjectURL(url)
  document.body.removeChild(a)
}

// 获取assets静态资源
export function getAssetsFile({
  name,
  type,
}: {
  name: string
  type: string
}) {
  return new URL(`../assets/images/${type}/${name}`, import.meta.url).href
}

export function getComponentIcon(name: string) {
  return getAssetsFile({ name: `${name}.svg`, type: 'icon' })
}

export function renderDescription(text: string) {
  // 使用正则表达式匹配 ``` 包裹的文本
  const regex = /```([^`]+)```/g
  const parts = []
  let lastIndex = 0
  let match

  while (true) {
    match = regex.exec(text)
    if (match === null)
      break
    // 添加匹配前的文本
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index))
    }

    // 添加匹配的文本作为 LewTag 组件。插槽必须是函数，字符串子节点会触发 Vue 的 non-function slot 警告
    const label = match[1]
    parts.push(h(LewTag, { color: 'info' }, () => label))

    lastIndex = match.index + match[0].length
  }

  // 添加剩余的文本
  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex))
  }

  // 如果没有匹配到任何内容，直接返回文本
  if (parts.length === 0) {
    return text
  }

  // 将数组转换为 VNode，使用 span 作为容器
  return h('span', {}, parts)
}
