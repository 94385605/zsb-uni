<template>
  <view class="bg-white padding radius margin-bottom">
    <view class="section-title padding-bottom-sm">
      {{ `我的${workType === "compulsoryWorks" ? "必修" : "选修"}任务` }}
    </view>
    <view v-if="works.length === 0" class="flex justify-center padding">
      <text>暂无任务</text>
    </view>
    <view class="task-item" v-for="item in works" :key="item.homeworkId">
      <QuiImg
        src="https://chuhunet.com/xsb/uploads/4628f7cb-8188-43b3-a83b-d7e303b9cb7d.png"
        width="200rpx"
        height="200rpx"
        mode="aspectFill"
        class="radius margin-right-sm"
      ></QuiImg>
      <view class="task-content">
        <text class="task-title">{{ item.title }}</text>
        <view class="flex-sub">
          <view class="task-description">
            <text>{{ item.desc }}</text>
          </view>
        </view>
        <view class="task-footer">
          <view class="student-count">
            <u-icon color="#92A4BB" name="bookmark"></u-icon>
            <text style="margin-left: 6rpx"
              >{{ item.studentCount || 0 }}人已学习</text
            >
          </view>
          <view class="process-btn" @click="handleProcess(item)">开始处理</view>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  name: "RequiredTaskItem",
  props: {
    workType: {
      type: String,
      default: "compulsoryWorks", // compulsoryWorks, optionalWorks
    },
  },
  data() {
    return {
      works: [],
    };
  },
  computed: {},
  mounted() {
    this.setWorks();
  },
  methods: {
    setWorks() {
      this.works = uni.getStorageSync(this.workType) || [];
    },
    handleProcess(item) {
      this.$navTo("tasking", {
        homeworkId: item.homeworkId,
      });
    },
  },
};
</script>

<style lang="scss" scoped>
.task-item {
  display: flex;
  background-color: #ffffff;
  margin-bottom: 20rpx;

  .task-image {
    width: 160rpx;
    height: 160rpx;
    border-radius: 8rpx;
    margin-right: 20rpx;
    flex-shrink: 0;
  }

  .task-content {
    flex: 1;
    display: flex;
    flex-direction: column;

    .task-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 10rpx;

      .task-date {
        font-size: 26rpx;
        color: #333;
        font-weight: 500;
      }

      .task-tag {
        font-size: 22rpx;
        color: #ff9900;
        background-color: rgba(255, 153, 0, 0.1);
        padding: 4rpx 12rpx;
        border-radius: 20rpx;
        border: 1rpx solid #ff9900;
      }
    }

    .task-title {
      font-weight: 600;
      font-size: 31rpx;
      color: #1e3b62;
      padding-bottom: 14rpx;
    }

    .task-description {
      font-weight: 400;
      font-size: 27rpx;
      color: #657f9f;
    }

    .task-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;

      .student-count {
        display: flex;
        align-items: center;
        font-weight: 400;
        font-size: 27rpx;
        color: #92a4bb;
      }

      .process-btn {
        width: 168rpx;
        height: 61rpx;
        background: linear-gradient(90deg, #3ea5ff 0%, #3f81f1 100%);
        border-radius: 57rpx 57rpx 57rpx 57rpx;
        font-weight: 500;
        font-size: 27rpx;
        color: #ffffff;
        display: flex;
        align-items: center;
        justify-content: center;
      }
    }
  }
}

.section-title {
  font-family: PingFang SC, PingFang SC;
  font-weight: 600;
  font-size: 34rpx;
  color: #1e3b62;
  text-align: left;
  font-style: normal;
  text-transform: none;
}
</style>
