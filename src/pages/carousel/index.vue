<template>
  <div class="container">
    <div class="header-area">
      <el-card :body-style="{ paddingBottom: '5px' }">
        <el-form :inline="true" :model="queryForm" class="demo-form-inline">
          <el-form-item label="轮播图名称">
            <el-input v-model="queryForm.bannerName" placeholder="轮播图名称"></el-input>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="queryBanner">查询</el-button>
            <el-button type="primary" @click="resetQuery">重置</el-button>
          </el-form-item>
        </el-form>
      </el-card>
    </div>
    <el-button type="primary" @click="showAddDialog">新增</el-button>
    <div class="data-area">
      <el-card>
        <el-table :data="bannerList" border style="width: 100%">
          <el-table-column prop="carousel_name" label="轮播图名称"> </el-table-column>
          <el-table-column label="图片">
            <template slot-scope="scope">
              <el-image style="width: 300px; height: 100px" :src="baseUrl + scope.row.carousel_image" fit="fit"></el-image>
            </template>
          </el-table-column>
          <el-table-column label="轮播图上架状态">
            <template slot-scope="scope">
              <el-switch
                v-model="scope.row.public_status"
                active-color="#13ce66"
                inactive-color="#ff4949"
                :active-value="1"
                :inactive-value="0"
                @change="switchBannerStatus(scope.row)"
              >
              </el-switch>
            </template>
          </el-table-column>
          <el-table-column label="轮播图位置">
            <template slot-scope="scope">
              <span>{{ scope.row.env_tag === 1 ? '商品平台' : '预约平台' }}</span>
            </template>
          </el-table-column>
          <el-table-column label="操作">
            <template slot-scope="scope">
              <el-button type="primary" icon="el-icon-edit" @click="showUpdateDialog(scope.row.id)">编辑</el-button>
              <el-button type="danger" icon="el-icon-delete" @click="removeBanner(scope.row.id)">删除</el-button>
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

    <el-dialog :title="title" :visible.sync="dialogFormVisible" @close="initBannerInfoFrom">
      <el-form :model="bannerInfoFrom" :rules="rules" label-width="100px" ref="ruleForm">
        <el-form-item label="轮播图名称" required>
          <el-input v-model="bannerInfoFrom.bannerName" autocomplete="off"></el-input>
        </el-form-item>
        <el-form-item label="上传轮播图">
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
        <el-form-item label="轮播图位置">
          <el-radio-group v-model="bannerInfoFrom.envTag">
            <el-radio :label="1">商品平台</el-radio>
            <el-radio :label="2">预约平台</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item v-if="bannerInfoFrom.bannerStatus || bannerInfoFrom.bannerStatus >= 0" label="轮播图状态">
          <el-switch v-model="bannerInfoFrom.bannerStatus" active-color="#13ce66" inactive-color="#ff4949" :active-value="1" :inactive-value="0">
          </el-switch>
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
import bannerApi from '@/api/carousel'
import fileUploadApi from '@/api/fileUpload'
import baseUrl from '@/config/baseImageUrl'
export default {
  data() {
    return {
      queryForm: {
        bannerName: '',
        page: 1,
        limit: 10,
      },
      bannerList: [],
      total: 0,
      title: '新增',
      bannerInfoFrom: {
        bannerName: '',
        bannerUrl: '',
        bannerStatus: 1,
        envTag: 1,
      },
      rules: {
        bannerName: [{ required: true, message: '请输入轮播图名称', trigger: 'blur' }],
      },
      imageUrl: '',
      baseUrl: baseUrl.BASE_IMG_URL,
      dialogFormVisible: false,
    }
  },
  created() {
    this.queryBanner()
  },
  methods: {
    queryBanner() {
      bannerApi.query(this.queryForm).then((res) => {
        this.bannerList = res.data.list
        this.total = res.data.total
      })
    },
    resetQuery() {
      this.queryForm = {
        bannerName: '',
        page: 1,
        limit: 10,
      }
      this.queryBanner()
    },
    showAddDialog() {
      this.title = '新增'
      this.dialogFormVisible = true
    },
    showUpdateDialog(id) {
      this.title = '更新'
      this.dialogFormVisible = true
      bannerApi.info(id).then((res) => {
        this.bannerInfoFrom.bannerName = res.data.carousel_name
        this.bannerInfoFrom.bannerUrl = res.data.carousel_image
        this.bannerInfoFrom.bannerStatus = res.data.public_status
        this.bannerInfoFrom.id = res.data.id
        this.imageUrl = this.baseUrl + res.data.carousel_image
        this.bannerInfoFrom.envTag = res.data.env_tag
      })
    },
    removeBanner(id) {
      this.$confirm('此操作将永久删除该轮播图信息, 是否继续?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          const o = { id: id }
          bannerApi.remove(o).then((res) => {
            this.$message.success('删除成功')
            this.queryBanner()
          })
        })
        .catch(() => {})
    },
    switchBannerStatus(bannerItem) {
      const o = { id: bannerItem.id, status: bannerItem.public_status }
      bannerApi.changeStatus(o).then((res) => {
        this.$message.success(res.message)
      })
    },
    handleSizeChange(val) {
      this.queryForm.limit = val
      this.queryBanner()
    },
    handleCurrentChange(val) {
      ;(this.queryForm.page = val), this.queryBanner()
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
          this.bannerInfoFrom.bannerUrl = res.data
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
    resetForm(formName) {
      this.bannerInfoFrom = {
        bannerName: '',
        bannerUrl: '',
        bannerStatus: 1,
      }
      this.imageUrl = ''
      this.$refs[formName].resetFields()
      this.dialogFormVisible = false
    },
    subBrandForm() {
      if (this.bannerInfoFrom.bannerUrl === null || this.bannerInfoFrom.bannerUrl === '') {
        this.$message.error('请先上传轮播图')
        return
      }
      this.$refs['ruleForm'].validate((valid) => {
        if (valid) {
          if (this.bannerInfoFrom.id) {
            // 更新
            bannerApi.update(this.bannerInfoFrom).then((res) => {
              this.$message.success(res.message)
              this.initBannerInfoFrom()
              this.dialogFormVisible = false
              this.queryBanner()
            })
          } else {
            // 新增
            bannerApi.create(this.bannerInfoFrom).then((res) => {
              this.$message.success(res.message)
              this.initBannerInfoFrom()
              this.dialogFormVisible = false
              this.queryBanner()
            })
          }
        } else {
          this.$message.error('请先填写信息')
          return false
        }
      })
    },
    initBannerInfoFrom() {
      this.bannerInfoFrom = {
        bannerName: '',
        bannerUrl: '',
        bannerStatus: 1,
      }
      this.imageUrl = ''
    },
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
