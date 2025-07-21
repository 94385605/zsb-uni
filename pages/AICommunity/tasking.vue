<template>
  <QuiPage
    title="任务处理"
    :background="bgBlueLg"
    headerBackground="rgba(255,255,255,0)"
  >
    <template #topper>
      <view class="taskTitle"> {{ taskDetail.title }} </view>
      <view class="taskDesc">
        {{ taskDetail.desc }}
      </view>
      <view class="fileWrap">
        <view v-for="(item, index) in taskDetail.files" :key="index">
          <QuiImg
            :src="item"
            width="100%"
            height="120rpx"
            mode="aspectFill"
            @click="previewImage(taskDetail.files, item)"
          ></QuiImg>
        </view>
      </view>
    </template>
    <view class="uploaderWrap">
      <view class="flex flex-direction uploader">
        <u-upload
          :fileList="fileListTask"
          @afterRead="afterRead"
          @delete="deletePic"
          name="Task"
          multiple
          :maxCount="10"
        >
          <view class="flex flex-direction align-center">
            <QuiImg
              src="pic_upload@2x.png"
              width="137.4rpx"
              height="137.4rpx"
            ></QuiImg>
            <text class="text-blue margin-top-xs text-sm"> 上传作业图片 </text>
          </view>
        </u-upload>
      </view>
    </view>
    <template #footer>
      <view class="subTxt">
        于{{ $moment(taskDetail.createdAt).format("MM-DD HH:mm:ss") }}发布 ·
      </view>
      <view class="quinn-btn-blue" @click="onSubmit">提交</view>
      <u-safe-bottom></u-safe-bottom>
    </template>
  </QuiPage>
</template>

<script>
import commonMixin from "@/mixins/commonMixin";
export default {
  mixins: [commonMixin],
  data() {
    return {
      homeworkId: "",
      taskDetail: {},
      fileListTask: [],
    };
  },
  onLoad(e) {
    this.homeworkId = e?.homeworkId || "";
    this.getTaskDetail();
  },
  methods: {
    onSubmit() {
      console.log(this.fileListTask);
      if (!this.fileListTask.length) {
        this.$u.toast("请上传作业图片");
        return;
      }
      this.$api["/homework/submitHomework"]({
        homeworkId: this.homeworkId,
        files: this.fileListTask.map((item) => item.url),
      }).then((res) => {
        uni.showModal({
          title: "提交成功",
          content: "作业已提交，点击确定返回",
          success: (res) => {
            if (res.confirm) {
              this.$back();
            }
          },
        });
      });
    },
    // 删除图片
    deletePic(event) {
      this[`fileList${event.name}`].splice(event.index, 1);
    },
    // 新增图片
    async afterRead(event) {
      // 当设置 multiple 为 true 时, file 为数组格式，否则为对象格式
      let lists = [].concat(event.file);
      let fileListLen = this[`fileList${event.name}`].length;
      lists.map((item) => {
        this[`fileList${event.name}`].push({
          ...item,
          status: "uploading",
          message: "上传中",
        });
      });
      for (let i = 0; i < lists.length; i++) {
        const result = await this.uploadFilePromise(lists[i].url);
        let item = this[`fileList${event.name}`][fileListLen];
        this[`fileList${event.name}`].splice(
          fileListLen,
          1,
          Object.assign(item, {
            status: "success",
            message: "",
            url: result,
          })
        );
        fileListLen++;
      }
    },
    uploadFilePromise(url) {
      return new Promise((resolve, reject) => {
        let a = uni.uploadFile({
          url: this.$baseUrl + "/common/upload", // 仅为示例，非真实的接口地址
          filePath: url,
          name: "file",
          formData: {},
          header: {
            token: uni.getStorageSync("token"),
          },
          success: (res) => {
            setTimeout(() => {
              try {
                const result = JSON.parse(res.data);
                resolve(result.data.url);
              } catch (error) {
                resolve(res.data);
              }
            }, 1000);
          },
        });
      });
    },
    previewImage(urls, current) {
      uni.previewImage({
        urls,
        current,
      });
    },
    getTaskDetail() {
      this.$api["homeworkHomeworkDetail"]({
        homeworkId: this.homeworkId,
      }).then((res) => {
        const taskDetail = res?.[0] || {};
        if (taskDetail?.files?.length) {
          taskDetail.files = taskDetail.files.map((item) => {
            return this.$uploadUrl + item;
          });
        }
        this.taskDetail = taskDetail;
      });
    },
  },
};
</script>

<style lang="scss" scoped>
.uploaderWrap {
  width: 658rpx;
  height: 100%;
  margin: 0 auto;
  background: rgba(255, 255, 255, 0.8);
  border-radius: 46rpx 46rpx 46rpx 46rpx;
  padding: 25rpx;
  .uploader {
    height: 100%;
    padding: 20rpx;
    border-radius: 31rpx 31rpx 31rpx 31rpx;
    border: 4rpx dashed #e1eaf6;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
  }
}
.subTxt {
  font-weight: 400;
  font-size: 23rpx;
  color: #92a4bb;
  text-align: center;
  padding-top: 20rpx;
}
.taskTitle {
  width: 658rpx;
  font-weight: 600;
  font-size: 38rpx;
  color: #1e3b62;
  margin: 20rpx 45rpx 0;
}
.taskDesc {
  width: 658rpx;
  font-weight: 400;
  font-size: 27rpx;
  color: #1e3b62;
  margin: 10rpx 45rpx 0;
  padding-bottom: 20rpx;
}
.fileWrap {
  display: grid;
  padding: 5rpx 40rpx 20rpx;
  grid-template-columns: repeat(5, 1fr);
  gap: 20rpx;
}
</style>
