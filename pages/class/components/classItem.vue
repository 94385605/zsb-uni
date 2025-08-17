<template>
  <view class="class-item bg-white padding-sm radius" @click="onItem">
    <view class="class-image">
      <QuiImg src="video_cover.png" width="100%" mode="widthFix"></QuiImg>
      <view class="classTitle">{{ classInfo.title }}</view>
      <text class="student-count">{{ classInfo.views }}人学过</text>
    </view>
    <view class="class-title flex-sub">{{ classInfo.title }}</view>
    <view class="class-rating">
      <view class="stars">
        <view v-for="n in 5" :key="n" class="star-container">
          <!-- 整星 -->
          <text
            v-if="n <= Math.floor(classInfo.rating || 4)"
            class="star active"
            >★</text
          >
          <!-- 半星 -->
          <text
            v-else-if="
              n <= Math.floor(classInfo.rating || 4) + 0.5 &&
              (classInfo.rating || 4) % 1 >= 0.5
            "
            class="star half-active"
          >
            <text class="half">★</text>
          </text>
          <!-- 空星 -->
          <text v-else class="star">★</text>
        </view>
      </view>
      <text class="rating-score">{{ (classInfo.rating || 4).toFixed(1) }}</text>
    </view>
  </view>
</template>

<script>
import { H5_HOST } from "@/utils/define.js";
import { pagesMap } from "@/utils/pagesMap.js";
export default {
  name: "ClassItem",
  props: {
    classInfo: {
      type: Object,
      default: () => ({
        title: "",
        image: "",
        rating: 0,
        studentCount: 0,
      }),
    },
  },
  methods: {
    onItem() {
      this.$api["/video/videoPermission"]({
        videoId: this.classInfo.videoId,
      }).then((res) => {
        if (res?.canWatch) {
          this.$navTo("classDetail", {
            videoId: this.classInfo.videoId,
          });
        } else uni.toast("暂无权限");
      });
      return;
      this.$navTo("classDetail", {
        videoId: this.classInfo.videoId,
      });
    },
  },
};
</script>

<style lang="scss" scoped>
.class-item {
  width: 100%;
  overflow: hidden;
  background-color: #fff;
  display: flex;
  flex-direction: column;
  justify-content: space-between;

  .class-image {
    position: relative;
    overflow: hidden;
    border-radius: 16rpx;
    .classTitle {
      position: absolute;
      width: 80%;
      top: 50%;
      transform: translateY(-65%);
      left: 10%;
      font-weight: 600;
      font-size: 34rpx;
      color: #ffffff;
      text-align: center;
      font-style: normal;
      text-transform: none;
      display: -webkit-box;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 2;
      line-clamp: 2;
      overflow: hidden;
    }

    image {
      width: 100%;
      height: 100%;
    }

    .student-count {
      position: absolute;
      right: 0;
      bottom: 0;
      left: 0;
      height: 40rpx;
      background: rgba(30, 59, 98, 0.4);
      text-align: center;
      line-height: 40rpx;
      font-weight: 400;
      font-size: 23rpx;
      color: #ffffff;
    }
  }

  .class-title {
    font-size: 28rpx;
    font-weight: bold;
    color: #333;
    line-height: 1.4;
    display: block;
    // 文本超出两行显示省略号
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    line-clamp: 2;
    overflow: hidden;
    padding: 15rpx 0 0;
  }

  .class-rating {
    display: flex;
    align-items: center;

    .stars {
      display: flex;
      align-items: center;
      margin-right: 10rpx;

      .star-container {
        position: relative;
        margin-right: 4rpx;
      }

      .star {
        font-size: 24rpx;
        color: #ddd;

        &.active {
          color: #ff9900;
        }

        &.half-active {
          position: relative;
          overflow: hidden;

          .half {
            position: absolute;
            left: 0;
            overflow: hidden;
            width: 50%;
            color: #ff9900;
          }
        }
      }
    }

    .rating-score {
      color: #ff9900;
      font-size: 28rpx;
      font-weight: bold;
    }
  }
}
</style>
