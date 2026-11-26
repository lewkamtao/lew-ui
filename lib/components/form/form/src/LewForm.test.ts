import { flushPromises, mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { nextTick } from 'vue'
import LewForm from './LewForm.vue'

interface FormExposed {
  validate: () => Promise<boolean>
  getForm: () => Record<string, unknown>
  setForm: (value: Record<string, unknown>) => void
  toggleGroup: (key: string, collapsed?: boolean) => void
}

describe('lewForm', () => {
  it('renders form fields from options', () => {
    const wrapper = mount(LewForm, {
      props: {
        options: [
          { label: 'Name', field: 'name', as: 'input' },
          { label: 'Age', field: 'age', as: 'input-number' },
        ],
      },
    })
    expect(wrapper.find('.lew-form').exists()).toBe(true)
    expect(wrapper.findAll('.lew-form-item').length).toBeGreaterThanOrEqual(2)
  })

  it('exposes getForm to read nested form data', async () => {
    const wrapper = mount(LewForm, {
      props: {
        options: [{ label: 'Email', field: 'email', as: 'input' }],
      },
    })
    const exposed = wrapper.vm as unknown as { getForm: () => Record<string, unknown> }
    await wrapper.setProps({})
    expect(typeof exposed.getForm).toBe('function')
  })

  it('passes required prop to form item from yup rule', () => {
    const wrapper = mount(LewForm, {
      props: {
        options: [
          {
            label: 'Email',
            field: 'email',
            as: 'input',
            rule: 'Yup.string().email().required()',
          },
        ],
      },
    })
    const formItem = wrapper.findComponent({ name: 'LewFormItem' })
    expect(formItem.props('required')).toBe(true)
  })

  it('keeps the flat grid layout when no groups are provided', () => {
    const wrapper = mount(LewForm, {
      props: {
        options: [{ label: 'Name', field: 'name', as: 'input' }],
      },
    })
    expect(wrapper.find('.lew-form').classes()).not.toContain('lew-form-grouped')
    expect(wrapper.find('.lew-form-group').exists()).toBe(false)
  })

  it('renders groups with title, description and items', () => {
    const wrapper = mount(LewForm, {
      props: {
        options: [{ label: 'Top', field: 'top', as: 'input' }],
        groups: [
          {
            key: 'basic',
            title: 'Basic',
            description: 'Basic info',
            columns: 2,
            options: [
              { label: 'Name', field: 'name', as: 'input' },
              { label: 'Age', field: 'age', as: 'input-number' },
            ],
          },
          {
            key: 'contact',
            title: 'Contact',
            options: [{ label: 'Email', field: 'email', as: 'input' }],
          },
        ],
      },
    })

    expect(wrapper.find('.lew-form').classes()).toContain('lew-form-grouped')
    const groups = wrapper.findAll('.lew-form-group')
    expect(groups).toHaveLength(2)
    expect(groups[0].find('.lew-form-group-title').text()).toBe('Basic')
    expect(groups[0].find('.lew-form-group-description').text()).toBe('Basic info')
    expect(groups[0].findAll('.lew-form-item')).toHaveLength(2)
    expect(groups[0].find('.lew-form-grid').attributes('style')).toContain('repeat(2, minmax(0, 1fr))')
    expect(wrapper.findAll('.lew-form-item')).toHaveLength(4)
  })

  it('reads and writes values across all groups', async () => {
    const wrapper = mount(LewForm, {
      props: {
        groups: [
          { key: 'a', title: 'A', options: [{ label: 'Name', field: 'name', as: 'input' }] },
          { key: 'b', title: 'B', options: [{ label: 'City', field: 'address.city', as: 'input' }] },
        ],
      },
    })
    const exposed = wrapper.vm as unknown as FormExposed
    exposed.setForm({ name: 'Lew', address: { city: 'Shenzhen' } })
    await nextTick()
    expect(exposed.getForm()).toEqual({ name: 'Lew', address: { city: 'Shenzhen' } })
  })

  it('toggles collapsible groups and respects initial collapsed state', async () => {
    const wrapper = mount(LewForm, {
      props: {
        groups: [
          {
            key: 'more',
            title: 'More',
            collapsible: true,
            collapsed: true,
            options: [{ label: 'Remark', field: 'remark', as: 'textarea' }],
          },
        ],
      },
    })

    const group = wrapper.find('.lew-form-group')
    expect(group.classes()).toContain('lew-form-group-collapsed')
    expect(group.find('.lew-form-group-header').attributes('aria-expanded')).toBe('false')

    await group.find('.lew-form-group-header').trigger('click')
    expect(group.classes()).not.toContain('lew-form-group-collapsed')

    const exposed = wrapper.vm as unknown as FormExposed
    exposed.toggleGroup('more', true)
    await nextTick()
    expect(group.classes()).toContain('lew-form-group-collapsed')
  })

  it('expands collapsed groups that contain validation errors', async () => {
    const wrapper = mount(LewForm, {
      props: {
        groups: [
          {
            key: 'job',
            title: 'Job',
            collapsible: true,
            collapsed: true,
            options: [
              { label: 'Company', field: 'company', as: 'input', rule: 'Yup.string().required()' },
            ],
          },
        ],
      },
    })
    const exposed = wrapper.vm as unknown as FormExposed

    const valid = await exposed.validate()
    await flushPromises()

    expect(valid).toBe(false)
    expect(wrapper.find('.lew-form-group').classes()).not.toContain('lew-form-group-collapsed')
  })

  it('skips validation for fields inside hidden groups', async () => {
    const wrapper = mount(LewForm, {
      props: {
        groups: [
          {
            key: 'base',
            title: 'Base',
            options: [{ label: 'Type', field: 'type', as: 'input' }],
          },
          {
            key: 'company',
            title: 'Company',
            visible: 'type == "company"',
            options: [
              { label: 'Company', field: 'company', as: 'input', rule: 'Yup.string().required()' },
            ],
          },
        ],
      },
    })
    const exposed = wrapper.vm as unknown as FormExposed

    exposed.setForm({ type: 'personal' })
    await nextTick()
    expect(wrapper.findAll('.lew-form-group')[1].attributes('style')).toContain('display: none')
    expect(await exposed.validate()).toBe(true)

    exposed.setForm({ type: 'company' })
    await nextTick()
    expect(wrapper.findAll('.lew-form-group')[1].attributes('style') ?? '').not.toContain('display: none')
    expect(await exposed.validate()).toBe(false)
  })
})
