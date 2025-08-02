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
          :class="['w', item == '_' ? 'input-box' : '']"
          v-for="(item, index) in wordEmptyStr"
          :key="index"
        >
          <template v-if="item != '_'">
            {{ item }}
          </template>
          <input
            v-else
            type="text"
            class="letter-input"
            maxlength="1"
            :ref="'input_' + index"
            v-model="userInputs[index]"
            @input="handleInput(index)"
          />
        </view>
        <view class="result-tip" v-if="showResult">
          <view v-if="isCorrect" class="correct">正确!</view>
          <view v-else class="incorrect"
            >错误! 正确答案: {{ wordInfo.word }}</view
          >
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
      userInputs: [],
      showResult: false,
      isCorrect: false,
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
      // 重置状态
      this.userInputs = [];
      this.showResult = false;
      this.isCorrect = false;

      const wordInfo = this.controller.getNextWord();
      if (wordInfo.type === "completed") {
        uni.showToast({
          title: "单词打卡完成",
          icon: "success",
        });
        return setTimeout(() => {
          this.$back();
        }, 1000);
      }
      this.wordInfo = wordInfo;

      // 初始化输入数组
      if (wordInfo.type === "writing" && wordInfo.wordEmpty) {
        const emptyChars = wordInfo.wordEmpty.split("");
        emptyChars.forEach((char, index) => {
          if (char === "_") {
            this.userInputs[index] = "";
          }
        });

        // 自动聚焦第一个输入框
        this.$nextTick(() => {
          const firstInputIndex = emptyChars.findIndex((char) => char === "_");
          if (firstInputIndex !== -1) {
            this.focusInput(firstInputIndex);
          }
        });
      }
    },

    // 处理输入事件
    handleInput(index) {
      // 自动转换为小写
      if (this.userInputs[index]) {
        this.userInputs[index] = this.userInputs[index].toLowerCase();
      }

      // 查找下一个需要输入的索引
      const nextEmptyIndex = this.findNextEmptyIndex(index);

      // 如果当前输入不为空且找到了下一个输入框，自动聚焦
      if (this.userInputs[index] && nextEmptyIndex !== -1) {
        this.$nextTick(() => {
          this.focusInput(nextEmptyIndex);
        });
      }

      // 如果所有空都填写了，验证答案
      if (this.isAllFilled() && !this.showResult) {
        this.verifyAnswer();
      }
    },

    // 聚焦特定输入框
    focusInput(index) {
      const ref = this.$refs["input_" + index];
      if (ref && ref[0]) {
        ref[0].focus && ref[0].focus();
      }
    },

    // 查找下一个需要填写的输入框
    findNextEmptyIndex(currentIndex) {
      const emptyChars = this.wordInfo.wordEmpty.split("");
      for (let i = currentIndex + 1; i < emptyChars.length; i++) {
        if (emptyChars[i] === "_") {
          return i;
        }
      }
      return -1;
    },

    // 检查是否所有空都已填写
    isAllFilled() {
      if (!this.wordInfo.wordEmpty) return false;

      const emptyChars = this.wordInfo.wordEmpty.split("");
      for (let i = 0; i < emptyChars.length; i++) {
        if (
          emptyChars[i] === "_" &&
          (!this.userInputs[i] || this.userInputs[i] === "")
        ) {
          return false;
        }
      }
      return true;
    },

    // 验证答案
    verifyAnswer() {
      const correctWord = this.wordInfo.word;
      let userWord = "";

      // 构建用户输入的单词
      const emptyChars = this.wordInfo.wordEmpty.split("");
      for (let i = 0; i < emptyChars.length; i++) {
        if (emptyChars[i] === "_") {
          userWord += this.userInputs[i] || "";
        } else {
          userWord += emptyChars[i];
        }
      }

      // 比较答案
      this.isCorrect = userWord.toLowerCase() === correctWord.toLowerCase();
      this.showResult = true;

      // 显示结果反馈
      uni.showToast({
        title: this.isCorrect ? "正确!" : "错误!",
        icon: this.isCorrect ? "success" : "error",
        duration: 1500,
      });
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
  flex-wrap: wrap;
  position: relative;

  .e {
    margin: 0 0.1em;
    color: #3f81f1;
  }

  .input-box {
    margin: 0 6rpx;
    position: relative;
    display: inline-flex;
    justify-content: center;
    align-items: center;
  }

  .letter-input {
    width: 68rpx;
    height: 80rpx;
    text-align: center;
    background-color: rgba(63, 129, 241, 0.1);
    border-bottom: 4rpx solid #3f81f1;
    font-size: 68rpx;
    color: #3f81f1;
    padding: 0;
  }

  .result-tip {
    position: absolute;
    width: 100%;
    text-align: center;
    bottom: -60rpx;
    left: 0;
    font-size: 32rpx;

    .correct {
      color: #4caf50;
    }

    .incorrect {
      color: #f44336;
    }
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
