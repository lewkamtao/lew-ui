<script setup lang="ts">
import type { LewFormGroup } from 'lew-ui'
import * as Yup from 'yup'

const formRef = ref()
const form = ref({} as Record<string, any>)

const groups = ref<LewFormGroup[]>([
  {
    key: 'basic',
    title: 'Basic Information',
    description: 'Personal details used for identity verification',
    columns: 2,
    options: [
      {
        field: 'name',
        label: 'Full Name',
        as: 'input',
        rule: Yup.string().required('Full name is required'),
        props: { placeholder: 'Enter full name', clearable: true },
      },
      {
        field: 'gender',
        label: 'Gender',
        as: 'radio-group',
        props: {
          options: [
            { label: 'Male', value: 'male' },
            { label: 'Female', value: 'female' },
          ],
        },
      },
      {
        field: 'birthday',
        label: 'Birthday',
        as: 'date-picker',
        props: { placeholder: 'Select birthday' },
      },
      {
        field: 'idNumber',
        label: 'ID Number',
        as: 'input',
        rule: Yup.string().required('ID number is required'),
        props: { placeholder: 'Enter ID number', clearable: true },
      },
    ],
  },
  {
    key: 'contact',
    title: 'Contact',
    columns: 2,
    options: [
      {
        field: 'phone',
        label: 'Phone',
        as: 'input',
        rule: Yup.string().required('Phone is required'),
        props: { placeholder: 'Enter phone number', clearable: true },
      },
      {
        field: 'email',
        label: 'Email',
        as: 'input',
        rule: Yup.string().email('Please enter a valid email'),
        props: { placeholder: 'Enter email address', clearable: true },
      },
      {
        field: 'address',
        label: 'Address',
        as: 'textarea',
        gridArea: 'auto / span 2',
        props: { placeholder: 'Enter home address', maxLength: 200, showCount: true },
      },
    ],
  },
  {
    key: 'job',
    title: 'Employment',
    description: 'Collapsible group, expanded automatically when validation fails',
    columns: 2,
    collapsible: true,
    options: [
      {
        field: 'department',
        label: 'Department',
        as: 'select',
        rule: Yup.string().required('Department is required'),
        props: {
          placeholder: 'Select department',
          options: [
            { label: 'Engineering', value: 'engineering' },
            { label: 'Design', value: 'design' },
            { label: 'Marketing', value: 'marketing' },
          ],
        },
      },
      {
        field: 'entryDate',
        label: 'Entry Date',
        as: 'date-picker',
        props: { placeholder: 'Select entry date' },
      },
      {
        field: 'hasEmergencyContact',
        label: 'Emergency Contact',
        as: 'switch',
        tips: 'Turn on to show the emergency contact group',
      },
    ],
  },
  {
    key: 'emergency',
    title: 'Emergency Contact',
    description: 'Only visible when "Emergency Contact" is turned on',
    columns: 2,
    visible: (formData: Record<string, any>) => Boolean(formData.hasEmergencyContact),
    options: [
      {
        field: 'emergencyName',
        label: 'Contact Name',
        as: 'input',
        rule: Yup.string().required('Contact name is required'),
        props: { placeholder: 'Enter contact name' },
      },
      {
        field: 'emergencyPhone',
        label: 'Contact Phone',
        as: 'input',
        rule: Yup.string().required('Contact phone is required'),
        props: { placeholder: 'Enter contact phone' },
      },
    ],
  },
  {
    key: 'remark',
    title: 'Remark',
    collapsible: true,
    collapsed: true,
    options: [
      {
        field: 'remark',
        label: 'Remark',
        as: 'textarea',
        props: { placeholder: 'Anything else we should know?' },
      },
    ],
  },
])

async function submit() {
  const valid = await formRef.value.validate()
  form.value = formRef.value.getForm()
  if (valid) {
    LewMessage.success('Submitted successfully')
  }
  else {
    LewMessage.warning('Please complete the required fields')
  }
}

function reset() {
  formRef.value.setForm({})
  form.value = {}
}
</script>

<template>
  <lew-flex direction="y" x="start" gap="30px">
    <lew-form
      ref="formRef"
      class="form-box"
      direction="y"
      :groups="groups"
      @change="(value: Record<string, any>) => (form = value)"
    />
    <lew-flex x="start">
      <lew-button @click="submit">
        Submit
      </lew-button>
      <lew-button type="light" @click="reset">
        Reset
      </lew-button>
      <lew-button type="light" @click="formRef.toggleGroup('remark')">
        Toggle Remark
      </lew-button>
    </lew-flex>
    <pre>{{ form }}</pre>
  </lew-flex>
</template>

<style scoped lang="scss">
.form-box {
  max-width: 720px;
}

pre {
  width: 100%;
  max-width: 720px;
  box-sizing: border-box;
  background-color: var(--lew-bgcolor-2);
  padding: 20px;
  margin: 0;
  border-radius: var(--lew-border-radius-small);
}
</style>
