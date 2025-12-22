<template>
  <div class="container">
    <div class="category-list-area">
      <el-card>
        <div class="search-area">
          <div class="left">
            <el-form :inline="true" :model="queryForm" class="demo-form-inline">
              <el-form-item label="分类名称">
                <el-input v-model="queryForm.categoryName" placeholder="分类名称"></el-input>
              </el-form-item>
              <el-form-item>
                <el-button type="primary" @click="getCategoryList">查询</el-button>
                <el-button type="primary" @click="resetQuery">重置</el-button>
              </el-form-item>
            </el-form>
          </div>
          <div class="right">
            <el-button type="primary" @click="showAddDialog">添加</el-button>
          </div>
        </div>
        <div class="data-table">
          <el-table :data="categoryList" border stripe style="width: 100%">
            <el-table-column label="编号" type="index" width="200"> </el-table-column>
            <el-table-column prop="category_name" label="分类名"> </el-table-column>
            <el-table-column prop="sort_order" label="分类排序"> </el-table-column>
            <el-table-column label="操作">
              <template slot-scope="scope">
                <el-button type="primary" icon="el-icon-edit" @click="showEditDialog(scope.row)"></el-button>
                <el-button type="danger" icon="el-icon-delete" @click="removeCategoryOne(scope.row.id)"></el-button>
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
      <el-form :model="dataFrom" :rules="rules" ref="ruleForm" label-width="100px">
        <el-form-item label="分类名称" prop="categoryName">
          <el-input v-model="dataFrom.categoryName"></el-input>
        </el-form-item>
        <el-form-item label="分类排序" prop="sortOrder">
            <el-input-number v-model="dataFrom.sortOrder" :min="1" :max="10" label="描述文字"></el-input-number>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取 消</el-button>
        <el-button type="primary" @click="subForm">确 定</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import categoryApi from '@/api/category'
export default {
  data() {
    return {
      queryForm: {
        categoryName: '',
        limit: 10,
        page: 1,
      },
      categoryList: [],
      total: 0,
      dialogVisible: false,
      dataFrom: {
        sortOrder: 1,
        categoryName: '',
      },
      rules: {
        categoryName: [{ required: true, message: '请输入分类名称', trigger: 'blur' }],
      },
      title: '添加',
      addOrUpdateFlag: true, // true add  false update
    }
  },
  created() {
    this.getCategoryList()
  },
  methods: {
    getCategoryList() {
      categoryApi.getList(this.queryForm).then((res) => {
        this.categoryList = res.data.list
        this.total = res.data.total
      })
    },
    getCategoryDetail(id) {
      categoryApi.getInfo(id).then((res) => {
        this.dataFrom.categoryName = res.data.category_name
        this.dataFrom.sortOrder = res.data.sort_order
        this.dataFrom.id = res.data.id
      })
    },
    addCategory() {
      categoryApi.create(this.dataFrom).then((res) => {
        this.$message.success('添加成功')
        this.dialogVisible = !this.dialogVisible
        this.getCategoryList()
      })
    },
    updateCategory() {
      categoryApi.update(this.dataFrom).then((res) => {
        this.$message.success('更新成功')
        this.dialogVisible = !this.dialogVisible
        this.getCategoryList()
      })
    },
    showAddDialog() {
      this.title = '添加'
      this.dialogVisible = !this.dialogVisible
      this.addOrUpdateFlag = true
    },
    showEditDialog(cagtegoryItem) {
      this.title = '修改'
      this.dialogVisible = !this.dialogVisible
      this.getCategoryDetail(cagtegoryItem.id)
      this.addOrUpdateFlag = false
    },
    removeCategoryOne(id) {
      this.$confirm('此操作将永久删除该分类, 是否继续?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          const o = { id: id }
          categoryApi.delete(o).then((res) => {
            this.$message.success('删除成功')
            this.getCategoryList()
          })
        })
        .catch(() => {})
    },
    handleSizeChange(val) {
      this.queryForm.limit = val
      this.getCategoryList()
    },
    handleCurrentChange(val) {
      this.queryForm.page = val
      this.getCategoryList()
    },
    subForm() {
      if (this.dataFrom.id) {
        this.updateCategory()
      } else {
        this.addCategory()
      }
    },
    initForm() {
      this.$refs.ruleForm.resetFields()
      this.dataFrom = {
        sortOrder: 1,
        categoryName: '',
      }
    },
    resetQuery() {
      this.queryForm = {
        categoryName: '',
        limit: 10,
        page: 1,
      }
      this.getCategoryList()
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
}
</style>
