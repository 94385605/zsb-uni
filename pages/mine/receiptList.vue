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
      <text class="itemLabel">备注</text>
      <u--textarea v-model="remark" placeholder="请输入备注"></u--textarea>
    </view>
    <view class="itemInfo">
      <text class="itemLabel">文件</text>
      <u-upload
        :fileList="fileListTask"
        @afterRead="afterRead"
        @delete="deletePic"
        name="Task"
        multiple
        :maxCount="10"
      >
        <view class="flex flex-direction align-center">
          <QuiImg
            src="pic_upload@2x.png"
            width="130rpx"
            height="130rpx"
          ></QuiImg>
          <text class="text-blue margin-top-xs text-sm"> 上传收据图片 </text>
        </view>
      </u-upload>
    </view>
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
      fileListTask: [],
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
      if (!this.remark) {
        uni.toast("请输入备注");
        return;
      }
      if (!this.fileListTask.length) {
        uni.toast("请上传收据图片");
        return;
      }
      this.$api["/receipt/addNewReceipt"]({
        name: this.name,
        phone: this.phone,
        remark: this.remark,
        files: this.fileListTask.map((item) => item.url),
      }).then((res) => {
        uni.showModal({
          title: "上传成功",
          content: "收据已上传，点击确定返回",
          success: (res) => {
            if (res.confirm) {
              this.$back();
            }
          },
        });
      });
    },
    // 删除图片
    deletePic(event) {
      this[`fileList${event.name}`].splice(event.index, 1);
    },
    // 新增图片
    async afterRead(event) {
      // 当设置 multiple 为 true 时, file 为数组格式，否则为对象格式
      let lists = [].concat(event.file);
      let fileListLen = this[`fileList${event.name}`].length;
      lists.map((item) => {
        this[`fileList${event.name}`].push({
          ...item,
          status: "uploading",
          message: "上传中",
        });
      });
      for (let i = 0; i < lists.length; i++) {
        const result = await this.uploadFilePromise(lists[i].url);
        let item = this[`fileList${event.name}`][fileListLen];
        this[`fileList${event.name}`].splice(
          fileListLen,
          1,
          Object.assign(item, {
            status: "success",
            message: "",
            url: result,
          })
        );
        fileListLen++;
      }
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
    previewImage(urls, current) {
      uni.previewImage({
        urls,
        current,
      });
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
