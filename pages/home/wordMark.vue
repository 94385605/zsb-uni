<template>
  <QuiPage
    title="单词打卡"
    :background="bgBlueLg"
    headerBackground="rgba(255,255,255,0)"
  >
    <template #topper>
      <view class="padding-lg"></view>
    </template>
    <view class="h-full bg-white radius margin-lr-lg padding-sm">
      <view class="word" v-if="wordInfo.type === 'memory'">
        <view class="w" v-for="(item, index) in wordStr" :key="index">
          {{ item }}
        </view>
      </view>
      <view class="word" v-if="wordInfo.type === 'writing'">
        <view
          :class="['w', item == '_' && 'e']"
          v-for="(item, index) in wordEmptyStr"
          :key="index"
        >
          {{ item }}
        </view>
      </view>
      <view class="wordInfo">
        <view class="flex align-center padding-top">
          <!-- <view class="label">{{ wordInfo.type }}</view> -->
          <view class="value">{{ wordInfo.desc }}</view>
        </view>
      </view>
    </view>
    <template #footer>
      <view class="padding-xs"></view>
      <view class="quinn-btn-blue" @click="nextWord">下一个</view>
      <u-safe-bottom></u-safe-bottom>
    </template>
  </QuiPage>
</template>

<script>
import commonMixin from "@/mixins/commonMixin";
import WordMemoryController from "./components/WordMemoryController.js";
export default {
  mixins: [commonMixin],
  data() {
    return {
      controller: null,
      wordInfo: {},
    };
  },
  computed: {
    wordStr() {
      return this.wordInfo.word.split("");
    },
    wordEmptyStr() {
      return this.wordInfo.wordEmpty.split("");
    },
  },
  onLoad() {
    this.$api["/words/dkWordList"]().then((res) => {
      if (res && res.length) {
        this.controller = new WordMemoryController(res);
        this.nextWord();
      }
    });
  },
  methods: {
    nextWord() {
      const wordInfo = this.controller.getNextWord();
      if (wordInfo.type === "completed") {
        uni.toast("单词打卡完成");
        return setTimeout(() => {
          this.$back();
        }, 1000);
      }
	  console.log(wordInfo)
      this.wordInfo = wordInfo;
    },
  },
};
</script>

<style lang="scss" scoped>
.word {
  font-family: PingFang SC, PingFang SC;
  font-weight: 600;
  font-size: 68rpx;
  color: #1e3b62;
  text-align: center;
  padding: 60rpx 0 50rpx;
  border-bottom: 2rpx solid #eaeef4;
  display: flex;
  justify-content: center;
  align-items: center;
  .e {
    margin: 0 0.1em;
    color: #3f81f1;
  }
}
.wordInfo {
  .label {
    min-width: 65rpx;
    font-family: PingFang SC, PingFang SC;
    font-weight: 400;
    font-size: 27rpx;
    color: #92a4bb;
    text-align: left;
    font-style: normal;
    text-transform: none;
  }
  .value {
    font-family: PingFang SC, PingFang SC;
    font-weight: 400;
    font-size: 27rpx;
    color: #1e3b62;
    text-align: left;
    font-style: normal;
    text-transform: none;
  }
}
</style>
