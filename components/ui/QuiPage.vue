<template>
  <view class="page-wrapper" :style="style">
    <view class="header-wrapper" :style="headerStyle">
      <slot name="header">
        <u-status-bar></u-status-bar>
        <view class="flex align-center padding-sm relative">
          <slot name="left">
            <view
              @click="$back()"
              class="nav-left flex align-center padding-left-sm"
              v-if="back"
            >
              <text class="text-xxl">
                <text class="cuIcon-back"></text>
              </text>
              <text>{{ backTitle }}</text>
            </view>
          </slot>
          <view class="nav-title" @click="$emit('handleTitle')">
            <slot name="center">
              <text>{{ title }}</text>
            </slot>
          </view>
          <view
            class="nav-right flex align-center padding-right-sm"
            @click="$emit('handleRight')"
          >
            <slot name="right">
              <text></text>
            </slot>
          </view>
        </view>
      </slot>
      <slot name="headerSuf"></slot>
    </view>
    <slot name="topper"></slot>
    <view class="content-wrapper">
      <scroll-view
        class="h-full relative"
        :lower-threshold="100"
        :scroll-into-view="scrollIntoView"
        :scroll-y="scrollY"
        @scrolltolower="onScrolltolower"
        @scroll="onScroll"
      >
        <slot name="default"></slot>
      </scroll-view>
    </view>
    <slot name="footer"></slot>
  </view>
</template>

<script>
import { LOCAL_HOST, CDN_HOST } from "@/utils/define.js";
export default {
  options: {
    virtualHost: true,
  },
  props: {
    scrollIntoView: {
      type: String,
      default: "",
    },
    title: {
      type: String,
      default: "优选志愿填报",
    },
    scrollY: {
      type: Boolean,
      default: true,
    },
    back: {
      type: Boolean,
      default: true,
    },
    menuHeight: {
      type: Boolean,
      default: false,
    },
    headerBackground: {
      type: String,
      default: "#fff",
    },
    headerColor: {
      type: String,
      default: "#303133",
    },
    backTitle: {
      type: String,
      default: "",
    },
    background: {
      type: String,
      default: "",
    },
    backgroundImage: {
      type: String,
      default: "",
    },
  },
  data() {
    return {
      headerTop: 0,
    };
  },
  computed: {
    headerStyle() {
      let res = "z-index:10076;";
      const { menuHeight, headerBackground, headerColor, headerTop } = this;
      res += `color: ${headerColor};`;
      res += `background: ${headerBackground};`;
      if (menuHeight) res += `padding-top:  ${headerTop || 0}px;`;
      return res;
    },
    style() {
      let res = "";
      const { background, backgroundImage, $cdnHost = "" } = this;
      if (background) res += `background: ${background};`;
      if (backgroundImage)
        res += `background-image: url(${this.$bgimgHost}${backgroundImage});`;
      // ,url(//chuhunet.com/api/schoolLogo/31.jpg)
      return res;
    },
  },
  mounted() {
    // #ifdef MP-WEIXIN
    const menuButtonInfo = uni.getMenuButtonBoundingClientRect();
    this.headerTop = menuButtonInfo.height || 0;
    // #endif
  },
  methods: {
    onScroll() {
      this.$emit("scroll", ...arguments);
    },
    onScrolltolower() {
      this.$emit("scrolltolower", ...arguments);
    },
  },
};
</script>

<style lang="scss" scoped>
.nav-left {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  font-family: AlibabaPuHuiTiR;
  font-size: 30rpx;
  font-weight: normal;
  letter-spacing: 0em;
}

.nav-right {
  position: absolute;
  top: 0;
  bottom: 0;
  right: 0;
  font-family: AlibabaPuHuiTiR;
  font-size: 30rpx;
  font-weight: normal;
  letter-spacing: 0em;
}

.nav-title {
  min-height: 1em;
  max-width: 60%;
  margin: 0 auto;
  font-family: AlibabaPuHuiTiM;
  font-size: 36rpx;
  line-height: 1em;
  font-weight: 500;
  letter-spacing: 0em;
}
</style>
