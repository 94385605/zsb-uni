<template>
  <view class="word-input-container">
    <view class="word-display">
      <block v-for="(char, index) in displayChars" :key="index">
        <!-- 如果是需要填空的位置 -->
        <view v-if="char === '_'" class="input-box">
          <input
            type="text"
            class="letter-input"
            maxlength="1"
            :focus="focusIndex === index"
            v-model="inputValues[index]"
            @input="handleInput(index, $event)"
            @focus="onFocus(index)"
          />
        </view>
        <!-- 如果是已显示的字符 -->
        <text v-else class="letter-display">{{ char }}</text>
      </block>
    </view>
  </view>
</template>

<script>
export default {
  name: 'WordInput',
  props: {
    // 完整单词
    word: {
      type: String,
      required: true
    },
    // 带有占位符的单词，"_"表示需要输入的位置
    wordEmpty: {
      type: String,
      required: true
    }
  },
  data() {
    return {
      displayChars: [], // 显示字符数组
      inputValues: {}, // 用户输入值，使用对象以便通过索引存取
      focusIndex: -1,   // 当前聚焦的输入框索引
      inputIndices: []  // 所有需要输入的位置索引
    };
  },
  computed: {
    // 是否所有空格都已填写
    isCompleted() {
      return this.inputIndices.every(index => 
        this.inputValues[index] && this.inputValues[index].trim() !== ''
      );
    },
    
    // 当前输入是否正确
    isCorrect() {
      if (!this.isCompleted) return false;
      
      const wordChars = this.word.split('');
      for (let i of this.inputIndices) {
        if (this.inputValues[i].toLowerCase() !== wordChars[i].toLowerCase()) {
          return false;
        }
      }
      return true;
    },
    
    // 用户当前输入组成的单词
    currentWord() {
      const result = [...this.displayChars];
      for (let i of this.inputIndices) {
        result[i] = this.inputValues[i] || '_';
      }
      return result.join('');
    }
  },
  watch: {
    // 监听word或wordEmpty变化，重新初始化
    word() {
      this.initialize();
    },
    wordEmpty() {
      this.initialize();
    }
  },
  created() {
    this.initialize();
  },
  methods: {
    // 初始化数据
    initialize() {
      this.displayChars = this.wordEmpty.split('');
      this.inputValues = {};
      this.inputIndices = [];
      
      // 找出所有需要输入的位置
      this.displayChars.forEach((char, index) => {
        if (char === '_') {
          this.inputIndices.push(index);
          this.inputValues[index] = '';
        }
      });
      
      // 默认聚焦第一个输入框
      if (this.inputIndices.length > 0) {
        this.$nextTick(() => {
          this.focusIndex = this.inputIndices[0];
        });
      }
    },
    
    // 处理输入事件
    handleInput(index, event) {
      const value = event.detail.value;
      this.inputValues[index] = value;
      
      // 如果输入了内容，自动聚焦到下一个输入框
      if (value) {
        const currentIndexPosition = this.inputIndices.indexOf(index);
        if (currentIndexPosition < this.inputIndices.length - 1) {
          const nextIndex = this.inputIndices[currentIndexPosition + 1];
          this.$nextTick(() => {
            this.focusIndex = nextIndex;
          });
        } else {
          // 如果是最后一个输入框，触发完成事件
          this.checkCompletion();
        }
      }
      
      // 通知父组件当前输入变化
      this.$emit('input-change', {
        index,
        value,
        currentWord: this.currentWord,
        isCompleted: this.isCompleted,
        isCorrect: this.isCorrect
      });
    },
    
    // 聚焦时记录当前索引
    onFocus(index) {
      this.focusIndex = index;
    },
    
    // 检查是否完成所有输入
    checkCompletion() {
      if (this.isCompleted) {
        this.$emit('complete', {
          inputWord: this.currentWord,
          isCorrect: this.isCorrect
        });
      }
    },
    
    // 清空所有输入
    clearInputs() {
      this.inputIndices.forEach(index => {
        this.inputValues[index] = '';
      });
      // 重新聚焦到第一个输入框
      if (this.inputIndices.length > 0) {
        this.focusIndex = this.inputIndices[0];
      }
    },
    
    // 提供给外部调用的验证方法
    validate() {
      this.checkCompletion();
      return this.isCorrect;
    }
  }
};
</script>

<style lang="scss" scoped>
.word-input-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  padding: 20rpx;
}

.word-display {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 20rpx;
  flex-wrap: wrap;
}

.letter-display {
  font-size: 50rpx;
  font-weight: bold;
  color: #333;
}

.input-box {
  width: 80rpx;
  height: 80rpx;
  border: 2rpx solid #ccc;
  border-radius: 8rpx;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #fff;
}

.letter-input {
  width: 100%;
  height: 100%;
  text-align: center;
  font-size: 50rpx;
  font-weight: bold;
  color: #3366FF;
}
</style>
