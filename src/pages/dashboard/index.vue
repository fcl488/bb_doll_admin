<template>
  <div class="container">
    <el-descriptions title="商城数据统计" :column="3" border>
      <el-descriptions-item label="订单总数量">{{ homeContent.total_order_count }}</el-descriptions-item>
      <el-descriptions-item label="总销售额">{{ homeContent.total_sales }}</el-descriptions-item>
      <el-descriptions-item label="昨日销售额">{{ homeContent.yesterday_sales }}</el-descriptions-item>
      <el-descriptions-item label="昨日订单量">{{ homeContent.yesterday_order_count }}</el-descriptions-item>
      <el-descriptions-item label="上月订单量">{{ homeContent.last_month_order_count }}</el-descriptions-item>
      <el-descriptions-item label="上月销售额">{{ homeContent.last_month_sales }}</el-descriptions-item>
      <el-descriptions-item label="当月订单量">{{ homeContent.month_order_count }}</el-descriptions-item>
      <el-descriptions-item label="当月销售额">{{ homeContent.month_sales }}</el-descriptions-item>
      <el-descriptions-item label="当日订单量">{{ homeContent.order_count }}</el-descriptions-item>
      <el-descriptions-item label="当日销售额">{{ homeContent.sales }}</el-descriptions-item>
      <el-descriptions-item label="最近7天订单量">{{ homeContent.week_order_count }}</el-descriptions-item>
      <el-descriptions-item label="最近7天销售额">{{ homeContent.week_sales }}</el-descriptions-item>
    </el-descriptions>
    <el-descriptions title="预约数据统计" :column="3" border style="margin-top: 20px;">
      <el-descriptions-item label="订单总数量">{{ bookingHomeContent.total_order_count }}</el-descriptions-item>
      <el-descriptions-item label="总销售额">{{ bookingHomeContent.total_sales }}</el-descriptions-item>
      <el-descriptions-item label="昨日销售额">{{ bookingHomeContent.yesterday_sales }}</el-descriptions-item>
      <el-descriptions-item label="昨日订单量">{{ bookingHomeContent.yesterday_order_count }}</el-descriptions-item>
      <el-descriptions-item label="上月订单量">{{ bookingHomeContent.last_month_order_count }}</el-descriptions-item>
      <el-descriptions-item label="上月销售额">{{ bookingHomeContent.last_month_sales }}</el-descriptions-item>
      <el-descriptions-item label="当月订单量">{{ bookingHomeContent.month_order_count }}</el-descriptions-item>
      <el-descriptions-item label="当月销售额">{{ bookingHomeContent.month_sales }}</el-descriptions-item>
      <el-descriptions-item label="当日订单量">{{ bookingHomeContent.order_count }}</el-descriptions-item>
      <el-descriptions-item label="当日销售额">{{ bookingHomeContent.sales }}</el-descriptions-item>
      <el-descriptions-item label="最近7天订单量">{{ bookingHomeContent.week_order_count }}</el-descriptions-item>
      <el-descriptions-item label="最近7天销售额">{{ bookingHomeContent.week_sales }}</el-descriptions-item>
    </el-descriptions>
    <div class="banner">
      <el-date-picker v-model="dateTime" value-format="yyyy-MM-dd" type="month" placeholder="选择月"> </el-date-picker>
      <el-button type="primary" @click="getData">搜索</el-button>
    </div>
    <div class="charts-area">
      <el-card>
        <div ref="orderTable" class="order-table"></div>
      </el-card>
    </div>

    <div class="banner">
      <el-date-picker v-model="bookingDateTime" type="month" value-format="yyyy-MM-dd"  placeholder="选择月"> </el-date-picker>
      <el-button type="primary" @click="getBookingData">搜索</el-button>
    </div>
    <div class="charts-area">
      <el-card>
        <div ref="bookingOrderTable" class="order-table"></div>
      </el-card>
    </div>

    <div class="charts-area">
      <el-card>
        <div class="top">
          <div ref="topArea" class="top-area"></div>
        <div ref="topBrandArea" class="top-area"></div>
        </div>
        
      </el-card>
    </div>
  </div>
</template>

<script>
import orderApi from '@/api/order'
import bookingOrderApi from '@/api/nursing/order'
import { dateFormat } from '@/utils/stringUtil'
const colors = ['#5470C6', '#91CC75', '#EE6666']
export default {
  data() {
    return {
      homeContent: {
        storeCount: 0,
        roomCont: 0,
        total_order_count: 0,
        total_sales: '0.00',
        yesterday_sales: '0.00',
        yesterday_order_count: 0,
        last_month_order_count: 0,
        last_month_sales: '0.00',
        month_order_count: 0,
        month_sales: '0.00',
        order_count: 0,
        sales: '0.00',
        week_order_count: 0,
        week_sales: '0.00',
      },
      bookingHomeContent: {
        storeCount: 0,
        roomCont: 0,
        total_order_count: 0,
        total_sales: '0.00',
        yesterday_sales: '0.00',
        yesterday_order_count: 0,
        last_month_order_count: 0,
        last_month_sales: '0.00',
        month_order_count: 0,
        month_sales: '0.00',
        order_count: 0,
        sales: '0.00',
        week_order_count: 0,
        week_sales: '0.00',
      },
      dateTime: '',
      bookingDateTime: '',
      ot: null,
      bookingOt: null,
      topOt: null,
      topBrandOt: null,
      option: {
        title: {
          text: '商品销售月度统计',
        },
        color: colors,
        tooltip: {
          trigger: 'axis',
          axisPointer: {
            type: 'cross',
          },
        },
        grid: {
          right: '20%',
        },
        toolbox: {
          feature: {
            dataView: { show: true, readOnly: false },
            restore: { show: true },
            saveAsImage: { show: true },
          },
        },
        legend: {
          data: ['订单数量', '销售额'],
        },
        xAxis: [
          {
            type: 'category',
            name: '日期',
            axisTick: {
              alignWithLabel: true,
            },
            data: ['2024-04-07', '2024-04-07', '2024-04-07', '2024-04-07', '2024-04-07'],
          },
        ],
        yAxis: [
          {
            type: 'value',
            name: '订单数量',
            position: 'left',
            alignTicks: true,
            axisLine: {
              show: true,
              lineStyle: {
                color: colors[0],
              },
            },
            axisLabel: {
              formatter: '{value}',
            },
          },
          {
            type: 'value',
            name: '销售额',
            position: 'right',
            alignTicks: true,
            offset: 80,
            axisLine: {
              show: true,
              lineStyle: {
                color: colors[1],
              },
            },
            axisLabel: {
              formatter: '{value} 元',
            },
          },
        ],
        series: [
          {
            name: '订单数量',
            type: 'bar',
            data: [2, 3, 4, 56, 7],
          },
          {
            name: '销售额',
            type: 'line',
            yAxisIndex: 1,
            data: [22, 33, 55, 667, 22],
          },
        ],
      },
       bookingOption: {
        title: {
          text: '护理预约订单月度统计',
        },
        color: colors,
        tooltip: {
          trigger: 'axis',
          axisPointer: {
            type: 'cross',
          },
        },
        grid: {
          right: '20%',
        },
        toolbox: {
          feature: {
            dataView: { show: true, readOnly: false },
            restore: { show: true },
            saveAsImage: { show: true },
          },
        },
        legend: {
          data: ['预约数量', '销售额'],
        },
        xAxis: [
          {
            type: 'category',
            name: '日期',
            axisTick: {
              alignWithLabel: true,
            },
            data: ['2024-04-07', '2024-04-07', '2024-04-07', '2024-04-07', '2024-04-07'],
          },
        ],
        yAxis: [
          {
            type: 'value',
            name: '预约数量',
            position: 'left',
            alignTicks: true,
            axisLine: {
              show: true,
              lineStyle: {
                color: colors[0],
              },
            },
            axisLabel: {
              formatter: '{value}',
            },
          },
          {
            type: 'value',
            name: '销售额',
            position: 'right',
            alignTicks: true,
            offset: 80,
            axisLine: {
              show: true,
              lineStyle: {
                color: colors[1],
              },
            },
            axisLabel: {
              formatter: '{value} 元',
            },
          },
        ],
        series: [
          {
            name: '预约数量',
            type: 'bar',
            data: [2, 3, 4, 56, 7],
          },
          {
            name: '销售额',
            type: 'line',
            yAxisIndex: 1,
            data: [22, 33, 55, 667, 22],
          },
        ],
      },
      bOption: {
        title: {
          text: '最近30天商品销售统计',
          subtext: 'TOP8',
          left: 'center',
        },
        tooltip: {
          trigger: 'item',
        },
        legend: {
          orient: 'vertical',
          left: 'left',
        },
        series: [
          {
            name: 'Access From',
            type: 'pie',
            radius: '50%',
            data: [
              { value: 1048, name: 'Search Engine' },
              { value: 735, name: 'Direct' },
              { value: 580, name: 'Email' },
              { value: 484, name: 'Union Ads' },
              { value: 300, name: 'Video Ads' },
            ],
            emphasis: {
              itemStyle: {
                shadowBlur: 10,
                shadowOffsetX: 0,
                shadowColor: 'rgba(0, 0, 0, 0.5)',
              },
            },
          },
        ],
      },
      brandOption: {
        title: {
          text: '最近30天商品系列销售统计',
          subtext: 'TOP8',
          left: 'center',
        },
        tooltip: {
          trigger: 'item',
        },
        legend: {
          orient: 'vertical',
          left: 'left',
        },
        series: [
          {
            name: 'Access From',
            type: 'pie',
            radius: '50%',
            data: [
              { value: 1048, name: 'Search Engine' },
              { value: 735, name: 'Direct' },
              { value: 580, name: 'Email' },
              { value: 484, name: 'Union Ads' },
              { value: 300, name: 'Video Ads' },
            ],
            emphasis: {
              itemStyle: {
                shadowBlur: 10,
                shadowOffsetX: 0,
                shadowColor: 'rgba(0, 0, 0, 0.5)',
              },
            },
          },
        ],
      },
    }
  },
  created() {
    this.initBaseStatistics()
    this.initBookingBaseStatistics()
    // this.initCharts()
  },
  mounted() {
    this.initCharts()
    this.initTopdata()
    this.initBrandTopData()
    this.initBookingCharts()
  },
  methods: {
    initBaseStatistics() {
      orderApi.baseStatistics().then((res) => {
        console.log(2222, res.data)
        this.homeContent = res.data
      })
    },
    initBookingBaseStatistics() {
      bookingOrderApi.baseStatistics().then((res) => {
        console.log(2222, res.data)
        this.bookingHomeContent = res.data
      })
    },
    initCharts() {
      let o = { dateTime: this.dateTime }
      orderApi.monthStatistics(o).then((res) => {
        console.log(res.data)
        this.option.xAxis[0].data = res.data.time_list
        this.option.series[0].data = res.data.order_count
        this.option.series[1].data = res.data.month_sales
        this.ot = this.$echarts.init(this.$refs.orderTable)
        this.ot.setOption(this.option)
      })
      let ot = this.$echarts.init(this.$refs.orderTable)
      console.log(ot, 22)
      ot.setOption(this.option)
    },
    initBookingCharts() {
      let o = { dateTime: this.bookingDateTime }
      bookingOrderApi.monthStatistics(o).then((res) => {
        console.log(res.data)
        this.bookingOption.xAxis[0].data = res.data.time_list
        this.bookingOption.series[0].data = res.data.order_count
        this.bookingOption.series[1].data = res.data.month_sales
        this.bookingOt = this.$echarts.init(this.$refs.bookingOrderTable)
        this.bookingOt.setOption(this.bookingOption)
      })
    },
    getData() {
      let o = { dateTime: this.dateTime }
      orderApi.monthStatistics(o).then((res) => {
        this.option.xAxis[0].data = res.data.time_list
        this.option.series[0].data = res.data.order_count
        this.option.series[1].data = res.data.month_sales
        this.ot.setOption(this.option, true)
      })
    },
    getBookingData() {
      let o = { dateTime: this.bookingDateTime }
      bookingOrderApi.monthStatistics(o).then((res) => {
        this.bookingOption.xAxis[0].data = res.data.time_list
        this.bookingOption.series[0].data = res.data.order_count
        this.bookingOption.series[1].data = res.data.month_sales
        this.bookingOt.setOption(this.bookingOption, true)
      })
    },
    initTopdata() {
      orderApi.topProduct().then(res => {
        this.bOption.series[0].data = res.data
        console.log(res.data)
        this.topOt = this.$echarts.init(this.$refs.topArea)
        this.topOt.setOption(this.bOption)
      })
    },
    initBrandTopData() {
      orderApi.topBrand().then(res => {
        this.brandOption.series[0].data = res.data
        this.topBrandOt = this.$echarts.init(this.$refs.topBrandArea)
        this.topBrandOt.setOption(this.brandOption)
      })
    }
  },
}
</script>

<style lang="less" scoped>
.container {
  .banner {
    margin-top: 20px;
    display: flex;
    .el-button {
      margin-left: 10px;
    }
  }
  .charts-area {
    margin-top: 30px;
    .order-table {
      width: 100%;
      height: 600px;
    }
    .top {
      display: flex;
      .top-area {
      width: 50%;
      height: 300px;
    }
    }
    
  }
}
</style>
