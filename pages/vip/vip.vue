<template>
  <QuiPage title="开通">
    <view class="relative">
      <QuiImg mode="widthFix" src="vipImgBg.png" width="750rpx"></QuiImg>
      <view
        class="absolute flex align-end"
        style="
          color: RGBA(216, 186, 156, 1);
          left: 100rpx;
          top: 220rpx;
          z-index: 10;
        "
      >
        <text class="text-xl padding-bottom-xs">¥</text>
        <text class="text-sl text-bold padding-left-xs">{{
          product.price || 98
        }}</text>
        <text class="padding-bottom-xs">/年</text>
      </view>
    </view>
    <view class="padding-tb bg-white"></view>
    <template #footer>
      <view class="padding-lr-lg padding-tb u-border-top bg-white">
        <view
          class="flex justify-center align-center padding-bottom-sm"
          v-if="isShowAgree"
        >
          <u-icon
            :name="isAgree ? 'checkmark-circle-fill' : 'checkmark-circle'"
            :color="isAgree ? '#67C23A' : '#666'"
            @click="isAgree = !isAgree"
          ></u-icon>
          <text class="padding-left-xs">同意</text>
          <text class="text-blue" @click="onVipDesc"
            >《优选志愿填报APP服务协议》</text
          >
        </view>
        <view
          @click="tryPay"
          class="padding round flex justify-center align-center"
          style="
            color: rgba(252, 219, 191, 1);
            background-color: rgba(10, 10, 10, 1);
          "
          >￥ {{ product.price || 98 }} 微信支付</view
        >
      </view>
    </template>
  </QuiPage>
</template>

<script>
import commonMixin from "@/mixins/commonMixin.vue";
export default {
  mixins: [commonMixin],
  data() {
    return {};
  },
  onLoad() {
    this.getPro();
  },
  methods: {
    getPro() {
      let v = "1.0.0";
      let channel = "h5";
      // #ifdef APP-PLUS
      v = plus.runtime.version || "1.0.0";
      channel = plus.runtime.channel || "h5";
      // #endif
      this.$api
        .productDetail({
          type: "MEMBER",
          v,
          channel,
        })
        .then((res) => {
          this.product = res;
          this.isShowAgree = res?.isShowAgree || false;
        });
    },
    onVipDesc() {
      this.$navTo("h5", {
        h5: "VIP",
        title: "服务协议",
      });
    },
  },
};
</script>

<style></style>
