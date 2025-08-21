<template>
  <QuiPage
    :back="true"
    :title="title"
    backgroundImage="ai_chat_bgpic@2x.png"
    headerBackground="rgba(0,0,0,0)"
    :scrollIntoView="scrollInto"
  >
    <template #header v-if="isWebview">
      <view class=""></view>
    </template>
    <!-- 聊天内容区域 -->
    <view class="chat-list">
      <!-- AI欢迎信息 -->
      <view class="chat-item ai">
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
            <view class="content" v-html="renderMarkdown(item.content)"></view>
          </view>
        </view>

        <!-- AI消息 -->
        <view class="chat-item ai" v-else>
          <view class="message">
            <view class="content" v-html="renderMarkdown(item.content)"></view>
            <view class="actions"> </view>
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
import { marked } from "marked";

// 配置marked选项，增强安全性
marked.setOptions({
  sanitize: true, // 清理HTML标签，防止XSS攻击
});

export default {
  components: {},
  data() {
    return {
      title: "专升本考试宝典AI助手",
      scrollInto: "",
      messageInput: "",
      messages: [],
      aiIng: false,
      isWebview: false,
      token: uni.getStorageSync("token") || "",
    };
  },
  onLoad(e) {
    const { message = "", token = "", isWebview = "" } = e;

    if (token) {
      this.token = token || uni.getStorageSync("token");
      this.isWebview = isWebview === "1";
    }
    if (message) {
      this.messages.unshift({
        type: "user",
        content: message,
      });

      // 添加一个空的AI消息用于流式填充
      const aiMessageIndex = this.messages.length;
      this.messages.push({
        type: "ai",
        content: "（AI正在思考...）",
        loading: true,
      });

      // 调用流式API
      this.fetchStreamResponse(aiMessageIndex);
    }
  },
  mounted() {
    this.scrollToBottom();
  },
  methods: {
    // Markdown渲染
    renderMarkdown(content) {
      if (!content) return "";
      try {
        // 解析Markdown文本为HTML
        const html = marked(content);
        // 添加CSS样式到生成的HTML，使得其在uni-app中正常显示
        return html
          .replace(
            /<pre>/g,
            '<pre style="background-color: #f6f8fa; padding: 10px; border-radius: 5px; overflow-x: auto;">'
          )
          .replace(
            /<code>/g,
            '<code style="font-family: Consolas, Monaco, monospace; font-size: 14px;">'
          )
          .replace(
            /<a /g,
            '<a style="color: #0366d6; text-decoration: none;" '
          );
      } catch (error) {
        console.error("解析Markdown错误:", error);
        return content; // 出错时返回原始文本
      }
    },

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

      // 添加一个空的AI消息用于流式填充
      const aiMessageIndex = this.messages.length;
      this.messages.push({
        type: "ai",
        content: "（AI正在思考...）",
        loading: true,
      });

      // 调用流式API
      this.fetchStreamResponse(aiMessageIndex);
    },

    // 处理流式响应
    fetchStreamResponse(messageIndex) {
      // this.uniReq(messageIndex);
      this.h5Fetch(messageIndex);
    },
    uniReq(messageIndex) {
      const apiUrl = `${this.$baseUrl}/aiAssistant/ask`;
      let questions = [];
      const { messages } = this;
      for (let index = messages.length - 1; index >= 0; index--) {
        if (messages[index].type === "user" && questions.length < 5) {
          questions.unshift(messages[index].content);
        }
      }
      console.log("aaa1", apiUrl);
      uni.request({
        url: apiUrl,
        method: "POST",
        header: {
          "Content-Type": "application/json",
          Authorization: this.token || uni.getStorageSync("token") || "",
        },
        // responseType: "stream",
        enableChunked: true,
        timeout: 10 * 60 * 1000,
        data: {
          messages: questions,
        },
        onChunkReceived: (chunk) => {
          console.log("aaa2", chunk);
        },
        success: async (res) => {
          console.log("aaa31", res.data);
          console.log("aaa32", res.data.getReader);
          console.log("aaa33", res.data.getReader());
        },
        fail: (error) => {
          console.error("请求错误:", error);
        },
        complete: () => {},
      });
    },
    h5Fetch(messageIndex) {
      this.aiIng = true;
      // 创建URL对象
      const apiUrl = `${this.$baseUrl}/aiAssistant/ask`;

      let questions = [];
      const { messages } = this;
      for (let index = messages.length - 1; index >= 0; index--) {
        if (messages[index].type === "user" && questions.length < 5) {
          questions.unshift(messages[index].content);
        }
      }

      // 发起fetch请求
      fetch(apiUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: uni.getStorageSync("token") || "",
        },
        body: JSON.stringify({
          messages: questions,
        }),
      })
        .then(async (response) => {
          if (!response.body) {
            if (this.messages[messageIndex]) {
              this.messages[messageIndex].content = "AI：接口无响应";
            }
            this.aiIng = false;
            return;
          }

          // 处理流式输出
          const reader = response.body.getReader();
          let aiText = "";
          let buffer = "";

          while (true) {
            const { done, value } = await reader.read();
            if (done) {
              this.aiIng = false;
              break;
            }

            // 解码二进制数据
            const chunk = new TextDecoder().decode(value);
            buffer += chunk;

            // 按行分割，处理SSE格式
            const lines = buffer.split("\n");
            buffer = lines.pop() || ""; // 保留不完整的行

            for (const line of lines) {
              if (line.startsWith("data: ")) {
                const data = line.slice(6); // 移除 'data: ' 前缀
                if (data === "[DONE]") continue;

                try {
                  const json = JSON.parse(data);
                  if (
                    json.choices &&
                    json.choices[0] &&
                    json.choices[0].delta &&
                    json.choices[0].delta.content
                  ) {
                    aiText += json.choices[0].delta.content;
                    this.messages[messageIndex].content = aiText;
                    this.aiIng = false;
                  }
                } catch (e) {
                  this.aiIng = false;
                  console.log("解析JSON失败:", data);
                }
              }
            }
          }
        })
        .catch((error) => {
          console.error("请求错误:", error);
          if (this.messages[messageIndex]) {
            this.messages[messageIndex].loading = false;
            this.messages[messageIndex].content =
              "抱歉，请求出现错误，请稍后再试。";
          }

          // 滚动到底部
          this.$nextTick(() => {
            this.scrollToBottom();
          });
          this.aiIng = false;
        });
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
  padding-top: 15rpx;
}

/* Markdown内容样式 */
::v-deep .content {
  /* 段落 */
  p {
    margin: 8rpx 0;
  }

  /* 标题 */
  h1,
  h2,
  h3,
  h4,
  h5,
  h6 {
    margin-top: 20rpx;
    margin-bottom: 15rpx;
    font-weight: 600;
    line-height: 1.4;
  }

  h1 {
    font-size: 36rpx;
  }

  h2 {
    font-size: 34rpx;
  }

  h3 {
    font-size: 32rpx;
  }

  h4 {
    font-size: 30rpx;
  }

  /* 列表 */
  ul,
  ol {
    padding-left: 30rpx;
    margin: 10rpx 0;
  }

  /* 引用块 */
  blockquote {
    margin: 15rpx 0;
    padding: 10rpx 20rpx;
    color: #555;
    border-left: 4rpx solid #3f81f1;
    background: rgba(63, 129, 241, 0.05);
  }

  /* 代码块 */
  pre {
    margin: 15rpx 0;
    padding: 15rpx;
    background-color: #f6f8fa;
    border-radius: 8rpx;
    overflow-x: auto;
    white-space: pre-wrap;
    word-wrap: break-word;
  }

  code {
    font-family: Consolas, Monaco, "Courier New", monospace;
    background-color: #f6f8fa;
    padding: 4rpx 8rpx;
    border-radius: 4rpx;
    font-size: 28rpx;
  }

  /* 表格 */
  table {
    border-collapse: collapse;
    margin: 15rpx 0;
    width: 100%;
  }

  th,
  td {
    border: 1rpx solid #dfe2e5;
    padding: 10rpx 15rpx;
    text-align: left;
  }

  th {
    background-color: #f6f8fa;
    font-weight: 600;
  }

  /* 链接 */
  a {
    color: #3f81f1;
    text-decoration: none;
  }

  /* 分割线 */
  hr {
    margin: 20rpx 0;
    border: 0;
    border-top: 1rpx solid #eaecef;
  }

  /* 图片 */
  img {
    max-width: 100%;
    height: auto;
    margin: 10rpx 0;
    border-radius: 8rpx;
  }
}

.chat-item {
  display: flex;
  margin-bottom: 30rpx;
  width: 100%;

  &.ai {
    flex-direction: row;
    align-items: flex-start;

    .message {
      margin-left: 30rpx;
      margin-right: 30rpx;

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
      margin-right: 30rpx;
      margin-left: 30rpx;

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
    max-width: 100%;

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
