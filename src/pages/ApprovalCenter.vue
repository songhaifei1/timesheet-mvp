<template>
  <section class="panel">
    <div class="section-title">
      <div>
        <p class="eyebrow">Approval</p>
        <h2>待我审批</h2>
      </div>
      <span class="pill">单级审批：直属主管 / 项目负责人</span>
    </div>

    <div v-if="pendingRows.length === 0" class="empty">暂无待审批工时。</div>
    <table v-else>
      <thead><tr><th>员工</th><th>部门</th><th>项目</th><th>日期</th><th>工时</th><th>备注</th><th>操作</th></tr></thead>
      <tbody>
        <tr v-for="item in pendingRows" :key="item.id">
          <td>{{ item.employee }}</td>
          <td>{{ item.department }}</td>
          <td>{{ item.project }}</td>
          <td>{{ item.date }}</td>
          <td>{{ item.hours }}h</td>
          <td>{{ item.note }}</td>
          <td class="action-cell">
            <button @click="store.updateStatus(item.id, 'APPROVED')">通过</button>
            <button class="danger" @click="reject(item.id)">退回</button>
          </td>
        </tr>
      </tbody>
    </table>
  </section>

  <section class="panel">
    <div class="section-title">
      <div>
        <p class="eyebrow">History</p>
        <h2>审批记录</h2>
      </div>
    </div>
    <table>
      <thead><tr><th>员工</th><th>项目</th><th>日期</th><th>工时</th><th>状态</th><th>意见</th></tr></thead>
      <tbody>
        <tr v-for="item in handledRows" :key="item.id">
          <td>{{ item.employee }}</td>
          <td>{{ item.project }}</td>
          <td>{{ item.date }}</td>
          <td>{{ item.hours }}h</td>
          <td><StatusBadge :status="item.status" /></td>
          <td>{{ item.rejectReason || '通过' }}</td>
        </tr>
      </tbody>
    </table>
  </section>
</template>

<script setup>
import { computed } from "vue";
import StatusBadge from "../components/StatusBadge.vue";
import { useTimesheetStore } from "../stores/timesheetStore";

const store = useTimesheetStore();
const pendingRows = computed(() => store.state.timesheets.filter((item) => item.status === "SUBMITTED"));
const handledRows = computed(() => store.state.timesheets.filter((item) => ["APPROVED", "REJECTED"].includes(item.status)));

function reject(id) {
  const reason = window.prompt("请输入退回原因", "请补充工作内容说明");
  if (reason) {
    store.updateStatus(id, "REJECTED", { rejectReason: reason });
  }
}
</script>
