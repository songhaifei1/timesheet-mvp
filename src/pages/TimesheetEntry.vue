<template>
  <section class="panel">
    <div class="section-title">
      <div>
        <p class="eyebrow">Weekly Entry</p>
        <h2>周工时填报</h2>
      </div>
      <span class="pill">单日不超过 24h，超过 12h 建议提醒</span>
    </div>

    <form class="form-grid" @submit.prevent="submit('SUBMITTED')">
      <label>日期
        <input v-model="form.date" type="date" required />
      </label>
      <label>项目
        <select v-model="form.project" required>
          <option v-for="project in projects" :key="project.id" :value="project.name">{{ project.name }}</option>
        </select>
      </label>
      <label>工时类型
        <select v-model="form.type" required>
          <option v-for="type in workTypes" :key="type" :value="type">{{ type }}</option>
        </select>
      </label>
      <label>工时数
        <input v-model.number="form.hours" type="number" min="0.5" max="24" step="0.5" required />
      </label>
      <label class="wide">工作内容备注
        <textarea v-model="form.note" rows="3" placeholder="例如：完成审批列表接口联调" />
      </label>
      <div class="form-actions wide">
        <button type="button" class="ghost" @click="submit('DRAFT')">保存草稿</button>
        <button type="submit">提交审批</button>
      </div>
    </form>
  </section>

  <section class="panel">
    <div class="section-title">
      <div>
        <p class="eyebrow">My Timesheets</p>
        <h2>我的填报记录</h2>
      </div>
    </div>
    <table>
      <thead><tr><th>日期</th><th>项目</th><th>类型</th><th>工时</th><th>备注</th><th>状态</th><th>操作</th></tr></thead>
      <tbody>
        <tr v-for="item in myRows" :key="item.id">
          <td>{{ item.date }}</td>
          <td>{{ item.project }}</td>
          <td>{{ item.type }}</td>
          <td>{{ item.hours }}h</td>
          <td>{{ item.note }}</td>
          <td><StatusBadge :status="item.status" /></td>
          <td>
            <button v-if="item.status === 'SUBMITTED'" class="link-button" @click="store.updateStatus(item.id, 'DRAFT')">撤回</button>
            <span v-else-if="item.status === 'REJECTED'" class="danger-text">{{ item.rejectReason }}</span>
            <span v-else>-</span>
          </td>
        </tr>
      </tbody>
    </table>
  </section>
</template>

<script setup>
import { computed, reactive } from "vue";
import StatusBadge from "../components/StatusBadge.vue";
import { projects, workTypes } from "../mock/data";
import { useTimesheetStore } from "../stores/timesheetStore";

const store = useTimesheetStore();
const form = reactive({
  date: "2026-07-17",
  project: projects[0].name,
  type: workTypes[0],
  hours: 8,
  note: ""
});

const myRows = computed(() => store.state.timesheets.filter((item) => item.employee === store.state.currentUser.name));

function submit(status) {
  store.addTimesheet({ ...form, status });
  form.note = "";
}
</script>
