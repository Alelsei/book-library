<template>
  <div>
    <CategoryFilter v-model="selectedCategory" />
    <AddBook @add-book="addNewBook" />

    <h2 style="font-size: 28px; margin-top: 30px; font-weight: normal">
      Список книг
    </h2>
    <BookList :books="filteredBooks" />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import CategoryFilter from "../components/CategoryFilter.vue";
import AddBook from "../components/AddBook.vue";
import BookList from "../components/BookList.vue";

const books = ref([
  { id: 1, title: "Vue.js для начинающих", category: "Программирование" },
  {
    id: 2,
    title: "JavaScript: Полное руководство",
    category: "Программирование",
  },
  { id: 3, title: "Романтика в книгах", category: "Художественная литература" },
]);

onMounted(() => {
  const saved = localStorage.getItem("library_data");
  if (saved) books.value = JSON.parse(saved);
});

const selectedCategory = ref("Все");

const filteredBooks = computed(() => {
  if (selectedCategory.value === "Все") return books.value;
  return books.value.filter((b) => b.category === selectedCategory.value);
});

const addNewBook = (book) => {
  books.value.push(book);
  localStorage.setItem("library_data", JSON.stringify(books.value));
};
</script>
