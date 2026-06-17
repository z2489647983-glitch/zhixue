<template>
  <div class="grading-page">
    <!-- Page Header -->
    <div class="page-header">
      <div>
        <h1 class="page-title">批改试卷</h1>
        <p class="page-subtitle">逐题批阅，失分题目自动记入学生错题本</p>
      </div>
      <div class="no-print" style="text-align: right;">
        <button class="print-btn" @click="window.print()">打印成绩单</button>
      </div>
      <div class="exam-selector">
        <span class="selector-label">选择考试：</span>
        <div class="exam-chips">
          <button
            v-for="exam in store.examList"
            :key="exam.id"
            :class="['chip', { active: selectedExamId === exam.id }]"
            @click="selectExam(exam.id)"
          >
            {{ exam.name }}
          </button>
        </div>
      </div>
    </div>

    <div class="grading-layout" v-if="currentExam">
      <!-- Student List Sidebar -->
      <div class="student-list-panel card">
        <h3 class="panel-title">学生列表</h3>
        <div class="student-list">
          <button
            v-for="name in store.studentNames"
            :key="name"
            :class="['student-row', { active: selectedStudent === name }]"
            @click="selectStudent(name)"
          >
            <span class="student-name">{{ name }}</span>
            <span v-if="gradingStatus[name]" class="status-dot done" title="???"></span>
            <span v-else class="status-dot pending" title="???"></span>
          </button>
        </div>
        <div class="progress-bar-wrap">
          <div class="progress-label">
            {{ gradedCount }} / {{ store.studentNames.length }}
          </div>
          <div class="progress-track">
            <div
              class="progress-fill"
              :style="{ width: (gradedCount / store.studentNames.length * 100) + '%' }"
            />
          </div>
        </div>
      </div>

      <!-- Grading Area -->
      <div class="grading-area">
        <div v-if="selectedStudent" class="card">
          <div class="grading-header">
            <div>
              <h3 class="grading-student-name">{{ selectedStudent }}</h3>
              <p class="grading-exam-name">{{ currentExam.name }} —  {{ currentExam.totalScore }} </p>
            </div>
            <div class="grading-summary">
              <span class="total-display">
                <strong :class="totalScoreClass">{{ currentTotal }}</strong> / {{ currentExam.totalScore }}
              </span>
            </div>
          </div>

          <div class="question-list">
            <div
              v-for="q in currentExam.questions"
              :key="q.id"
              :class="['question-card', { 'has-loss': currentScores[q.id] < q.maxScore }]"
            >
              <div class="q-header">
                <div class="q-left">
                  <span class="q-number"> {{ getQuestionIndex(q.id) }} </span>
                  <span :class="['type-badge', q.type]">{{ typeLabel(q.type) }}</span>
                  <span class="q-point">{{ q.examPoint }}</span>
                </div>
                <span class="q-max"> {{ q.maxScore }} </span>
              </div>
              <div class="q-body">
                <h4 class="q-title">{{ q.title }}</h4>
                <p class="q-content">{{ q.content }}</p>
                <div v-if="q.options.length" class="q-options">
                  <span v-for="opt in q.options" :key="opt" class="option-tag">{{ opt }}</span>
                </div>
                <div v-if="q.correctAnswer" class="q-answer">
                  <strong>{{ q.correctAnswer }}</strong>
                </div>
              </div>
              <div class="q-score-input">
                <span class="score-text">得分：</span>
                <input
                  type="number"
                  class="score-input"
                  :value="currentScores[q.id]"
                  :min="0"
                  :max="q.maxScore"
                  @input="(e) => onScoreChange(q.id, Number(e.target.value))"
                />
                <span class="score-unit">/ {{ q.maxScore }}</span>
                <div class="score-buttons">
                  <button
                    v-for="s in quickScores(q.maxScore)"
                    :key="s"
                    :class="['score-btn', { active: currentScores[q.id] === s }]"
                    @click="onScoreChange(q.id, s)"
                  >
                    {{ s }}
                  </button>
                </div>
                <span v-if="currentScores[q.id] < q.maxScore" class="loss-hint">
                将自动加入错题本
              </span>
              </div>
            </div>
          </div>

          <div class="grading-actions">
            <button class="btn btn-secondary" @click="resetScores">重置</button>
            <button class="btn btn-primary" @click="saveScores">
              保存成绩
            </button>
          </div>
        </div>

        <div v-else class="card empty-select">
              <p></p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, watch } from "vue";
import { useExamStore } from "../../stores/examStore.js";

const store = useExamStore();

const selectedExamId = ref(store.examList[0]?.id || 1);
const selectedStudent = ref(store.studentNames[0] || null);
const currentScores = reactive({});
const saveMessage = ref("");

watch(() => store.currentSubject, () => {
  selectedExamId.value = store.examList[0]?.id || 1;
  selectedStudent.value = store.studentNames[0] || null;
});
const currentExam = computed(() =>
  store.exams.find((e) => e.id === selectedExamId.value),
);

const gradingStatus = computed(() => {
  const status = {};
  for (const name of store.studentNames) {
    status[name] = store.hasRecord(name, selectedExamId.value);
  }
  return status;
});

const gradedCount = computed(
  () => Object.values(gradingStatus.value).filter(Boolean).length,
);

const currentTotal = computed(() =>
  Object.values(currentScores).reduce((s, v) => s + (v || 0), 0),
);

const totalScoreClass = computed(() => {
  if (!currentExam.value) return "";
  const ratio = currentTotal.value / currentExam.value.totalScore;
  if (ratio >= 0.9) return "score-excellent";
  if (ratio >= 0.6) return "score-good";
  return "score-low";
});

function selectExam(examId) {
  selectedExamId.value = examId;
  selectedStudent.value = null;
}

function selectStudent(name) {
  selectedStudent.value = name;
  saveMessage.value = "";
  store.initRecord(name, selectedExamId.value);
  const rec = store.records.find(
    (r) => r.studentName === name && r.examId === selectedExamId.value,
  );
  // Load existing scores
  for (const key of Object.keys(currentScores)) {
    delete currentScores[key];
  }
  if (rec && currentExam.value) {
    for (const q of currentExam.value.questions) {
      currentScores[q.id] = rec.scores[q.id] ?? 0;
    }
  }
}

function onScoreChange(qId, val) {
  const q = currentExam.value.questions.find((q) => q.id === qId);
  const clamped = Math.min(Math.max(val || 0, 0), q?.maxScore ?? 0);
  currentScores[qId] = clamped;
  store.setScore(selectedStudent.value, selectedExamId.value, qId, clamped);
}

function saveScores() {
  saveMessage.value = " ";
  setTimeout(() => (saveMessage.value = ""), 2000);
}

function resetScores() {
  if (!currentExam.value) return;
  for (const q of currentExam.value.questions) {
    currentScores[q.id] = 0;
    store.setScore(selectedStudent.value, selectedExamId.value, q.id, 0);
  }
}

function quickScores(max) {
  const scores = [];
  for (let i = 0; i <= max; i++) {
    scores.push(i);
  }
  return scores;
}

function getQuestionIndex(qId) {
  if (!currentExam.value) return 0;
  return currentExam.value.questions.findIndex((q) => q.id === qId) + 1;
}

function typeLabel(type) {
  const map = { choice: "", fill: "", essay: "" };
  return map[type] || type;
}
</script>

<style scoped>
.grading-page {
  max-width: 1200px;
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

/* Layout */
.grading-layout {
  display: grid;
  grid-template-columns: 260px 1fr;
  gap: 20px;
  align-items: start;
}

/* Student List */
.student-list-panel {
  padding: 20px;
  position: sticky;
  top: 32px;
}

.panel-title {
  font-size: 15px;
  font-weight: 600;
  margin-bottom: 16px;
}

.student-list {
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin-bottom: 16px;
}

.student-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 14px;
  border: none;
  border-radius: var(--radius-sm);
  background: transparent;
  cursor: pointer;
  font-size: 14px;
  color: var(--color-text);
  transition: all var(--transition);
  width: 100%;
  text-align: left;
}

.student-row:hover {
  background: var(--color-bg);
}

.student-row.active {
  background: #EEF2FF;
  color: var(--color-primary);
  font-weight: 600;
}

.status-dot {
  display: inline-block;
  width: 10px;
  height: 10px;
  border-radius: 50%;
}

.status-dot.done {
  background: #10B981;
}

.status-dot.pending {
  background: #CBD5E1;
}

.progress-bar-wrap {
  border-top: 1px solid var(--color-border);
  padding-top: 12px;
}

.progress-label {
  font-size: 12px;
  color: var(--color-text-secondary);
  margin-bottom: 6px;
}

.progress-track {
  height: 6px;
  background: #E2E8F0;
  border-radius: 3px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: var(--color-primary);
  border-radius: 3px;
  transition: width 0.4s ease;
}

/* Grading Area */
.grading-area {
  min-height: 400px;
}

.card {
  background: var(--color-surface);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
}

.empty-select {
  padding: 60px 40px;
  text-align: center;
  color: var(--color-text-secondary);
}

.grading-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 24px;
  border-bottom: 1px solid var(--color-border);
  flex-wrap: wrap;
  gap: 12px;
}

.grading-student-name {
  font-size: 22px;
  font-weight: 700;
}

.grading-exam-name {
  font-size: 13px;
  color: var(--color-text-secondary);
  margin-top: 2px;
}

.total-display {
  font-size: 16px;
  color: var(--color-text);
}

.total-display strong {
  font-size: 28px;
  font-weight: 700;
  margin-left: 4px;
}

.score-excellent { color: #10B981; }
.score-good { color: #F59E0B; }
.score-low { color: #EF4444; }

/* Question Cards */
.question-list {
  padding: 20px 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.question-card {
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  overflow: hidden;
  transition: border-color var(--transition);
}

.question-card.has-loss {
  border-left: 4px solid #F59E0B;
}

.q-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  background: var(--color-bg);
  flex-wrap: wrap;
  gap: 8px;
}

.q-left {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.q-number {
  font-weight: 700;
  font-size: 14px;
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

.q-point {
  font-size: 12px;
  color: #7C3AED;
  background: #EDE9FE;
  padding: 2px 8px;
  border-radius: 4px;
}

.q-max {
  font-size: 13px;
  color: var(--color-text-secondary);
  font-weight: 500;
}

.q-body {
  padding: 14px 16px;
  border-bottom: 1px solid var(--color-border);
}

.q-title {
  font-size: 15px;
  font-weight: 600;
  margin-bottom: 6px;
}

.q-content {
  font-size: 14px;
  color: var(--color-text-secondary);
  line-height: 1.7;
  margin-bottom: 10px;
}

.q-options {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 8px;
}

.option-tag {
  padding: 4px 10px;
  background: #F1F5F9;
  border: 1px solid #E2E8F0;
  border-radius: 4px;
  font-size: 13px;
  color: var(--color-text);
}

.q-answer {
  font-size: 13px;
  color: var(--color-text-secondary);
}

.q-answer strong {
  color: #10B981;
}

/* Score Input */
.q-score-input {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 16px;
  flex-wrap: wrap;
}

    .score-text {
      font-size: 14px;
      font-weight: 600;
  white-space: nowrap;
}

.score-input {
  width: 64px;
  padding: 6px 10px;
  border: 2px solid var(--color-border);
  border-radius: var(--radius-sm);
  font-size: 16px;
  font-weight: 600;
  text-align: center;
  color: var(--color-text);
  outline: none;
  transition: border-color var(--transition);
}

.score-input:focus {
  border-color: var(--color-primary);
}

.score-unit {
  font-size: 14px;
  color: var(--color-text-secondary);
}

.score-buttons {
  display: flex;
  gap: 3px;
  flex-wrap: wrap;
}

.score-btn {
  width: 32px;
  height: 32px;
  border: 1px solid var(--color-border);
  border-radius: 4px;
  background: var(--color-surface);
  cursor: pointer;
  font-size: 12px;
  font-weight: 600;
  color: var(--color-text-secondary);
  transition: all var(--transition);
}

.score-btn:hover {
  border-color: var(--color-primary-light);
  color: var(--color-primary);
}

.score-btn.active {
  background: var(--color-primary);
  border-color: var(--color-primary);
  color: #fff;
}

.loss-hint {
  font-size: 11px;
  color: #F59E0B;
  font-weight: 500;
  margin-left: auto;
}

/* Actions */
.grading-actions {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  padding: 20px 24px;
  border-top: 1px solid var(--color-border);
}

.btn {
  padding: 10px 24px;
  border: none;
  border-radius: var(--radius-sm);
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all var(--transition);
}

.btn-primary {
  background: var(--color-primary);
  color: #fff;
}

.btn-primary:hover {
  background: var(--color-primary-dark);
}

.btn-secondary {
  background: var(--color-bg);
  color: var(--color-text-secondary);
}

.btn-secondary:hover {
  background: #E2E8F0;
}

@media (max-width: 800px) {
  .grading-layout {
    grid-template-columns: 1fr;
  }
  .student-list-panel {
    position: static;
  }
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
  .question-card { break-inside: avoid; }
  .grading-layout { display: block !important; }
  .student-list-panel { display: none !important; }
  .grading-area { width: 100% !important; }
}
</style>
              
