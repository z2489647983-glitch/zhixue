<template>
  <div class="analytics-page">
    <!-- Page Header -->
    <div class="page-header">
      <div>
        <h1 class="page-title">数据分析</h1>
        <p class="page-subtitle">考试整体统计、题目正确率与选项分布</p>
      </div>
      <div class="no-print" style="text-align: right;">
        <button class="print-btn" @click="window.print()">打印分析报告</button>
      </div>
      <div class="exam-selector">
        <span class="selector-label">选择考试：</span>
        <div class="exam-chips">
          <button
            v-for="exam in store.examList"
            :key="exam.id"
            :class="['chip', { active: selectedExamId === exam.id }]"
            @click="selectedExamId = exam.id"
          >
            {{ exam.name }}
          </button>
        </div>
      </div>
    </div>

    <!-- Overview Cards -->
    <div class="stats-row" v-if="analytics">
      <div class="stat-card accent-blue">
        <div class="stat-label">班级平均分</div>
        <div class="stat-value">{{ analytics.avg }}</div>
      </div>
      <div class="stat-card accent-green">
        <div class="stat-label">及格率 (≥60%)</div>
        <div class="stat-value">{{ analytics.passRate }}%</div>
        <div class="stat-detail">{{ analytics.passCount }}/{{ analytics.totalStudents }} </div>
      </div>
      <div class="stat-card accent-amber">
        <div class="stat-label">最高分 / 最低分</div>
        <div class="stat-value" style="font-size:22px;">
          {{ analytics.maxScore }} / {{ analytics.minScore }}
        </div>
      </div>
      <div class="stat-card accent-purple">
        <div class="stat-label">参考人数</div>
        <div class="stat-value">{{ analytics.totalStudents }}</div>
      </div>
    </div>

    <!-- Score Distribution + Ranking -->
    <div class="flex-row" v-if="analytics">
      <!-- Distribution -->
      <div class="card dist-card">
        <h3 class="card-title">分数段分布</h3>
        <div class="dist-bars">
          <div v-for="(count, range) in analytics.distribution" :key="range" class="dist-item">
            <div class="dist-label">{{ range }}</div>
            <div class="dist-track">
              <div
                class="dist-fill"
                :style="{ width: maxCount > 0 ? (count / maxCount * 100) + '%' : '0%', background: distColor(range) }"
              />
            </div>
            <div class="dist-count">{{ count }} </div>
          </div>
        </div>
      </div>

      <!-- Ranking -->
      <div class="card rank-card">
        <h3 class="card-title">成绩排名</h3>
        <div class="rank-list">
          <div
            v-for="(student, idx) in ranking"
            :key="student.studentName"
            class="rank-row"
          >
            <span class="rank-pos" :class="rankClass(idx)">{{ idx + 1 }}</span>
            <span class="rank-name">{{ student.studentName }}</span>
            <span class="rank-score">{{ student.total }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Per-Question Stats -->
    <div class="card" v-if="questionStats.length">
      <h3 class="card-title" style="padding: 24px 24px 0;">逐题分析</h3>
      <div class="question-stats-list">
        <div
          v-for="(qs, idx) in questionStats"
          :key="qs.questionId"
          class="qs-item"
        >
          <div class="qs-header">
            <div class="qs-title-row">
              <span class="qs-number"> {{ idx + 1 }} </span>
              <span class="qs-name">{{ qs.title }}</span>
              <span :class="['type-badge', qs.type]">{{ typeLabel(qs.type) }}</span>
            </div>
            <div class="qs-stats-row">
              <div class="qs-stat">
                <span class="qs-stat-label">正确率</span>
                <span class="qs-stat-val" :class="accuracyClass(qs.accuracy)">{{ qs.accuracy }}%</span>
              </div>
              <div class="qs-stat">
                <span class="qs-stat-label">均分</span>
                <span class="qs-stat-val">{{ qs.avgScore }} / {{ qs.maxScore }}</span>
              </div>
            </div>
          </div>
          <!-- Accuracy bar -->
          <div class="qs-bar">
            <div class="qs-bar-track">
              <div
                class="qs-bar-fill"
                :style="{ width: qs.accuracy + '%', background: accuracyColor(qs.accuracy) }"
              />
            </div>
          </div>
          <!-- Option distribution (for choice questions only) -->
          <div v-if="qs.type === 'choice' && hasOptionData(qs)" class="option-dist">
            <span class="option-label">选项分布：</span>
            <div class="option-cols">
              <span v-for="(count, opt) in qs.optionCounts" :key="opt" class="opt-item">
                {{ opt }}: <strong>{{ count }}</strong>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div v-if="!analytics" class="card empty-state">
      <p></p>
      <p style="font-size:13px;color:var(--color-text-secondary);margin-top:6px;">
        
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from "vue";
import { useExamStore } from "../../stores/examStore.js";

const store = useExamStore();

const selectedExamId = ref(store.examList[0]?.id || 1);

watch(() => store.currentSubject, () => {
  selectedExamId.value = store.examList[0]?.id || 1;
});
const analytics = computed(() => store.getExamAnalytics(selectedExamId.value));

const questionStats = computed(() => store.getQuestionStats(selectedExamId.value));

const ranking = computed(() => {
  const examRecords = store.records
    .filter((r) => r.examId === selectedExamId.value)
    .sort((a, b) => b.total - a.total);
  return examRecords;
});

const maxCount = computed(() => {
  if (!analytics.value) return 0;
  return Math.max(...Object.values(analytics.value.distribution), 1);
});

function distColor(range) {
  const map = { "0-60": "#EF4444", "60-70": "#F59E0B", "70-80": "#3B82F6", "80-90": "#8B5CF6", "90-100": "#10B981" };
  return map[range] || "#94A3B8";
}

function rankClass(idx) {
  if (idx === 0) return "gold";
  if (idx === 1) return "silver";
  if (idx === 2) return "bronze";
  return "";
}

function accuracyClass(acc) {
  const v = Number(acc);
  if (v >= 80) return "high";
  if (v >= 50) return "mid";
  return "low";
}

function accuracyColor(acc) {
  const v = Number(acc);
  if (v >= 80) return "#10B981";
  if (v >= 50) return "#F59E0B";
  return "#EF4444";
}

function hasOptionData(qs) {
  return Object.values(qs.optionCounts).some((v) => v > 0);
}

function typeLabel(type) {
  const map = { choice: "选择题", fill: "填空题", essay: "解答题" };
  return map[type] || type;
}
</script>

<style scoped>
.analytics-page {
  max-width: 1100px;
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

.exam-chips {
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

/* Stats Row */
.stats-row {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 24px;
}

.stat-card {
  background: var(--color-surface);
  border-radius: var(--radius-md);
  padding: 20px;
  box-shadow: var(--shadow-sm);
  border-left: 4px solid transparent;
  position: relative;
}

.stat-card.accent-blue { border-left-color: #3B82F6; }
.stat-card.accent-green { border-left-color: #10B981; }
.stat-card.accent-amber { border-left-color: #F59E0B; }
.stat-card.accent-purple { border-left-color: #8B5CF6; }

.stat-label {
  font-size: 13px;
  color: var(--color-text-secondary);
  margin-bottom: 4px;
}

.stat-value {
  font-size: 28px;
  font-weight: 700;
  color: var(--color-text);
}

.stat-detail {
  font-size: 12px;
  color: var(--color-text-secondary);
  margin-top: 4px;
}

/* Flex row */
.flex-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  margin-bottom: 24px;
}

.card {
  background: var(--color-surface);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
}

.card-title {
  font-size: 17px;
  font-weight: 600;
  padding: 20px 24px 0;
}

/* Distribution */
.dist-card {
  overflow: hidden;
}

.dist-bars {
  padding: 20px 24px 24px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.dist-item {
  display: flex;
  align-items: center;
  gap: 12px;
}

.dist-label {
  font-size: 12px;
  font-weight: 600;
  color: var(--color-text-secondary);
  width: 40px;
  text-align: right;
}

.dist-track {
  flex: 1;
  height: 28px;
  background: #F1F5F9;
  border-radius: 6px;
  overflow: hidden;
}

.dist-fill {
  height: 100%;
  border-radius: 6px;
  min-width: 4px;
  transition: width 0.6s ease;
}

.dist-count {
  font-size: 13px;
  font-weight: 600;
  color: var(--color-text);
  width: 36px;
}

/* Ranking */
.rank-card {
  overflow: hidden;
}

.rank-list {
  padding: 16px 20px 20px;
}

.rank-row {
  display: flex;
  align-items: center;
  padding: 8px 0;
  border-bottom: 1px solid #F1F5F9;
  gap: 12px;
}

.rank-row:last-child {
  border-bottom: none;
}

.rank-pos {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 700;
  background: #F1F5F9;
  color: var(--color-text-secondary);
}

.rank-pos.gold { background: #FEF3C7; color: #B45309; }
.rank-pos.silver { background: #E2E8F0; color: #475569; }
.rank-pos.bronze { background: #FED7AA; color: #9A3412; }

.rank-name {
  flex: 1;
  font-size: 14px;
  font-weight: 500;
}

.rank-score {
  font-size: 16px;
  font-weight: 700;
  color: var(--color-primary);
}

/* Question Stats */
.question-stats-list {
  padding: 16px 24px 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.qs-item {
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: 16px;
}

.qs-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 10px;
}

.qs-title-row {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.qs-number {
  font-weight: 700;
  font-size: 13px;
  color: var(--color-primary);
}

.qs-name {
  font-size: 14px;
  font-weight: 600;
}

.type-badge {
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 11px;
  font-weight: 600;
}

.type-badge.choice { background: #DBEAFE; color: #1D4ED8; }
.type-badge.fill { background: #D1FAE5; color: #047857; }
.type-badge.essay { background: #FEF3C7; color: #B45309; }

.qs-stats-row {
  display: flex;
  gap: 20px;
}

.qs-stat {
  text-align: center;
}

.qs-stat-label {
  display: block;
  font-size: 11px;
  color: var(--color-text-secondary);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.qs-stat-val {
  font-size: 18px;
  font-weight: 700;
}

.qs-stat-val.high { color: #10B981; }
.qs-stat-val.mid { color: #F59E0B; }
.qs-stat-val.low { color: #EF4444; }

.qs-bar {
  margin-bottom: 8px;
}

.qs-bar-track {
  height: 8px;
  background: #E2E8F0;
  border-radius: 4px;
  overflow: hidden;
}

.qs-bar-fill {
  height: 100%;
  border-radius: 4px;
  transition: width 0.5s ease;
}

.option-dist {
  background: #F8FAFC;
  border-radius: var(--radius-sm);
  padding: 10px 14px;
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.option-label {
  font-size: 12px;
  font-weight: 600;
  color: var(--color-text-secondary);
}

.option-cols {
  display: flex;
  gap: 14px;
  flex-wrap: wrap;
}

.opt-item {
  font-size: 13px;
  color: var(--color-text);
}

.opt-item strong {
  color: var(--color-primary);
}

.empty-state {
  padding: 40px;
  text-align: center;
  color: var(--color-text-secondary);
}

@media (max-width: 800px) {
  .stats-row { grid-template-columns: repeat(2, 1fr); }
  .flex-row { grid-template-columns: 1fr; }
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
  .stats-row, .flex-row { break-inside: avoid; }
  .dist-item, .rank-row { break-inside: avoid; }
  .qs-item { break-inside: avoid; }
  .qs-bar-track { background: #ddd !important; }
}
</style>
