import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useActivityStore = defineStore('activity', () => {
  const timeline = ref([
    {
      content: '收藏商品',
      timestamp: '2018-04-15',
      color: 'green',
    },
    {
      content: '用户评价',
      timestamp: '2018-04-13',
      color: 'red',
    },
    {
      content: '订单提交',
      timestamp: '2018-04-11',
      color: 'blue',
    },
    {
      content: '退款申请',
      timestamp: '2018-04-05',
      color: 'blue',
    },
    {
      content: '商品上架',
      timestamp: '2018-04-01',
      color: 'blue',
    },
  ])
  const rankings = ref([
    { name: '手机', percentage: 90, color: '#409EFF' },
    { name: '数码', percentage: 80, color: '#67C23A' },
    { name: '食品', percentage: 70, color: '#E6A23C' },
    { name: '母婴', percentage: 60, color: '#F56C6C' },
  ])
  return {
    timeline,
    rankings,
  }
})
