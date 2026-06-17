<template>
  <div class="dashboard">
    <!-- Page Header -->
    <div class="page-header">
      <div>
        <h1 class="page-title">学习仪表盘</h1>
        <p class="page-subtitle">查看你的考试成绩、分数趋势与排名变化</p>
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
      <div class="stat-card accent-blue">
        <div class="stat-label">参加考试</div>
        <div class="stat-value">{{ examCount }}</div>
        <div class="stat-unit">次</div>
      </div>
      <div class="stat-card accent-green">
        <div class="stat-label">最新总分</div>
        <div class="stat-value">{{ latestTotal }}</div>
        <div class="stat-unit">/ 100</div>
      </div>
      <div class="stat-card accent-amber">
        <div class="stat-label">最新排名</div>
        <div class="stat-value">{{ latestRank }}</div>
        <div class="stat-unit">/ {{ totalStudents }}</div>
      </div>
      <div class="stat-card accent-purple">
        <div class="stat-label">错题总数</div>
        <div class="stat-value">{{ mistakeCount }}</div>
        <div class="stat-unit">道</div>
      </div>
    </div>

    <!-- Charts Row -->
    <div class="charts-row">
      <!-- Score Trend -->
      <div class="card chart-card">
        <h3 class="card-title">成绩趋势</h3>
        <svg :viewBox="`0 0 ${chartW} ${chartH}`" class="chart-svg">
          <!-- Grid lines -->
          <line
            v-for="i in 5"
            :key="'gl' + i"
            :x1="padL"
            :x2="chartW - padR"
            :y1="padT + ((i - 1) * (chartH - padT - padB)) / 4"
            :y2="padT + ((i - 1) * (chartH - padT - padB)) / 4"
            stroke="#E2E8F0"
            stroke-dasharray="4,4"
          />
          <!-- Y-axis labels -->
          <text
            v-for="i in 5"
            :key="'yl' + i"
            :x="padL - 10"
            :y="padT + ((i - 1) * (chartH - padT - padB)) / 4 + 4"
            text-anchor="end"
            class="axis-label"
          >
            {{ Math.round(yMax - ((i - 1) * yMax) / 4) }}
          </text>
          <!-- X-axis labels -->
          <text
            v-for="(pt, idx) in scoreTrend"
            :key="'xl' + idx"
            :x="xPos(idx)"
            :y="chartH - 6"
            text-anchor="middle"
            class="axis-label"
          >
            {{ pt.examName }}
          </text>
          <!-- Data polyline -->
          <polyline
            :points="scorePoints"
            fill="none"
            stroke="#4F46E5"
            stroke-width="3"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <!-- Area fill -->
          <polygon
            :points="scoreAreaPoints"
            fill="url(#scoreGrad)"
            opacity="0.15"
          />
          <defs>
            <linearGradient id="scoreGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#4F46E5" />
              <stop offset="100%" stop-color="#4F46E5" stop-opacity="0" />
            </linearGradient>
          </defs>
          <!-- Data dots -->
          <circle
            v-for="(pt, idx) in scoreTrend"
            :key="'sd' + idx"
            :cx="xPos(idx)"
            :cy="yPos(pt.total)"
            r="5"
            fill="#fff"
            stroke="#4F46E5"
            stroke-width="2.5"
          />
          <!-- Score labels on dots -->
          <text
            v-for="(pt, idx) in scoreTrend"
            :key="'sl' + idx"
            :x="xPos(idx)"
            :y="yPos(pt.total) - 12"
            text-anchor="middle"
            class="dot-label"
          >
            {{ pt.total }}
          </text>
        </svg>
      </div>

      <!-- Ranking Trend -->
      <div class="card chart-card">
        <h3 class="card-title">排名变化</h3>
        <svg :viewBox="`0 0 ${chartW} ${chartH}`" class="chart-svg">
          <line
            v-for="i in 5"
            :key="'rgl' + i"
            :x1="padL"
            :x2="chartW - padR"
            :y1="padT + ((i - 1) * (chartH - padT - padB)) / 4"
            :y2="padT + ((i - 1) * (chartH - padT - padB)) / 4"
            stroke="#E2E8F0"
            stroke-dasharray="4,4"
          />
          <text
            v-for="i in 5"
            :key="'ryl' + i"
            :x="padL - 10"
            :y="padT + ((i - 1) * (chartH - padT - padB)) / 4 + 4"
            text-anchor="end"
            class="axis-label"
          >
            {{ Math.round(rankYMax - ((i - 1) * rankYMax) / 4) }}
          </text>
          <text
            v-for="(pt, idx) in rankingTrend"
            :key="'rxl' + idx"
            :x="xPos(idx)"
            :y="chartH - 6"
            text-anchor="middle"
            class="axis-label"
          >
            {{ pt.examName }}
          </text>
          <polyline
            :points="rankPoints"
            fill="none"
            stroke="#F59E0B"
            stroke-width="3"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <polygon
            :points="rankAreaPoints"
            fill="url(#rankGrad)"
            opacity="0.12"
          />
          <defs>
            <linearGradient id="rankGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#F59E0B" />
              <stop offset="100%" stop-color="#F59E0B" stop-opacity="0" />
            </linearGradient>
          </defs>
          <circle
            v-for="(pt, idx) in rankingTrend"
            :key="'rd' + idx"
            :cx="xPos(idx)"
            :cy="rankYPos(pt.rank)"
            r="5"
            fill="#fff"
            stroke="#F59E0B"
            stroke-width="2.5"
          />
          <text
            v-for="(pt, idx) in rankingTrend"
            :key="'rl' + idx"
            :x="xPos(idx)"
            :y="rankYPos(pt.rank) - 12"
            text-anchor="middle"
            class="dot-label"
          >
            #{{ pt.rank }}
          </text>
        </svg>
      </div>
    </div>

    <!-- Score Detail -->
    <div class="card">
      <div class="card-header">
        <h3 class="card-title">考试成绩明细</h3>
        <div class="exam-tabs">
          <button
            v-for="exam in store.examList"
            :key="exam.id"
            :class="['tab', { active: selectedExamId === exam.id }]"
            @click="selectedExamId = exam.id"
          >
            {{ exam.name }}
          </button>
        </div>
      </div>

      <div v-if="scoreDetail" class="score-table-wrap">
        <table class="score-table">
          <thead>
            <tr>
              <th>题号</th>
              <th>题目</th>
              <th>考点</th>
              <th>题型</th>
              <th>满分</th>
              <th>得分</th>
              <th>得分率</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="q in scoreDetail"
              :key="q.id"
              :class="{ 'row-loss': q.score < q.maxScore }"
            >
              <td class="td-id">#{{ q.id }}</td>
              <td class="td-title">{{ q.title }}</td>
              <td><span class="tag">{{ q.examPoint }}</span></td>
              <td class="td-type">
                <span :class="['type-badge', q.type]">
                  {{ typeLabel(q.type) }}
                </span>
              </td>
              <td class="td-score">{{ q.maxScore }}</td>
              <td class="td-score" :class="{ 'score-loss': q.score < q.maxScore }">
                {{ q.score }}
              </td>
              <td>
                <div class="rate-bar-wrap">
                  <div class="rate-bar-bg">
                    <div
                      class="rate-bar-fill"
                      :class="q.score === q.maxScore ? 'fill-full' : 'fill-partial'"
                      :style="{ width: ((q.score / q.maxScore) * 100) + '%' }"
                    />
                  </div>
                  <span class="rate-text">{{ ((q.score / q.maxScore) * 100).toFixed(0) }}%</span>
                </div>
              </td>
            </tr>
          </tbody>
          <tfoot>
            <tr class="total-row">
              <td colspan="4" class="td-total-label">总分 / 得分率</td>
              <td class="td-score fw-bold">{{ totalMax }}</td>
              <td class="td-score fw-bold accented">{{ totalScore }}</td>
              <td class="td-score fw-bold accented">{{ totalRate }}%</td>
            </tr>
          </tfoot>
        </table>
      </div>
      <div v-else class="empty-state">请选择一个学生和考试</div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from "vue";
import { useExamStore } from "../../stores/examStore.js";

const store = useExamStore();

const selectedStudent = ref(store.studentNames[0] || "");
const selectedExamId = ref(store.examList[0]?.id || 1);

watch(() => store.currentSubject, () => {
  selectedExamId.value = store.examList[0]?.id || 1;
});
// Stat cards
const examCount = computed(() => store.getStudentRecords(selectedStudent.value).length);

const records = computed(() => store.getStudentRecords(selectedStudent.value));

const latestTotal = computed(() => {
  const recs = records.value;
  return recs.length ? recs[recs.length - 1].total : "-";
});

const latestRank = computed(() => {
  const trend = store.getRankingTrend(selectedStudent.value);
  return trend.length ? trend[trend.length - 1].rank : "-";
});

const totalStudents = computed(() => {
  const trend = store.getRankingTrend(selectedStudent.value);
  return trend.length ? trend[trend.length - 1].totalStudents : "-";
});

const mistakeCount = computed(() => store.getMistakes(selectedStudent.value).length);

// Score detail
const scoreDetail = computed(() =>
  store.getScoreDetail(selectedStudent.value, selectedExamId.value),
);

const totalMax = computed(() =>
  scoreDetail.value
    ? scoreDetail.value.reduce((s, q) => s + q.maxScore, 0)
    : 0,
);

const totalScore = computed(() =>
  scoreDetail.value
    ? scoreDetail.value.reduce((s, q) => s + q.score, 0)
    : 0,
);

const totalRate = computed(() =>
  totalMax.value > 0
    ? ((totalScore.value / totalMax.value) * 100).toFixed(1)
    : 0,
);

// Charts
const scoreTrend = computed(() => store.getScoreTrend(selectedStudent.value));
const rankingTrend = computed(() => store.getRankingTrend(selectedStudent.value));

const chartW = 500;
const chartH = 240;
const padL = 50;
const padR = 20;
const padT = 20;
const padB = 30;

function xPos(idx) {
  const n = scoreTrend.value.length;
  if (n <= 1) return padL + (chartW - padL - padR) / 2;
  return padL + (idx * (chartW - padL - padR)) / (n - 1);
}

const yMax = computed(() => {
  const maxVal = Math.max(...scoreTrend.value.map((p) => p.total), 10);
  return Math.ceil(maxVal / 10) * 10;
});

function yPos(val) {
  const range = chartH - padT - padB;
  return padT + range * (1 - val / yMax.value);
}

const scorePoints = computed(() =>
  scoreTrend.value.map((p, i) => `${xPos(i)},${yPos(p.total)}`).join(" "),
);

const scoreAreaPoints = computed(() => {
  const pts = scoreTrend.value.map((p, i) => `${xPos(i)},${yPos(p.total)}`);
  const last = scoreTrend.value.length - 1;
  return [
    `${xPos(0)},${chartH - padB}`,
    ...pts,
    `${xPos(last)},${chartH - padB}`,
  ].join(" ");
});

const rankYMax = computed(() => {
  const ranks = rankingTrend.value.map((p) => p.rank).filter(Boolean);
  if (!ranks.length) return 5;
  return Math.max(...ranks, 5);
});

function rankYPos(rank) {
  const range = chartH - padT - padB;
  return padT + range * ((rank - 1) / (rankYMax.value - 1 || 1));
}

const rankPoints = computed(() =>
  rankingTrend.value
    .filter((p) => p.rank)
    .map((p, i) => {
      const filtered = rankingTrend.value.filter((x) => x.rank);
      const idx = filtered.indexOf(p);
      const n = filtered.length;
      const x = n <= 1 ? padL + (chartW - padL - padR) / 2 : padL + (idx * (chartW - padL - padR)) / (n - 1);
      return `${x},${rankYPos(p.rank)}`;
    })
    .join(" "),
);

const rankAreaPoints = computed(() => {
  const filtered = rankingTrend.value.filter((p) => p.rank);
  const pts = filtered.map((p, i) => {
    const n = filtered.length;
    const x = n <= 1 ? padL + (chartW - padL - padR) / 2 : padL + (i * (chartW - padL - padR)) / (n - 1);
    return `${x},${rankYPos(p.rank)}`;
  });
  const n = filtered.length;
  const firstX = n <= 1 ? padL + (chartW - padL - padR) / 2 : padL;
  const lastX = n <= 1 ? padL + (chartW - padL - padR) / 2 : padL + ((n - 1) * (chartW - padL - padR)) / (n - 1);
  return [`${firstX},${chartH - padB}`, ...pts, `${lastX},${chartH - padB}`].join(" ");
});

function typeLabel(type) {
  const map = { choice: "", fill: "", essay: "" };
  return map[type] || type;
}
</script>

<style scoped>
.dashboard {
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
  color: var(--color-text);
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
}

.stat-card.accent-blue { border-left-color: #3B82F6; }
.stat-card.accent-green { border-left-color: #10B981; }
.stat-card.accent-amber { border-left-color: #F59E0B; }
.stat-card.accent-purple { border-left-color: #8B5CF6; }

.stat-label {
  font-size: 13px;
  color: var(--color-text-secondary);
  margin-bottom: 6px;
}

.stat-value {
  font-size: 32px;
  font-weight: 700;
  color: var(--color-text);
  display: inline;
}

.stat-unit {
  font-size: 13px;
  color: var(--color-text-secondary);
  margin-left: 4px;
  display: inline;
}

/* Charts */
.charts-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  margin-bottom: 24px;
}

.chart-card {
  padding: 24px;
}

.chart-svg {
  width: 100%;
  height: auto;
  margin-top: 8px;
}

.axis-label {
  font-size: 11px;
  fill: #94A3B8;
}

.dot-label {
  font-size: 11px;
  fill: var(--color-text);
  font-weight: 600;
}

/* Card */
.card {
  background: var(--color-surface);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
  margin-bottom: 24px;
}

.card-header {
  padding: 20px 24px 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
}

.card-title {
  font-size: 17px;
  font-weight: 600;
}

.exam-tabs {
  display: flex;
  gap: 4px;
  background: var(--color-bg);
  border-radius: var(--radius-sm);
  padding: 3px;
}

.tab {
  padding: 6px 16px;
  border: none;
  border-radius: var(--radius-sm);
  background: transparent;
  cursor: pointer;
  font-size: 13px;
  font-weight: 500;
  color: var(--color-text-secondary);
  transition: all var(--transition);
}

.tab:hover {
  color: var(--color-text);
}

.tab.active {
  background: var(--color-surface);
  box-shadow: var(--shadow-sm);
  color: var(--color-primary);
  font-weight: 600;
}

/* Score Table */
.score-table-wrap {
  padding: 20px 24px 24px;
  overflow-x: auto;
}

.score-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
}

.score-table th {
  text-align: left;
  padding: 10px 12px;
  font-size: 12px;
  font-weight: 600;
  color: var(--color-text-secondary);
  text-transform: uppercase;
  letter-spacing: 0.5px;
  border-bottom: 2px solid var(--color-border);
  white-space: nowrap;
}

.score-table td {
  padding: 14px 12px;
  border-bottom: 1px solid var(--color-border);
  vertical-align: middle;
}

.row-loss {
  background: #FEF2F2;
}

.td-id {
  font-weight: 600;
  color: var(--color-text-secondary);
}

.td-title {
  font-weight: 500;
  max-width: 200px;
}

.td-type {
  white-space: nowrap;
}

.type-badge {
  display: inline-block;
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 11px;
  font-weight: 600;
}

.type-badge.choice { background: #DBEAFE; color: #1D4ED8; }
.type-badge.fill { background: #D1FAE5; color: #047857; }
.type-badge.essay { background: #FEF3C7; color: #B45309; }

.tag {
  display: inline-block;
  padding: 2px 8px;
  border-radius: 4px;
  background: #EDE9FE;
  color: #6D28D9;
  font-size: 11px;
  font-weight: 500;
}

.td-score {
  font-weight: 600;
  text-align: center;
}

.score-loss {
  color: var(--color-accent-red);
}

.rate-bar-wrap {
  display: flex;
  align-items: center;
  gap: 8px;
}

.rate-bar-bg {
  width: 80px;
  height: 6px;
  background: #E2E8F0;
  border-radius: 3px;
  overflow: hidden;
}

.rate-bar-fill {
  height: 100%;
  border-radius: 3px;
  transition: width 0.4s ease;
}

.fill-full { background: #10B981; }
.fill-partial { background: #F59E0B; }

.rate-text {
  font-size: 12px;
  font-weight: 600;
  color: var(--color-text-secondary);
}

.total-row td {
  border-top: 2px solid var(--color-border);
  border-bottom: none;
  font-size: 15px;
  padding-top: 16px;
}

.td-total-label {
  text-align: right;
  color: var(--color-text-secondary);
}

.fw-bold { font-weight: 700; }
.accented { color: var(--color-primary); }

.empty-state {
  padding: 40px;
  text-align: center;
  color: var(--color-text-secondary);
}

@media (max-width: 900px) {
  .stats-row { grid-template-columns: repeat(2, 1fr); }
  .charts-row { grid-template-columns: 1fr; }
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
  .stats-row, .charts-row { break-inside: avoid; }
  .chart-svg { max-width: 100%; }
  .score-table { font-size: 12px; }
  .score-table th, .score-table td { padding: 6px 8px; }
}
</style>
