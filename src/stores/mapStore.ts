import { defineStore } from 'pinia'
import axios from 'axios'
import { ref } from 'vue'

export const useMapStore = defineStore('mapStore', () => {
  // 数据
  const chinaMapGeoJSON = ref(null)
  const isLoading = ref(false)
  const error = ref<null | Error>(null)
  const retryCount = ref(0)
  const maxRetries = 3

  // 方法，请求数据
  const fetchChinaMapGeoJSON = async () => {
    if (retryCount.value >= maxRetries) {
      error.value = new Error('地图数据加载失败，已达到最大重试次数')
      return
    }

    isLoading.value = true
    error.value = null
    try {
      console.log(`正在加载地图数据... (尝试 ${retryCount.value + 1}/${maxRetries + 1})`)
      const res = await axios.get('https://file.geojson.cn/china/1.6.3/100000.json', {
        timeout: 10000, // 10秒超时
      })

      if (res.data && res.data.type === 'FeatureCollection') {
        chinaMapGeoJSON.value = res.data
        console.log('地图数据加载成功')
      } else {
        throw new Error('GeoJSON数据格式不正确')
      }
    } catch (err) {
      retryCount.value++
      console.error(`地图数据加载失败 (尝试 ${retryCount.value}/${maxRetries + 1}):`, err)

      if (retryCount.value < maxRetries) {
        console.log('将在2秒后重试...')
        setTimeout(() => {
          fetchChinaMapGeoJSON()
        }, 2000)
      } else {
        error.value = err instanceof Error ? err : new Error(String(err))
      }
    } finally {
      isLoading.value = false
    }
  }

  // 立即开始加载
  fetchChinaMapGeoJSON()

  return {
    chinaMapGeoJSON,
    isLoading,
    error,
    fetchChinaMapGeoJSON,
  }
})
