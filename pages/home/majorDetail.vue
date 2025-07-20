<template>
  <QuiPage
    :title="major.name"
    headerBackground="rgba(255,255,255,0)"
    :background="bgBlueLg"
  >
    <template #headerSuf>
      <view
        class="text-xl text-bold flex flex-direction bg-white margin-top"
        style="border-radius: 31rpx 31rpx 0rpx 0rpx"
      >
        <u-tabs
          :activeStyle="{ color: '#3C80F5' }"
          :list="tabList"
          @change="tabChange"
        ></u-tabs>
      </view>
    </template>
    <view v-show="tabCurrent === 0">
      <view
        class="margin radius padding-top bg-white flex justify-between flex-wrap"
      >
        <view
          class="flex align-center padding-left-lg padding-bottom"
          style="width: 50%"
          v-for="(item, index) in infoList"
          :key="index"
        >
          <QuiImg
            :src="`major-${item.icon}.png`"
            width="60rpx"
            height="60rpx"
          />
          <view
            class="flex flex-direction padding-left-sm"
            style="font-size: 30rpx"
          >
            <text>{{ item.label }}</text>
            <text class="text-gray text-sm">{{ major[item.value] }}</text>
          </view>
        </view>
      </view>
      <view class="padding margin bg-white u-border-top">
        <view class="sectionTitle">
          <QuiImg
            src="major_icon5@2x.png"
            width="38rpx"
            height="38rpx"
          ></QuiImg>
          <text>专业解读</text>
        </view>
        <view class="item-content">{{ major.is_what }}</view>
      </view>
      <view class="padding margin bg-white u-border-top">
        <view class="sectionTitle">
          <QuiImg
            src="major_icon6@2x.png"
            width="38rpx"
            height="38rpx"
          ></QuiImg>
          <text>开设课程</text>
        </view>
        <view class="item-content">{{ major.learn_what }}</view>
      </view>
    </view>
    <view class="" v-show="tabCurrent === 1">
      <view class="padding margin bg-white radius">
        <view class="sectionTitle">
          <QuiImg
            src="major_icon7@2x.png"
            width="38rpx"
            height="38rpx"
          ></QuiImg>
          <text>就业方向</text>
        </view>
        <view class="item-content" v-html="major.job"></view>
      </view>
    </view>
    <view class="" v-show="tabCurrent === 2">
      <view class="padding margin bg-white radius">
        <view class="sectionTitle">
          <QuiImg
            src="major_icon8@2x.png"
            width="38rpx"
            height="38rpx"
          ></QuiImg>
          <text>专业详情</text>
        </view>
        <view class="item-content" v-html="major.content"></view>
      </view>
    </view>
  </QuiPage>
</template>

<script>
import zPagingMixin from "@/mixins/zPagingMixin.vue";
import QuiPage from "../../components/ui/QuiPage.vue";
export default {
  mixins: [zPagingMixin],
  data() {
    return {
      tabList: [
        {
          name: "专业概况",
        },
        {
          name: "就业前景",
        },
        {
          name: "开设院校",
        },
      ],
      infoList: [
        {
          label: "学历层次",
          value: "level1_name",
          icon: "level",
        },
        {
          label: "修业年限",
          value: "limit_year",
          icon: "year",
        },
        {
          label: "授予学位",
          value: "degree",
          icon: "degree",
        },
        {
          label: "男女比例",
          value: "rate",
          icon: "rate",
        },
      ],
      spcode: "",
      major: {},
    };
  },
  onLoad(options) {
    const { spcode = "" } = options;
    this.spcode = spcode || "";
    this.getDetail();
  },
  methods: {
    getDetail() {
      this.$api
        .specialDetail({
          $id: `${this.spcode}.json`,
        })
        .then((res) => {
          this.major = res;
        });
    },
  },
};
</script>

<style lang="scss" scoped>
::v-deep .u-tabs__wrapper__nav__item {
  flex: 1;
}

::v-deep .content-wrapper {
  background-color: white;
}
.sectionTitle {
  font-weight: 500;
  font-size: 34rpx;
  color: #1e3b62;
  display: flex;
  align-items: center;
  padding-bottom: 15rpx;
  text {
    padding-left: 10rpx;
  }
}
.item-content {
  font-weight: 400;
  font-size: 27rpx;
  color: #1e3b62;
  line-height: 42rpx;
}
</style>
