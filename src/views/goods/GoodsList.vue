<template>
  <div class="main">
    <el-table :data="goodsStore.goodsList" row-key="id" style="width: 100%" class="card-item">
      <el-table-column header-align="center" align="center" type="selection" width="55" />
      <el-table-column header-align="center" align="center" prop="id" label="ID" width="50" />
      <el-table-column header-align="center" align="center" prop="name" label="名称" width="200" />
      <el-table-column header-align="center" align="center" prop="category" label="分类" width="120" />
      <el-table-column header-align="center" align="center" prop="brand" label="品牌" width="200" />
      <el-table-column header-align="center" align="center" label="图片" width="150">
        <template #default="scope">
          <img :src="getImageUrl(scope.row.imageUrl)" alt="商品图片" style="width: 50px; height: 50px" />
        </template>
      </el-table-column>
      <el-table-column prop="content" label="描述" header-align="center" align="center">
      </el-table-column>
      <el-table-column label="操作" header-align="center" align="center" width="150">
        <template #default="scope">
          <el-button size="small" type="primary" @click="editGood(scope.row)">编辑</el-button>
          <el-button size="small" type="danger" @click="deleteGood(scope.row)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- 编辑商品对话框 -->
    <el-dialog v-model="editDialogVisible" title="编辑商品" width="600px">
      <el-form :model="editForm" :rules="rules" ref="editFormRef" label-width="auto">
        <el-form-item label="商品名称" prop="name">
          <el-input v-model="editForm.name" />
        </el-form-item>
        <el-form-item label="价格" prop="price">
          <el-input-number v-model="editForm.price" :min="0" :precision="2" />
        </el-form-item>
        <el-form-item label="品牌" prop="brand">
          <el-input v-model="editForm.brand" />
        </el-form-item>
        <el-form-item label="分类" prop="category">
          <el-select v-model="editForm.category">
            <el-option v-for="cat in goodsStore.categories" :key="cat" :label="cat" :value="cat" />
          </el-select>
        </el-form-item>
        <el-form-item label="描述">
          <el-input v-model="editForm.content" type="textarea" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="editDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="confirmEdit">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { useGoodsStore } from '@/stores/goodsStore'

type Goods = {
  id: number
  name: string
  price: number
  brand: string
  category: string
  imageUrl: string
  content?: string
}

const goodsStore = useGoodsStore()

const getImageUrl = (path: string) => new URL(path, import.meta.url).href

const editDialogVisible = ref(false)
const editFormRef = ref()
const editForm = reactive({
  id: 0,
  name: '',
  price: 0,
  brand: '',
  category: '',
  imageUrl: '',
  content: '',
})

const rules = {
  name: [{ required: true, message: '请输入商品名称', trigger: 'blur' }],
  price: [{ required: true, message: '请输入价格', trigger: 'blur' }],
  brand: [{ required: true, message: '请输入品牌', trigger: 'blur' }],
  category: [{ required: true, message: '请选择分类', trigger: 'change' }],
}

const editGood = (good: Goods) => {
  editForm.id = good.id
  editForm.name = good.name
  editForm.price = good.price
  editForm.brand = good.brand
  editForm.category = good.category
  editForm.imageUrl = good.imageUrl
  editForm.content = good.content || ''
  editDialogVisible.value = true
}

const confirmEdit = () => {
  editFormRef.value?.validate((valid: boolean) => {
    if (valid) {
      const index = goodsStore.goodsList.findIndex((g) => g.id === editForm.id)
      if (index > -1) {
        goodsStore.goodsList[index] = { ...editForm }
        ElMessage.success('编辑成功')
        editDialogVisible.value = false
      }
    }
  })
}

const deleteGood = (good: Goods) => {
  ElMessageBox.confirm(`确定删除商品 "${good.name}" 吗？`, '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(() => {
      const index = goodsStore.goodsList.findIndex((g) => g.id === good.id)
      if (index > -1) {
        goodsStore.goodsList.splice(index, 1)
        ElMessage.success('删除成功')
      }
    })
    .catch(() => { })
}
</script>

<style scoped>
.main {
  background-color: #eef0fc;
  padding: 20px;
  min-height: calc(100vh - 60px);

  .card-item {
    background-color: white;
    border-radius: 6px;
  }
}
</style>
