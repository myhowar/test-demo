import { IQuestion } from "./types";

export const morkData: Record<string, IQuestion> = {
  q1: {
    id: 'q1',
    section: '1.1 项目基本信息',
    title: '项目类型？',
    type: 'radio',
    required: true,
    options: [
      { label: '管理系统', next: 'q2' },
      { label: '移动端 App', next: 'q3' }
    ]
  },
  q2: {
    id: 'q2',
    section: '1.2 项目基本信息',
    title: '管理系统用户规模？',
    type: 'radio',
    required: false,
    options: [
      { label: '小于50人', next: 'q4' },
      { label: '50-200人', next: 'q4' },
      { label: '大于200人', next: 'q4' }
    ]
  },
  q3: {
    id: 'q3',
    section: '1.3 项目基本信息',
    title: 'App 需要支持平台？',
    type: 'radio',
    required: false,
    options: [
      { label: 'iOS', next: 'q4' },
      { label: 'Android', next: 'q4' },
      { label: '双平台', next: 'q4' }
    ]
  },
  q4: {
    id: 'q4',
    section: '1.4 项目基本信息',
    title: '预期上线周期？',
    type: 'text',
    required: true
  },
  q5: {
    id: 'q5',
    section: '2.1 核心功能需求',
    title: '是否需要用户登录？',
    type: 'radio',
    required: true,
    options: [
      { label: '需要', next: 'q6' },
      { label: '不需要', next: 'q8' }
    ]
  },
  q6: {
    id: 'q6',
    section: '2.2 核心功能需求',
    title: '是否需要角色权限？',
    type: 'radio',
    required: false,
    options: [
      { label: '需要', next: 'q7' },
      { label: '不需要', next: 'q8' }
    ]
  },
  q7: {
    id: 'q7',
    section: '2.3 核心功能需求',
    title: '权限级别数量？',
    type: 'text',
    required: false
  },
  q8: {
    id: 'q8',
    section: '2.4 核心功能需求',
    title: '是否需要数据导入导出？',
    type: 'radio',
    required: false,
    options: [
      { label: '需要', next: 'q9' },
      { label: '不需要', next: 'q9' }
    ]
  },
  q9: {
    id: 'q9',
    section: '3.1 非功能需求',
    title: '是否要求 https 加密？',
    type: 'radio',
    required: true,
    options: [
      { label: '是', next: 'q10' },
      { label: '否', next: 'q10' }
    ]
  },
  q10: {
    id: 'q10',
    section: '3.2 非功能需求',
    title: '是否需要数据备份？',
    type: 'radio',
    required: false,
    options: [
      { label: '需要', next: 'q11' },
      { label: '不需要', next: 'q11' }
    ]
  },
  q11: {
    id: 'q11',
    section: '3.3 非功能需求',
    title: '最大并发用户预估？',
    type: 'text',
    required: false
  }
}