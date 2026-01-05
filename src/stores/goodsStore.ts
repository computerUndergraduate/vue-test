import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
export const useGoodsStore = defineStore('goodsStore', () => {
  // 商品列表数据
  const goodsList = ref<
    Array<{
      id: number
      name: string
      price: number
      brand: string
      category: string
      imageUrl: string
      content?: string
    }>
  >([
    {
      id: 1,
      name: '方便面',
      price: 5,
      category: '食品',
      brand: '康师傅',
      imageUrl: '../../assets/img/1.webp',
      content: '方便面很好吃',
    },
    {
      id: 2,
      name: '面包',
      price: 5,
      category: '食品',
      brand: '盼盼食品',
      imageUrl: '../../assets/img/2.webp',
      content: '面包松软可口',
    },
    {
      id: 3,
      name: '米',
      price: 5,
      category: '食品',
      brand: '五常大米',
      imageUrl: '../../assets/img/3.webp',
      content: '米饭粒粒香',
    },
    {
      id: 4,
      name: '火锅',
      price: 100,
      category: '食品',
      brand: '康师傅',
      imageUrl: '../../assets/img/4.webp',
      content: '火锅很辣很过瘾',
    },
    {
      id: 5,
      name: 'Apple',
      price: 20000,
      category: '手机',
      brand: 'Apple',
      imageUrl: '../../assets/img/5.webp',
    },
    {
      id: 6,
      name: '华为',
      price: 10000,
      category: '手机',
      brand: '华为',
      imageUrl: '../../assets/img/6.webp',
    },
    {
      id: 7,
      name: '小米',
      price: 10000,
      category: '手机',
      brand: '小米',
      imageUrl: '../../assets/img/7.webp',
    },
    {
      id: 8,
      name: '羽绒服',
      price: 300,
      category: '服装',
      brand: '波司登',
      imageUrl: '../../assets/img/8.webp',
    },
    {
      id: 9,
      name: '《傲慢与偏见》',
      price: 40,
      category: '图书',
      brand: '名著',
      imageUrl: '../../assets/img/9.webp',
      content: '这是一本非常有名的小说',
    },
    {
      id: 10,
      name: '空调',
      price: 5000,
      category: '家电',
      brand: '格力',
      imageUrl: '../../assets/img/10.webp',
    },
    {
      id: 11,
      name: '哑铃',
      price: 60,
      category: '运动',
      brand: '名牌',
      imageUrl: '../../assets/img/11.webp',
    },
  ])

  // 分类列表
  const categories = ref<string[]>(['食品', '手机', '服装', '图书', '家电', '运动'])

  // 计算分类数量
  const categoryCounts = computed(() => {
    const counts: Record<string, number> = {}
    goodsList.value.forEach((good) => {
      counts[good.category] = (counts[good.category] || 0) + 1
    })
    return counts
  })

  // 添加分类
  const addCategory = (category: string) => {
    if (!categories.value.includes(category)) {
      categories.value.push(category)
    }
  }

  // 删除分类
  const removeCategory = (category: string) => {
    const index = categories.value.indexOf(category)
    if (index > -1) {
      categories.value.splice(index, 1)
      // 同时删除该分类的商品
      goodsList.value = goodsList.value.filter((good) => good.category !== category)
    }
  }

  return { goodsList, categories, categoryCounts, addCategory, removeCategory }
})
