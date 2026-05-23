<template>
  <div style="margin-bottom: 15px">
    <select
      :value="modelValue"
      @change="$emit('update:modelValue', $event.target.value)"
    >
      <option value="Все">Все категории</option>
      <option value="Программирование">Программирование</option>
      <option value="Художественная литература">
        Художественная литература
      </option>
    </select>
  </div>
</template>

<script setup>
defineProps(["modelValue"]);
defineEmits(["update:modelValue"]);
</script>
