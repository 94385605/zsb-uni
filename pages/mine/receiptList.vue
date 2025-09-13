<template>
  <QuiPage
    title="上传收据"
    header-background="#5E7CFE"
    header-color="#FFF"
    background="#FFF"
  >
    <view @click="onSave" slot="right"> 上传 </view>
    <view class="itemInfo">
      <text class="itemLabel">学生姓名</text>
      <u--input
        class="scoreInput"
        clearable
        placeholder="请输入学生姓名"
        v-model="name"
      ></u--input>
    </view>
    <view class="itemInfo">
      <text class="itemLabel">联系电话</text>
      <u--input
        class="scoreInput"
        clearable
        type="tel"
        placeholder="请输入联系电话"
        v-model="phone"
      ></u--input>
    </view>
    <view class="itemInfo">
      <text class="itemLabel">收款金额</text>
      <u--input
        class="scoreInput"
        clearable
        type="number"
        placeholder="请输入收款金额"
        v-model="actualReceivables"
      ></u--input>
    </view>
    <view class="itemInfo">
      <text class="itemLabel">备注</text>
      <u--textarea v-model="remark" placeholder="请输入备注"></u--textarea>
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
    <u-modal ref="modal" v-bind="modal" v-on="modal.on"></u-modal>
  </QuiPage>
</template>

<script>
import commonMixin from "@/mixins/commonMixin.vue";
import zPagingMixin from "@/mixins/zPagingMixin.vue";
export default {
  mixins: [commonMixin, zPagingMixin],
  data() {
    return {
      name: "",
      phone: "",
      remark: "",
      actualReceivables: "",
      files: [],
    };
  },
  computed: {},
  methods: {
    onSave() {
      if (!this.name) {
        uni.toast("请输入学生姓名");
        return;
      }
      if (!this.phone) {
        uni.toast("请输入联系电话");
        return;
      }
      if (!this.actualReceivables) {
        uni.toast("请输入收款金额");
        return;
      }
      if (!this.remark) {
        uni.toast("请输入备注");
        return;
      }
      if (!this.files.length) {
        uni.toast("请上传收据图片");
        return;
      }
      this.$api["/receipt/addNewReceipt"]({
        name: this.name,
        phone: this.phone,
        actualReceivables: this.actualReceivables,
        remark: this.remark,
        files: this.files.map((item) => item.url),
      }).then((res) => {
        this.showModal({
          title: "温馨提示",
          content: `上传成功`,
          confirmText: "返回",
          cancelText: "取消",
          confirm: () => {
            this.$back();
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
