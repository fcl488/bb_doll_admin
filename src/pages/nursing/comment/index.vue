<template>
  <div class="container">
    <div class="search-area">
      <div class="left">
        <el-form :model="queryObj" label-width="90px">
          <el-form-item label="选择时间">
            <el-date-picker
              v-model="dateRange"
              type="daterange"
              value-format="yyyy-MM-dd"
              range-separator="至"
              start-placeholder="开始日期"
              end-placeholder="结束日期"
            >
            </el-date-picker>
          </el-form-item>
        </el-form>
      </div>
      <div class="right">
        <el-button type="primary" @click="getUserList">搜索</el-button>
        <el-button @click="reset">重置</el-button>
      </div>
    </div>
    <div class="data-table">
      <el-card>
        <el-table :data="userlist" border stripe style="width: 100%">
          <el-table-column label="编号" type="index" width="200"> </el-table-column>
          <el-table-column prop="username" label="评论账号"> </el-table-column>
          <el-table-column prop="score" label="评论分数"> </el-table-column>
          <el-table-column prop="content" label="评论内容"> </el-table-column>
          <el-table-column prop="create_time" label="评论日期"> </el-table-column>
          <el-table-column label="操作">
            <template slot-scope="scope">
              <el-button type="danger" @click="removeUserOne(scope.row.id)">删除评论</el-button>
            </template>
          </el-table-column>
        </el-table>
      </el-card>
    </div>
    <div class="page-area">
      <el-pagination
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
        :current-page="queryObj.page"
        :page-sizes="[10, 20, 30, 40]"
        :page-size="queryObj.limit"
        layout="total, sizes, prev, pager, next, jumper"
        :total="total"
      >
      </el-pagination>
    </div>
  </div>
</template>

<script>
import commentApi from '@/api/nursing/comment'
export default {
  data() {
    return {
      userlist: [],
      total: 0,
      queryObj: {
        page: 1,
        limit: 10,
        beginTime: '',
        endTime: '',
      },
      dateRange: [],
    }
  },
  created() {
    this.getUserList()
  },
  methods: {
    getUserList() {
      if (this.dateRange.length > 0) {
        this.queryObj.beginTime = this.dateRange[0]
        this.queryObj.endTime = this.dateRange[1]
      }
      commentApi.query(this.queryObj).then((res) => {
        this.userlist = res.data.list
        this.total = res.data.total
      })
    },
    handleSizeChange(val) {
      this.queryObj.limit = val
      this.getUserList()
    },
    handleCurrentChange(val) {
      this.queryObj.page = val
      this.getUserList()
    },
    removeUserOne(id) {
      this.$confirm('此操作将永久删除该评论, 是否继续?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          let o = { id: id }
          commentApi.remove(o).then((res) => {
            this.$message.success(res.message)
            this.getUserList()
          })
        })
        .catch(() => {})
    },
    reset() {
      this.dateRange = []
      this.queryObj = {
        page: 1,
        limit: 10,
      }
      this.getUserList()
    },
  },
}
</script>

<style lang="less" scoped>
.container {
  .search-area {
    display: flex;
    justify-content: space-between;
    border: 1px solid #ccc;
    background-color: #fff;
    padding: 10px;
    .el-form {
      display: flex;
      .el-form-item {
        margin-left: 3px;
        margin-bottom: 0px;
      }
    }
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
</style>
