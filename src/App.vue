<template>
  <header>
    <nav>
      <router-link to="/" exact-active-class="active">Главная</router-link>
      <router-link to="/books" exact-active-class="active"
        >Список книг</router-link
      >
    </nav>
  </header>
  <main>
    <router-view />
  </main>
</template>

<style>
body {
  font-family: Arial, sans-serif;
  margin: 0;
  padding: 40px;
  color: #333;
  line-height: 1.6;
}
nav {
  margin-bottom: 30px;
}
nav a {
  text-decoration: none;
  color: #00c2a8;
  margin-right: 20px;
  font-size: 16px;
  font-weight: bold;
}
nav a.active {
  color: #008f7a;
  border-bottom: 2px solid #008f7a;
  padding-bottom: 4px;
}
main {
  max-width: 800px;
}
h1,
h2,
h3 {
  color: #2c3e50;
}
input,
select,
button {
  padding: 6px 10px;
  font-size: 14px;
  border: 1px solid #ccc;
  border-radius: 4px;
}
button {
  background-color: #f5f5f5;
  cursor: pointer;
}
button:hover {
  background-color: #e8e8e8;
}
</style>
