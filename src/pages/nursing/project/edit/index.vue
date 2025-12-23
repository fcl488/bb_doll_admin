<template>
  <div class="project-edit-container">
    <el-card class="box-card">
      <template #header>
        <div class="card-header">
          <span>{{ isEdit ? '编辑项目' : '创建项目' }}</span>
        </div>
      </template>

      <el-form ref="projectForm" :model="projectForm" :rules="rules" label-width="120px">
        <!-- 项目分类 -->
        <el-form-item label="项目分类" prop="category_id">
          <el-select v-model="projectForm.category_id" placeholder="请选择项目分类">
            <el-option v-for="category in categories" :key="category.id" :label="category.name" :value="category.id"></el-option>
          </el-select>
        </el-form-item>

        <!-- 项目名称 -->
        <el-form-item label="项目名称" prop="project_name">
          <el-input v-model="projectForm.project_name" placeholder="请输入项目名称" maxlength="50" show-word-limit></el-input>
        </el-form-item>

        <!-- 项目描述 -->
        <el-form-item label="项目描述" prop="project_description">
          <el-input v-model="projectForm.project_description" type="textarea" placeholder="请输入项目描述" :rows="3" maxlength="200" show-word-limit></el-input>
        </el-form-item>

        <!-- 项目图片 -->
        <el-form-item label="项目图片" prop="project_image">
          <el-upload
            class="avatar-uploader"
            action="/api/brand/admin/upload"
            :headers="{ Authorization: $store.getters.getToken }"
            :show-file-list="false"
            :on-success="handleUploadSuccess"
            :on-error="handleUploadError"
            :before-upload="beforeUpload"
            list-type="picture"
            :limit="1"
            :file-list="fileList">
            <img v-if="projectForm.project_image" :src="baseUrl + projectForm.project_image" class="avatar" />
            <i v-else class="el-icon-plus avatar-uploader-icon"></i>
          </el-upload>
        </el-form-item>

        <!-- 服务方式 -->
        <el-form-item label="服务方式" prop="project_way">
          <el-radio-group v-model="projectForm.project_way">
            <el-radio label="医院服务">医院服务</el-radio>
            <el-radio label="上门护理">上门护理</el-radio>
            <el-radio label="两者均可">两者均可</el-radio>
          </el-radio-group>
        </el-form-item>

        <!-- 适宜人群 -->
        <el-form-item label="适宜人群" prop="appropriate_crowd">
          <el-input v-model="projectForm.appropriate_crowd" type="textarea" placeholder="请输入适宜人群" :rows="2" maxlength="100" show-word-limit></el-input>
        </el-form-item>

        <!-- 服务内容 -->
        <el-form-item label="服务内容" prop="service_content">
          <el-input v-model="projectForm.service_content" type="textarea" placeholder="请输入服务内容" :rows="4" maxlength="300" show-word-limit></el-input>
        </el-form-item>

        <!-- 服务说明 -->
        <el-form-item label="服务说明" prop="service_specification">
          <el-input
            v-model="projectForm.service_specification"
            type="textarea"
            placeholder="请输入服务说明"
            :rows="12"
            maxlength="500"
            show-word-limit></el-input>
        </el-form-item>

        <!-- 禁忌症状 -->
        <el-form-item label="禁忌症状" prop="taboo_symptoms">
          <el-input v-model="projectForm.taboo_symptoms" type="textarea" placeholder="请输入禁忌症状" :rows="2" maxlength="200" show-word-limit></el-input>
        </el-form-item>

        <!-- 项目价格 -->
        <el-form-item label="项目价格" prop="project_price">
          <el-input-number
            v-model="projectForm.project_price"
            :min="0"
            :step="0.01"
            :precision="2"
            placeholder="请输入项目价格"
            style="width: 100%"></el-input-number>
        </el-form-item>

        <!-- 提交按钮 -->
        <el-form-item>
          <el-button type="primary" @click="submitForm">提交</el-button>
          <el-button @click="resetForm">重置</el-button>
          <el-button @click="goback">返回</el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script>
import projectApi from '@/api/nursing/project'
import categoryApi from '@/api/nursing/category'
import baseUrl from '@/config/baseImageUrl'

export default {
  name: 'ProjectEdit',
  data() {
    return {
      isEdit: false,
      projectId: null,
      categories: [],
      fileList: [],
      projectForm: {
        category_id: '',
        project_name: '',
        project_description: '',
        project_image: '',
        project_way: '',
        appropriate_crowd: '',
        service_content: '',
        service_specification: '',
        taboo_symptoms: '暂无',
        project_price: 0,
      },
      rules: {
        category_id: [{ required: true, message: '请选择项目分类', trigger: 'change' }],
        project_name: [
          { required: true, message: '请输入项目名称', trigger: 'blur' },
          { min: 2, max: 50, message: '长度在 2 到 50 个字符', trigger: 'blur' },
        ],
        project_description: [
          { required: true, message: '请输入项目描述', trigger: 'blur' },
          { min: 5, max: 200, message: '长度在 5 到 200 个字符', trigger: 'blur' },
        ],
        project_image: [{ required: true, message: '请上传项目图片', trigger: 'change' }],
        project_way: [{ required: true, message: '请选择服务方式', trigger: 'change' }],
        appropriate_crowd: [
          { required: true, message: '请输入适宜人群', trigger: 'blur' },
          { min: 2, max: 100, message: '长度在 2 到 100 个字符', trigger: 'blur' },
        ],
        service_content: [
          { required: true, message: '请输入服务内容', trigger: 'blur' },
          { min: 10, max: 300, message: '长度在 10 到 300 个字符', trigger: 'blur' },
        ],
        service_specification: [
          { required: true, message: '请输入服务说明', trigger: 'blur' },
          { min: 5, max: 500, message: '长度在 5 到 500 个字符', trigger: 'blur' },
        ],
        project_price: [
          { required: true, message: '请输入项目价格', trigger: 'blur' },
          { type: 'number', min: 0, message: '价格不能为负数', trigger: 'blur' },
        ],
      },
      baseUrl: baseUrl.BASE_IMG_URL,
    }
  },
  created() {
    this.initData()
  },
  methods: {
    initData() {
      // 获取路由参数
      this.projectId = this.$route.query.pId
      this.isEdit = !!this.projectId
      // 获取项目分类
      this.allCategory()

      // 如果是编辑模式，获取项目详情
      if (this.isEdit) {
        this.getProjectDetail()
      }
    },

    // 获取项目分类
    async allCategory() {
      try {
        // 模拟接口调用，实际应替换为真实API
        const response = await categoryApi.allCategory()
        this.categories = response.data
      } catch (error) {
        this.$message.error('获取项目分类失败')
        console.error('获取项目分类失败:', error)
      }
    },

    // 获取项目详情（编辑模式）
    getProjectDetail() {
      projectApi
        .infoProject({
          id: this.projectId,
        })
        .then(res => {
          this.projectForm = {
            id: res.data.id,
            category_id: res.data.category_id,
            project_name: res.data.project_name,
            project_description: res.data.project_description,
            project_image: res.data.project_image,
            project_way: res.data.project_way,
            appropriate_crowd: res.data.appropriate_crowd,
            service_content: res.data.service_content,
            service_specification: res.data.service_specification,
            taboo_symptoms: res.data.taboo_symptoms,
            project_price: res.data.project_price,
          }
          this.fileList = [
            {
              url: this.baseUrl + this.projectForm.project_image,
              name: this.projectForm.project_image,
            },
          ]
        })
    },

    // 上传成功
    handleUploadSuccess(response, file) {
      this.projectForm.project_image = response.data
      this.$message.success('图片上传成功')
    },

    // 上传失败
    handleUploadError(error) {
      this.$message.error('图片上传失败')
      console.error('图片上传失败:', error)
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

    // 表单提交
    submitForm() {
      this.$refs.projectForm.validate(valid => {
        if (valid) {
          if (this.isEdit) {
            this.updateProject()
          } else {
            this.createProject()
          }
        } else {
          return false
        }
      })
    },

    // 创建/编辑项目
    async createProject() {
      try {
        // 准备提交数据
        const formData = { ...this.projectForm }

        const response = await projectApi.createProject(formData)

        this.$message.success(this.isEdit ? '项目编辑成功' : '项目创建成功')
        this.$router.push('/nursing/project/list')
      } catch (error) {
        this.$message.error(this.isEdit ? '项目编辑失败' : '项目创建失败')
        console.error('操作失败:', error)
      }
    },

    async updateProject() {
      try {
        // 准备提交数据
        const formData = { ...this.projectForm }

        const response = await projectApi.updateProject(formData)

        this.$message.success(this.isEdit ? '项目编辑成功' : '项目创建成功')
        this.$router.push('/nursing/project/list')
      } catch (error) {
        this.$message.error(this.isEdit ? '项目编辑失败' : '项目创建失败')
        console.error('操作失败:', error)
      }
    },

    // 重置表单
    resetForm() {
      this.$refs.projectForm.resetFields()
      if (this.isEdit) {
        this.getProjectDetail()
      } else {
        this.projectForm = {
          category_id: '',
          project_name: '',
          project_description: '',
          project_image: '',
          project_way: '',
          appropriate_crowd: '',
          service_content: '',
          service_specification: '',
          taboo_symptoms: '暂无',
          project_price: '',
        }
        this.fileList = []
      }
    },
    goback() {
      this.$router.push('/nursing/project/list')
    },
  },
}
</script>

<style scoped>
.project-edit-container {
  padding: 20px;
  background-color: #f5f7fa;
  min-height: 100vh;
}

.box-card {
  max-width: 800px;
  margin: 0 auto;
}

.card-header {
  font-size: 18px;
  font-weight: bold;
}

.upload-demo {
  width: 200px;
}

.avatar-uploader .el-upload {
  border: 1px dashed #d9d9d9;
  border-radius: 6px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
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
</style>
