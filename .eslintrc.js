module.exports = {
  root: true,
  env: {
    browser: true,
    node: true,
  },
  extends: [
    'plugin:vue/vue3-essential',
    'eslint:recommended',
  ],
  parser: 'vue-eslint-parser',
parserOptions: {
  parser: '@babel/eslint-parser',
  ecmaVersion: 2020,
  sourceType: 'module',
},

   globals: {
    defineProps: 'readonly',
    defineEmits: 'readonly',
    defineExpose: 'readonly',
    withDefaults: 'readonly',
  },
  rules: {
    // bạn có thể tuỳ chỉnh thêm rule ở đây
  },
}
