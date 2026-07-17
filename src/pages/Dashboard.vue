<template>
  <section class="page-grid">
    <StatCard label="已通过工时" :value="`${store.totalApprovedHours.value}h`" hint="进入项目与报表统计" />
    <StatCard label="待审批" :value="store.pendingApprovals.value.length" hint="主管需处理的周报" />
    <StatCard label="进行中项目" :value="activeProjects" hint="项目工时自动归集" />
    <StatCard label="MVP 状态" value="可演示" hint="填报 → 审批 → 报表闭环" />
  </section>

  <section class="panel split-panel">
    <div>
      <p class="eyebrow">核心流程</p>
      <h2>一日 MVP 先跑通最短闭环</h2>
      <div class="flowline">
        <span>基础数据</span><b />
        <span>周工时填报</span><b />
        <span>主管审批</span><b />
        <span>项目归集</span><b />
        <span>报表导出</span>
      </div>
    </div>
    <div class="demo-script">
      <h3>演示脚本</h3>
      <ol>
        <li>员工进入“工时填报”，按项目保存草稿或提交。</li>
        <li>主管进入“审批中心”，通过或退回待审批记录。</li>
        <li>管理员查看“项目工时”和“报表分析”，核对统计。</li>
      </ol>
    </div>
  </section>

  <section class="panel">
    <div class="section-title">
      <div>
        <p class="eyebrow">最近工时</p>
        <h2>状态追踪</h2>
      </div>
      <RouterLink to="/reports">查看报表</RouterLink>
    </div>
    <table>
      <thead><tr><th>员工</th><th>项目</th><th>日期</th><th>工时</th><th>状态</th></tr></thead>
      <tbody>
        <tr v-for="item in store.state.timesheets.slice(0, 5)" :key="item.id">
          <td>{{ item.employee }}</td>
          <td>{{ item.project }}</td>
          <td>{{ item.date }}</td>
          <td>{{ item.hours }}h</td>
          <td><StatusBadge :status="item.status" /></td>
        </tr>
      </tbody>
    </table>
  </section>
</template>

<script setup>
import { computed } from "vue";
import { RouterLink } from "vue-router";
import StatCard from "../components/StatCard.vue";
import StatusBadge from "../components/StatusBadge.vue";
import { useTimesheetStore } from "../stores/timesheetStore";

const store = useTimesheetStore();
const activeProjects = computed(() => store.state.projects.filter((item) => item.status === "进行中").length);
</script>
