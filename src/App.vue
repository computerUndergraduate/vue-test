<template>
  <div v-if="$route.path === '/login' || $route.path === '/sign'" class="login-layout">
    <RouterView />
  </div>
  <div v-else class="app-container">
    <el-container class="layout-container">
      <el-header class="head">
        <img class="logo" src="./assets/logo.svg" alt="" />
        <span>后台管理系统</span>
        <div class="user-menu">
          <el-dropdown @command="handleCommand">
            <el-icon size="20" class="user-icon">
              <User />
            </el-icon>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item command="logout">退出登录</el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </div>
      </el-header>
      <el-container class="content-container">
        <el-aside class="aside">
          <el-menu background-color="#314155" text-color="#fff" active-text-color="#409eff"
            :default-active="$route.path" class="menu" :router="true">
            <el-menu-item index="/home">
              <template #title>
                <el-icon>
                  <HomeFilled />
                </el-icon>首页
              </template>
            </el-menu-item>
            <el-sub-menu index="2">
              <template #title>
                <el-icon>
                  <GoodsFilled />
                </el-icon>商品
              </template>
              <el-menu-item index="/goods/list"><el-icon>
                  <Memo />
                </el-icon>商品列表</el-menu-item>
              <el-menu-item index="/goods/add"><el-icon>
                  <Sell />
                </el-icon>添加商品</el-menu-item>
              <el-menu-item index="/goods/category"><el-icon>
                  <Files />
                </el-icon>商品分类</el-menu-item>
              <el-menu-item index="/goods/brand"><el-icon>
                  <PriceTag />
                </el-icon>品牌管理</el-menu-item>
            </el-sub-menu>
            <el-sub-menu index="3">
              <template #title><el-icon>
                  <List />
                </el-icon>订单</template>
              <el-menu-item index="/orders/list"><el-icon>
                  <Memo />
                </el-icon>订单列表</el-menu-item>
              <el-menu-item index="/orders/settings"><el-icon>
                  <Setting />
                </el-icon>订单设置</el-menu-item>
              <el-menu-item index="/orders/return"><el-icon>
                  <SoldOut />
                </el-icon>退货申请处理</el-menu-item>
              <el-menu-item index="/orders/reason"><el-icon>
                  <TakeawayBox />
                </el-icon>退货原因设置</el-menu-item>
            </el-sub-menu>
            <el-menu-item index="4"><el-icon>
                <Flag />
              </el-icon>营销
            </el-menu-item>
            <el-menu-item index="5"><el-icon>
                <BellFilled />
              </el-icon>用户权限</el-menu-item>
          </el-menu>
        </el-aside>
        <el-main class="main-content">
          <RouterView />
        </el-main>
      </el-container>
    </el-container>
  </div>
</template>

<script setup lang="ts">
import { useUserStore } from '@/stores/userStore'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { User } from '@element-plus/icons-vue'

const userStore = useUserStore()
const router = useRouter()

const handleCommand = (command: string) => {
  if (command === 'logout') {
    userStore.logout()
    ElMessage.success('已退出登录')
    router.push('/login')
  }
}
</script>

<style scoped lang="less">
.app-container {
  height: 100vh;
  overflow: hidden;
}

.layout-container {
  height: 100%;
  flex-direction: column;
}

.content-container {
  flex: 1;
  overflow: hidden;
}

.head {
  background-color: #202d3c;
  display: flex;
  align-items: center;
  flex-shrink: 0;
  justify-content: space-between;

  .logo {
    width: 35px;
  }

  span {
    margin-left: 10px;
    font-size: 20px;
    color: white;
  }

  .user-menu {
    margin-right: 20px;
    color: white;
    cursor: pointer;

    .user-icon {
      cursor: pointer;
    }
  }
}

.aside {
  width: 200px;
  overflow: hidden;
}

.menu {
  height: 100%;
  overflow-y: auto;
  width: 200px;
}

.main-content {
  overflow-y: auto;
  padding: 0;
  margin: 0;
}

:deep(.el-sub-menu .el-menu-item) {
  background-color: #202d3c !important;
}

.login-layout {
  height: 100vh;
}
</style>
