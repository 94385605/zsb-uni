<template>
  <view
    class="padding margin-lr-sm margin-top-sm bg-white radius"
    @click="onItem(item)"
  >
    <view class="flex justify-between align-center">
      <text class="text-df text-black text-bold">{{ item.name }}</text>
      <u-icon
        :name="show ? 'arrow-down' : 'arrow-right'"
        size="28rpx"
        color="#BDBCBC"
      />
    </view>
    <view v-show="show">
      <view
        class="padding-top-xs padding-left-xs"
        v-for="(item, index) in item.children"
        :key="`${index}`"
      >
        {{ item.name }}
      </view>
    </view>
  </view>
</template>

<script>
export default {
  props: {
    index: {
      type: Number,
      default: 1,
    },
    item: {
      type: Object,
      default: () => ({}),
    },
  },
  data() {
    return {
      show: false,
    };
  },
  methods: {
    onItem(item) {
      this.$emit("click", item);
      this.show = !this.show;
    },
  },
};
</script>

<style lang="scss" scoped>
.newTitle {
  font-family: PingFang SC, PingFang SC;
  font-weight: 600;
  font-size: 31rpx;
  color: #1e3b62;
  text-align: left;
  font-style: normal;
  text-transform: none;
}
</style>
