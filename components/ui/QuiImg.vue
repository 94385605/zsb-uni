<template>
  <view
    class="flex align-center"
    @click="$emit('click')"
    v-if="prefix || suffix"
  >
    <text :style="'padding-right:' + preSpace">{{ prefix }}</text>
    <image
      :src="imgSrc"
      :mode="mode"
      :style="style"
      @error="onErr"
      @click="$emit('click')"
    ></image>
    <text :style="'padding-left:' + sufSpace">{{ suffix }}</text>
  </view>
  <image
    v-else
    class="img"
    @error="onErr"
    @click="$emit('click')"
    :src="imgSrc"
    :mode="mode"
    :style="style"
  >
  </image>
</template>

<script>
import { LOCAL_HOST, CDN_HOST } from "@/utils/define.js";

export default {
  props: {
    src: {
      type: String,
      default: "",
    },
    mode: {
      type: String,
      default: "heightFix",
    },
    prefix: {
      type: String,
      default: "",
    },
    preSpace: {
      type: String,
      default: "8rpx",
    },
    suffix: {
      type: String,
      default: "",
    },
    sufSpace: {
      type: String,
      default: "8rpx",
    },
    width: {
      type: String,
      default: "",
    },
    height: {
      type: String,
      default: "",
    },
  },
  data() {
    return {
      HOST: LOCAL_HOST,
    };
  },
  computed: {
    imgSrc() {
      if (this.src.startsWith("http")) return this.src;
      let res = this.HOST + this.src;
      const imageVersion = uni.getStorageSync("imageVersion") || "3";
      if (!res.includes("?")) res += "?";
      res += `imageVersion=${imageVersion}`;
      return res;
    },
    style() {
      let res = "vertical-align: middle;";
      const { width, height } = this;
      if (width) res += `width: ${width};`;
      if (height) res += `height: ${height};`;
      return res;
    },
  },
  methods: {
    onErr(e) {
      console.log(e, this.src);
      this.HOST = CDN_HOST;
    },
  },
};
</script>

<style lang="scss" scoped>
image {
  display: inline-block;
}
</style>
