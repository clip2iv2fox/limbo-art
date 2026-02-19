import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";
import "./assets/styles/main.css";

const app = createApp(App);

const components = import.meta.glob("./components/*.vue", { eager: true });

Object.entries(components).forEach(([path, module]) => {
  const componentName = path.split("/").pop().replace(".vue", "");
  app.component(componentName, module.default);
});

app.use(router);

app.mount("#app");
