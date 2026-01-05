<template>
  <div class="main">
    <div class="row">
      <div id="line" class="card-item" style="width: 70%"></div>
      <div id="circle" class="card-item" style="width: 30%; margin: 20px 20px 20px 0"></div>
    </div>
    <div class="row">
      <div class="card-item timeline">
        <h2>时间线</h2>
        <span>最新的销售动态和活动信息</span>
        <el-timeline class="timeline-item">
          <el-timeline-item v-for="(activity, index) in activityStore.timeline" :key="index"
            :timestamp="activity.timestamp" :color="activity.color">
            {{ activity.content }}
          </el-timeline-item>
        </el-timeline>
      </div>
      <div id="map" class="card-item" style="width: 50%"></div>
      <div class="progress" style="width: 25%">
        <h2>排行榜</h2>
        <span>销售商品的热门榜单Top5</span>
        <el-progress v-for="(activity, index) in activityStore.rankings" :key="index" :percentage="activity.percentage"
          :stroke-width="15" :color="activity.color" striped :text-inside="true" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import echarts from '@/utils/echarts'
import { onMounted, watch, ref } from 'vue'
// echarts实例的配置
import { option_line } from '@/utils/echarts'
import { option_circle } from '@/utils/echarts'
import { option_map } from '@/utils/echarts'
// map的数据
import { useMapStore } from '@/stores/mapStore'
import { useActivityStore } from '@/stores/activityStore'

const mapStore = useMapStore()
const activityStore = useActivityStore()
const mapInstance = ref<echarts.ECharts | null>(null)

// 使用onMounted钩子，确保DOM加载完成后创建echart示例
onMounted(() => {
  // 初始化
  const line = echarts.init(document.getElementById('line'))
  const circle = echarts.init(document.getElementById('circle'))

  // 应用配置
  line.setOption(option_line)
  circle.setOption(option_circle)

  // 初始化地图实例
  mapInstance.value = echarts.init(document.getElementById('map'))

  // 如果地图数据已经加载，立即设置option
  if (mapStore.chinaMapGeoJSON) {
    echarts.registerMap('china', mapStore.chinaMapGeoJSON)
    mapInstance.value.setOption(option_map)
    console.log('地图数据已存在，立即渲染')
  }

  // 监听地图数据加载完成
  watch(
    () => mapStore.chinaMapGeoJSON,
    (newVal) => {
      if (newVal && mapInstance.value) {
        try {
          // 注册GeoJSON地图
          echarts.registerMap('china', newVal)
          // 渲染地图
          mapInstance.value.setOption(option_map)
          console.log('地图数据加载成功')
        } catch (error) {
          console.error('地图注册失败:', error)
        }
      }
    },
  )

  // 窗口变化时resize
  window.addEventListener('resize', () => {
    if (line) {
      line.resize()
    }
    if (circle) {
      circle.resize()
    }
    if (mapInstance.value) {
      mapInstance.value.resize()
    }
  })
})
</script>

<style scoped>
.main {
  background-color: #eef0fc;

  .row {
    margin: 0;
    padding: 0;
    display: flex;
    justify-content: space-between;

    .card-item {
      height: 500px;
      background-color: white;
      border-radius: 4px;
      margin: 20px;
    }

    .timeline {
      display: flex;
      flex-direction: column;
      padding: 20px;

      h2 {
        margin: 0;
        font-size: 20px;
        font-weight: bold;
      }

      span {
        font-size: 14px;
        color: #888;
        margin-top: 5px;
      }
    }

    .timeline-item {
      padding: 20px 0;
    }

    .progress {
      height: 500px;
      background-color: white;
      border-radius: 4px;
      margin: 20px;
      padding: 20px;

      h2 {
        margin: 0;
        font-size: 20px;
        font-weight: bold;
      }

      span {
        font-size: 14px;
        color: #888;
      }

      .el-progress--line {
        margin-bottom: 15px;
      }
    }
  }
}
</style>
