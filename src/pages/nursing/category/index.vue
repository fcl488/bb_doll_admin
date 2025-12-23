<template>
  <div class="container">
    <div class="category-list-area">
      <el-card :body-style="{ paddingBottom: '0px' }" style="margin-bottom: 20px;">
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
      </el-card>
      <el-card>
        <div class="data-table">
          <el-table :data="categoryList" border stripe style="width: 100%">
            <el-table-column label="编号" type="index" width="200"> </el-table-column>
            <el-table-column prop="name" label="分类名"> </el-table-column>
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
            :total="total">
          </el-pagination>
        </div>
      </el-card>
    </div>

    <el-dialog :title="title" :visible.sync="dialogVisible" width="30%" @close="initForm">
      <el-form :model="dataFrom" :rules="rules" ref="ruleForm" label-width="100px">
        <el-form-item label="分类名称" prop="name">
          <el-input v-model="dataFrom.name"></el-input>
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
import categoryApi from '@/api/nursing/category'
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
        name: '',
      },
      rules: {
        name: [{ required: true, message: '请输入分类名称', trigger: 'blur' }],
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
      categoryApi.queryCategory(this.queryForm).then(res => {
        this.categoryList = res.data.list
        this.total = res.data.total
      })
    },
    addCategory() {
      categoryApi.createCategory(this.dataFrom).then(res => {
        this.$message.success('添加成功')
        this.dialogVisible = !this.dialogVisible
        this.getCategoryList()
      })
    },
    updateCategory() {
      categoryApi.updateCategory(this.dataFrom).then(res => {
        this.$message.success('更新成功')
        this.dialogVisible = !this.dialogVisible
        this.getCategoryList()
      })
    },
    showAddDialog() {
      this.title = '添加'
      this.dataFrom = {
        name: '',
      }
      this.dialogVisible = !this.dialogVisible
      this.addOrUpdateFlag = true
    },
    showEditDialog(cagtegoryItem) {
      this.title = '修改'
      this.dialogVisible = !this.dialogVisible
      this.dataFrom = {
        id: cagtegoryItem.id,
        name: cagtegoryItem.name,
      }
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
          categoryApi.removeCategory(o).then(res => {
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
        name: '',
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
