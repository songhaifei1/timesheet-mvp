export const departments = [
  { id: 1, name: "研发部", manager: "王主管", headcount: 4 },
  { id: 2, name: "产品运营部", manager: "赵主管", headcount: 2 }
];

export const employees = [
  { id: 1, name: "宋海飞", code: "E001", department: "研发部", role: "员工", supervisor: "王主管" },
  { id: 2, name: "李雷", code: "E002", department: "研发部", role: "员工", supervisor: "王主管" },
  { id: 3, name: "韩梅梅", code: "E003", department: "研发部", role: "员工", supervisor: "王主管" },
  { id: 4, name: "王主管", code: "M001", department: "研发部", role: "主管", supervisor: "陈人事" },
  { id: 5, name: "赵主管", code: "M002", department: "产品运营部", role: "主管", supervisor: "陈人事" },
  { id: 6, name: "陈人事", code: "A001", department: "产品运营部", role: "管理员", supervisor: "-" }
];

export const projects = [
  { id: 1, name: "工时管理系统 MVP", orderNo: "TS-202607", owner: "王主管", estimate: 160, status: "进行中" },
  { id: 2, name: "CRM 数据治理", orderNo: "CRM-042", owner: "赵主管", estimate: 120, status: "进行中" },
  { id: 3, name: "内部门户改版", orderNo: "PORTAL-18", owner: "王主管", estimate: 80, status: "暂停" }
];

export const workTypes = ["开发", "测试", "设计", "会议", "运维", "需求分析"];

export const timesheets = [
  { id: 1001, employee: "宋海飞", department: "研发部", project: "工时管理系统 MVP", date: "2026-07-13", type: "开发", hours: 7.5, note: "搭建前端框架与路由", status: "APPROVED", approver: "王主管" },
  { id: 1002, employee: "宋海飞", department: "研发部", project: "工时管理系统 MVP", date: "2026-07-14", type: "开发", hours: 8, note: "实现周填报页面", status: "SUBMITTED", approver: "王主管" },
  { id: 1003, employee: "李雷", department: "研发部", project: "CRM 数据治理", date: "2026-07-14", type: "测试", hours: 6, note: "接口联调测试", status: "REJECTED", approver: "王主管", rejectReason: "备注不够清晰，请补充测试范围" },
  { id: 1004, employee: "韩梅梅", department: "研发部", project: "内部门户改版", date: "2026-07-15", type: "设计", hours: 5, note: "首页信息架构调整", status: "DRAFT", approver: "王主管" },
  { id: 1005, employee: "李雷", department: "研发部", project: "工时管理系统 MVP", date: "2026-07-15", type: "开发", hours: 8, note: "审批接口开发", status: "APPROVED", approver: "王主管" }
];

export const statusText = {
  DRAFT: "草稿",
  SUBMITTED: "待审批",
  APPROVED: "已通过",
  REJECTED: "已退回"
};
