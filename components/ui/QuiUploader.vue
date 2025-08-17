<template>
  <view class="qui-uploader">
    <!-- 文件列表 -->
    <view class="uploader-file-list" v-if="fileList && fileList.length > 0">
      <view
        class="uploader-file-item"
        v-for="(item, index) in fileList"
        :key="index"
      >
        <!-- 图片预览 -->
        <view v-if="isImageFile(item)" class="uploader-image-preview">
          <image
            :src="$uploadUrl + item.url"
            mode="aspectFill"
            @click="previewImage(item, index)"
          ></image>
          <view class="uploader-loading" v-if="item.status === 'uploading'">
            <text>上传中...</text>
          </view>
          <view class="uploader-delete" @click.stop="deleteFile(index)">
            <text class="icon">&#10005;</text>
          </view>
        </view>

        <!-- 视频预览 -->
        <view v-else-if="isVideoFile(item)" class="uploader-video-preview">
          <image
            src="/static/video-icon.png"
            mode="aspectFill"
            @click="previewVideo(item, index)"
          ></image>
          <view class="uploader-loading" v-if="item.status === 'uploading'">
            <text>上传中...</text>
          </view>
          <view class="uploader-delete" @click.stop="deleteFile(index)">
            <text class="icon">&#10005;</text>
          </view>
        </view>

        <!-- 其他文件预览 -->
        <view v-else class="uploader-file-preview">
          <view class="file-icon">
            <text>文件</text>
          </view>
          <view class="file-name">{{ getFileName(item) }}</view>
          <view class="uploader-loading" v-if="item.status === 'uploading'">
            <text>上传中...</text>
          </view>
          <view class="uploader-delete" @click.stop="deleteFile(index)">
            <text class="icon">&#10005;</text>
          </view>
        </view>
      </view>
    </view>

    <!-- 上传按钮 -->
    <view v-if="showUploadButton" class="uploader-button" @click="chooseFile">
      <view class="flex flex-direction align-center">
        <QuiImg src="pic_upload@2x.png" width="130rpx" height="130rpx"></QuiImg>
        <text class="text-blue margin-top-xs text-sm">
          {{ uploadButtonText }}
        </text>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  name: "QuiUploader",
  props: {
    // 接受的文件类型: all | media | image | file | video
    accept: {
      type: String,
      default: "image",
    },
    // 图片或视频拾取模式: ['album', 'camera']
    capture: {
      type: Array,
      default: () => ["album", "camera"],
    },
    // 最大上传数量
    count: {
      type: Number,
      default: 9,
    },
    // 图片大小类型: ['original', 'compressed']
    sizeType: {
      type: Array,
      default: () => ["original", "compressed"],
    },
    // 上传按钮文本
    uploadButtonText: {
      type: String,
      default: "上传图片",
    },
    // 是否带token上传
    withToken: {
      type: Boolean,
      default: true,
    },
  },
  data() {
    return {
      fileList: [],
    };
  },
  computed: {
    // 是否显示上传按钮
    showUploadButton() {
      return !this.fileList || this.fileList.length < this.count;
    },
  },
  watch: {
    fileList: {
      handler(newVal) {
        this.$emit("fileListChange", newVal);
      },
      deep: true,
    },
  },
  methods: {
    // 选择文件
    chooseFile() {
      if (this.accept === "image") {
        this.chooseImage();
      } else if (this.accept === "video") {
        this.chooseVideo();
      } else if (this.accept === "media") {
        // 弹出选择菜单
        uni.showActionSheet({
          itemList: ["选择图片", "选择视频"],
          success: (res) => {
            if (res.tapIndex === 0) {
              this.chooseImage();
            } else {
              this.chooseVideo();
            }
          },
        });
      } else if (this.accept === "file") {
        // 选择文件
        // 注意：uniapp平台限制，只有APP版本支持
        // #ifdef APP-PLUS
        uni.chooseFile({
          count: this.count - this.fileList.length,
          success: (res) => {
            this.handleChooseSuccess(res);
          },
        });
        // #endif
        // #ifndef APP-PLUS
        uni.showToast({
          title: "当前平台不支持选择文件",
          icon: "none",
        });
        // #endif
      } else {
        // all，所有类型
        this.chooseImage();
      }
    },

    // 选择图片
    chooseImage() {
      uni.chooseImage({
        count: this.count - this.fileList.length,
        sizeType: this.sizeType,
        sourceType: this.capture,
        success: (res) => {
          this.handleChooseSuccess(res);
        },
      });
    },

    // 选择视频
    chooseVideo() {
      uni.chooseVideo({
        sourceType: this.capture,
        success: (res) => {
          // 将视频转换为文件列表格式
          const result = {
            tempFiles: [
              {
                path: res.tempFilePath,
                size: res.size,
                name: res.name || "video.mp4",
                type: "video",
              },
            ],
          };
          this.handleChooseSuccess(result);
        },
      });
    },

    // 处理选择成功
    handleChooseSuccess(res) {
      const files = res.tempFiles.map((file) => ({
        url: file.path,
        size: file.size,
        name: file.name,
        type: file.type || this.getFileType(file.path),
        status: "uploading",
        message: "上传中",
      }));
      this.$emit("afterRead", { files });
      // 自动上传
      files.forEach((file) => {
        this.uploadFile(file);
      });
    },

    // 上传文件
    uploadFile(file) {
      return new Promise((resolve, reject) => {
        const uploadTask = uni.uploadFile({
          url: this.$baseUrl + "/common/upload",
          filePath: file.url,
          name: "file",
          formData: {},
          header: this.withToken
            ? {
                token: uni.getStorageSync("token"),
              }
            : {},
          success: (res) => {
            setTimeout(() => {
              try {
                const result = JSON.parse(res.data);
                if (result.code === 200) {
                  const uploadedFile = {
                    ...file,
                    url: result.data.url,
                    status: "success",
                    message: "",
                  };
                  this.updateFile(file, uploadedFile);
                  resolve(uploadedFile);
                } else {
                  this.updateFile(file, {
                    ...file,
                    status: "error",
                    message: result.msg || "上传失败",
                  });
                  reject(new Error(result.msg || "上传失败"));
                }
              } catch (error) {
                this.updateFile(file, {
                  ...file,
                  status: "error",
                  message: "响应解析错误",
                });
                reject(error);
              }
            }, 100); // 增加延迟，模拟上传过程
          },
          fail: (err) => {
            this.updateFile(file, {
              ...file,
              status: "error",
              message: err.errMsg || "上传失败",
            });
            reject(err);
          },
        });

        // 监听上传进度
        uploadTask.onProgressUpdate((res) => {
          this.updateFile(file, {
            ...file,
            progress: res.progress,
            message: `上传中 ${res.progress}%`,
          });
        });
      });
    },

    // 更新文件列表中的文件
    updateFile(oldFile, newFile) {
      const index = this.fileList.findIndex((item) => item.url === oldFile.url);
      if (index !== -1) {
        // 创建新的文件列表
        const updatedList = [
          ...this.fileList.slice(0, index),
          newFile,
          ...this.fileList.slice(index + 1),
        ];
        // 发出更新事件
        this.fileList = updatedList;
        // 如果设置了onAfterRead回调，在上传成功时调用
        if (newFile.status === "success") {
          this.$emit("success", { file: newFile, index });
        } else if (newFile.status === "error") {
          this.$emit("error", { file: newFile, index });
        }
      } else {
        this.fileList = [...this.fileList, newFile];
      }
    },

    // 删除文件
    deleteFile(index) {
      const file = this.fileList[index];
      this.fileList.splice(index, 1);
      this.$emit("delete", { file, index });
    },

    // 预览图片
    previewImage(item, index) {
      if (item.status === "uploading") return;

      const urls = this.fileList
        .filter((file) => this.isImageFile(file) && file.status !== "uploading")
        .map((file) => file.url);

      uni.previewImage({
        urls,
        current: item.url,
      });
    },

    // 预览视频
    previewVideo(item) {
      if (item.status === "uploading") return;

      // 将视频路径保存到本地后播放
      uni.saveFile({
        tempFilePath: item.url,
        success: (res) => {
          uni.openDocument({
            filePath: res.savedFilePath,
            success: () => {
              console.log("打开视频成功");
            },
          });
        },
      });
    },

    // 判断是否为图片文件
    isImageFile(file) {
      if (!file || !file.url) return false;
      if (file.type === "image") return true;

      const path = file.url.toLowerCase();
      return !!path.match(/\.(jpeg|jpg|gif|png|svg|webp)$/i);
    },

    // 判断是否为视频文件
    isVideoFile(file) {
      if (!file || !file.url) return false;
      if (file.type === "video") return true;

      const path = file.url.toLowerCase();
      return !!path.match(/\.(mp4|avi|mov|rmvb|flv|wmv|mkv)$/i);
    },

    // 获取文件名
    getFileName(file) {
      if (file.name) return file.name;
      if (!file.url) return "未知文件";

      return file.url.split("/").pop() || "未知文件";
    },

    // 获取文件类型
    getFileType(filePath) {
      if (!filePath) return "";

      const path = filePath.toLowerCase();
      if (path.match(/\.(jpeg|jpg|gif|png|svg|webp)$/i)) {
        return "image";
      }
      if (path.match(/\.(mp4|avi|mov|rmvb|flv|wmv|mkv)$/i)) {
        return "video";
      }
      return "file";
    },
  },
};
</script>

<style lang="scss" scoped>
.qui-uploader {
  display: flex;
  flex-wrap: wrap;
  padding: 10rpx;

  .uploader-file-list {
    display: flex;
    flex-wrap: wrap;
  }

  .uploader-file-item {
    position: relative;
    width: 160rpx;
    height: 160rpx;
    margin: 10rpx;
    border-radius: 8rpx;
    overflow: hidden;
  }

  .uploader-image-preview {
    width: 100%;
    height: 100%;
    position: relative;

    image {
      width: 100%;
      height: 100%;
      border-radius: 8rpx;
    }
  }

  .uploader-video-preview {
    width: 100%;
    height: 100%;
    position: relative;
    background-color: #f1f1f1;
    display: flex;
    justify-content: center;
    align-items: center;

    image {
      width: 70%;
      height: 70%;
      border-radius: 8rpx;
    }
  }

  .uploader-file-preview {
    width: 100%;
    height: 100%;
    position: relative;
    background-color: #f1f1f1;
    border-radius: 8rpx;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;

    .file-icon {
      font-size: 48rpx;
      color: #999;
    }

    .file-name {
      font-size: 20rpx;
      color: #666;
      margin-top: 10rpx;
      width: 100%;
      text-align: center;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      padding: 0 10rpx;
    }
  }

  .uploader-loading {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(0, 0, 0, 0.5);
    display: flex;
    justify-content: center;
    align-items: center;
    color: #fff;
    font-size: 24rpx;
  }

  .uploader-delete {
    position: absolute;
    top: 0;
    right: 0;
    width: 40rpx;
    height: 40rpx;
    background-color: rgba(0, 0, 0, 0.6);
    border-radius: 0 0 0 40rpx;
    display: flex;
    justify-content: center;
    align-items: center;

    .icon {
      color: #fff;
      font-size: 24rpx;
      transform: translateX(2rpx) translateY(-2rpx);
    }
  }

  .uploader-button {
    width: 160rpx;
    height: 160rpx;
    margin: 10rpx;
    border-radius: 8rpx;
    display: flex;
    justify-content: center;
    align-items: center;
  }
}
</style>
