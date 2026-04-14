import { createState, currentQuestion, answerQuestion, isCompleted } from './utils'
import { renderReport } from './report';

const state = createState()
const app = document.getElementById('app')!

export const render=()=> {
  if (isCompleted(state)) {
    // 正常情况下不写innerHTML，demo先写着吧
    app.innerHTML = renderReport(state)
    return
  }

  const q = currentQuestion(state)
  const optionsHtml = q.options
    ? q.options.map(o => `<label><input type="radio" name="q" value="${o.label}">${o.label}</label>`).join('')
    : `<input type="text" id="val" class="border p-2 rounded w-full">`

  app.innerHTML = `
    <div class="max-w-2xl mx-auto p-5">
      <h2 class="text-xl font-bold mb-1">${q.section}</h2>
      <h3 class="mb-4"><span class="text-red-500">${q.required ? '*' : ''}</span>${q.title}</h3>
      <div class="space-y-2 mb-6">${optionsHtml}</div>
      <div class="flex gap-3">
        <button id="next" class="bg-blue-600 text-white px-4 py-2 rounded">${isCompleted(state)?"提交":"下一步"}</button>
        ${!q.required ? `<button id="skip" class="bg-gray-400 text-white px-4 py-2 rounded">跳过</button>` : ''}
      </div>
    </div>
  `

  document.getElementById('next')!.onclick = () => {
    const val = (document.getElementById('val') as HTMLInputElement)?.value ||
    document.querySelector<HTMLInputElement>('input[name=q]:checked')?.value || ''
    answerQuestion(state, val, false)
    render()
  }

  const btnElement = document.getElementById('skip') as HTMLInputElement;

  if(btnElement){
      btnElement.onclick = () => {
      answerQuestion(state, '', true)
      render()
    }
  }
}

render()