<template>
  <QuiPage
    title="单词打卡"
    :background="bgBlueLg"
    headerBackground="rgba(255,255,255,0)"
  >
    <template #topper>
      <view class="padding-lg"></view>
    </template>
    <view class="h-full bg-white radius margin-lr-lg padding-sm">
      <view class="word"> Final </view>
      <view class="wordInfo">
        <view
          v-for="(info, index) in wordInfo.infos"
          :key="index"
          class="flex align-center padding-top"
        >
          <view class="label">{{ info.label }}</view>
          <view class="value">{{ info.value }}</view>
        </view>
      </view>
    </view>
    <template #footer>
      <view class="padding-xs"></view>
      <view class="quinn-btn-blue">下一个</view>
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
      wordInfo: {
        value: "Final",
        infos: [
          {
            label: "n.",
            value: "(英、美、巴、印、俄、加、法）怀勒（人名)",
          },
          {
            label: "adj.",
            value: "(final）最终的；決定性的；不可更改的",
          },
          {
            label: "n.",
            value: "(final）决赛；期末考试；当日报纸的末版",
          },
        ],
      },
    };
  },
  methods: {},
};
</script>

<style lang="scss" scoped>
.word {
  font-family: PingFang SC, PingFang SC;
  font-weight: 600;
  font-size: 92rpx;
  color: #1e3b62;
  text-align: center;
  padding: 60rpx 0 50rpx;
  border-bottom: 2rpx solid #eaeef4;
}
.wordInfo {
  .label {
    min-width: 65rpx;
    font-family: PingFang SC, PingFang SC;
    font-weight: 400;
    font-size: 27rpx;
    color: #92a4bb;
    text-align: left;
    font-style: normal;
    text-transform: none;
  }
  .value {
    font-family: PingFang SC, PingFang SC;
    font-weight: 400;
    font-size: 27rpx;
    color: #1e3b62;
    text-align: left;
    font-style: normal;
    text-transform: none;
  }
}
</style>
