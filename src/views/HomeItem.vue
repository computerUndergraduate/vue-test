<template>
  <div class="main">
    <div id="line" class="line"></div>
    <div id="circle" class="circle"></div>
  </div>
</template>

<script setup lang="ts">
import echarts from '@/utils/echarts'
import { onMounted } from 'vue'
// 使用omMounted钩子，确保DOM加载完成后创建echart示例
onMounted(() => {
  // 初始化
  const line = echarts.init(document.getElementById('line'))
  const circle = echarts.init(document.getElementById('circle'))

  // 核心配置项（完美匹配你的图表）
  const option_line = {
    // 标题：订单动态+描述
    title: {
      text: '订单动态',
      subtext: '最近一周订单状态,包括订单成交量和订单退货量',
      left: 'center',
      // top: 30,
      // padding: { bottom: 10 },
      textStyle: {
        fontSize: 16,
        fontWeight: 'bold',
      },
      subtextStyle: {
        fontSize: 12,
        color: '#999',
      },
    },
    // 坐标轴提示框
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow',
      },
    },
    // 图例（可选，若需要显示“成交量/退货量”标签）
    legend: {
      data: ['订单成交量', '订单退货量'],
      // selectedMode: false,
      // left: 'right',
      right: '3%',
    },
    // X轴：周几
    xAxis: {
      type: 'category',
      // 坐标轴不留空隙
      // boundaryGap: false,
      data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      axisLine: {
        show: true,
        lineStyle: {
          color: '#ccc',
        },
      },
      axisTick: {
        show: false,
      },
      axisLabel: {
        color: '#666',
      },
    },
    // Y轴：数值
    yAxis: {
      type: 'value',
      min: 0,
      max: 400,
      splitLine: {
        lineStyle: {
          type: 'solid',
          color: '#f5f5f5',
        },
      },
      axisLine: {
        show: false,
      },
      axisTick: {
        show: false,
      },
      axisLabel: {
        color: '#666',
      },
    },
    // 系列：双折线+面积填充
    series: [
      {
        name: '订单成交量',
        type: 'line',
        data: [120, 130, 300, 130, 90, 230, 210], // 匹配图表的绿色折线
        smooth: true, // 平滑曲线
        areaStyle: {
          color: 'rgba(102, 204, 153, 0.5)', // 浅绿色面积填充
        },
        lineStyle: {
          color: 'rgba(51, 153, 102, 1)', // 深绿色折线
        },
        itemStyle: {
          color: 'rgba(51, 153, 102, 1)',
          borderWidth: 2,
        },
      },
      {
        name: '订单退货量',
        type: 'line',
        data: [220, 120, 190, 230, 190, 130, 310], // 匹配图表的红色折线
        smooth: true,
        lineStyle: {
          color: 'rgba(255, 85, 85, 1)', // 红色折线
        },
        itemStyle: {
          color: 'rgba(255, 85, 85, 1)',
          borderWidth: 2,
        },
        // 退货量无面积填充，所以不写areaStyle
      },
    ],
  }
  const option_circle = {
    // 标题：品类分布+描述
    title: {
      text: '品类分布',
      subtext: '最近一个月销售商品的品类情况',
      left: 'center',
      // top: '10%',
      textStyle: {
        fontSize: 16,
        fontWeight: 'bold',
      },
      subtextStyle: {
        fontSize: 12,
        color: '#999',
      },
    },
    // 图例：底部对齐
    legend: {
      // orient: 'vertical',
      // right: '10%',
      bottom: '5%',
      itemGap: 10, // 图例项间距
      itemWidth: 12, // 图例颜色块宽度
      textStyle: {
        fontSize: 12,
        color: '#666',
      },
    },
    // 提示框
    tooltip: {
      trigger: 'item',
      formatter: '{b}: {d}%', // 格式：品类名: 占比%
    },
    series: [
      {
        type: 'pie',
        radius: ['40%', '70%'], // 环形图：内半径40%，外半径70%
        // roseType: 'radius', // 关键：按半径展示（实现不规则环形）
        // 环间隔
        padAngle: 2,
        label: {
          show: true,
          position: 'outside', // 标签显示在环形外侧
          formatter: '{b}', // 标签仅显示品类名
        },
        labelLine: {
          show: true, // 显示标签连接线
          length: 15, // 连接线长度
          smooth: true, // 连接线平滑弯曲
        },
        data: [
          { value: 35, name: '数码', itemStyle: { color: '#4B6CB7' } }, // 深蓝色
          { value: 25, name: '食品', itemStyle: { color: '#1ABC9C' } }, // 深绿色
          { value: 20, name: '母婴', itemStyle: { color: '#E74C3C' } }, // 红色
          { value: 15, name: '家电', itemStyle: { color: '#3498DB' } }, // 浅蓝色
          { value: 5, name: '运动', itemStyle: { color: '#2ECC71' } }, // 浅绿色
        ],
        // 调整每个扇区的圆角（可选，更贴近示例样式）
        itemStyle: {
          borderRadius: 8,
        },
      },
    ],
  }
  // 应用配置
  line.setOption(option_line)
  circle.setOption(option_circle)
  // 窗口变化时resize
  window.addEventListener('resize', () => {
    if (line) {
      line.resize()
    }
    if (circle) {
      circle.resize()
    }
  })
})
</script>

<style scoped>
.main {
  margin: 0;
  padding: 0;
  background-color: #eef0fc;
  display: flex;
  justify-content: space-between;

  .line {
    width: 70%;
    height: 500px;
    background-color: white;
    border-radius: 4px;
    margin: 20px;
  }

  .circle {
    width: 30%;
    height: 500px;
    background-color: white;
    border-radius: 4px;
    margin: 20px 20px 20px 0;
  }
}
</style>
