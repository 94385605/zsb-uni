<template>
  <QuiPage
    title="发布作业"
    header-background="#5E7CFE"
    header-color="#FFF"
    background="#FFF"
  >
    <view @click="onSave" slot="right"> 发布 </view>
    <view class="itemInfo">
      <text class="itemLabel">标题</text>
      <u--input
        class="scoreInput"
        clearable
        placeholder="请输入标题"
        v-model="title"
      ></u--input>
    </view>
    <view class="itemInfo">
      <text class="itemLabel">描述</text>
      <u--textarea v-model="desc" placeholder="请输入描述"></u--textarea>
    </view>
    <view class="itemInfo">
      <text class="itemLabel">文件</text>
      <view class="flex-sub">
        <QuiUploader
          accept="image"
          :count="10"
          @fileListChange="onFileListChange"
        />
      </view>
    </view>
  </QuiPage>
</template>

<script>
import commonMixin from "@/mixins/commonMixin.vue";
import zPagingMixin from "@/mixins/zPagingMixin.vue";
import QuiUploader from "@/components/ui/QuiUploader.vue";

export default {
  mixins: [commonMixin, zPagingMixin],
  components: {
    QuiUploader,
  },
  data() {
    return {
      title: "",
      desc: "",
      files: [],
    };
  },
  computed: {},
  methods: {
    onSave() {
      if (!this.title) {
        uni.toast("请输入标题");
        return;
      }
      if (!this.desc) {
        uni.toast("请输入描述");
        return;
      }
      if (!this.files.length) {
        uni.toast("请上传作业图片");
        return;
      }
      this.$api["/homework/addHomework"]({
        title: this.title,
        desc: this.desc,
        files: this.files.map((item) => item.url),
        reqireStatus: "require",
        status: "publish",
      }).then((res) => {
        uni.showModal({
          title: "发布成功",
          content: "作业已发布，点击确定返回",
          success: (res) => {
            if (res.confirm) {
              this.$back();
            }
          },
        });
      });
    },
    onFileListChange(e) {
      this.files = e;
    },
  },
};
</script>

<style lang="scss" scoped>
.itemInfo {
  flex: 1;
  min-height: 110rpx;
  margin: 0 28rpx;
  padding: 10rpx 0;
  // border-bottom: 2rpx solid #ededed;
  display: flex;
  justify-content: space-between;
  align-items: center;

  .u-radio-group {
    justify-content: flex-end;

    ::v-deep .u-radio__text {
      span {
        font-weight: 400;
        font-size: 31rpx;
        color: #343432;
        line-height: 36rpx;
      }
    }
  }

  .itemLabel {
    font-weight: 600;
    font-size: 31rpx;
    color: #343432;
    line-height: 36rpx;
    margin-right: 20rpx;
  }

  .itemValue {
    font-weight: 400;
    font-size: 31rpx;
    color: #343432;
    line-height: 36rpx;
    display: flex;
    align-items: center;
  }
}
</style>
