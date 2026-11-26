<script setup lang="ts">
const v = ref('')
</script>

<template>
  <form style="width: 300px" @submit.prevent>
    <input hidden type="text" name="username" autocomplete="username">
    <lew-flex gap="20px" x="start" direction="y">
      <lew-input
        v-model="v"
        type="password"
        placeholder="密码可见"
        show-password
        :max-length="30"
      />
    </lew-flex>
  </form>
</template>
