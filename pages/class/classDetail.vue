<template>
  <QuiPage title="课件详情" background="#fff">
    <template #header v-if="isWebview">
      <view></view>
    </template>
    <template #right>
      <view
        v-if="isLogin"
        :class="isCollect ? 'text-red' : 'text-blue'"
        @click="handleCollect"
      >
        {{ isCollect ? "取消收藏" : "收藏" }}
      </view>
    </template>
    <view
      v-if="isWebview"
      :class="[
        isCollect ? 'text-red' : 'text-blue',
        'padding-top-xl padding-right flex justify-end align-center',
      ]"
      @click="handleCollect"
    >
      {{ isCollect ? "已收藏" : "收藏" }}
    </view>
    <view v-if="videoInfo" class="padding">
      <video
        v-if="videoInfo.file.length"
        id="classVideo"
        :src="videoUrl"
        @error="videoErrorCallback"
        controls
        @loadedmetadata="onVideoLoaded"
        :poster="$uploadUrl + videoInfo.coverImg"
        class="margin-top-lg radius w-full"
      ></video>
      <view class="margin-top-sm text-black text-lg text-bold">
        {{ videoInfo.title }}
      </view>
      <view class="margin-top-xs text-gray text-sm">
        {{ videoInfo.desc }}
      </view>
      <!-- <view
        class="margin-top-lg padding-bottom-xs text-gray text-sm u-border-bottom"
      >
        视频时长：{{ videoDuration }}
      </view> -->
      <!-- <view class="margin-top text-df" style="color: #1e3b62"> 学习进度 </view>
      <u-line-progress
        class="margin-top-xs"
        :percentage="30"
        activeColor="#3F81F1"
      ></u-line-progress> -->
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
      videoDuration: "",
      isWebview: false,
    };
  },
  computed: {
    videoUrl() {
      // 删除末尾斜杠，避免双斜杠问题
      const baseUrl = this.$uploadUrl.endsWith("/")
        ? this.$uploadUrl.slice(0, -1)
        : this.$uploadUrl;
      return baseUrl + encodeURIComponent(this.videoInfo.file[0]);
    },
  },
  onLoad(options) {
    this.isWebview = options.isWebview || "";
    this.videoId = options.videoId;
    this.getDetail();
  },
  methods: {
    oncopy(text) {
      uni.setClipboardData({
        data: text,
      });
    },
    onVideoLoaded(e) {
      // 获取视频时长（单位：秒）
      const duration = e.detail.duration;
      // 转换为时分秒格式
      this.videoDuration = this.formatDuration(duration);
    },

    // 格式化时间为时:分:秒
    formatDuration(seconds) {
      const hours = Math.floor(seconds / 3600);
      const minutes = Math.floor((seconds % 3600) / 60);
      const secs = Math.floor(seconds % 60);

      return [
        hours > 0 ? String(hours).padStart(2, "0") : "",
        String(minutes).padStart(2, "0"),
        String(secs).padStart(2, "0"),
      ]
        .filter(Boolean)
        .join(":");
    },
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
    videoErrorCallback(e) {
      uni.toast("视频加载失败");
      this.oncopy(JSON.stringify(e));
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
