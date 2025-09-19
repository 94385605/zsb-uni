<template>
  <QuiPage background="#7BE0FF">
    <view slot="header"></view>
    <view class="relative" v-if="userInfo.isVip">
      <QuiImg src="vip_open@2x.png" width="750rpx" height="530.53rpx"></QuiImg>
      <view class="timeTxt">{{ timeTxt }}</view>
    </view>
    <view class="relative" v-else>
      <QuiImg
        src="vip_normal@2x.png"
        width="750rpx"
        height="530.53rpx"
      ></QuiImg>
      <view class="btn1">
        <QuiImg
          src="vip_btn_small@2x.png"
          width="397rpx"
          height="80.15rpx"
        ></QuiImg>
        <view class="btn-txt" @click="tryPay">{{ txt }}</view>
      </view>
    </view>
    <view class="flex flex-direction align-center justify-center">
      <QuiImg
        src="vip_feature@2x.png"
        width="673.66rpx"
        height="1759.54rpx"
      ></QuiImg>
      <QuiImg
        class="margin-tb-lg"
        src="vip_tips@2x.png"
        width="673.66rpx"
        height="677.54rpx"
      ></QuiImg>
    </view>
    <view
      slot="footer"
      class="bg-white padding flex flex-direction align-center"
    >
      <view
        @click="isAgree = !isAgree"
        class="flex justify-center align-center padding-bottom-xs"
      >
        <u-icon
          v-if="isAgree"
          name="checkmark-circle-fill"
          color="#0284FE"
        ></u-icon>
        <u-icon v-else name="checkmark-circle"></u-icon>
        <text class="padding-left-xs"
          >我已阅读<text class="text-blue" @click.stop="goVip()"
            >《用户服务协议》</text
          ></text
        >
      </view>
      <view class="flex justify-center align-center relative">
        <QuiImg
          src="vip_btn_big@2x.png"
          width="688.93rpx"
          height="91.6rpx"
        ></QuiImg>
        <view class="btn-txt" @click="tryPay">{{ txt }}</view>
      </view>
    </view>
    <u-modal v-bind="modal" v-on="modal.on">
      <view class="text-left"
        >请阅读并同意<text class="text-blue" @click.stop="goVip()"
          >《用户服务协议》</text
        >后进行用户购买</view
      >
    </u-modal>
  </QuiPage>
</template>

<script>
import commonMixin from "@/mixins/commonMixin.vue";
export default {
  mixins: [commonMixin],
  data() {
    return {
      isShowAgree: true,
    };
  },
  computed: {
    timeTxt() {
      const { vipEndTime } = this.userInfo;
      return `${vipEndTime}到期`;
    },
    txt() {
      const { isVip = false } = this.userInfo;
      const { price = 128 } = this.product;
      return `￥${price || 128}/年 立即${isVip ? "续费" : "开通"}`;
    },
  },
  onLoad() {},
  onShow() {
    this.getProduct();
    this.getUserInfo();
  },
  methods: {
    onPaySuccess() {
      this.getUserInfo();
    },
    onVipDesc() {
      this.$navTo("h5", {
        h5: "VIP",
        title: "用户服务协议",
      });
    },
  },
};
</script>

<style lang="scss">
.btn1 {
  position: absolute;
  z-index: 1;
  bottom: 34.5rpx;
  left: 50%;
  margin-left: -198.5rpx;
}

.timeTxt {
  position: absolute;
  z-index: 2;
  left: 95rpx;
  bottom: 175rpx;
  font-weight: 400;
  font-size: 25rpx;
  color: #214999;
  line-height: 29rpx;
}

.btn-txt {
  position: absolute;
  z-index: 2;
  top: 0;
  left: 0;
  bottom: 0;
  right: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  font-family: Alibaba PuHuiTi 2, Alibaba PuHuiTi 20;
  font-weight: 600;
  font-size: 38rpx;
  color: #ffffff;
  line-height: 45rpx;
}
</style>
