<template>
  <QuiPage
    title="任务处理"
    :background="bgBlueLg"
    headerBackground="rgba(255,255,255,0)"
  >
    <template #right>
      <view class="text-blue">保存</view>
    </template>
    <template #topper>
      <view class="taskTitle"> 2025-04-16 冲刺班语文作业 </view>
      <view class="taskDesc">
        冲刺班语文作业简介冲刺班语文作业简介冲刺班语文作业简介
      </view>
    </template>
    <view class="uploaderWrap">
      <view class="flex flex-direction align-center uploader">
        <QuiImg
          src="pic_upload@2x.png"
          width="137.4rpx"
          height="137.4rpx"
        ></QuiImg>
        <text class="text-blue margin-top-xs text-sm">点击上传作业图片</text>
      </view>
    </view>
    <template #footer>
      <view class="subTxt">张三老师于2025-04-18发布 · 198人已提交</view>
      <view class="quinn-btn-blue">提交</view>
      <u-safe-bottom></u-safe-bottom>
    </template>
  </QuiPage>
</template>

<script>
import commonMixin from "@/mixins/commonMixin";
export default {
  mixins: [commonMixin],
  data() {
    return {};
  },
  methods: {},
};
</script>

<style lang="scss" scoped>
.uploaderWrap {
  width: 658rpx;
  height: 100%;
  margin: 0 auto;
  background: rgba(255, 255, 255, 0.8);
  border-radius: 46rpx 46rpx 46rpx 46rpx;
  padding: 45rpx;
  .uploader {
    height: 100%;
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
</style>
