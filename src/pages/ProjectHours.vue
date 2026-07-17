<template>
  <section class="panel">
    <div class="section-title">
      <div>
        <p class="eyebrow">Project Hours</p>
        <h2>项目工时归集</h2>
      </div>
      <input v-model="keyword" class="search" placeholder="按项目名 / 订单号查询" />
    </div>

    <div class="project-grid">
      <article v-for="project in filteredProjects" :key="project.id" class="project-card">
        <div class="project-head">
          <div>
            <h3>{{ project.name }}</h3>
            <p>{{ project.orderNo }} · 负责人：{{ project.owner }}</p>
          </div>
          <span class="status-chip">{{ project.status }}</span>
        </div>
        <div class="progress-bar"><span :style="{ width: project.progress + '%' }" /></div>
        <div class="project-metrics">
          <span>预计 <b>{{ project.estimate }}h</b></span>
          <span>已用 <b>{{ project.approvedHours }}h</b></span>
          <span>剩余 <b>{{ project.remainHours }}h</b></span>
          <span>进度 <b>{{ project.progress }}%</b></span>
        </div>
      </article>
    </div>
  </section>
</template>

<script setup>
import { computed, ref } from "vue";
import { useTimesheetStore } from "../stores/timesheetStore";

const store = useTimesheetStore();
const keyword = ref("");
const filteredProjects = computed(() => {
  const text = keyword.value.trim().toLowerCase();
  if (!text) return store.projectSummaries.value;
  return store.projectSummaries.value.filter((project) =>
    [project.name, project.orderNo].some((field) => field.toLowerCase().includes(text))
  );
});
</script>
