import { createApp } from "vue";
import App from "./App.vue";
import router from "./router"; // Автоматически подтянет файл index.js из папки router

const app = createApp(App);

app.use(router); // Вот эта строчка активирует роутер во всем проекте

app.mount("#app");
