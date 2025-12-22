<template>
  <div class="container">
    <div class="category-list-area">
      <el-card>
        <div class="search-area">
          <div class="left">
            <el-form :inline="true" :model="queryForm" class="demo-form-inline">
              <el-form-item label="用户账号">
                <el-input v-model="queryForm.account" placeholder="用户账号"></el-input>
              </el-form-item>
              <el-form-item>
                <el-button type="primary" @click="getUserList">查询</el-button>
                <el-button type="primary" @click="resetQuery">重置</el-button>
              </el-form-item>
            </el-form>
          </div>
          <div class="right">
            <!-- <el-button type="primary" @click="showAddDialog">添加</el-button> -->
          </div>
        </div>
        <div class="data-table">
          <el-table :data="userList" border stripe style="width: 100%">
            <el-table-column label="编号" type="index" width="200"> </el-table-column>
            <el-table-column prop="login_name" label="账号"> </el-table-column>
            <el-table-column prop="nickname" label="昵称"> </el-table-column>
            <el-table-column prop="email" label="邮箱"> </el-table-column>
            <el-table-column prop="phone" label="手机"> </el-table-column>
            <el-table-column label="操作">
              <template slot-scope="scope">
                <el-button type="primary" icon="el-icon-edit" @click="showEditDialog(scope.row)"></el-button>
                <el-tooltip class="item" effect="dark" content="解锁账号" placement="top">
                  <el-button type="warning" icon="el-icon-unlock" @click="unlockAccount(scope.row.id)"></el-button>
                </el-tooltip>
                <el-tooltip class="item" effect="dark" content="重置密码" placement="top">
                  <el-button type="warning" icon="el-icon-setting" @click="resetPassword(scope.row.id)"></el-button>
                </el-tooltip>
              </template>
            </el-table-column>
          </el-table>
        </div>
        <div class="page-area">
          <el-pagination
            @size-change="handleSizeChange"
            @current-change="handleCurrentChange"
            :current-page="queryForm.page"
            :page-sizes="[10, 20, 30, 40]"
            :page-size="queryForm.limit"
            layout="total, sizes, prev, pager, next, jumper"
            :total="total"
          >
          </el-pagination>
        </div>
      </el-card>
    </div>

    <el-dialog :title="title" :visible.sync="dialogVisible" width="30%" @close="initForm">
      <el-form :model="dataFrom" ref="ruleForm" label-width="100px" disabled>
        <el-form-item label="账号名称" prop="loginName">
          <el-input v-model="dataFrom.login_name"></el-input>
        </el-form-item>
        <el-form-item label="昵称" prop="nickname">
          <el-input v-model="dataFrom.nickname"></el-input>
        </el-form-item>
        <el-form-item label="手机" prop="phone">
          <el-input v-model="dataFrom.phone"></el-input>
        </el-form-item>
        <el-form-item label="邮箱" prop="email">
          <el-input v-model="dataFrom.email"></el-input>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">确 定</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import userApi from '@/api/user'
export default {
  data() {
    return {
      queryForm: {
        account: '',
        limit: 10,
        page: 1,
      },
      userList: [],
      total: 0,
      dialogVisible: false,
      dataFrom: {
        loginName: '',
        nickname: '',
        phone: '',
        email: '',
        avatar: '',
      },
      title: '用户信息',
    }
  },
  created() {
    this.getUserList()
  },
  methods: {
    getUserList() {
      userApi.query(this.queryForm).then((res) => {
        console.log(res.data)
        this.userList = res.data.records
        this.total = res.data.total
      })
    },
    getUserDetail(id) {
      const o = { id: id }
      userApi.info(o).then((res) => {
        this.dataFrom = { ...res.data }
      })
    },
    showEditDialog(row) {
      this.dialogVisible = true
      this.getUserDetail(row.id)
    },
    unlockAccount(id) {
      this.$confirm('是否确认解锁该账号?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          const o = { id: id }
          userApi.unlock(o).then((res) => {
            this.$message.success('解锁成功')
            this.getUserList()
          })
        })
        .catch(() => {})
    },
    resetPassword(id) {
      this.$confirm('是否确认重置该账号密码?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          const o = { id: id }
          userApi.resetPassword(o).then((res) => {
            this.$message.success('重置成功')
            this.getUserList()
          })
        })
        .catch(() => {})
    },
    handleSizeChange(val) {
      this.queryForm.limit = val
      this.getUserList()
    },
    handleCurrentChange(val) {
      this.queryForm.page = val
      this.getUserList()
    },
    resetQuery() {
      this.queryForm = {
        account: '',
        limit: 10,
        page: 1,
      }
      this.getUserList()
    },
    initForm() {
      this.dataFrom = {
        loginName: '',
        nickname: '',
        phone: '',
        email: '',
        avatar: '',
      }
    },
  },
}
</script>

<style lang="less" scoped>
.container {
  .category-list-area {
    .search-area {
      display: flex;
      justify-content: space-between;
    }
    .data-table {
      margin-top: 20px;
    }
    .page-area {
      margin-top: 20px;
      margin-bottom: 10px;
      float: right;
    }
  }
  .dialog-footer {
    display: flex;
    justify-content: center;
  }
}
</style>
