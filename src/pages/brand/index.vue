<template>
  <div class="container">
    <div class="header-area">
      <el-card :body-style="{ paddingBottom: '5px' }">
        <el-form :inline="true" :model="queryForm" class="demo-form-inline">
          <el-form-item label="品牌名称">
            <el-input v-model="queryForm.brandName" placeholder="品牌名称"></el-input>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="queryBand">查询</el-button>
            <el-button type="primary" @click="resetQuery">重置</el-button>
          </el-form-item>
        </el-form>
      </el-card>
    </div>
    <el-button type="primary" @click="showAddDialog">添加</el-button>
    <div class="data-area">
      <el-card>
        <el-table :data="brandList" border style="width: 100%">
          <el-table-column prop="brand_name" label="品牌名称"> </el-table-column>
          <el-table-column prop="logo" label="品牌LOGO">
            <template slot-scope="scope">
              <el-image style="width: 300px; height: 100px" :src="baseUrl + scope.row.logo" fit="fit"></el-image>
            </template>
          </el-table-column>
          <el-table-column label="操作">
            <template slot-scope="scope">
              <el-button type="primary" icon="el-icon-edit" @click="showUpdateDialog(scope.row.id)">编辑</el-button>
              <el-button type="danger" icon="el-icon-delete" @click="removeBrand(scope.row.id)">删除</el-button>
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

    <el-dialog :title="tital" :visible.sync="dialogFormVisible">
      <el-form :model="brandInfoFrom" :rules="rules" label-width="100px" ref="ruleForm">
        <el-form-item label="品牌名称" required>
          <el-input v-model="brandInfoFrom.brandName" autocomplete="off"></el-input>
        </el-form-item>
        <el-form-item label="上传LOGO">
          <el-upload
            class="avatar-uploader"
            :http-request="uploadImage"
            action="#"
            :show-file-list="false"
            :on-success="handleLogoSuccess"
            :before-upload="beforeLogoUpload"
          >
            <img v-if="imageUrl" :src="imageUrl" class="avatar" />
            <i v-else class="el-icon-plus avatar-uploader-icon"></i>
          </el-upload>
        </el-form-item>
      </el-form>
      <div slot="footer">
        <el-button @click="resetForm('ruleForm')">取 消</el-button>
        <el-button type="primary" @click="subBrandForm">确 定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import brandApi from '@/api/brand'
import fileUploadApi from '@/api/fileUpload'
import baseUrl from '@/config/baseImageUrl'
export default {
  data() {
    return {
      queryForm: {
        brandName: '',
        page: 1,
        limit: 10,
      },
      brandList: [],
      tital: '新增',
      dialogFormVisible: false,
      brandInfoFrom: {
        brandName: '',
        logo: '',
      },
      imageUrl: '',
      total: 0,
      rules: {
        brandName: [{ required: true, message: '请输入品牌名称', trigger: 'blur' }],
        firstLetter: [{ required: true, message: '请输入品牌首字母', trigger: 'blur' }],
      },
      baseUrl: baseUrl.BASE_IMG_URL,
    }
  },
  methods: {
    queryBand() {
      brandApi.query(this.queryForm).then((res) => {
        this.brandList = res.data.list
        this.total = res.data.total
      })
    },
    resetQuery() {
      this.queryForm = {
        brandName: '',
        page: 1,
        limit: 10,
      }
      this.queryBand()
    },
    resetForm(formName) {
      this.brandInfoFrom = {
        brandName: '',
        logo: '',
      }
      this.imageUrl = ''
      this.$refs[formName].resetFields()
      this.dialogFormVisible = false
    },
    handleSizeChange(val) {
      this.queryForm.limit = val
      this.queryBand()
    },
    handleCurrentChange(val) {
      this.queryForm.page = val
      this.queryBand()
    },
    showAddDialog() {
      this.tital = '新增'
      this.dialogFormVisible = true
    },
    showUpdateDialog(id) {
      if (this.dialogFormVisible) return
      this.tital = '更新'
      this.dialogFormVisible = true
      brandApi.info(id).then((res) => {
        this.brandInfoFrom.brandName = res.data.brand_name
        this.brandInfoFrom.id = res.data.id
        this.brandInfoFrom.logo = res.data.logo
        this.imageUrl = this.baseUrl + this.brandInfoFrom.logo
      })
    },
    subBrandForm() {
      if (this.imageUrl === null || this.imageUrl === '' || this.brandInfoFrom.logo === '') {
        this.$message.error('请先上传品牌LOGO')
        return
      }
      this.$refs['ruleForm'].validate((valid) => {
        if (valid) {
          if (this.brandInfoFrom.id) {
            // 更新
            brandApi.update(this.brandInfoFrom).then((res) => {
              this.$message.success(res.message)
              this.dialogFormVisible = false
              this.initBrandInfoFrom()
              this.queryBand()
            })
          } else {
            // 新增
            brandApi.create(this.brandInfoFrom).then((res) => {
              this.$message.success(res.message)
              this.dialogFormVisible = false
              this.initBrandInfoFrom()
              this.queryBand()
            })
          }
        } else {
          this.$message.error('请先填写信息')
          return false
        }
      })
    },
    initBrandInfoFrom() {
      this.brandInfoFrom = {
        brandName: '',
        logo: '',
      }
      this.imageUrl = ''
    },
    removeBrand(id) {
      this.$confirm('此操作将永久删除该品牌信息, 是否继续?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          const o = { id: id }
          brandApi.remove(o).then((res) => {
            this.$message.success('删除成功')
            this.queryBand()
          })
        })
        .catch(() => {})
    },
    uploadImage(options) {
      let file = options.file
      let formData = new FormData()
      formData.append('file', file)
      fileUploadApi.brandLogoUpload(formData).then((response) => {
        let res = response.data
        if (res.code == 0) {
          console.log(res)
          this.imageUrl = this.baseUrl + res.data
          this.brandInfoFrom.logo = res.data
          console.log(this.imageUrl)
          this.$message.success('文件上传成功')
        } else {
          this.$message.error('文件上传失败')
        }
      })
    },
    handleLogoSuccess(res, file) {
      console.log(res, file)
    },
    beforeLogoUpload(file) {
      const isJPG = file.type === 'image/jpeg' || file.type === 'image/png'
      const isLt2M = file.size / 1024 / 1024 < 2

      if (!isJPG) {
        this.$message.error('上传LOGO只能是 JPG 或 PNG 格式!')
      }
      if (!isLt2M) {
        this.$message.error('上传LOGO大小不能超过 2MB!')
      }
      return isJPG && isLt2M
    },
  },
  created() {
    this.queryBand()
  },
}
</script>

<style scoped lang="less">
.container {
  .header-area {
    margin-bottom: 10px;
  }
  .data-area {
    margin-top: 10px;
  }
  .page-area {
    margin-top: 20px;
    margin-bottom: 10px;
    display: flex;
    justify-content: flex-end;
  }
}

.avatar-uploader {
  ::v-deep .el-upload {
    border: 1px dashed #d9d9d9;
    border-radius: 6px;
    cursor: pointer;
    position: relative;
    overflow: hidden;
  }
}
.avatar-uploader .el-upload:hover {
  border-color: #409eff;
}
.avatar-uploader-icon {
  font-size: 28px;
  color: #8c939d;
  width: 420px;
  height: 178px;
  line-height: 178px;
  text-align: center;
}
.avatar {
  width: 420px;
  height: 178px;
  display: block;
}
</style>
