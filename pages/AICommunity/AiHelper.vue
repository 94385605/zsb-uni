<template>
  <QuiPage
    :back="true"
    title="湘昇本教育AI助手"
    backgroundImage="ai_chat_bgpic@2x.png"
    headerBackground="rgba(0,0,0,0)"
    :scrollIntoView="scrollInto"
  >
    <!-- 聊天内容区域 -->
    <view class="chat-list">
      <!-- AI欢迎信息 -->
      <view class="chat-item ai" v-if="messages.length > 0">
        <view class="message">
          <view class="content">
            欢迎！无论你有什么问题或者需要帮助的地方，随时告诉我，我会尽力为你提供支持。如果你有任何疑问，比如如何操作、如何提问、或者需要我帮你查找信息、阅读文件等，都可以问我。我们开始吧！
          </view>
        </view>
      </view>

      <!-- 消息列表 -->
      <block v-for="(item, index) in messages" :key="index">
        <!-- 用户消息 -->
        <view class="chat-item user" v-if="item.type === 'user'">
          <view class="message">
            <view class="content">{{ item.content }}</view>
          </view>
        </view>

        <!-- AI消息 -->
        <view class="chat-item ai" v-else>
          <view class="message">
            <view class="content">{{ item.content }}</view>
            <view class="actions">
              <view class="action-item">
                <QuiImg
                  src="/static/imgs/thumb_up.png"
                  width="40rpx"
                  height="40rpx"
                ></QuiImg>
              </view>
              <view class="action-item">
                <QuiImg
                  src="/static/imgs/thumb_down.png"
                  width="40rpx"
                  height="40rpx"
                ></QuiImg>
              </view>
              <view class="action-item">
                <QuiImg
                  src="/static/imgs/copy.png"
                  width="40rpx"
                  height="40rpx"
                ></QuiImg>
              </view>
            </view>
          </view>
        </view>
      </block>
    </view>
    <view id="aiHelperBottom"></view>

    <!-- 底部输入区域 -->
    <template #footer>
      <view class="input-container">
        <view class="input-box">
          <input
            class="input"
            v-model="messageInput"
            type="text"
            placeholder="有什么问题尽管问我"
            confirm-type="send"
            @confirm="sendMessage"
          />
          <view class="send-btn" @click="sendMessage">
            <view class="btn-icon">
              <QuiImg
                src="arrow_up_normal@2x.png"
                width="68rpx"
                height="68rpx"
              ></QuiImg>
            </view>
          </view>
        </view>
        <QuiImg
          class="ai_robot"
          src="ai_robot@2x.png"
          width="133rpx"
          height="133rpx"
        />
        <u-safe-bottom></u-safe-bottom>
      </view>
    </template>
  </QuiPage>
</template>

<script>
export default {
  components: {},
  data() {
    return {
      scrollInto: "",
      messageInput: "",
      messages: [
        {
          type: "user",
          content: "我是第一次用",
        },
        {
          type: "ai",
          content:
            "欢迎！无论你有什么问题或者需要帮助的地方，随时告诉我，我会尽力为你提供支持。如果你有任何疑问，比如如何操作、如何提问、或者需要我帮你查找信息、阅读文件等，都可以问我。我们开始吧！",
        },
        {
          type: "user",
          content: "我是第一次用",
        },
        {
          type: "ai",
          content:
            "欢迎！无论你有什么问题或者需要帮助的地方，随时告诉我，我会尽力为你提供支持。如果你有任何疑问，比如如何操作、如何提问、或者需要我帮你查找信息、阅读文件等，都可以问我。我们开始吧！",
        },
        {
          type: "user",
          content: "我是第一次用我是第一次用我是第一次用我是第一次用",
        },
        {
          type: "user",
          content: "我是第一次用",
        },
      ],
    };
  },
  mounted() {
    this.scrollToBottom();
  },
  methods: {
    // 发送消息
    sendMessage() {
      if (!this.messageInput.trim()) return;

      // 添加用户消息
      this.messages.push({
        type: "user",
        content: this.messageInput,
      });

      const userQuestion = this.messageInput;
      this.messageInput = "";

      // 滚动到底部
      this.$nextTick(() => {
        this.scrollToBottom();
      });

      // 模拟AI回复
      setTimeout(() => {
        this.messages.push({
          type: "ai",
          content: `您问的是："${userQuestion}"。我是AI助手，可以回答您的问题。`,
        });

        // 滚动到底部
        this.$nextTick(() => {
          this.scrollToBottom();
        });
      }, 1000);
    },

    // 滚动到底部
    scrollToBottom() {
      this.scrollInto = "";
      // 使用nextTick确保DOM更新后再计算高度
      this.$nextTick(() => {
        this.scrollInto = "aiHelperBottom";
      });
    },

    // 加载更多消息（上拉加载更多）
    loadMoreMessages() {
      console.log("加载更多历史消息");
      // 这里可以实现加载更多历史消息的逻辑
    },
  },
};
</script>

<style lang="scss" scoped>
.chat-list {
  padding-bottom: 140rpx;
}

.chat-item {
  display: flex;
  margin-bottom: 30rpx;

  &.ai {
    flex-direction: row;
    align-items: flex-start;

    .message {
      margin-left: 20rpx;
      margin-right: 60rpx;

      .content {
        color: #333333;
        box-shadow: 0 4rpx 8rpx rgba(0, 0, 0, 0.05);
        background: rgba(255, 255, 255, 0.6);
        border-radius: 38rpx 38rpx 38rpx 8rpx;
        font-weight: 400;
        font-size: 31rpx;
        color: #1e3b62;
        line-height: 46rpx;
      }

      .actions {
        display: flex;
        margin-top: 10rpx;
        justify-content: flex-end;

        .action-item {
          margin-left: 20rpx;
          opacity: 0.6;

          &:active {
            opacity: 1;
          }
        }
      }
    }
  }

  &.user {
    flex-direction: row-reverse;
    align-items: flex-end;

    .message {
      margin-right: 20rpx;
      margin-left: 60rpx;

      .content {
        color: #ffffff;
        background: #3f81f1;
        border-radius: 38rpx 38rpx 8rpx 38rpx;
        font-weight: 400;
        font-size: 31rpx;
        color: #ffffff;
        line-height: 46rpx;
      }
    }
  }

  .avatar {
    width: 80rpx;
    height: 80rpx;
    border-radius: 40rpx;
    overflow: hidden;
  }

  .message {
    max-width: 70%;

    .content {
      padding: 20rpx 24rpx;
      font-size: 28rpx;
      line-height: 42rpx;
      word-break: break-word;
      font-family: PingFang SC, PingFang SC;
    }
  }
}

.input-container {
  position: relative;
  z-index: 2;
  padding: 20rpx;
  .ai_robot {
    position: absolute;
    top: -70rpx;
    left: 40rpx;
    z-index: 1;
  }
}

.input-box {
  display: flex;
  align-items: center;
  height: 115rpx;
  background: #ffffff;
  box-shadow: 0rpx 15rpx 23rpx 0rpx rgba(34, 133, 255, 0.1);
  border-radius: 191rpx 191rpx 191rpx 191rpx;
  padding: 0 20rpx;
  position: relative;
  z-index: 2;

  .input {
    flex: 1;
    height: 70rpx;
    padding: 0 20rpx;
    font-size: 28rpx;
  }

  .send-btn {
    width: 70rpx;
    height: 70rpx;
    display: flex;
    justify-content: center;
    align-items: center;
    background: #4080ff;
    border-radius: 35rpx;

    .btn-icon {
      display: flex;
      justify-content: center;
      align-items: center;
    }
  }
}
</style>
