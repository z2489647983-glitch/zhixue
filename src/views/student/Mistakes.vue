<template>
  <div class="mistakes-page">
    <!-- Page Header -->
    <div class="page-header">
      <div>
        <h1 class="page-title">错题本</h1>
        <p class="page-subtitle">按考点归类复习，逐一攻克薄弱环节</p>
      </div>
      <div class="no-print" style="text-align: right;">
        <button class="print-btn" @click="window.print()">打印错题手册</button>
      </div>
      <div class="student-selector">
        <span class="selector-label">当前学生：</span>
        <div class="student-chips">
          <button
            v-for="name in store.studentNames"
            :key="name"
            :class="['chip', { active: selectedStudent === name }]"
            @click="selectedStudent = name"
          >
            {{ name }}
          </button>
        </div>
      </div>
    </div>

    <!-- Stats Row -->
    <div class="stats-row">
      <div class="stat-card accent-red">
        <div class="stat-label">错题总数</div>
        <div class="stat-value">{{ allMistakes.length }}</div>
        <div class="stat-unit">道</div>
      </div>
      <div class="stat-card accent-amber">
        <div class="stat-label">涉及考点</div>
        <div class="stat-value">{{ errorRates.length }}</div>
        <div class="stat-unit">个</div>
      </div>
      <div class="stat-card accent-blue">
        <div class="stat-label">最高错误率考点</div>
        <div class="stat-value" style="font-size:18px">{{ topErrorPoint }}</div>
        <div class="stat-unit">({{ topErrorRate }}%)</div>
      </div>
    </div>

    <!-- Error Rate Overview -->
    <div class="card" v-if="errorRates.length">
      <div class="card-header-bar">
        <h3 class="card-title">考点错误率概览</h3>
        <div class="exam-filter">
          <button
            :class="['filter-chip', { active: filterExamId === null }]"
            @click="filterExamId = null"
          >
            
          </button>
          <button
            v-for="exam in store.examList"
            :key="exam.id"
            :class="['filter-chip', { active: filterExamId === exam.id }]"
            @click="filterExamId = exam.id"
          >
            {{ exam.name }}
          </button>
        </div>
      </div>
      <div class="error-bars">
        <div
          v-for="er in errorRates"
          :key="er.point"
          class="error-bar-item"
          @click="togglePoint(er.point)"
        >
          <div class="error-bar-header">
            <span class="error-point-name">{{ er.point }}</span>
            <span class="error-point-count">{{ er.mistakeCount }} </span>
          </div>
          <div class="error-bar-track">
            <div
              class="error-bar-fill"
              :style="{ width: er.errorRate + '%', background: barColor(er.errorRate) }"
            />
          </div>
          <span class="error-point-rate">{{ er.errorRate }}%</span>
        </div>
      </div>
    </div>

    <!-- Mistake Details by Point -->
    <div class="mistakes-detail" v-if="Object.keys(filteredMistakeGroups).length">
      <div
        v-for="(mistakes, point) in filteredMistakeGroups"
        :key="point"
        class="point-group"
      >
        <div class="point-group-header" @click="togglePoint(point)">
          <span class="point-badge">{{ point }}</span>
          <span class="point-count">{{ mistakes.length }} </span>
          <span class="expand-icon">{{ expandedPoints.has(point) ? '' : '' }}</span>
        </div>

        <div v-if="expandedPoints.has(point)" class="mistake-list">
          <div v-for="m in mistakes" :key="m.id" class="mistake-card">
            <div class="mistake-meta">
              <span class="exam-tag">{{ m.examName }}</span>
              <span class="exam-date">{{ m.examDate }}</span>
              <span :class="['type-tag', m.type]">{{ typeLabel(m.type) }}</span>
              <span class="score-tag">
                 <strong>{{ m.actualScore }}</strong> / {{ m.maxScore }}
              </span>
            </div>
            <div class="mistake-body">
              <h4 class="mistake-title">{{ m.questionTitle }}</h4>
              <p class="mistake-content">{{ m.questionContent }}</p>
              <div v-if="m.correctAnswer" class="correct-answer">
                <span class="ca-label"></span>
                <span class="ca-value">{{ m.correctAnswer }}</span>
              </div>
              <div class="explanation-box">
            <div class="explanation-header">详细解析</div>
            <p class="explanation-text">{{ m.explanation }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div v-else-if="!allMistakes.length" class="empty-card card">
      <p class="empty-text"></p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";
import { useExamStore } from "../../stores/examStore.js";

const store = useExamStore();

const selectedStudent = ref(store.studentNames[0] || "");
const filterExamId = ref(null);
const expandedPoints = ref(new Set());

const allMistakes = computed(() => store.getMistakes(selectedStudent.value));

const errorRates = computed(() =>
  store.getErrorRateByPoint(selectedStudent.value, filterExamId.value),
);

const topErrorPoint = computed(() =>
  errorRates.value.length ? errorRates.value[0].point : "-",
);

const topErrorRate = computed(() =>
  errorRates.value.length ? errorRates.value[0].errorRate : "0",
);

const filteredMistakeGroups = computed(() => {
  const groups = store.mistakeByPoint(selectedStudent.value);
  if (filterExamId.value === null) return groups;
  const filtered = {};
  for (const [point, mistakes] of Object.entries(groups)) {
    const filteredM = mistakes.filter((m) => m.examId === filterExamId.value);
    if (filteredM.length) filtered[point] = filteredM;
  }
  return filtered;
});

function togglePoint(point) {
  if (expandedPoints.value.has(point)) {
    expandedPoints.value.delete(point);
  } else {
    expandedPoints.value.add(point);
  }
}

function typeLabel(type) {
  const map = { choice: "", fill: "", essay: "" };
  return map[type] || type;
}

function barColor(rate) {
  const r = Number(rate);
  if (r >= 60) return "#EF4444";
  if (r >= 30) return "#F59E0B";
  return "#10B981";
}
</script>

<style scoped>
.mistakes-page {
  max-width: 1000px;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 28px;
  flex-wrap: wrap;
  gap: 16px;
}

.page-title {
  font-size: 26px;
  font-weight: 700;
}

.page-subtitle {
  font-size: 14px;
  color: var(--color-text-secondary);
  margin-top: 4px;
}

.selector-label {
  font-size: 13px;
  color: var(--color-text-secondary);
  margin-bottom: 6px;
  display: block;
}

.student-chips {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}

.chip {
  padding: 6px 16px;
  border: 1.5px solid var(--color-border);
  border-radius: 20px;
  background: var(--color-surface);
  cursor: pointer;
  font-size: 13px;
  font-weight: 500;
  color: var(--color-text-secondary);
  transition: all var(--transition);
}

.chip:hover {
  border-color: var(--color-primary-light);
  color: var(--color-primary);
}

.chip.active {
  background: var(--color-primary);
  border-color: var(--color-primary);
  color: #fff;
}

/* Stats */
.stats-row {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin-bottom: 24px;
}

.stat-card {
  background: var(--color-surface);
  border-radius: var(--radius-md);
  padding: 20px;
  box-shadow: var(--shadow-sm);
  border-left: 4px solid transparent;
}

.stat-card.accent-red { border-left-color: #EF4444; }
.stat-card.accent-amber { border-left-color: #F59E0B; }
.stat-card.accent-blue { border-left-color: #3B82F6; }

.stat-label {
  font-size: 13px;
  color: var(--color-text-secondary);
  margin-bottom: 6px;
}

.stat-value {
  font-size: 26px;
  font-weight: 700;
  display: inline;
}

.stat-unit {
  font-size: 13px;
  color: var(--color-text-secondary);
  margin-left: 4px;
  display: inline;
}

/* Card */
.card {
  background: var(--color-surface);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
  margin-bottom: 24px;
  padding: 24px;
}

.card-header-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 20px;
}

.card-title {
  font-size: 17px;
  font-weight: 600;
}

.exam-filter {
  display: flex;
  gap: 4px;
  flex-wrap: wrap;
}

.filter-chip {
  padding: 5px 14px;
  border: 1.5px solid var(--color-border);
  border-radius: 20px;
  background: transparent;
  cursor: pointer;
  font-size: 12px;
  font-weight: 500;
  color: var(--color-text-secondary);
  transition: all var(--transition);
}

.filter-chip:hover {
  border-color: var(--color-primary-light);
}

.filter-chip.active {
  background: var(--color-primary);
  border-color: var(--color-primary);
  color: #fff;
}

/* Error Bars */
.error-bars {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.error-bar-item {
  cursor: pointer;
  transition: transform var(--transition);
}

.error-bar-item:hover {
  transform: translateX(4px);
}

.error-bar-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 4px;
}

.error-point-name {
  font-size: 14px;
  font-weight: 600;
  color: var(--color-text);
}

.error-point-count {
  font-size: 12px;
  color: var(--color-text-secondary);
}

.error-bar-track {
  width: 100%;
  height: 10px;
  background: #E2E8F0;
  border-radius: 5px;
  overflow: hidden;
  display: inline-block;
  width: calc(100% - 44px);
  vertical-align: middle;
}

.error-bar-fill {
  height: 100%;
  border-radius: 5px;
  transition: width 0.6s ease;
}

.error-point-rate {
  font-size: 13px;
  font-weight: 700;
  color: var(--color-text);
  margin-left: 8px;
  vertical-align: middle;
}

/* Point Groups */
.point-group {
  margin-bottom: 4px;
}

.point-group-header {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 16px;
  background: var(--color-bg);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: background var(--transition);
}

.point-group-header:hover {
  background: #E2E8F0;
}

.point-badge {
  display: inline-block;
  padding: 4px 12px;
  border-radius: 6px;
  background: #EDE9FE;
  color: #6D28D9;
  font-size: 13px;
  font-weight: 600;
}

.point-count {
  font-size: 13px;
  color: var(--color-text-secondary);
  flex: 1;
}

.expand-icon {
  color: var(--color-text-secondary);
  font-size: 14px;
}

/* Mistake Cards */
.mistake-list {
  padding: 8px 0 8px 12px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.mistake-card {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-left: 4px solid #EF4444;
  border-radius: var(--radius-md);
  overflow: hidden;
}

.mistake-meta {
  display: flex;
  gap: 10px;
  align-items: center;
  padding: 12px 16px;
  background: #FEF2F2;
  border-bottom: 1px solid #FEE2E2;
  flex-wrap: wrap;
}

.exam-tag {
  padding: 2px 10px;
  border-radius: 4px;
  background: #DBEAFE;
  color: #1D4ED8;
  font-size: 12px;
  font-weight: 600;
}

.exam-date {
  font-size: 12px;
  color: var(--color-text-secondary);
}

.type-tag {
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 11px;
  font-weight: 600;
}

.type-tag.choice { background: #DBEAFE; color: #1D4ED8; }
.type-tag.fill { background: #D1FAE5; color: #047857; }
.type-tag.essay { background: #FEF3C7; color: #B45309; }

.score-tag {
  font-size: 13px;
  color: var(--color-text);
}

.score-tag strong {
  color: #EF4444;
}

.mistake-body {
  padding: 16px;
}

.mistake-title {
  font-size: 15px;
  font-weight: 600;
  margin-bottom: 8px;
}

.mistake-content {
  font-size: 14px;
  color: var(--color-text-secondary);
  margin-bottom: 12px;
  line-height: 1.7;
}

.correct-answer {
  padding: 10px 14px;
  background: #ECFDF5;
  border-radius: var(--radius-sm);
  margin-bottom: 12px;
}

.ca-label {
  font-size: 13px;
  color: #047857;
  font-weight: 600;
}

.ca-value {
  font-size: 14px;
  color: #065F46;
  font-weight: 700;
}

.explanation-box {
  background: #F8FAFC;
  border-radius: var(--radius-sm);
  padding: 14px 16px;
  border: 1px solid #E2E8F0;
}

.explanation-header {
  font-size: 13px;
  font-weight: 600;
  color: var(--color-text);
  margin-bottom: 8px;
}

.explanation-text {
  font-size: 13px;
  color: var(--color-text-secondary);
  line-height: 1.7;
}

/* Empty */
.empty-card {
  text-align: center;
  padding: 60px 40px;
}

.empty-text {
  font-size: 16px;
  color: var(--color-text-secondary);
}

@media (max-width: 700px) {
  .stats-row { grid-template-columns: 1fr; }
}

.print-btn {
  padding: 8px 20px;
  border: 2px solid var(--color-primary);
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--color-primary);
  cursor: pointer;
  font-size: 14px;
  font-weight: 600;
  transition: all var(--transition);
}
.print-btn:hover { background: var(--color-primary); color: #fff; }

@media print {
  .mistake-card { break-inside: avoid; }
  .error-bar-item, .point-group { break-inside: avoid; }
}
</style>
