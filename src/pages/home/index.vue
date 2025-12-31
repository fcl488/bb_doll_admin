<template>
  <div class="container">
    <el-container class="main">
      <el-header>
        <div class="header">
          <div class="logo">
            <h1 style="cursor: pointer" @click="toDashboardPage">安护达</h1>
          </div>
          <div class="right">
            <el-dropdown>
              <span class="el-dropdown-link">
                <img :src="avatar" alt="" />
                <i class="el-icon-arrow-down el-icon--right"></i>
              </span>
              <el-dropdown-menu slot="dropdown">
                <el-dropdown-item @click.native="toDashboardPage">首页</el-dropdown-item>
                <!-- <el-dropdown-item>个人信息</el-dropdown-item> -->
                <el-dropdown-item @click.native="logout">退出</el-dropdown-item>
              </el-dropdown-menu>
            </el-dropdown>
          </div>
        </div>
      </el-header>
      <el-container>
        <el-aside width="200px">
          <el-menu background-color="#393d49" text-color="#fff" active-text-color="#409eff" unique-opened router :default-active="activeMenuItem">
            <el-submenu v-for="item in menuList" :key="item.id" :index="item.id">
              <template slot="title">
                <i :class="item.icon"></i>
                <span>{{ item.menuName }}</span>
              </template>
              <el-menu-item v-for="child in item.children" :key="child.id" :index="child.path" @click="saveActiveMenu(child.path)">
                <i :class="child.icon"></i>
                <span slot="title">{{ child.menuName }}</span>
              </el-menu-item>
            </el-submenu>
          </el-menu>
        </el-aside>
        <el-main class="main-area">
          <router-view></router-view>
        </el-main>
      </el-container>
    </el-container>
  </div>
</template>

<script>
import { removeToken } from '@/utils/token'
import adminApi from '@/api/admin'
import baseUrl from '@/config/baseImageUrl'
export default {
  data() {
    return {
      avatar: '',
      activeMenuItem: '',
      baseUrl: baseUrl.BASE_IMG_URL,
      menuList: [
        {
          id: '1',
          menuName: '分类管理',
          icon: 'el-icon-s-finance',
          children: [
            {
              id: '1-1',
              menuName: '分类列表',
              icon: 'el-icon-s-grid',
              path: '/categoryList',
            },
            {
              id: '1-2',
              menuName: '品牌列表',
              icon: 'el-icon-s-grid',
              path: '/brand',
            },
            {
              id: '1-3',
              menuName: '预约分类',
              icon: 'el-icon-s-grid',
              path: '/nursing/category',
            },
          ],
        },
        {
          id: '2',
          menuName: '用户管理',
          icon: 'el-icon-user-solid',
          children: [
            {
              id: '2-1',
              menuName: '用户列表',
              icon: 'el-icon-user',
              path: '/user',
            },
            {
              id: '2-2',
              menuName: '医护列表',
              icon: 'el-icon-user',
              path: '/nursing/medic',
            },
          ],
        },
        {
          id: '3',
          menuName: '商品管理',
          icon: 'el-icon-s-shop',
          children: [
            {
              id: '3-1',
              menuName: '商品列表',
              icon: 'el-icon-s-goods',
              path: '/product',
            },
            {
              id: '3-2',
              menuName: '添加商品',
              icon: 'el-icon-s-release',
              path: '/product/add',
            },
          ],
        },
        {
          id: '4',
          menuName: '轮播图管理',
          icon: 'el-icon-menu',
          children: [
            {
              id: '4-1',
              menuName: '轮播图列表',
              icon: 'el-icon-picture',
              path: '/carousel',
            },
          ],
        },
        {
          id: '5',
          menuName: '订单管理',
          icon: 'el-icon-tickets',
          children: [
            {
              id: '5-1',
              menuName: '订单列表',
              icon: 'el-icon-document',
              path: '/order',
            },
            {
              id: '5-2',
              menuName: '售后订单',
              icon: 'el-icon-document',
              path: '/issueOrder',
            },
          ],
        },
        {
          id: '6',
          menuName: '评论管理',
          icon: 'el-icon-tickets',
          children: [
            {
              id: '6-1',
              menuName: '商品列表',
              icon: 'el-icon-document',
              path: '/comment',
            },
            {
              id: '6-2',
              menuName: '项目列表',
              icon: 'el-icon-document',
              path: '/nursing/comment',
            },
          ],
        },
        {
          id: '7',
          menuName: '预约管理',
          icon: 'el-icon-tickets',
          children: [
            {
              id: '7-1',
              menuName: '预约项目',
              icon: 'el-icon-document',
              path: '/nursing/project/list',
            },
            {
              id: '7-2',
              menuName: '预约订单',
              icon: 'el-icon-document',
              path: '/nursing/order/list',
            },
          ],
        },
      ],
    }
  },
  methods: {
    getUserInfo() {
      adminApi.getInfo().then(res => {
        this.avatar = this.baseUrl + res.data.avatar
      })
    },
    saveActiveMenu(path) {
      console.log(path)
      this.activeMenuItem = path
    },
    toDashboardPage() {
      if (this.$route.path === '/dashboard') return
      this.$router.push('/dashboard')
    },
    logout() {
      console.log('sssss')
      removeToken()
      this.$router.push('/login')
    },
  },
  created() {
    this.getUserInfo()
  },
}
</script>

<style lang="less" scoped>
.container {
  // height: 100%;

  .main {
    height: 100%;

    .el-header {
      background-color: #23262e;
    }

    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0 30px;
      height: 100%;

      .right {
        .el-dropdown-link {
          cursor: pointer;
          color: #fff;
        }

        img {
          width: 50px;
          height: 40px;
          border-radius: 25px;
        }
      }

      .logo {
        h1 {
          color: #fff;
        }
      }
    }
  }
}

.el-aside {
  background-color: #393d49;

  .el-menu {
    border-right: none;
  }
}

.el-main{
  height: calc(100vh - 60px);
  overflow: auto;
}

.main-area {
  background-color: rgb(233, 233, 233);

}
</style>
