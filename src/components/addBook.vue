<template>
  <form
    @submit.prevent="handleSubmit"
    style="display: flex; gap: 10px; margin-bottom: 25px"
  >
    <input v-model="title" placeholder="Название книги" required />
    <select v-model="category">
      <option value="Программирование">Программирование</option>
      <option value="Художественная литература">
        Художественная литература
      </option>
    </select>
    <button type="submit">Добавить книгу</button>
  </form>
</template>

<script setup>
import { ref } from "vue";

const emit = defineEmits(["add-book"]);
const title = ref("");
const category = ref("Программирование");

const handleSubmit = () => {
  if (!title.value.trim()) return;
  emit("add-book", {
    id: Date.now(),
    title: title.value,
    category: category.value,
  });
  title.value = "";
};
</script>
