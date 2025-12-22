<template>
  <div class="container">
    <div class="banner">
      <el-form ref="form" :model="searchForm" label-width="80px">
        <el-form-item label="订单编号">
          <el-input v-model="searchForm.orderSn"></el-input>
        </el-form-item>
        <el-form-item label="反馈状态">
          <el-select v-model="searchForm.status" placeholder="请选择">
            <el-option v-for="item in statusOptions" :key="item.value" :label="item.label" :value="item.value"> </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="时间范围">
          <el-date-picker
            v-model="value1"
            type="daterange"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            value-format="yyyy-MM-dd"
          >
          </el-date-picker>
        </el-form-item>
      </el-form>
      <div class="btn-group">
        <el-button type="primary" @click="getOrderList">搜索</el-button>
        <el-button @click="reset">重置</el-button>
      </div>
    </div>
    <div class="data-area">
      <el-card>
        <el-table :data="orderList" border style="width: 100%">
          <el-table-column type="index" label="编号" width="50"> </el-table-column>
          <el-table-column prop="order_sn" label="订单编号" width="200"> </el-table-column>
          <el-table-column prop="face_back" label="反馈说明"> </el-table-column>
          <el-table-column prop="phone" label="联系人电话" width="200"> </el-table-column>
          <el-table-column label="反馈状态" width="200">
            <template slot-scope="scope">
              <span v-if="scope.row.status === 0">待处理</span>
              <span v-if="scope.row.status === 1">已完成</span>
              <span v-if="scope.row.status === 2">取消处理</span>
              <span v-if="scope.row.status === 3">拒绝处理</span>
            </template>
          </el-table-column>
          <el-table-column prop="create_time" label="反馈时间" width="300"> </el-table-column>
          <el-table-column label="操作">
            <template slot-scope="scope">
              <el-button type="primary" @click="toDetailPage(scope.row.id)">查看详情</el-button>
            </template>
          </el-table-column>
        </el-table>
      </el-card>
    </div>
    <div class="page-area">
      <el-pagination
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
        :current-page="searchForm.page"
        :page-sizes="[10, 20, 30, 40]"
        :page-size="searchForm.limit"
        layout="total, sizes, prev, pager, next, jumper"
        :total="total"
      >
      </el-pagination>
    </div>
  </div>
</template>

<script>
import orderApi from '@/api/order'
import issueOrderApi from '@/api/issueOrder'
export default {
  data() {
    return {
      searchForm: {
        page: 1,
        limit: 10,
        orderSn: '',
        status: null,
        beginTime: '',
        endtime: '',
      },
      statusOptions: [
        { label: '全部', value: null },
        { label: '待处理', value: 0 },
        { label: '已完成', value: 1 },
        { label: '取消处理', value: 2 },
        { label: '拒绝处理', value: 3 },
      ],
      orderList: [],
      total: 0,
      value1: [],
    }
  },
  created() {
    this.getOrderList()
  },
  methods: {
    getOrderList() {
      if (this.value1.length === 2) {
        this.searchForm.beginTime = this.value1[0]
        this.searchForm.endTime = this.value1[1]
      }
      issueOrderApi.query(this.searchForm).then((res) => {
        this.orderList = res.data.list
        this.total = res.data.total
      })
    },
    reset() {
      this.searchForm = {
        page: 1,
        limit: 10,
        orderSn: '',
        status: null,
        beginTime: '',
        endtime: '',
      }
      this.value1 = []
      this.getOrderList()
    },
    toDetailPage(id) {
      this.$router.push({
        path: 'issueOrder/detail',
        query: {
          id: id,
        },
      })
    },
    handleSizeChange(val) {
      this.searchForm.limit = val
      this.getOrderList()
    },
    handleCurrentChange(val) {
      this.searchForm.page = val
      this.getOrderList()
    },
    closeOrder(id) {
      this.$confirm('确定退款该订单吗?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          let obj = { id: id }
          orderApi.closeOrder(obj).then((res) => {
            this.$message.success(res.message)
            this.getOrderList()
          })
        })
        .catch(() => {})
    },
    cancelOrder(id) {
      this.$confirm('确定取消该订单吗?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          let obj = { id: id }
          orderApi.cancel(obj).then((res) => {
            this.$message.success(res.message)
            this.getOrderList()
          })
        })
        .catch(() => {})
    },
  },
}
</script>

<style lang="less" scoped>
.container {
  .banner {
    padding: 20px;
    margin-bottom: 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    background-color: #fff;
    .el-form {
      display: flex;
      justify-content: space-around;
      .el-form-item {
        margin-right: 20px;
        margin-bottom: 0px;
      }
    }
  }
  .page-area {
    margin-top: 20px;
    display: flex;
    justify-content: flex-end;
  }
}
</style>
