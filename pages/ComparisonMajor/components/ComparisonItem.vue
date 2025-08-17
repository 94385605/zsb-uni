<template>
  <view class="padding margin-lr-sm margin-top-sm bg-white radius">
    <view class="flex justify-between align-center" @click="onItem(item)">
      <text class="text-df text-black text-bold">{{ item.name }}</text>
      <u-icon
        :name="show ? 'arrow-down' : 'arrow-right'"
        size="28rpx"
        color="#BDBCBC"
      />
    </view>
    <view v-show="show">
      <view
        class="padding-top-sm padding-left-sm"
        v-for="(e, i) in item.children"
        :key="`${i}`"
        @click="onMajorItem(e)"
      >
        {{ e.name }}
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
      // this.show = !this.show;
      uni.setStorageSync("ComparisonMajorResult", item?.children || []);
      this.$navTo("ComparisonMajorResult");
    },
    onMajorItem({ name = "" }) {
      this.$navTo("ComparisonSchool", {
        name,
      });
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
