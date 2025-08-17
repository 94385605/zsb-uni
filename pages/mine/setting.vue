<template>
  <QuiPage :title="title">
    <view
      @click="handleItem(item)"
      class="bg-white padding margin-sm radius-sm"
      v-for="(item, index) in list"
      :key="index"
    >
      {{ item }}
    </view>
    <u-modal v-bind="modal" v-on="modal.on"></u-modal>
  </QuiPage>
</template>

<script>
import commonMixin from "@/mixins/commonMixin.vue";
export default {
  mixins: [commonMixin],
  data() {
    return {
      title: "设置",
      list: ["注销账号", "退出登录"],
    };
  },
  computed: {},
  onLoad() {},
  methods: {
    handleItem(item) {
      switch (item) {
        case "注销账号":
          this.showModal({
            content: `确认${item}?`,
            confirm: () => {
              this.hideModal();
              const { userId } = uni.getStorageSync("userInfo") || {};
              this.$api["/user/deleteUser"]({ userId }).then((res) => {
                uni.removeStorageSync("token");
                this.$reLaunch("home");
              });
            },
          });
          break;
        case "退出登录":
          this.showModal({
            content: `确认${item}?`,
            confirm: () => {
              this.hideModal();
              uni.removeStorageSync("token");
              uni.clearStorageSync();
              this.$reLaunch("home");
            },
          });
          break;
        case "关于":
          this.$navTo("about");
          break;
        default:
          break;
      }
    },
  },
};
</script>

<style lang="scss" scoped>
::v-deep .quinn {
  color: #333;
}
</style>
