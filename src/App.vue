<template>
  <div class="shell">
    <aside class="sidebar">
      <div class="brand">
        <span class="brand-mark">时</span>
        <div>
          <strong>工时管理</strong>
          <small>MVP Demo</small>
        </div>
      </div>
      <nav>
        <RouterLink v-for="item in navItems" :key="item.path" :to="item.path">
          <span>{{ item.icon }}</span>{{ item.label }}
        </RouterLink>
      </nav>
      <div class="sidebar-card">
        <small>当前角色</small>
        <strong>{{ store.state.currentUser.name }}</strong>
        <p>{{ store.state.currentUser.department }} · {{ store.state.currentUser.role }}</p>
      </div>
    </aside>

    <main class="main">
      <header class="topbar">
        <div>
          <p class="eyebrow">Timesheet Management</p>
          <h1>{{ route.meta.title }}</h1>
        </div>
        <div class="top-actions">
          <span class="pill">本周 2026-07-13 ~ 2026-07-19</span>
          <RouterLink class="primary-link" to="/timesheet">填报工时</RouterLink>
        </div>
      </header>
      <RouterView />
    </main>
  </div>
</template>

<script setup>
import { RouterLink, RouterView, useRoute } from "vue-router";
import { useTimesheetStore } from "./stores/timesheetStore";

const route = useRoute();
const store = useTimesheetStore();

const navItems = [
  { path: "/dashboard", label: "工作台", icon: "▣" },
  { path: "/timesheet", label: "工时填报", icon: "◫" },
  { path: "/approval", label: "审批中心", icon: "✓" },
  { path: "/projects", label: "项目工时", icon: "◇" },
  { path: "/reports", label: "报表分析", icon: "☷" },
  { path: "/settings", label: "系统设置", icon: "⚙" }
];
</script>
