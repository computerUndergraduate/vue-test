<template>
  <div class="main">
    <h2>商品分类管理</h2>
    <div class="card-item">
      <el-table :data="categoryList" style="width: 600px">
        <el-table-column header-align="center" align="center" prop="name" label="分类名称" width="200"></el-table-column>
        <el-table-column header-align="center" align="center" prop="count" label="商品数量" width="150"></el-table-column>
        <el-table-column header-align="center" align="center" label="操作" width="200">
          <template #default="scope">
            <el-button size="small" type="danger" @click="handleDelete(scope.row.name)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
      <el-button type="primary" @click="showAddDialog = true" style="margin: 20px 0">添加分类</el-button>
    </div>

    <!-- 分类对话框 -->
    <el-dialog v-model="showAddDialog" title="添加分类" width="400px">
      <el-form :model="newCategory" label-width="80px">
        <el-form-item label="分类名称">
          <el-input v-model="newCategory.name" placeholder="请输入分类名称"></el-input>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="showAddDialog = false">取消</el-button>
        <el-button type="primary" @click="handleAdd">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { ElMessageBox, ElMessage } from 'element-plus'
import { useGoodsStore } from '@/stores/goodsStore'

const goodsStore = useGoodsStore()

// 计算分类列表
const categoryList = computed(() => {
  return goodsStore.categories.map((category) => ({
    name: category,
    count: goodsStore.categoryCounts[category] || 0,
  }))
})

const showAddDialog = ref(false)
const newCategory = ref({ name: '' })

const handleAdd = () => {
  if (newCategory.value.name.trim()) {
    goodsStore.addCategory(newCategory.value.name.trim())
    newCategory.value.name = ''
    showAddDialog.value = false
  }
}

const handleDelete = (category: string) => {
  ElMessageBox.confirm(`确定删除分类 "${category}" 吗？这将删除该分类下的所有商品。`, '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(() => {
      goodsStore.removeCategory(category)
      ElMessage.success('删除成功')
    })
    .catch(() => {
      ElMessage.info('已取消删除')
    })
}
</script>

<style scoped>
.main {
  background-color: #eef0fc;
  padding: 20px;
  min-height: calc(100vh - 60px);
  display: flex;
  flex-direction: column;
  align-items: center;

  h2 {
    width: 600px;
    background-color: white;
    padding: 10px;
    border-radius: 6px 6px 0 0;
    text-align: center;
  }

  .card-item {
    background-color: white;
    border-radius: 0 0 6px 6px;
    display: flex;
    flex-direction: column;
    align-items: center;
  }
}
</style>
