<template>
  <view
    :class="['flex justify-between padding-tb', solid && 'solid-bottom']"
    @click="onNewsDetail(item)"
  >
    <view class="flex-sub flex flex-direction justify-between padding-right">
      <view class="newTitle">
        {{ item.title }}
      </view>
      <view class="flex-sub padding-tb-xs" style="color: #646464">
        {{ item.tag }}
      </view>
      <view class="flex align-center text-sm" style="color: #646464">
        <QuiImg
          class="margin-right-xs"
          src="eye@2x.png"
          width="30rpx"
          height="30rpx"
        >
        </QuiImg>
        <text style="width: 130rpx">{{ item.views || 0 }}</text>
        <QuiImg
          class="margin-right-xs"
          src="time@2x.png"
          width="30rpx"
          height="30rpx"
        >
        </QuiImg>
        <text>{{ $moment(item.createdAt).format("YYYY-MM-DD") }}</text>
      </view>
    </view>
    <QuiImg
      :src="item.imgUrl || 'news_default@2x.png'"
      width="190rpx"
      height="190rpx"
    ></QuiImg>
  </view>
</template>

<script>
export default {
  props: {
    index: {
      type: Number,
      default: 1,
    },
    solid: {
      type: Boolean,
      default: true,
    },
    item: {
      type: Object,
      default: () => ({}),
    },
  },
  methods: {
    onNewsDetail({ newsId }) {
      this.$api["newsNewsDetail"]({
        newsId,
      }).then(({ content }) => {
        this.$navTo("h5", {
          src: this.$baseUrl + content,
          title: "资讯中心",
        });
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
