<template>
  <view
    class="flex align-center justify-between school-item"
    @click="handleItem"
  >
    <image style="height: 115rpx; width: 115rpx" :src="imgSrc" mode=""></image>
    <view class="flex-sub padding-lr-sm">
      <view class="name">
        {{ school.name }}
      </view>
      <view class="tag margin-top-xs">
        {{ school.province_name }}·{{ school.city_name }}
      </view>
      <view class="text-sm desc" style="color: #666">
        {{
          `${school.nature_name}${school.f985 == "1" ? " | 985" : ""}${
            school.f211 == "1" ? " | 211" : ""
          }${school.dual_class_name ? " | " + school.dual_class_name : ""}`
        }}
      </view>
    </view>
    <QuiImg
      src="home-arrow-right1@2x.png"
      width="39rpx"
      height="39rpx"
    ></QuiImg>
  </view>
</template>

<script>
export default {
  props: {
    defClick: {
      type: Boolean,
      default: true,
    },
    school: {
      type: Object,
      default: () => ({}),
    },
  },
  computed: {
    imgSrc() {
      const { school = {}, $schoolHost = "" } = this;
      return `${$schoolHost}${school.school_id}.jpg`;
    },
  },
  methods: {
    handleItem() {
      if (this.defClick)
        this.$navTo("schoolDetail", {
          schoolId: this.school.school_id,
        });
      else this.$emit("school", this.school);
    },
  },
};
</script>

<style lang="scss" scoped>
.school-item {
  min-height: 162rpx;
  display: flex;
  align-content: space-between;
  background-color: white;
  padding: 18rpx;
  margin: 20rpx 30rpx 0;
  // box-shadow: 0rpx 2rpx 7rpx 0rpx rgba(75, 117, 255, 0.12);
  //   border-radius: 31rpx 31rpx 31rpx 31rpx;
  border-bottom: 2rpx solid #eaeef4;
}

.name {
  font-family: Microsoft YaHei, Microsoft YaHei;
  font-weight: bold;
  font-size: 26rpx;
  color: #343432;
  line-height: 30rpx;
  font-style: normal;
  text-transform: none;
}

.desc {
  padding: 12rpx 0 0;
  font-size: 24rpx;
  font-family: Source Han Sans CN;
  font-weight: 400;
  color: #666666;
  line-height: 28rpx;
}

.tag {
  display: inline-block;
  font-size: 22rpx;
  font-weight: 400;
  color: #999999;
  line-height: 22rpx;
  border: 1rpx solid #ebebeb;
  font-family: Source Han Sans CN;
  border-radius: 4rpx;
  padding: 4rpx 8rpx;
  margin-right: 10rpx;
}
</style>
