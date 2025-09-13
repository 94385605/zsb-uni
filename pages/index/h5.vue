<template>
  <view class="h5-container">
    <!-- loading遮罩层 -->
    <view class="loading-overlay" v-if="loading">
      <view class="loading-content">
        <view class="loading-icon"></view>
        <text class="loading-text">加载中...</text>
      </view>
    </view>

    <!-- WebView -->
    <web-view
      :update-title="false"
      :src="webViewSrc"
      @message="handleMessage"
      @load="handleLoaded"
    ></web-view>
  </view>
</template>

<script>
import * as DEF from "@/utils/define.js";
import commonMixinVue from "@/mixins/commonMixin.vue";
export default {
  mixins: [commonMixinVue],
  data() {
    return {
      h5: "",
      src: "",
      title: "",
      loading: true, // 默认加载状态为true
    };
  },
  computed: {
    webViewSrc() {
      const token = uni.getStorageSync("token");
      let res = this.src || DEF[this.h5] || "";
      if (res.includes("fileUrl")) return res;
      if (!res.includes("?")) res += "?";
      res += `&t=${parseInt(+new Date() / 60000)}&token=${token}`;
      console.log("h5-url: ", res);
      return res;
    },
  },
  watch: {
    title: {
      immediate: true,
      handler(title) {
        const obj = {
          AGREEMENT: "服务协议",
          PRIVACY: "隐私协议",
        };
        setTimeout(() => {
          uni.setNavigationBarTitle({
            title: title || obj[this.h5] || "专升本考试宝典",
          });
        }, 100);
      },
    },
  },
  onLoad(opts) {
    if (opts?.token) uni.setStorageSync("token", opts.token);
    this.onLoaded(opts);
  },
  mounted() {
    console.log(this.webViewSrc);
    // 设置超时，如果10秒后还没加载完，也隐藏loading
    setTimeout(() => {
      this.loading = false;
    }, 10000);
  },
  methods: {
    // WebView加载完成
    handleLoaded(e) {
      console.log("网页加载完成");
      // 关闭loading
      this.loading = false;
    },

    // 处理WebView消息
    handleMessage(e) {
      console.log("收到WebView消息", e.detail);
    },
  },
};
</script>

<style lang="scss" scoped>
.h5-container {
  position: relative;
  width: 100%;
  height: 100vh;
}

.loading-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(255, 255, 255, 0.9);
  z-index: 999;
  display: flex;
  justify-content: center;
  align-items: center;
}

.loading-content {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.loading-icon {
  width: 60rpx;
  height: 60rpx;
  border-radius: 50%;
  border: 6rpx solid #f1f1f1;
  border-top-color: #5e7cfe;
  animation: spin 1s infinite linear;
}

.loading-text {
  margin-top: 20rpx;
  font-size: 28rpx;
  color: #666;
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
</style>
