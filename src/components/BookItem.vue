<template>
  <div style="margin-bottom: 20px; padding-bottom: 10px">
    <h3 style="margin: 0 0 5px 0; font-size: 22px">{{ book.title }}</h3>
    <p style="margin: 0 0 5px 0; color: #555">Категория: {{ book.category }}</p>
    <router-link
      :to="'/book/' + book.id"
      style="color: #00c2a8; text-decoration: none"
      >Подробнее</router-link
    >
  </div>
</template>

<script setup>
defineProps({
  book: { type: Object, required: true },
});
</script>
