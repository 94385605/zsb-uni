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
      <QuiUploader
        accept="image"
        :count="10"
        @fileListChange="onFileListChange"
      />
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
      files: [],
    };
  },
  onLoad(e) {
    this.homeworkId = e?.homeworkId || "";
    this.getTaskDetail();
  },
  methods: {
    onSubmit() {
      console.log(this.files);
      if (!this.files.length) {
        this.$u.toast("请上传作业图片");
        return;
      }
      this.$api["/homework/submitHomework"]({
        homeworkId: this.homeworkId,
        files: this.files.map((item) => item.url),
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
    onFileListChange(e) {
      this.files = e;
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
