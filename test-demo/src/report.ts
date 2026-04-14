import * as echarts from 'echarts'
import type { IState } from './types'
import { getSkippedQuestions, getUnansweredRequired } from './utils'

export const renderReport = (state: IState): string => {
  setTimeout(() => initChart(state), 0)
  const skipped = getSkippedQuestions(state)
  const missing = getUnansweredRequired(state)

  return `
    <div class="max-w-3xl mx-auto p-5">
      <h1 class="text-2xl font-bold mb-6">需求收集报告</h1>
      <div id="chart" class="h-72 mb-6"></div>
      <div class="mb-4">
        <h3 class="font-bold">未作答题目（已跳过）</h3>
        <p>${skipped.length === 0 ? '无' : skipped.map(q => q.title).join('；')}</p>
      </div>
      <div class="mb-4">
        <h3 class="font-bold text-red-600">必答题未完成</h3>
        <p>${missing.length === 0 ? '全部完成' : missing.map(q => q.title).join('；')}</p>
      </div>
    </div>
  `
}
// 初始化操作
const initChart = (state: IState) => {
  const dom = document.getElementById('chart')!
  const chart = echarts.init(dom);
  const total = Object.keys(state.questions).length
  const answered = state.answers.filter(a => !a.skipped).length
  const skipped = state.answers.filter(a => a.skipped).length

  const chartsData = [
    { name: '已回答', value: answered },
    { name: '已跳过', value: skipped },
    { name: '未访问', value: total - answered - skipped }
  ];

  // echart啥配置
  chart.setOption({
    title: { text: '完成情况统计' },
    series: [{
      type: 'pie',
      data: chartsData,
    }]
  })
}