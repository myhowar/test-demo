import { describe, it, expect } from 'vitest'
import { createState, answerQuestion, getUnansweredRequired, getSkippedQuestions } from '../src/utils'

describe('问卷核心逻辑', () => {
  it('初始化状态是否正确', () => {
    const s = createState()
    expect(s.currentId).toBe('q1')
  })

  it('必答题跳过会被标记为未完成', () => {
    const s = createState()
    answerQuestion(s, '', true)
    const missing = getUnansweredRequired(s)
    expect(missing.length).toBeGreaterThan(0)
  })

  it('可跳过题目会进入跳过列表', () => {
    const s = createState()
    s.currentId = 'q2'
    answerQuestion(s, '', true)
    const skips = getSkippedQuestions(s)
    expect(skips.some(q => q.id === 'q2')).toBe(true)
  })
})