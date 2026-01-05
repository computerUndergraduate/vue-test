<template>
  <div class="main">
    <h2 class="card-head">添加商品</h2>
    <el-form ref="formRef" :model="form" :rules="rules" label-width="auto" style="max-width: 600px" class="card-item">
      <el-form-item label="商品名称" prop="name">
        <el-input v-model="form.name" placeholder="请输入商品名称" />
      </el-form-item>
      <el-form-item label="价格" prop="price">
        <el-input-number v-model="form.price" :min="0" :precision="2" placeholder="请输入价格" />
      </el-form-item>
      <el-form-item label="品牌" prop="brand">
        <el-input v-model="form.brand" placeholder="请输入品牌" />
      </el-form-item>
      <el-form-item label="分类" prop="category">
        <el-select v-model="form.category" placeholder="请选择分类">
          <el-option v-for="cat in goodsStore.categories" :key="cat" :label="cat" :value="cat" />
        </el-select>
      </el-form-item>
      <el-form-item label="上传图片" prop="imageUrl">
        <el-upload ref="uploadRef" :auto-upload="false" :show-file-list="false" :on-change="handleFileChange"
          accept="image/*" action="">
          <el-button type="primary">选择图片</el-button>
          <template #tip>
            <div class="el-upload__tip">只能上传 jpg/png 文件，且不超过 500kb</div>
          </template>
        </el-upload>
        <div v-if="form.imageUrl" class="image-preview">
          <img :src="form.imageUrl" alt="预览" style="max-width: 200px; max-height: 200px" />
        </div>
      </el-form-item>
      <el-form-item label="描述">
        <el-input v-model="form.content" type="textarea" placeholder="请输入描述（可选）" />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="onSubmit">添加商品</el-button>
        <el-button @click="resetForm">重置</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import type { UploadFile } from 'element-plus'
import { useGoodsStore } from '@/stores/goodsStore'

const goodsStore = useGoodsStore()

const formRef = ref()
const uploadRef = ref()

const form = reactive({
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
  imageUrl: [{ required: true, message: '请上传图片', trigger: 'change' }],
}

const handleFileChange = (file: UploadFile) => {
  const reader = new FileReader()
  reader.onload = (e) => {
    form.imageUrl = e.target?.result as string
  }
  reader.readAsDataURL(file.raw!)
}

const onSubmit = () => {
  formRef.value?.validate((valid: boolean) => {
    if (valid) {
      // 生成新 ID
      const newId = Math.max(...goodsStore.goodsList.map((g) => g.id), 0) + 1
      const newGood = {
        id: newId,
        name: form.name,
        price: form.price,
        brand: form.brand,
        category: form.category,
        imageUrl: form.imageUrl,
        content: form.content || undefined,
      }
      goodsStore.goodsList.push(newGood)
      ElMessage.success('商品添加成功')
      resetForm()
    } else {
      ElMessage.error('请填写所有必要信息')
    }
  })
}

const resetForm = () => {
  formRef.value?.resetFields()
  uploadRef.value?.clearFiles()
  form.name = ''
  form.price = 0
  form.brand = ''
  form.category = ''
  form.imageUrl = ''
  form.content = ''
}
</script>

<style scoped>
.main {
  background-color: #eef0fc;
  padding: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  height: calc(100vh - 60px);

  .card-head {
    padding: 10px;
    background-color: white;
    border-radius: 4px 4px 0 0;
    width: 600px;
    text-align: center;
    margin-bottom: 0;
  }

  .card-item {
    background-color: white;
    border-radius: 0 0 4px 4px;
    padding: 20px;
    width: 600px;
  }
}
</style>
