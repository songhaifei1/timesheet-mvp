<template>
  <section class="page-grid">
    <StatCard label="个人明细" :value="personalRows.length" hint="按日期、项目、类型统计" />
    <StatCard label="部门实填" :value="`${departmentHours}h`" hint="部门总览统计" />
    <StatCard label="项目数" :value="store.state.projects.length" hint="项目汇总口径" />
    <StatCard label="可导出" value="CSV" hint="MVP 固定模板" />
  </section>

  <section class="panel">
    <div class="section-title">
      <div>
        <p class="eyebrow">Reports</p>
        <h2>报表查询</h2>
      </div>
      <button @click="downloadCsv">导出 CSV</button>
    </div>

    <div class="filters">
      <select v-model="filters.status">
        <option value="">全部状态</option>
        <option value="DRAFT">草稿</option>
        <option value="SUBMITTED">待审批</option>
        <option value="APPROVED">已通过</option>
        <option value="REJECTED">已退回</option>
      </select>
      <input v-model="filters.keyword" placeholder="搜索员工 / 项目 / 部门" />
    </div>

    <table>
      <thead><tr><th>员工</th><th>部门</th><th>项目</th><th>日期</th><th>类型</th><th>工时</th><th>状态</th></tr></thead>
      <tbody>
        <tr v-for="item in filteredRows" :key="item.id">
          <td>{{ item.employee }}</td>
          <td>{{ item.department }}</td>
          <td>{{ item.project }}</td>
          <td>{{ item.date }}</td>
          <td>{{ item.type }}</td>
          <td>{{ item.hours }}h</td>
          <td><StatusBadge :status="item.status" /></td>
        </tr>
      </tbody>
    </table>
  </section>
</template>

<script setup>
import { computed, reactive } from "vue";
import StatCard from "../components/StatCard.vue";
import StatusBadge from "../components/StatusBadge.vue";
import { useTimesheetStore } from "../stores/timesheetStore";

const store = useTimesheetStore();
const filters = reactive({ status: "", keyword: "" });

const personalRows = computed(() => store.state.timesheets.filter((item) => item.employee === store.state.currentUser.name));
const departmentHours = computed(() => store.state.timesheets.reduce((sum, item) => sum + Number(item.hours || 0), 0));
const filteredRows = computed(() => {
  const keyword = filters.keyword.trim().toLowerCase();
  return store.state.timesheets.filter((item) => {
    const hitStatus = !filters.status || item.status === filters.status;
    const hitKeyword = !keyword || [item.employee, item.department, item.project].some((field) => field.toLowerCase().includes(keyword));
    return hitStatus && hitKeyword;
  });
});

function downloadCsv() {
  const csv = `\uFEFF${store.exportCsv(filteredRows.value)}`;
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "工时报表.csv";
  link.click();
  URL.revokeObjectURL(url);
}
</script>
