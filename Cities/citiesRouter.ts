import { RouteRecordRaw } from "vue-router";
import CitiesList from "./views/CitiesList.vue";

const routes: Array<RouteRecordRaw> = [
  {
    path: "/CitiesList",
    name: "CitiesList",
    component: CitiesList,
  },
];

export default routes;
