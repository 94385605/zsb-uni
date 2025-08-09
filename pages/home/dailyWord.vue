<template>
  <QuiPage
    title="单词默写"
    background="#F6F6F6"
    header-background="rgba(0,0,0,0)"
    backgroundImage="mine_bgpic@2x.png"
  >
    <view
      class="h-full bg-white overflow-y-auto padding"
      style="border-radius: 25rpx 25rpx 0 0; box-sizing: border-box"
    >
      <view v-for="(item, index) in wordList" :key="index">
        <view
          v-if="isWriting"
          style="
            height: 40rpx;
            width: 190rpx;
            border: 2rpx dashed rgba(63, 129, 241, 0.5);
          "
        >
        </view>
        <view v-else class="flex align-center" style="height: 40rpx">
          <view class="word">
            {{ item.word }}
          </view>
          <view class="pronunciation">{{ item.pronunciation }}</view>
        </view>
        <view class="desc">{{ item.desc }}</view>
      </view>
    </view>
    <template #footer>
      <view
        class="flex align-center justify-center padding bg-white u-border-top"
      >
        <template v-if="isWriting">
          <u-button
            @click="isWriting = false"
            type="primary"
            plain
            class="margin-right-sm flex-sub"
            shape="circle"
          >
            取消
          </u-button>
          <u-upload @afterRead="afterRead" name="Uploader" :maxCount="1">
            <view
              class="flex flex-direction align-center"
              style="height: 80rpx"
            >
              <u-button
                @click="startWriting"
                style="flex: 1; width: 520rpx"
                type="primary"
                shape="circle"
                icon="camera"
              >
                提交默写
              </u-button>
            </view>
          </u-upload>
        </template>
        <template v-else>
          <u-button
            @click="prevGroup"
            style="width: 152rpx"
            type="primary"
            plain
            shape="circle"
          >
            上一组
          </u-button>
          <u-button
            @click="nextGroup"
            class="margin-lr-sm"
            style="width: 152rpx"
            type="primary"
            plain
            shape="circle"
          >
            下一组
          </u-button>
          <u-button
            class="flex-sub"
            @click="startWriting"
            type="primary"
            shape="circle"
          >
            开始默写
          </u-button>
        </template>
      </view>
    </template>
  </QuiPage>
</template>

<script>
import commonMixin from "@/mixins/commonMixin.vue";
import zPagingMixin from "@/mixins/zPagingMixin.vue";
export default {
  mixins: [commonMixin, zPagingMixin],
  data() {
    return {
      pageNumber: 1,
      pageSize: 15,
      wordList: [],
      isLastPage: false,
      isWriting: false,
      fileListUploader: [],
    };
  },
  computed: {},
  mounted() {
    this.pageNumber = uni.getStorageSync("dailyWordPageNumber") || 1;
    this.getWords();
  },
  methods: {
    getWords() {
      this.$api["/words/wordList"]({
        pageSize: this.pageSize,
        pageNumber: this.pageNumber,
      }).then((res) => {
        this.wordList = res.rows || [];
        uni.setStorageSync("dailyWordPageNumber", this.pageNumber);
        if (res.rows.length && res.rows.length < this.pageSize) {
          this.isLastPage = true;
        } else {
          this.isLastPage = false;
        }
      });
    },
    prevGroup() {
      if (this.pageNumber === 1) return uni.toast("没有了");
      this.pageNumber--;
      this.getWords();
    },
    nextGroup() {
      if (this.isLastPage) return uni.toast("没有了");
      this.pageNumber++;
      this.getWords();
    },
    startWriting() {
      this.isWriting = true;
    },
    // 新增图片
    async afterRead(event) {
      const result = await this.uploadFilePromise(event.file.url);
      console.log(result);
      this.$api["/dkWords/uploadDkWordRecord"]({
        wordIds: this.wordList.map((item) => item.wordId),
        files: [result],
      }).then((res) => {
        uni.toast("上传成功");
        this.isWriting = false;
      });
    },
    uploadFilePromise(url) {
      return new Promise((resolve, reject) => {
        let a = uni.uploadFile({
          url: this.$baseUrl + "/common/upload", // 仅为示例，非真实的接口地址
          filePath: url,
          name: "file",
          formData: {},
          header: {
            token: uni.getStorageSync("token"),
          },
          success: (res) => {
            setTimeout(() => {
              try {
                const result = JSON.parse(res.data);
                resolve(result.data.url);
              } catch (error) {
                resolve(res.data);
              }
            }, 1000);
          },
        });
      });
    },
  },
};
</script>

<style lang="scss" scoped>
.word {
  font-family: PingFang SC, PingFang SC;
  font-weight: 500;
  font-size: 31rpx;
  color: #1e3b62;
  text-align: left;
  font-style: normal;
  text-transform: none;
}
.pronunciation {
  font-family: PingFang SC, PingFang SC;
  font-weight: 400;
  font-size: 23rpx;
  color: #92a4bb;
  text-align: left;
  font-style: normal;
  text-transform: none;
  margin-left: 15rpx;
}
.desc {
  font-family: PingFang SC, PingFang SC;
  font-weight: 400;
  font-size: 23rpx;
  color: #1e3b62;
  text-align: left;
  font-style: normal;
  text-transform: none;
  padding: 22rpx 0;
  margin-bottom: 30rpx;
  border-bottom: 2rpx solid #ededed;
}
</style>
