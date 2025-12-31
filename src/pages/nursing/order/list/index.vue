<template>
  <div class="container">
    <div class="banner">
      <el-form ref="form" :model="searchForm" label-width="80px">
        <el-form-item label="预约编号">
          <el-input v-model="searchForm.orderSn"></el-input>
        </el-form-item>
        <el-form-item label="预约状态">
          <el-select v-model="searchForm.orderStatus" placeholder="请选择">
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
    <div class="nav-area">
      <!-- <el-button type="primary" @click="downloadExcel">下载订单</el-button> -->
    </div>
    <div class="data-area">
      <el-card>
        <el-table :data="orderList" border style="width: 100%">
          <el-table-column type="index" label="编号" width="50"> </el-table-column>
          <el-table-column prop="order_sn" label="预约编号" width="200"> </el-table-column>
          <el-table-column prop="total_amount" label="预约总价" width="150"> </el-table-column>
          <el-table-column prop="user_login_name" label="预约账号" width="150"> </el-table-column>
          <!-- <el-table-column prop="phone" label="联系人电话" width="200"> </el-table-column> -->
          <el-table-column label="订单状态" width="150">
            <template slot-scope="scope">
              <span v-if="scope.row.status === 0">待付款</span>
              <span v-if="scope.row.status === 1">预约中</span>
              <span v-if="scope.row.status === 2">医护已出发</span>
              <span v-if="scope.row.status === 3">服务中</span>
              <span v-if="scope.row.status === 4">已完成</span>
              <span v-if="scope.row.status === 5">取消预约</span>
              <span v-if="scope.row.status === 6">已关闭</span>
            </template>
          </el-table-column>
          <el-table-column prop="booking_time" label="预约时间" width="200"> </el-table-column>
          <el-table-column prop="service_time" label="服务时间" width="200"> </el-table-column>
          <el-table-column prop="create_time" label="下单时间" width="200"> </el-table-column>
          <el-table-column label="操作">
            <template slot-scope="scope">
              <el-button type="primary" @click="toDetailPage(scope.row.id)">查看详情</el-button>
              <el-button
                  type="danger"
                  v-if="scope.row.status === 1"
                  @click="departMedic(scope.row.id)"
                  >医护出发</el-button
                >
              <el-button type="warning" v-if="scope.row.status === 0" @click="cancelOrder(scope.row.id)">取消预约</el-button>
               <el-button type="primary" v-if="scope.row.status === 2" @click="startService(scope.row.id)">开始服务</el-button>
              <el-button type="primary" v-if="scope.row.status === 3" @click="finishService(scope.row.id)">完成服务</el-button>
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
import nursingOrderApi from '@/api/nursing/order'
export default {
  data() {
    return {
      searchForm: {
        page: 1,
        limit: 10,
        orderSn: '',
        orderStatus: null,
        startTime: '',
        endTime: '',
      },
      statusOptions: [
        { label: '全部', value: null },
        { label: '待付款', value: 0 },
        { label: '预约中', value: 1 },
        { label: '医护已出发', value: 2 },
        { label: '服务中', value: 3 },
        { label: '已完成', value: 4 },
        { label: '取消预约', value: 5 },
        { label: '已关闭', value: 6 },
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
        this.searchForm.startTime = this.value1[0]
        this.searchForm.endTime = this.value1[1]
      }
      nursingOrderApi.query(this.searchForm).then((res) => {
        this.orderList = res.data.list
        this.total = res.data.total
      })
    },
    reset() {
      this.searchForm = {
        page: 1,
        limit: 10,
        orderId: '',
        orderStatus: null,
        startTime: '',
        endTime: '',
      }
      this.value1 = []
      this.getOrderList()
    },
    toDetailPage(id) {
      this.$router.push({
        path: '/nursing/order/info',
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
    departMedic(id) {
      this.$confirm('确定医护已经出发了吗?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          let obj = { order_id: id }
          nursingOrderApi.departMedic(obj).then((res) => {
            this.$message.success(res.message)
            this.getOrderList()
          })
        })
        .catch(() => {})
    },
    cancelOrder(id) {
      this.$confirm('确定取消该预约吗?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          let obj = { orderId: id }
          nursingOrderApi.cancel(obj).then((res) => {
            this.$message.success(res.message)
            this.getOrderList()
          })
        })
        .catch(() => {})
    },
    finishService(id) {
      this.$confirm('确定服务完成吗?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          let obj = { id: id }
          nursingOrderApi.finish(obj).then((res) => {
            this.$message.success(res.message)
            this.getOrderList()
          })
        })
        .catch(() => {})
    },
    startService(id) {
      this.$confirm('确定服务开始吗?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          let obj = { id: id }
          nursingOrderApi.startService(obj).then((res) => {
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
  .nav-area {
    margin-bottom: 20px;
  }
  .page-area {
    margin-top: 20px;
    display: flex;
    justify-content: flex-end;
  }
}
</style>
