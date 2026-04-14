import type { IState, IQuestion } from './types'
import { questions, firstQuestionId } from './questions'

// 创建状态
export const createState = (): IState => {
  return {
    currentId: firstQuestionId,
    answers: [],
    questions
  }
}

// 获取当前问题
export const currentQuestion = (state: IState): IQuestion => {
  return state.questions[state.currentId]
}

// 答题 + 跳题
export const answerQuestion = (
  state: IState,
  value: string,
  skipped: boolean
): void => {
  const id = state.currentId
  const exists = state.answers.find(a => a.questionId === id)
  if (exists) {
    exists.value = value
    exists.skipped = skipped
  } else {
    state.answers.push({ questionId: id, value, skipped })
  }
  const q = currentQuestion(state)
  const next = q.options?.find(o => o.label === value)?.next
  state.currentId = next ?? getNextSequential(state)
}

// 获取下一题
export const getNextSequential = (state: IState): string => {
  const ids = Object.keys(state.questions).sort((a:String, b:String) => Number(a.replace('q', '')) - Number(b.replace('q', '')));
  const idx = ids.indexOf(state.currentId)
  return ids[idx + 1] || 'end'
}

// 是否已完成
export const isCompleted = (state: IState): boolean => {
  return state.currentId === 'end'
}

// 获取必须单没答的题
export const getUnansweredRequired = (state: IState): IQuestion[] => {
  const all = Object.values(state.questions)
  return all.filter(q => {
    const a = state.answers.find(x => x.questionId === q.id)
    return q.required && (!a || a.skipped)
  })
}

// 获取跳转的数据
export const getSkippedQuestions = (state: IState): IQuestion[] => {
  const all = Object.values(state.questions)
  return all.filter(q => {
    const a = state.answers.find(x => x.questionId === q.id)
    return a && a.skipped
  })
}