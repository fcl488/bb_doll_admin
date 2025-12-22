<template>
  <div class="container">
    <el-page-header @back="goBack" content="详情页面"> </el-page-header>
    <el-card shadow="never">
      <div class="option-area">
        <span>当前反馈状态：{{ orderInfo.status_str }}</span>
        <div class="option-btn-area">
          <!-- <el-button size="mini">备注订单</el-button> -->
        </div>
      </div>
      <el-descriptions title="基本信息" direction="vertical" :column="4" border>
        <el-descriptions-item label="订单编号">{{ orderInfo.order_sn }}</el-descriptions-item>
        <el-descriptions-item label="下单时间">{{ orderInfo.create_time }}</el-descriptions-item>
        <el-descriptions-item label="订单状态">{{ orderInfo.order_status_str }}</el-descriptions-item>
        <el-descriptions-item label="收货人">{{ orderInfo.receiver_info.name }}</el-descriptions-item>
        <el-descriptions-item label="手机号码">{{ orderInfo.receiver_info.phone }}</el-descriptions-item>
        <el-descriptions-item label="收货地址">
          <div>
            <span>{{ orderInfo.receiver_info.province }}</span>
            <span>{{ orderInfo.receiver_info.city }}</span>
            <span>{{ orderInfo.receiver_info.county }}</span>
            <span>{{ orderInfo.receiver_info.detail_address }}</span>
          </div>
        </el-descriptions-item>
      </el-descriptions>
      <div class="product-area" v-if="orderInfo.order_details">
        <el-table :data="orderInfo.order_details" border style="width: 100%">
          <el-table-column label="商品图片" width="180">
            <template slot-scope="scope">
              <el-image style="width: 100px; height: 100px" :src="baseUrl + scope.row.product_pic" fit="fit"></el-image>
            </template>
          </el-table-column>
          <el-table-column prop="product_name" label="商品名称" width="180"> </el-table-column>
          <el-table-column prop="price" label="商品单价"> </el-table-column>
          <el-table-column prop="product_count" label="商品数量"> </el-table-column>
          <el-table-column prop="sub_total" label="商品小计"> </el-table-column>
        </el-table>
        <div class="total-price">
          <span style="margin-right: 8px">合计：{{ orderInfo.total_price }}</span>
        </div>
      </div>
    </el-card>
    <div class="operation-area">
      <el-button type="primary" v-if="orderInfo.status === 0" @click="agreeOpt">同意</el-button>
      <el-button type="danger" v-if="orderInfo.status === 0" @click="rejectOpt">拒绝</el-button>
    </div>
  </div>
</template>

<script>
import baseUrl from '@/config/baseImageUrl'
import issueOrderApi from '@/api/issueOrder'
export default {
  data() {
    return {
      id: this.$route.query.id,
      orderInfo: {},
      baseUrl: baseUrl.BASE_IMG_URL,
    }
  },
  created() {
    this.getOrderDetail()
  },
  methods: {
    getOrderDetail() {
      let o = { id: this.id }
      issueOrderApi.info(o).then((res) => {
        this.orderInfo = res.data
      })
    },
    goBack() {
      this.$router.go(-1)
    },
    agreeOpt() {
      let id = this.orderInfo.id
      this.$confirm('确定同意该反馈?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          let o = { id: id }
          issueOrderApi.agree(o).then((res) => {
            this.$message.success(res.message)
            this.getOrderDetail()
          })
        })
        .catch(() => {})
    },
    rejectOpt() {
      let id = this.orderInfo.id
      this.$confirm('确定拒绝该反馈?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          let o = { id: id }
          issueOrderApi.reject(o).then((res) => {
            this.$message.success(res.message)
            this.getOrderDetail()
          })
        })
        .catch(() => {})
    },
  },
}
</script>

<style lang="less" scoped>
.container {
  width: 80%;
  margin: 20px auto;
  .el-page-header {
    margin-bottom: 20px;
  }
  .option-area {
    margin-bottom: 10px;
    display: flex;
    justify-content: space-between;
  }
  .product-area {
    margin-top: 20px;
    .total-price {
      margin-top: 10px;
      display: flex;
      justify-content: flex-end;
    }
  }
  .operation-area {
    margin-top: 10px;
    display: flex;
    justify-content: flex-end;
  }
}
</style>
