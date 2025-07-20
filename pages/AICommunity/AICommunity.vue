<template>
  <QuiPage :back="false" background="#F4F8FB">
    <template #header>
      <view></view>
    </template>

    <!-- AI问答区域 -->
    <view class="ai-qa-section">
      <u-status-bar></u-status-bar>
      <view class="imgWrap">
        <view
          v-for="(question, index) in hotQuestions"
          :key="index"
          class="question-item"
          @click="handleQuestionClick(question)"
        >
          <text>{{ question.title }}</text>
          <QuiImg
            src="arrow_right_purple@2x.png"
            width="38rpx"
            height="38rpx"
          ></QuiImg>
        </view>
        <view class="btn">
          <text>我要提问</text>
          <QuiImg
            src="arrow_right_circle@2x.png"
            width="61rpx"
            height="61rpx"
          ></QuiImg>
        </view>
      </view>
    </view>

    <!-- 必修任务区域 -->
    <view class="bg-white padding radius margin-top">
      <view class="section-title margin-bottom"> 我的必修任务 </view>
      <RequiredTaskItem
        v-for="(task, index) in requiredTasks"
        :key="index"
        :taskInfo="task"
        @process="handleTaskProcess"
      />
    </view>
    <view class="bg-white padding radius margin-top">
      <view class="section-title margin-bottom"> 我的选修任务 </view>
      <RequiredTaskItem
        v-for="(task, index) in requiredTasks"
        :key="index"
        :taskInfo="task"
        @process="handleTaskProcess"
      />
    </view>
  </QuiPage>
</template>

<script>
import RequiredTaskItem from "./components/RequiredTaskItem.vue";
export default {
  components: {
    RequiredTaskItem,
  },
  data() {
    return {
      hotQuestions: [
        {
          title: "财会专业哪所学校的比较好？",
          id: 1,
        },
        {
          title: "农林类的本科专业就业趋势是什么样的？",
          id: 2,
        },
      ],
      requiredTasks: [
        {
          title: "2025-04-16 冲刺班语文作业",
          image:
            "https://fc1tn.baidu.com/it/u=1861166136,3857095671&fm=202&mola=new&crop=v1",
          tag: "冲刺班",
          description: "冲刺班语文作业简介",
          studentCount: 90,
        },
        {
          title: "2025-04-16 冲刺班语文作业",
          image:
            "https://fc1tn.baidu.com/it/u=1861166136,3857095671&fm=202&mola=new&crop=v1",
          tag: "冲刺班",
          description: "冲刺班语文作业简介",
          studentCount: 90,
        },
        {
          title: "2025-04-16 冲刺班语文作业",
          image:
            "https://fc1tn.baidu.com/it/u=1861166136,3857095671&fm=202&mola=new&crop=v1",
          tag: "冲刺班",
          description: "冲刺班语文作业简介",
          studentCount: 90,
        },
        {
          title: "2025-04-16 冲刺班语文作业",
          image:
            "https://fc1tn.baidu.com/it/u=1861166136,3857095671&fm=202&mola=new&crop=v1",
          tag: "冲刺班",
          description: "冲刺班语文作业简介",
          studentCount: 90,
        },
      ],
    };
  },
  methods: {
    handleQuestionClick(question) {
      console.log("点击了问题:", question);
      // 这里可以添加导航到问题详情页的逻辑
    },
    handleAskQuestion() {
      console.log("点击了我要提问");
      // 这里可以添加导航到提问页面的逻辑
    },
    handleTaskProcess(task) {
      this.$navTo("tasking");
      console.log("开始处理任务:", task);
      // 这里可以添加导航到任务处理页面的逻辑
    },
  },
};
</script>

<style lang="scss" scoped>
.ai-qa-section {
  background: linear-gradient(
    180deg,
    rgba(195, 224, 252, 0.5) 0%,
    rgba(195, 224, 252, 0.5) 40%,
    rgba(195, 224, 252, 0) 100%
  );
  padding: 40rpx 0 30rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  .imgWrap {
    width: 690rpx;
    height: 466rpx;
    background-image: url("/static/imgs/ai_answers_bgpic@2x.png");
    background-size: cover;
    background-position: center;
    padding: 30rpx;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    .question-item {
      width: 100%;
      height: 76rpx;
      background: rgba(255, 255, 255, 0.5);
      border-radius: 15rpx 15rpx 15rpx 15rpx;
      border: 2rpx solid rgba(255, 255, 255, 0.2);
      margin-top: 15rpx;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 10rpx 0 30rpx;
      text {
        font-family: PingFang SC, PingFang SC;
        font-weight: 400;
        font-size: 27rpx;
        color: #1e3b62;
        text-align: center;
        font-style: normal;
        text-transform: none;
      }
    }
    .btn {
      width: 100%;
      height: 92rpx;
      background: rgba(255, 255, 255, 0.8);
      border-radius: 95rpx 95rpx 95rpx 95rpx;
      border: 4rpx solid #3f81f1;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 10rpx 0 40rpx;
      margin-top: 30rpx;
      text {
        font-family: PingFang SC, PingFang SC;
        font-weight: 600;
        font-size: 31rpx;
        color: #3f81f1;
        line-height: 46rpx;
        text-align: left;
        font-style: normal;
        text-transform: none;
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
