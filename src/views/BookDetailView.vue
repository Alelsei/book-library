<template>
  <div>
    <h1 style="font-size: 32px; margin-bottom: 20px; font-weight: normal">
      Детали книги
    </h1>
    <div v-if="book" style="font-size: 16px">
      <p style="color: #666; margin: 5px 0">ID: {{ book.id }}</p>
      <p style="margin: 10px 0">
        <strong>Название книги:</strong> {{ book.title }}
      </p>
      <p style="margin: 10px 0">
        <strong>Категория:</strong> {{ book.category }}
      </p>
    </div>
    <div v-else>
      <p>Поиск книги в базе данных...</p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRoute } from "vue-router";

const route = useRoute();
const book = ref(null);

const defaultBooks = [
  { id: 1, title: "Vue.js для начинающих", category: "Программирование" },
  {
    id: 2,
    title: "JavaScript: Полное руководство",
    category: "Программирование",
  },
  { id: 3, title: "Романтика в книгах", category: "Художественная литература" },
];

onMounted(() => {
  const saved = localStorage.getItem("library_data");
  const allBooks = saved ? JSON.parse(saved) : defaultBooks;
  book.value = allBooks.find((b) => String(b.id) === String(route.params.id));
});
</script>
