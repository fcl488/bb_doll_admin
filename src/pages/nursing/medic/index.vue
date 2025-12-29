<template>
  <div class="medic-management-container">
    <div class="page-header">
      <h2>医护管理</h2>
      <el-button type="primary" @click="openAddDialog">新增医护</el-button>
    </div>

    <!-- 查询条件 -->
    <el-card class="search-card">
      <el-form :model="searchForm" inline>
        <el-form-item label="登录名">
          <el-input v-model="searchForm.login_name" placeholder="请输入登录名" clearable style="width: 200px"></el-input>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleQuery">查询</el-button>
          <el-button @click="resetSearch">重置</el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <!-- 医护列表 -->
    <el-card class="table-card">
      <el-table v-loading="loading" :data="medicList" style="width: 100%" border>
        <!-- <el-table-column prop="id" label="ID" width="80" align="center"></el-table-column> -->
        <el-table-column prop="login_name" label="登录名" width="150"></el-table-column>
        <el-table-column prop="nickname" label="昵称" width="120"></el-table-column>
        <el-table-column label="头像" width="300" align="center">
          <template #default="scope">
            <el-image
              v-if="scope.row.avatar"
              :src="baseImageUrl + scope.row.avatar"
              :preview-src-list="[scope.row.avatar]"
              style="width: 100px; height: 100px; border-radius: 50%"></el-image>
            <i v-else class="el-icon-user" style="font-size: 40px; color: #ccc"></i>
          </template>
        </el-table-column>
        <el-table-column prop="phone" label="手机号" width="150"></el-table-column>
        <el-table-column prop="email" label="邮箱" width="200"></el-table-column>
        <el-table-column prop="create_time" label="创建时间" width="180">
          <template #default="scope">
            {{ formatDate(scope.row.create_time) }}
          </template>
        </el-table-column>
        <el-table-column label="操作" align="center">
          <template #default="scope">
            <el-button type="primary" size="small" @click="openEditDialog(scope.row)">编辑</el-button>
            <el-button type="warning" size="small" @click="resetPassword(scope.row)">重置密码</el-button>
            <el-button type="danger" size="small" @click="deleteMedic(scope.row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>

      <!-- 分页 -->
      <div class="pagination-container">
        <el-pagination
          :current-page="pagination.page"
          :page-size="pagination.limit"
          :page-sizes="[10, 20, 50, 100]"
          layout="total, sizes, prev, pager, next, jumper"
          :total="total"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"></el-pagination>
      </div>
    </el-card>

    <!-- 新增/编辑对话框 -->
    <el-dialog :visible.sync="dialogVisible" :title="isEdit ? '编辑医护' : '新增医护'" width="600px" :close-on-click-modal="false">
      <el-form :model="formData" :rules="rules" ref="formRef" label-width="100px">
        <el-form-item label="用户名" prop="login_name">
          <el-input v-model="formData.login_name" placeholder="请输入用户名" :disabled="isEdit"></el-input>
        </el-form-item>

        <el-form-item label="昵称" prop="nickname">
          <el-input v-model="formData.nickname" placeholder="请输入昵称"></el-input>
        </el-form-item>

        <el-form-item label="手机号" prop="phone">
          <el-input v-model="formData.phone" placeholder="请输入手机号"></el-input>
        </el-form-item>

        <el-form-item label="邮箱" prop="email">
          <el-input v-model="formData.email" placeholder="请输入邮箱"></el-input>
        </el-form-item>

        <el-form-item label="头像" prop="avatar">
          <el-upload
            class="avatar-uploader"
            action="/api/brand/admin/upload"
            :headers="{ Authorization: $store.getters.getToken }"
            :show-file-list="false"
            :on-success="handleUploadSuccess"
            :before-upload="beforeUpload"
            :limit="1">
            <img v-if="formData.avatar" :src="baseImageUrl + formData.avatar" class="avatar" />
            <i v-else class="el-icon-plus avatar-uploader-icon"></i>
          </el-upload>
        </el-form-item>
      </el-form>

      <template #footer>
        <span class="dialog-footer">
          <el-button @click="dialogVisible = false">取消</el-button>
          <el-button type="primary" @click="submitForm">确定</el-button>
        </span>
      </template>
    </el-dialog>

    <!-- 重置密码对话框 -->
    <el-dialog :visible.sync="resetPasswordDialog" title="重置密码" width="400px" :close-on-click-modal="false">
      <div class="reset-password-content">
        <p>
          确定要重置 <strong>{{ resetPasswordName }}</strong> 的密码吗？
        </p>
        <p class="tip">重置后密码将变为默认密码：用户名前六位+'@123'</p>
      </div>

      <template #footer>
        <span class="dialog-footer">
          <el-button @click="resetPasswordDialog = false">取消</el-button>
          <el-button type="primary" @click="confirmResetPassword">确定</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script>
import medicApi from '@/api/nursing/medic'
import baseImageUrl from '@/config/baseImageUrl';

export default {
  name: 'MedicManagement',
  data() {
    return {
      // 状态管理
      loading: false,
      medicList: [],
      total: 0,

      // 分页信息
      pagination: {
        page: 1,
        limit: 10,
      },

      // 查询条件
      searchForm: {
        login_name: '',
      },

      // 对话框状态
      dialogVisible: false,
      resetPasswordDialog: false,
      isEdit: false,
      resetPasswordName: '',
      resetPasswordId: null,

      // 表单数据
      formData: {
        login_name: '',
        nickname: '',
        phone: '',
        email: '',
        avatar: '',
      },

      // 表单验证规则
      rules: {
        login_name: [
          { required: true, message: '请输入登录名', trigger: 'blur' },
          { min: 3, max: 20, message: '长度在 3 到 20 个字符', trigger: 'blur' },
          { pattern: /^[a-zA-Z0-9_]+$/, message: '只能包含字母、数字和下划线', trigger: 'blur' }
        ],
        nickname: [
          { required: true, message: '请输入昵称', trigger: 'blur' },
          { min: 2, max: 15, message: '长度在 2 到 15 个字符', trigger: 'blur' },
        ],
        phone: [
          { required: true, message: '请输入手机号', trigger: 'blur' },
          { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号', trigger: 'blur' },
        ],
        email: [
          { required: true, message: '请输入邮箱', trigger: 'blur' },
          { type: 'email', message: '请输入正确的邮箱格式', trigger: 'blur' },
        ],
        avatar: [{ required: true, message: '请上传头像', trigger: 'change' }],
      },
      baseImageUrl: baseImageUrl.BASE_IMG_URL,
    }
  },

  mounted() {
    // 页面加载时获取列表
    this.getMedicList()
  },

  methods: {
    // 获取医护列表
    getMedicList() {
      this.loading = true
      const params = {
        login_name: this.searchForm.login_name,
        page: this.pagination.page,
        limit: this.pagination.limit,
      }

      medicApi
        .queryMedic(params)
        .then(response => {
          this.medicList = response.data.list
          this.total = response.data.total
        })
        .catch(error => {
          this.$message.error('获取医护列表失败')
          console.error('获取医护列表失败:', error)
        })
        .finally(() => {
          this.loading = false
        })
    },

    // 格式化日期
    formatDate(dateString) {
      if (!dateString) return ''
      const date = new Date(dateString)
      return date.toLocaleString('zh-CN')
    },

    // 查询
    handleQuery() {
      this.pagination.page = 1
      this.getMedicList()
    },

    // 重置查询条件
    resetSearch() {
      this.searchForm.login_name = ''
      this.pagination.page = 1
      this.getMedicList()
    },

    // 分页大小变化
    handleSizeChange(size) {
      this.pagination.limit = size
      this.getMedicList()
    },

    // 当前页变化
    handleCurrentChange(page) {
      this.pagination.page = page
      this.getMedicList()
    },

    // 打开新增对话框
    openAddDialog() {
      this.isEdit = false
      this.resetForm()
      this.dialogVisible = true
    },

    // 打开编辑对话框
    openEditDialog(row) {
      this.isEdit = true
      // 复制数据到表单
      this.formData = Object.assign({}, row)
      this.dialogVisible = true
    },

    // 重置表单
    resetForm() {
      if (this.$refs.formRef) {
        this.$refs.formRef.resetFields()
      }
      // 重置默认值
      this.formData = {
        login_name: '',
        nickname: '',
        phone: '',
        email: '',
        avatar: '',
      }
    },

    // 上传成功
    handleUploadSuccess(response) {
      this.formData.avatar = response.data
      this.$message.success('图片上传成功')
    },

    // 上传前校验
    beforeUpload(file) {
      const isJPG = file.type === 'image/jpeg' || file.type === 'image/png'
      const isLt2M = file.size / 1024 / 1024 < 2

      if (!isJPG) {
        this.$message.error('上传图片只能是 JPG/PNG 格式!')
      }
      if (!isLt2M) {
        this.$message.error('上传图片大小不能超过 2MB!')
      }

      return isJPG && isLt2M
    },

    // 提交表单
    submitForm() {
      this.$refs.formRef.validate(valid => {
        if (valid) {
          const data = {
            login_name: this.formData.login_name,
            avatar: this.formData.avatar,
            phone: this.formData.phone,
            email: this.formData.email,
            nickname: this.formData.nickname,
          }

          // 更新时需要传入id
          if (this.isEdit) {
            data.id = this.formData.id
            medicApi
              .updateMedic(data)
              .then(() => {
                this.$message.success('更新成功')
                this.dialogVisible = false
                this.getMedicList()
              })
              .catch(error => {
                this.$message.error('更新失败')
                console.error('更新失败:', error)
              })
          } else {
            medicApi
              .createMedic(data)
              .then(() => {
                this.$message.success('创建成功')
                this.dialogVisible = false
                this.getMedicList()
              })
              .catch(error => {
                this.$message.error('创建失败')
                console.error('创建失败:', error)
              })
          }
        }
      })
    },

    // 打开重置密码对话框
    resetPassword(row) {
      this.resetPasswordName = row.nickname
      this.resetPasswordId = row.id
      this.resetPasswordDialog = true
    },

    // 确认重置密码
    confirmResetPassword() {
      medicApi
        .resetPassword({ id: this.resetPasswordId })
        .then(() => {
          this.$message.success('密码重置成功')
          this.resetPasswordDialog = false
        })
        .catch(error => {
          this.$message.error('密码重置失败')
          console.error('密码重置失败:', error)
        })
    },

    // 删除医护
    deleteMedic(row) {
      this.$confirm(`确定要删除医护人员 ${row.nickname} 吗？`, '删除确认', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          return medicApi.removeMedic({ id: row.id })
        })
        .then(() => {
          this.$message.success('删除成功')
          this.getMedicList()
        })
        .catch(() => {
          // 用户取消删除
        })
    },
  },
}
</script>

<style scoped>
.medic-management-container {
  padding: 20px;
  background-color: #f5f7fa;
  /* min-height: 100vh; */
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.page-header h2 {
  margin: 0;
  font-size: 24px;
  color: #333;
}

.search-card {
  margin-bottom: 20px;
}

.table-card {
  margin-bottom: 20px;
}

.pagination-container {
  display: flex;
  justify-content: flex-end;
  margin-top: 15px;
}

.avatar-uploader {
  /* display: flex;
  justify-content: center;
  align-items: center; */
  /* border: 1px dashed #d9d9d9; */
}

.avatar-uploader :deep(.el-upload) {
  border: 1px dashed #d9d9d9;
  border-radius: 6px;
}

.avatar-uploader .el-upload:hover {
  border-color: #409eff;
}

.avatar-uploader-icon {
  font-size: 28px;
  color: #8c939d;
  width: 178px;
  height: 178px;
  line-height: 178px;
  text-align: center;
}

.avatar {
  width: 178px;
  height: 178px;
  display: block;
}

.reset-password-content {
  padding: 20px 0;
}

.tip {
  color: #666;
  font-size: 14px;
  margin-top: 10px;
}
</style>
