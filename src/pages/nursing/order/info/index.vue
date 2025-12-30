<template>
  <div class="container">
    <el-page-header @back="goBack" content="详情页面"> </el-page-header>
    <el-card shadow="never">
      <div class="option-area">
        <span>当前订单状态：{{ orderInfo.order_status_str }}</span>
        <div class="option-btn-area">
          <!-- <el-button size="mini">备注订单</el-button> -->
        </div>
      </div>
      <el-descriptions title="基本信息" direction="vertical" :column="4" border>
        <el-descriptions-item label="预约编号">{{ orderInfo.order_sn }}</el-descriptions-item>
        <el-descriptions-item label="下单时间">{{ orderInfo.create_time }}</el-descriptions-item>
        <el-descriptions-item label="下单时间">{{ orderInfo.create_time }}</el-descriptions-item>
        <el-descriptions-item label="预约时间">{{ orderInfo.booking_time }}</el-descriptions-item>
        <el-descriptions-item label="支付时间">{{ orderInfo.payment_time }}</el-descriptions-item>
        <el-descriptions-item label="医护到达时间">{{ orderInfo.receive_time }}</el-descriptions-item>
        <el-descriptions-item label="预约联系人">{{ orderInfo.receiver_name }}</el-descriptions-item>
        <el-descriptions-item label="预约联系人手机号">{{ orderInfo.receiver_phone }}</el-descriptions-item>
        <el-descriptions-item label="预约地址">
          <div>
            <span>{{ orderInfo.receiver_province }}</span>
            <span>{{ orderInfo.receiver_city }}</span>
            <span>{{ orderInfo.receiver_county }}</span>
            <span>{{ orderInfo.receiver_detail_address }}</span>
          </div>
        </el-descriptions-item>
      </el-descriptions>
      <el-descriptions style="margin-top: 20px" title="就诊信息" direction="vertical" :column="3" border>
        <el-descriptions-item label="就诊人">{{ orderInfo.patient_name }}</el-descriptions-item>
        <el-descriptions-item label="就诊人联系方式">{{ orderInfo.patient_phone }}</el-descriptions-item>
        <el-descriptions-item label="就诊人性别">{{ orderInfo.patient_gender }}</el-descriptions-item>
        <el-descriptions-item label="预约服务时间"
          >{{ orderInfo.service_time }} &nbsp;&nbsp;
          <el-button v-if="orderInfo.order_status === 1" type="primary" size="mini" @click="showServiceTimeDilog">设置服务时间</el-button></el-descriptions-item
        >
        <el-descriptions-item label="医护姓名">{{ orderInfo.medic ? orderInfo.medic.name : '未分配' }}</el-descriptions-item>
        <el-descriptions-item label="医护联系方式">{{ orderInfo.medic ? orderInfo.medic.phone : '未分配' }}</el-descriptions-item>
        <el-descriptions-item label="医院证明">
          <el-image
            style="width: 100px; height: 100px; margin-right: 8px"
            v-for="item in orderInfo.diagnosis_proof"
            :key="item"
            :src="baseUrl + item"
            :preview-src-list="[baseUrl + item]"
            fit="contain"></el-image>
        </el-descriptions-item>
        <el-descriptions-item label="额外说明">
          {{ orderInfo.situation_description }}
        </el-descriptions-item>
      </el-descriptions>
      <div class="product-area" v-if="orderInfo.order_item_list">
        <el-table :data="orderInfo.order_item_list" border style="width: 100%">
          <el-table-column label="项目图片" width="180">
            <template slot-scope="scope">
              <el-image style="width: 100px; height: 100px" :src="baseUrl + scope.row.project_pic" fit="fit"></el-image>
            </template>
          </el-table-column>
          <el-table-column prop="project_name" label="项目名称" width="180"> </el-table-column>
          <el-table-column prop="project_price" label="项目单价"> </el-table-column>
        </el-table>
        <div class="total-price">
          <span style="margin-right: 8px">合计：{{ orderInfo.total_price }}</span>
        </div>
      </div>
    </el-card>
    <div class="operation-area">
      <el-button type="warning" v-if="orderInfo.order_status === 0" @click="cancelBooking">取消预约</el-button>
      <el-button type="primary" v-if="orderInfo.order_status === 1" @click="showMedicDialog">分配医护</el-button>
      <el-button type="primary" v-if="orderInfo.order_status === 1" @click="medicDepart">医护出发</el-button>
      <el-button type="primary" v-if="orderInfo.order_status === 2" @click="startService">服务开始</el-button>
      <el-button type="primary" v-if="orderInfo.order_status === 3" @click="finishService">服务完成</el-button>
    </div>

    <el-dialog title="分配医护" :visible.sync="dialogTableVisible">
      <el-form :inline="true" :model="formInline">
        <el-form-item label="医护工号">
          <el-input v-model="formInline.id" placeholder="医护工号"></el-input>
        </el-form-item>
        <el-form-item label="医护姓名">
          <el-input v-model="formInline.name" placeholder="医护姓名"></el-input>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="queryMedic">查询</el-button>
        </el-form-item>
      </el-form>
      <el-table :data="medicList" v-loading="loading">
        <el-table-column property="id" label="医护工号"></el-table-column>
        <el-table-column property="nickname" label="医护姓名" width="150"></el-table-column>
        <el-table-column property="phone" label="手机号" width="200"></el-table-column>
        <el-table-column>
          <template slot-scope="scope">
            <el-button type="primary" @click="assignMedic(scope.row)">选择医护</el-button>
          </template>
        </el-table-column>
      </el-table>
      <el-pagination
        style="margin-top: 20px"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
        :current-page="formInline.page"
        :page-sizes="[10, 20, 30, 40]"
        :page-size="formInline.limit"
        layout="total, sizes, prev, pager, next, jumper"
        :total="total">
      </el-pagination>
    </el-dialog>
    <el-dialog title="设置服务时间" :visible.sync="dialogTimeVisible">
      <el-form :inline="true" :model="formTimeInline">
        <el-form-item label="服务时间">
          <el-date-picker v-model="formTimeInline.service_time" type="date" value-format="yyyy-MM-dd" placeholder="选择服务时间"> </el-date-picker>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="setServiceTime">设置</el-button>
        </el-form-item>
      </el-form>
    </el-dialog>
  </div>
</template>

<script>
import nursingOrderApi from '@/api/nursing/order'
import nursingMedicApi from '@/api/nursing/medic'
import baseUrl from '@/config/baseImageUrl'
export default {
  data() {
    return {
      id: this.$route.query.id,
      orderInfo: {},
      baseUrl: baseUrl.BASE_IMG_URL,
      dialogTableVisible: false,
      medicList: [],
      formInline: {
        id: null,
        name: '',
        page: 1,
        limit: 10,
      },
      total: 0,
      loading: false,
      dialogTimeVisible: false,
      formTimeInline: {
        id: 0,
        service_time: '',
      },
    }
  },
  created() {
    this.getOrderDetail()
  },
  methods: {
    getOrderDetail() {
      let o = { id: this.id }
      nursingOrderApi.info(o).then(res => {
        this.orderInfo = res.data
      })
    },
    goBack() {
      this.$router.go(-1)
    },
    cancelBooking() {
      this.$confirm('确定取消该预约吗?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          let obj = { orderId: this.id }
          nursingOrderApi.cancel(obj).then(res => {
            this.$message.success(res.message)
            this.getOrderDetail()
          })
        })
        .catch(() => {})
    },
    showMedicDialog() {
      if (this.orderInfo.service_time === '-') {
        this.$message.error('请先确认服务时间')
        return
      }
      this.dialogTableVisible = true
      this.loading = true
      this.queryMedic()
    },
    queryMedic() {
      nursingMedicApi
        .allqueryMedic(this.formInline)
        .then(res => {
          this.medicList = res.data.list
          this.total = res.data.total
        })
        .finally(() => {
          this.loading = false
        })
    },
    handleSizeChange(val) {
      this.formInline.limit = val
      this.queryMedic()
    },
    handleCurrentChange(val) {
      this.formInline.page = val
      this.queryMedic()
    },
    assignMedic(medic) {
      let o = {
        order_id: this.id,
        medic_id: medic.id,
      }
      if (this.orderInfo.service_time === '-') {
        this.$message.error('请先确认服务时间')
        return
      }
      nursingOrderApi.alltoMedic(o).then(res => {
        this.$message.success(res.message)
        this.dialogTableVisible = false
        this.getOrderDetail()
      })
    },
    medicDepart() {
      let id = this.orderInfo.order_id
      this.$confirm('确定医护已出发?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          let o = { order_id: id }
          nursingOrderApi.departMedic(o).then(res => {
            this.$message.success(res.message)
            this.getOrderDetail()
          })
        })
        .catch(() => {})
    },
    startService() {
      let id = this.orderInfo.order_id
      this.$confirm('确定服务开始?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          let o = { id: id }
          nursingOrderApi.startService(o).then(res => {
            this.$message.success(res.message)
            this.getOrderDetail()
          })
        })
        .catch(() => {})
    },
    finishService() {
      let id = this.orderInfo.order_id
      this.$confirm('确定服务完成?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          let o = { id: id }
          nursingOrderApi.finish(o).then(res => {
            this.$message.success(res.message)
            this.getOrderDetail()
          })
        })
        .catch(() => {})
    },
    showServiceTimeDilog() {
      this.dialogTimeVisible = true
    },
    setServiceTime() {
      this.formTimeInline.id = this.id
      nursingOrderApi.setServiceTime(this.formTimeInline).then(res => {
        this.$message.success(res.message)
        this.getOrderDetail()
        this.dialogTimeVisible = false
      })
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
