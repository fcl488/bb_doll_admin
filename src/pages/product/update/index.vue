<template>
  <div class="container">
    <div class="form-area">
      <el-card>
        <div class="steps-area">
          <el-steps :active="stepActive" align-center>
            <el-step title="商品基础信息"></el-step>
            <el-step title="配置信息"></el-step>
            <el-step title="商品图片"></el-step>
          </el-steps>
        </div>
        <div class="data-form-area">
          <div class="data-form" v-if="stepActive === 1">
            <el-form :model="productInfo" :rules="rules" ref="ruleForm" label-width="100px">
              <el-form-item label="商品名称" prop="product_name">
                <el-input v-model="productInfo.product_name"></el-input>
              </el-form-item>
              <el-form-item label="商品分类" prop="product_category_id">
                <el-select v-model="productInfo.product_category_id" clearable placeholder="请选择">
                  <el-option v-for="item in categoryOptions" :key="item.id" :label="item.category_name" :value="item.id"> </el-option>
                </el-select>
              </el-form-item>
              <el-form-item label="副标题" prop="subtitle">
                <el-input v-model="productInfo.subtitle"></el-input>
              </el-form-item>
              <el-form-item label="商品品牌" prop="brandId">
                <el-select v-model="productInfo.brand_id" clearable placeholder="请选择">
                  <el-option v-for="item in brandOptions" :key="item.id" :label="item.brand_name" :value="item.id"> </el-option>
                </el-select>
              </el-form-item>
              <el-form-item label="是否上架">
                <el-switch
                  style="display: block"
                  v-model="productInfo.public_status"
                  active-color="#13ce66"
                  inactive-color="#ff4949"
                  active-text="上架"
                  inactive-text="下架"
                  :active-value="1"
                  :inactive-value="0"
                >
                </el-switch>
              </el-form-item>
              <el-form-item label="是否推荐">
                <el-switch
                  style="display: block"
                  v-model="productInfo.recommend_status"
                  active-color="#13ce66"
                  inactive-color="#ff4949"
                  active-text="推荐"
                  inactive-text="不推荐"
                  :active-value="1"
                  :inactive-value="0"
                >
                </el-switch>
              </el-form-item>
              <el-form-item label="价格" prop="price">
                <el-input v-model="productInfo.price"></el-input>
              </el-form-item>
              <el-form-item label="库存" prop="stock">
                <el-input v-model.number="productInfo.stock"></el-input>
              </el-form-item>
            </el-form>
          </div>
          <div class="configuration-data-form" v-if="stepActive === 2">
            <el-form :model="productInfo" :inline="true" size="mini" ref="productInfo">
              <div class="config-box">
                <div class="config-title">
                  <span></span>
                </div>
                <div class="config-info">
                  <div class="config-info-card" v-for="(el, ind) in configList" :key="ind">
                    <el-form-item label="配置名称">
                      <el-input v-model="el.configName"></el-input>
                    </el-form-item>
                    <el-form-item label="配置值">
                      <el-input v-model="el.configValue"></el-input>
                    </el-form-item>
                    <el-form-item>
                      <el-button @click.prevent="removeConfigItem(ind)">删除</el-button>
                    </el-form-item>
                  </div>
                  <el-button type="primary" size="mini" @click="addConfigItem()">新增配置</el-button>
                </div>
              </div>
              <el-form-item>
                <el-button type="primary" @click="test">新增配置信息test</el-button>
              </el-form-item>
            </el-form>
          </div>
          <div class="pic-area-form" v-if="stepActive === 3">
            <el-form :model="productInfo" label-width="150px" ref="ruleForm">
              <el-form-item label="上传商品封面图片">
                <el-upload
                  class="avatar-uploader"
                  :http-request="uploadImageConver"
                  action="#"
                  :show-file-list="false"
                  :on-success="handleImageSuccess"
                  :before-upload="beforeImageUpload"
                >
                  <img v-if="productInfo.product_img" :src="baseUrl + productInfo.product_img" class="avatar" />
                  <i v-else class="el-icon-plus avatar-uploader-icon"></i>
                </el-upload>
              </el-form-item>
              <el-form-item label="上传商品画册">
                <div v-for="(item, index) in albumPicsLsit" :key="index" class="img-span">
                  <img :src="baseUrl + item" class="avatar" />
                  <span class="pic-delete" @click="deletePic('albumPics', index)">
                    <i class="el-icon-delete-solid"></i>
                  </span>
                </div>

                <el-upload
                  class="avatar-uploader"
                  :http-request="uploadImageList"
                  action="#"
                  :show-file-list="false"
                  :on-success="handleImageSuccess"
                  :before-upload="beforeImageUpload"
                >
                  <i class="el-icon-plus avatar-uploader-icon"></i>
                </el-upload>
              </el-form-item>
              <el-form-item label="上传商品描述图片">
                <div class="img-span" v-for="(item, index) in descriptionPicList" :key="index">
                  <img :src="baseUrl + item" class="avatar" />
                  <span class="pic-delete" @click="deletePic('description', index)">
                    <i class="el-icon-delete-solid"></i>
                  </span>
                </div>

                <el-upload
                  class="avatar-uploader"
                  :http-request="uploadImageDesc"
                  action="#"
                  :show-file-list="false"
                  :on-success="handleImageSuccess"
                  :before-upload="beforeImageUpload"
                >
                  <i class="el-icon-plus avatar-uploader-icon"></i>
                </el-upload>
              </el-form-item>
            </el-form>
          </div>
        </div>
        <div class="footer-area">
          <el-button v-show="stepActive > 1" @click="previousStep">上一步</el-button>
          <el-button v-show="stepActive < 3" @click="nextStep">下一步</el-button>
          <el-button v-show="stepActive === 3" @click="subForm">提交</el-button>
          <el-button @click="reback">返回</el-button>
        </div>
      </el-card>
    </div>
  </div>
</template>

<script>
import baseUrl from '@/config/baseImageUrl'
import fileUploadApi from '@/api/fileUpload'
import brandApi from '@/api/brand'
import categoryApi from '@/api/category'
import productAPi from '@/api/product'
import { hasText, isEmptyString } from '@/utils/stringUtil'
export default {
  data() {
    const validatorAccount = (rule, value, callback) => {
      const reg = /(?:^[1-9]([0-9]+)?(?:\.[0-9]{1,2})?$)|(?:^(?:0)$)|(?:^[0-9]\.[0-9](?:[0-9])?$)/
      if (reg.test(value)) {
        callback()
      } else {
        callback(new Error('请输入正确的金额'))
      }
    }
    return {
      stepActive: 1,
      dialogFormVisible: false,
      productInfo: {
        product_name: '',
        product_category_id: null,
        subtitle: '',
        brand_id: null,
        public_status: 1,
        recommend_status: 0,
        price: '',
        product_img: '',
        album_img: '',
        description: '',
        stock: 0,
      },
      albumPicsLsit: [],
      descriptionPicList: [],
      configList: [{ configName: '', configValue: '' }],
      productCategoryIds: [],
      rules: {
        product_name: [{ required: true, message: '请输入商品名称', trigger: 'blur' }],
        product_category_id: [{ required: true, message: '请选择商品分类', trigger: 'blur' }],
        subtitle: [{ required: true, message: '请输入商品副标题', trigger: 'blur' }],
        brand_id: [{ required: true, message: '请选择商品品牌', trigger: 'blur' }],
        price: [
          { required: true, message: '请输入商品价格', trigger: 'blur' },
          { validator: validatorAccount, trigger: 'blur' },
        ],
        stock: [
          { required: true, message: '请输入商品库存', trigger: 'blur' },
          { type: 'number', message: '库存必须为数字值' },
        ],
      },
      categoryOptions: [],
      brandOptions: [],
      baseUrl: baseUrl.BASE_IMG_URL,
    }
  },
  created() {
    this.initCategoryOptions()
    this.initBrandOptions()
    this.initProductInfo()
  },
  methods: {
    test() {
      console.log(this.configList, JSON.stringify(this.configList))
    },
    initProductInfo() {
        productAPi.getInfo(this.$route.query.pId).then(res => {
            console.log(res)
            this.productInfo = res.data
            this.albumPicsLsit = res.data.album_img.split(',')
            const obj = JSON.parse(res.data.description)
            if (hasText(obj.desc_pic)) {
                this.descriptionPicList = obj.desc_pic.split(',')
            }
            if(obj.config_info.length > 0) {
                this.configList = obj.config_info
            }
        })
    },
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
    removeConfigItem(ind) {
      // 删除配置列表元素信息
      this.$confirm('确定删除该配置信息吗?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          this.configList.splice(ind, 1)
        })
        .catch(() => {})
    },
    addConfigItem() {
      const le = this.configList.length - 1
      console.log(le)
      if (isEmptyString(this.configList[le].configName)) {
        this.$message.warning('请先输入配置信息')
        return
      }
      if (isEmptyString(this.configList[le].configValue)) {
        this.$message.warning('请先输入配置信息')
        return
      }
      this.configList.push({
        configName: '',
        configValue: '',
      })
    },
    previousStep() {
      if (this.stepActive === 1) {
        return
      }
      this.stepActive = this.stepActive - 1
    },
    nextStep() {
      if (this.stepActive === 3) {
        return
      }
      if (this.stepActive === 1) {
        const reg = /(?:^[1-9]([0-9]+)?(?:\.[0-9]{1,2})?$)|(?:^(?:0)$)|(?:^[0-9]\.[0-9](?:[0-9])?$)/
        if (
          this.productInfo.name === null ||
          this.productInfo.name === '' ||
          this.productInfo.categoryId === null ||
          this.productInfo.subtitle === null ||
          this.productInfo.subtitle === '' ||
          this.productInfo.brandId === null ||
          !reg.test(this.productInfo.price) ||
          this.productInfo.stock < 0
        ) {
          this.$message.warning('请输入正确的信息')
          return
        }
      }
      if (this.stepActive === 2) {
        const le = this.configList.length - 1
        if (le > 0) {
          if (isEmptyString(this.configList[le].configName)) {
            this.$message.warning('请先输入配置信息')
            return
          }
          if (isEmptyString(this.configList[le].configValue)) {
            this.$message.warning('请先输入配置信息')
            return
          }
        }
      }
      this.stepActive = this.stepActive + 1
    },
    subForm() {
      if (this.productInfo.product_img == null || this.productInfo.product_img === '') {
        this.$message.warning('请上传商品封面')
        return
      }

      if (this.albumPicsLsit.length === 0) {
        this.$message.warning('请上传商品画册')
        return
      }
      this.$refs['ruleForm'].validate((valid) => {
        if (valid) {
          const filteredList = this.configList.filter((item) => {
            return item.configName.trim() !== '' && item.configValue.trim() !== ''
          })
          const desc = { config_info: filteredList, desc_pic: this.descriptionPicList.join(',') }
          console.log(JSON.stringify(desc))
          this.productInfo.description = JSON.stringify(desc)
          this.productInfo.album_img = this.albumPicsLsit.join(',')
          productAPi.update(this.productInfo).then((res) => {
            if (res.code === 0) {
              this.$message.success(res.message)
              this.$router.push('/product')
            } else {
              this.$message.error(res.message)
            }
          })
        } else {
          this.$message.warning('请输入正确的信息')
          return false
        }
      })
    },
    reback() {
      this.$confirm('此操作会丢失已填写数据，确定返回吗?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          this.$router.push('/product')
        })
        .catch(() => {})
    },
    beforeImageUpload(file) {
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
    handleImageSuccess(res, file) {
      console.log(res, file)
    },
    uploadImageConver(options) {
      let file = options.file
      let formData = new FormData()
      formData.append('file', file)
      fileUploadApi.brandLogoUpload(formData).then((response) => {
        let res = response.data
        if (res.code == 0) {
          console.log(res)
          this.productInfo.product_img = res.data
          this.$message.success('文件上传成功')
        } else {
          this.$message.error('文件上传失败')
        }
      })
    },
    uploadImageList(options) {
      if (this.albumPicsLsit.length > 5) {
        this.$message.warning('最多上传5张图片')
        return
      }
      let file = options.file
      let formData = new FormData()
      formData.append('file', file)
      fileUploadApi.brandLogoUpload(formData).then((response) => {
        let res = response.data
        if (res.code == 0) {
          console.log(res)
          this.albumPicsLsit.push(res.data)
          this.$message.success('文件上传成功')
        } else {
          this.$message.error('文件上传失败')
        }
      })
    },
    uploadImageDesc(options) {
      if (this.descriptionPicList.length > 5) {
        this.$message.warning('最多上传5张图片')
        return
      }
      let file = options.file
      let formData = new FormData()
      formData.append('file', file)
      fileUploadApi.brandLogoUpload(formData).then((response) => {
        let res = response.data
        if (res.code == 0) {
          console.log(res)
          this.descriptionPicList.push(res.data)
          this.$message.success('文件上传成功')
        } else {
          this.$message.error('文件上传失败')
        }
      })
    },
    deletePic(flag, index) {
      this.$confirm('确定删除该图片吗?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          if ('albumPics' === flag) {
            this.albumPicsLsit.splice(index, 1)
          }
          if ('description' === flag) {
            this.descriptionPicList.splice(index, 1)
          }
        })
        .catch(() => {})
    },
  },
}
</script>

<style scoped lang="less">
.container {
  display: flex;
  justify-content: center;
  .form-area {
    margin-top: 5%;
    width: 60%;
    .data-form-area {
      padding: 20px;
      display: flex;
      justify-content: center;
      .data-form {
        width: 60%;
      }
      .sku-data-form {
        width: 60%;
      }
      .configuration-data-form {
        width: 100%;
        .config-box {
          margin-bottom: 3px;
          .config-title {
            margin-bottom: 10px;
          }
          .config-info {
            .config-info-card {
              display: flex;
            }
          }
        }
      }
    }
    .footer-area {
      display: flex;
      justify-content: center;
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

  .img-span {
    cursor: pointer;
    display: inline-block;
    margin-right: 8px;
    position: relative;
    &:hover {
      .pic-delete {
        display: inline-block;
      }
    }
  }

  .pic-delete {
    background: rgba(0, 0, 0, 0.3);
    position: absolute;
    height: 30px;
    width: 100%;
    bottom: 0px;
    left: 0px;
    text-align: center;
    color: #fff;
    display: none;
    line-height: 30px;
    i {
      font-size: 24px;
    }
  }
}
</style>
