<template>
  <div>
    <el-container>
      <el-header class="head">
        <img class="logo" src="./assets/logo.svg" alt="" />
        <span>后台管理系统</span>
      </el-header>
      <el-container>
        <el-aside class="aside">
          <el-menu background-color="#314155" text-color="#fff" active-text-color="#409eff" default-active="1"
            class="menu">
            <el-menu-item index="1">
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
              <el-menu-item index="2-1"><el-icon>
                  <Memo />
                </el-icon>商品列表</el-menu-item>
              <el-menu-item index="2-2"><el-icon>
                  <Sell />
                </el-icon>添加商品</el-menu-item>
              <el-menu-item index="2-3"><el-icon>
                  <Files />
                </el-icon>商品分类</el-menu-item>
              <el-menu-item index="2-4"><el-icon>
                  <Reading />
                </el-icon>商品类型</el-menu-item>
              <el-menu-item index="2-5"><el-icon>
                  <PriceTag />
                </el-icon>品牌管理</el-menu-item>
            </el-sub-menu>
            <el-sub-menu index="3">
              <template #title><el-icon>
                  <List />
                </el-icon>订单</template>
              <el-menu-item index="3-1"><el-icon>
                  <Memo />
                </el-icon>订单列表</el-menu-item>
              <el-menu-item index="3-2"><el-icon>
                  <Setting />
                </el-icon>订单设置</el-menu-item>
              <el-menu-item index="3-3"><el-icon>
                  <SoldOut />
                </el-icon>退货申请处理</el-menu-item>
              <el-menu-item index="3-4"><el-icon>
                  <TakeawayBox />
                </el-icon>退货原因设置</el-menu-item>
            </el-sub-menu>
            <el-menu-item index="3"><el-icon>
                <Flag />
              </el-icon>营销</el-menu-item>
            <el-menu-item index="4"><el-icon>
                <BellFilled />
              </el-icon>权限</el-menu-item>
          </el-menu>
        </el-aside>
        <el-main style="margin: 0; padding: 0">
          <RouterView />
        </el-main>
      </el-container>
    </el-container>
  </div>
</template>

<script setup lang="ts"></script>

<style scoped lang="less">
.head {
  background-color: #202d3c;
  display: flex;
  align-items: center;

  .logo {
    width: 35px;
  }

  span {
    margin-left: 10px;
    font-size: 20px;
    color: white;
  }
}

.aside {
  width: 200px;
}

.menu {
  height: calc(100vh - 60px);
  overflow-y: auto;
  width: 200px;
}

:deep(.el-sub-menu .el-menu-item) {
  background-color: #202d3c !important;
}
</style>
