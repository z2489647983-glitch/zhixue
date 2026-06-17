<template>
  <div class="app-shell">
    <!-- Sidebar -->
    <aside class="sidebar" :class="{ collapsed: sidebarCollapsed }">
      <div class="sidebar-header">
        <div class="logo" v-show="!sidebarCollapsed">
          <span class="logo-text">智学</span>
        </div>
        <button class="collapse-btn" @click="sidebarCollapsed = !sidebarCollapsed">
          {{ sidebarCollapsed ? '▶' : '◀' }}
        </button>
      </div>

      <!-- Role Switcher -->
      <div class="role-switch" v-show="!sidebarCollapsed">
        <button
          :class="['role-btn', { active: currentRole === 'student' }]"
          @click="switchRole('student')"
        >
          学生端
        </button>
        <button
          :class="['role-btn', { active: currentRole === 'teacher' }]"
          @click="switchRole('teacher')"
        >
          教师端
        </button>
      </div>

      <!-- Subject Switcher -->
      <div class="subject-switch" v-show="!sidebarCollapsed">
        <button
          v-for="sub in store.subjects"
          :key="sub"
          :class="['subject-btn', { active: store.currentSubject === sub }]"
          @click="store.currentSubject = sub"
        >
          {{ store.subjectLabels[sub] }}
        </button>
      </div>

      <!-- Student Nav -->
      <nav class="nav-menu" v-if="currentRole === 'student'">
        <router-link to="/student/dashboard" class="nav-item" v-show="!sidebarCollapsed">
          <span class="nav-label">学习仪表盘</span>
        </router-link>
        <router-link to="/student/mistakes" class="nav-item" v-show="!sidebarCollapsed">
          <span class="nav-label">错题本</span>
        </router-link>
      </nav>

      <!-- Teacher Nav -->
      <nav class="nav-menu" v-if="currentRole === 'teacher'">
        <router-link to="/teacher/grading" class="nav-item" v-show="!sidebarCollapsed">
          <span class="nav-label">批改试卷</span>
        </router-link>
        <router-link to="/teacher/analytics" class="nav-item" v-show="!sidebarCollapsed">
          <span class="nav-label">数据分析</span>
        </router-link>
      </nav>

      <!-- Collapsed icon nav -->
      <nav class="nav-menu-collapsed" v-if="sidebarCollapsed">
        <template v-if="currentRole === 'student'">
          <router-link to="/student/dashboard" class="nav-icon-only">表</router-link>
          <router-link to="/student/mistakes" class="nav-icon-only">错</router-link>
        </template>
        <template v-else>
          <router-link to="/teacher/grading" class="nav-icon-only">批</router-link>
          <router-link to="/teacher/analytics" class="nav-icon-only">析</router-link>
        </template>
      </nav>
    </aside>

    <!-- Main Content -->
    <main class="main-content">
      <router-view />
    </main>
  </div>
</template>

<script setup>
import { ref, watch } from "vue";
import { useRouter, useRoute } from "vue-router";
import { useExamStore } from "./stores/examStore.js";

const router = useRouter();
const route = useRoute();
const store = useExamStore();
const sidebarCollapsed = ref(false);

const currentRole = ref(route.path.startsWith("/teacher") ? "teacher" : "student");

function switchRole(role) {
  currentRole.value = role;
  if (role === "student") {
    router.push("/student/dashboard");
  } else {
    router.push("/teacher/grading");
  }
}

watch(route, (to) => {
  if (to.path.startsWith("/teacher")) {
    currentRole.value = "teacher";
  } else {
    currentRole.value = "student";
  }
});
</script>

<style>
/* ===== CSS Variables ===== */
:root {
  --color-primary: #4F46E5;
  --color-primary-light: #818CF8;
  --color-primary-dark: #3730A3;
  --color-accent-green: #10B981;
  --color-accent-red: #EF4444;
  --color-accent-amber: #F59E0B;
  --color-bg: #F1F5F9;
  --color-surface: #FFFFFF;
  --color-text: #1E293B;
  --color-text-secondary: #64748B;
  --color-border: #E2E8F0;
  --color-sidebar: #1E293B;
  --color-sidebar-hover: #334155;
  --shadow-sm: 0 1px 2px rgba(0,0,0,0.05);
  --shadow-md: 0 4px 6px -1px rgba(0,0,0,0.08), 0 2px 4px -2px rgba(0,0,0,0.05);
  --shadow-lg: 0 10px 15px -3px rgba(0,0,0,0.08), 0 4px 6px -4px rgba(0,0,0,0.04);
  --radius-sm: 6px;
  --radius-md: 10px;
  --radius-lg: 14px;
  --transition: 0.2s ease;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC",
    "Hiragino Sans GB", "Microsoft YaHei", "Helvetica Neue", Helvetica, Arial,
    sans-serif;
  background: var(--color-bg);
  color: var(--color-text);
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
}

#app {
  min-height: 100vh;
}

/* ===== App Shell ===== */
.app-shell {
  display: flex;
  min-height: 100vh;
}

/* ===== Sidebar ===== */
.sidebar {
  width: 240px;
  background: var(--color-sidebar);
  color: #fff;
  display: flex;
  flex-direction: column;
  position: fixed;
  top: 0;
  left: 0;
  bottom: 0;
  z-index: 100;
  transition: width var(--transition);
  overflow: hidden;
}

.sidebar.collapsed {
  width: 60px;
}

.sidebar-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 16px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.logo {
  display: flex;
  align-items: center;
  gap: 10px;
  white-space: nowrap;
}

.logo-text {
  font-size: 20px;
  font-weight: 700;
  letter-spacing: 2px;
}

.collapse-btn {
  background: none;
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: #fff;
  cursor: pointer;
  width: 28px;
  height: 28px;
  border-radius: var(--radius-sm);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  transition: background var(--transition);
  flex-shrink: 0;
}

.collapse-btn:hover {
  background: rgba(255, 255, 255, 0.1);
}

/* ===== Role Switch ===== */
.role-switch {
  display: flex;
  gap: 6px;
  padding: 16px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.role-btn {
  flex: 1;
  padding: 8px 4px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: var(--radius-sm);
  background: transparent;
  color: rgba(255, 255, 255, 0.7);
  cursor: pointer;
  font-size: 13px;
  transition: all var(--transition);
  white-space: nowrap;
}

.role-btn.active {
  background: var(--color-primary);
  border-color: var(--color-primary);
  color: #fff;
  font-weight: 600;
}

.role-btn:hover:not(.active) {
  background: rgba(255, 255, 255, 0.08);
}

/* ===== Subject Switch ===== */
.subject-switch {
  display: flex;
  gap: 6px;
  padding: 12px 16px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.subject-btn {
  flex: 1;
  padding: 6px 4px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: var(--radius-sm);
  background: transparent;
  color: rgba(255, 255, 255, 0.7);
  cursor: pointer;
  font-size: 12px;
  transition: all var(--transition);
  white-space: nowrap;
}

.subject-btn.active {
  background: var(--color-accent-green);
  border-color: var(--color-accent-green);
  color: #fff;
  font-weight: 600;
}

.subject-btn:hover:not(.active) {
  background: rgba(255, 255, 255, 0.08);
}

/* ===== Nav ===== */
.nav-menu {
  flex: 1;
  padding: 12px 8px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.nav-item {
  display: flex;
  align-items: center;
  padding: 12px 16px;
  border-radius: var(--radius-md);
  color: rgba(255, 255, 255, 0.7);
  text-decoration: none;
  font-size: 14px;
  transition: all var(--transition);
}

.nav-item:hover {
  background: var(--color-sidebar-hover);
  color: #fff;
}

.nav-item.router-link-active {
  background: var(--color-primary);
  color: #fff;
  font-weight: 600;
}

.nav-menu-collapsed {
  flex: 1;
  padding: 12px 8px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  align-items: center;
}

.nav-icon-only {
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-sm);
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
  transition: all var(--transition);
}

.nav-icon-only:hover,
.nav-icon-only.router-link-active {
  background: var(--color-primary);
}

/* ===== Main Content ===== */
.main-content {
  flex: 1;
  margin-left: 240px;
  padding: 32px;
  min-height: 100vh;
  transition: margin-left var(--transition);
}

.sidebar.collapsed ~ .main-content {
  margin-left: 60px;
}

/* ===== Print Styles ===== */
@media print {
  .sidebar, .collapse-btn { display: none !important; }
  .main-content { margin-left: 0 !important; padding: 16px !important; }
  .page-header button, .exam-tabs, .exam-chips, .student-selector,
  .exam-selector, .no-print { display: none !important; }
  .card { box-shadow: none !important; border: 1px solid #ddd !important; break-inside: avoid; }
  body { background: #fff !important; }
  @page { margin: 1.5cm; }
}
</style>
