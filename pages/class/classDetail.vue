<template>
  <QuiPage
    title="课件详情"
    :background="bgBlueLg"
    headerBackground="rgba(255,255,255,0)"
  >
    <template #right>
      <view
        :class="isCollect ? 'text-red' : 'text-blue'"
        @click="handleCollect"
      >
        {{ isCollect ? "已收藏" : "收藏" }}
      </view>
    </template>
    <view v-if="videoInfo" class="padding">
      <video
        v-if="videoInfo.file.length"
        id="classVideo"
        :src="$uploadUrl + videoInfo.file[0]"
        @error="videoErrorCallback"
        controls
        class="margin-top-lg radius w-full"
      ></video>
      <view class="margin-top-sm text-black text-lg text-bold">
        {{ videoInfo.title }}
      </view>
      <view class="margin-top-xs text-gray text-sm">
        {{ videoInfo.desc }}
      </view>
      <view
        class="margin-top-lg padding-bottom-xs text-gray text-sm u-border-bottom"
      >
        视频时长：29:09
      </view>
      <view class="margin-top text-df" style="color: #1e3b62"> 学习进度 </view>
      <u-line-progress
        class="margin-top-xs"
        :percentage="30"
        activeColor="#3F81F1"
      ></u-line-progress>
    </view>
  </QuiPage>
</template>

<script>
import commonMixin from "@/mixins/commonMixin.vue";
export default {
  mixins: [commonMixin],
  data() {
    return {
      videoInfo: null,
      isCollect: false,
    };
  },
  computed: {},
  onLoad() {
    this.videoId = this.$route.query.videoId;
    this.getDetail();
  },
  methods: {
    handleCollect() {
      if (this.isCollect) {
        this.$api["/collect/deleteCollect"]({
          videoId: this.videoId,
        }).then((res) => {
          uni.toast("取消成功");
          this.isCollect = false;
        });
        return;
      }
      this.$api["/collect/addCollect"]({
        videoId: this.videoId,
      }).then((res) => {
        this.isCollect = true;
        uni.toast("收藏成功");
      });
    },
    videoErrorCallback() {
      uni.toast("视频加载失败");
    },
    getDetail() {
      this.$api["/video/videoDetail"]({
        videoId: this.videoId,
      }).then((res) => {
        this.videoInfo = res;
        this.isCollect = res?.isCollect || false;
      });
    },
  },
};
</script>

<style lang="scss" scoped></style>
