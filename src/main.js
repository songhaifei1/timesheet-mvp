import { createApp } from "vue";
import { createRouter, createWebHashHistory } from "vue-router";
import App from "./App.vue";
import Dashboard from "./pages/Dashboard.vue";
import TimesheetEntry from "./pages/TimesheetEntry.vue";
import ApprovalCenter from "./pages/ApprovalCenter.vue";
import ProjectHours from "./pages/ProjectHours.vue";
import Reports from "./pages/Reports.vue";
import Settings from "./pages/Settings.vue";
import "./styles.css";

const routes = [
  { path: "/", redirect: "/dashboard" },
  { path: "/dashboard", component: Dashboard, meta: { title: "工作台" } },
  { path: "/timesheet", component: TimesheetEntry, meta: { title: "工时填报" } },
  { path: "/approval", component: ApprovalCenter, meta: { title: "审批中心" } },
  { path: "/projects", component: ProjectHours, meta: { title: "项目工时" } },
  { path: "/reports", component: Reports, meta: { title: "报表分析" } },
  { path: "/settings", component: Settings, meta: { title: "系统设置" } }
];

const router = createRouter({
  history: createWebHashHistory(),
  routes
});

createApp(App).use(router).mount("#app");
