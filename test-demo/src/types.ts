export type TQuestionType = 'radio' | 'text'

export interface IQuestion {
  id: string
  section: string
  title: string
  type: TQuestionType
  required: boolean
  options?: { label: string; next?: string }[]
}

export interface IAnswer {
  questionId: string
  value: string
  skipped: boolean
}

export interface IState {
  currentId: string
  answers: IAnswer[]
  questions: Record<string, IQuestion>
}