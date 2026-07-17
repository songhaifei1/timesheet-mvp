<template>
  <section class="panel">
    <div class="section-title">
      <div>
        <p class="eyebrow">Settings</p>
        <h2>系统设置基础数据</h2>
      </div>
      <span class="pill">MVP 先维护组织、员工、项目、规则</span>
    </div>

    <div class="settings-grid">
      <article class="setting-block">
        <h3>部门</h3>
        <ul>
          <li v-for="dept in departments" :key="dept.id">{{ dept.name }} · 负责人：{{ dept.manager }} · {{ dept.headcount }} 人</li>
        </ul>
      </article>
      <article class="setting-block">
        <h3>员工</h3>
        <ul>
          <li v-for="employee in employees" :key="employee.id">{{ employee.name }}（{{ employee.code }}）· {{ employee.department }} · {{ employee.role }}</li>
        </ul>
      </article>
      <article class="setting-block">
        <h3>工时规则</h3>
        <ul>
          <li>最小填报粒度：0.5 小时</li>
          <li>默认应填工时：工作日 8 小时</li>
          <li>提交截止：每周五 18:00</li>
          <li>退回必须填写原因</li>
        </ul>
      </article>
      <article class="setting-block">
        <h3>权限角色</h3>
        <ul>
          <li>员工：仅查看和填报本人数据</li>
          <li>主管：审批管辖范围数据</li>
          <li>管理员：维护基础数据与查看全量报表</li>
        </ul>
      </article>
    </div>
  </section>
</template>

<script setup>
import { departments, employees } from "../mock/data";
</script>
