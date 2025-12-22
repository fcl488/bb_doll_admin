<template>
  <div class="container">
    <div class="header-area">
      <el-card>
        <el-form :inline="true" :model="queryForm" class="demo-form-inline">
          <el-form-item label="商品名称">
            <el-input v-model="queryForm.product_name" placeholder="商品名称"></el-input>
          </el-form-item>
          <el-form-item label="商品类型">
            <el-select v-model="queryForm.product_category_id" clearable placeholder="请选择">
              <el-option v-for="item in categoryOptions" :key="item.id" :label="item.category_name" :value="item.id"> </el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="商品品牌" prop="brandId">
            <el-select v-model="queryForm.brand_id" clearable placeholder="请选择">
              <el-option v-for="item in brandOptions" :key="item.value" :label="item.label" :value="item.value"> </el-option>
            </el-select>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="queryProductList">查询</el-button>
          </el-form-item>
        </el-form>
      </el-card>
    </div>
    <div class="banner-area">
      <el-button type="primary" @click="toAddPage">添加</el-button>
    </div>
    <div class="data-area">
      <el-card>
        <el-table :data="productList" border stripe style="width: 100%">
          <el-table-column label="编号" type="index" width="200"> </el-table-column>
          <el-table-column prop="product_name" label="商品名称"> </el-table-column>
          <el-table-column label="商品图片">
            <template slot-scope="scope">
              <img style="width: 200px; height: 200px" :src="baseUrl + scope.row.product_img" />
            </template>
          </el-table-column>
          <el-table-column prop="price" label="商品价格"> </el-table-column>
          <el-table-column prop="stock" label="商品库存"> </el-table-column>
          <el-table-column label="操作">
            <template slot-scope="scope">
              <el-button type="primary" icon="el-icon-edit" @click="toEditPage(scope.row.id)"></el-button>
              <el-button type="danger" icon="el-icon-delete" @click="removeProductOne(scope.row.id)"></el-button>
            </template>
          </el-table-column>
        </el-table>
      </el-card>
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
  </div>
</template>

<script>
import brandApi from '@/api/brand'
import categoryApi from '@/api/category'
import baseUrl from '@/config/baseImageUrl'
import productApi from '@/api/product'
export default {
  data() {
    return {
      queryForm: {
        product_name: '',
        product_category_id: null,
        brand_id: null,
        page: 1,
        limit: 10,
      },
      categoryOptions: [],
      brandOptions: [],
      productCategoryIds: [],
      productList: [],
      baseUrl: baseUrl.BASE_IMG_URL,
      total: 0,
    }
  },
  created() {
    this.initCategoryOptions()
    this.initBrandOptions()
    this.queryProductList()
  },
  methods: {
    initCategoryOptions() {
      categoryApi.queryAllForProduct().then((res) => {
        this.categoryOptions = res.data
      })
    },
    initBrandOptions() {
      brandApi.queryAllForProduct().then((res) => {
        this.brandOptions = res.data
      })
    },
    toAddPage() {
      this.$router.push('/product/add')
    },
    toEditPage(id) {
      this.$router.push({
        path: '/product/update',
        query: {
          pId: id,
        },
      })
    },
    queryProductList() {
      productApi.getList(this.queryForm).then((res) => {
        this.productList = res.data.list
        this.total = res.data.total
      })
    },
    removeProductOne(id) {
      this.$confirm('确定删除该商品信息吗?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          productApi.delete(id).then((res) => {
            this.$message.success(res.message)
            this.queryProductList()
          })
        })
        .catch(() => {})
    },
    handleSizeChange(val) {
      this.queryForm.limit = val
      this.queryProductList()
    },
    handleCurrentChange(val) {
      this.queryForm.page = val
      this.queryProductList()
    },
  },
}
</script>

<style scoped lang="less">
.container {
  .header-area {
    margin-bottom: 10px;
    .el-form-item {
      margin-bottom: 0px;
    }
  }
  .banner-area {
    margin-bottom: 10px;
  }
  .page-area {
    margin-top: 20px;
    margin-bottom: 10px;
    display: flex;
    justify-content: flex-end;
  }
}
</style>
