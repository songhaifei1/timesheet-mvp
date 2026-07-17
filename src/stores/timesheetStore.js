import { reactive, computed } from "vue";
import { timesheets as seedTimesheets, projects as seedProjects } from "../mock/data";

const state = reactive({
  currentUser: {
    name: "宋海飞",
    role: "员工",
    department: "研发部"
  },
  timesheets: [...seedTimesheets],
  projects: [...seedProjects]
});

export function useTimesheetStore() {
  const totalApprovedHours = computed(() =>
    state.timesheets
      .filter((item) => item.status === "APPROVED")
      .reduce((sum, item) => sum + Number(item.hours || 0), 0)
  );

  const pendingApprovals = computed(() =>
    state.timesheets.filter((item) => item.status === "SUBMITTED")
  );

  const projectSummaries = computed(() =>
    state.projects.map((project) => {
      const approvedHours = state.timesheets
        .filter((item) => item.project === project.name && item.status === "APPROVED")
        .reduce((sum, item) => sum + Number(item.hours || 0), 0);
      return {
        ...project,
        approvedHours,
        remainHours: Math.max(project.estimate - approvedHours, 0),
        progress: Math.min(Math.round((approvedHours / project.estimate) * 100), 100)
      };
    })
  );

  function addTimesheet(payload) {
    state.timesheets.unshift({
      id: Date.now(),
      employee: state.currentUser.name,
      department: state.currentUser.department,
      approver: "王主管",
      ...payload
    });
  }

  function updateStatus(id, status, extra = {}) {
    const target = state.timesheets.find((item) => item.id === id);
    if (target) {
      target.status = status;
      Object.assign(target, extra);
    }
  }

  function exportCsv(rows) {
    const header = ["员工", "部门", "项目", "日期", "类型", "工时", "备注", "状态"];
    const body = rows.map((item) => [
      item.employee,
      item.department,
      item.project,
      item.date,
      item.type,
      item.hours,
      item.note,
      item.status
    ]);
    return [header, ...body]
      .map((row) => row.map((cell) => `"${String(cell ?? "").replaceAll("\"", "\"\"")}"`).join(","))
      .join("\n");
  }

  return {
    state,
    totalApprovedHours,
    pendingApprovals,
    projectSummaries,
    addTimesheet,
    updateStatus,
    exportCsv
  };
}
