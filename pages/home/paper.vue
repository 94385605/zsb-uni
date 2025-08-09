<template>
  <QuiPage title="试卷下载" background="#F4F8FB">
    <template #headerSuf>
      <u-tabs :current="current" :list="subList" @click="clickTab"></u-tabs>
    </template>
    <z-paging
      :auto="false"
      class="zpagingWrap"
      :fixed="false"
      ref="pagingRef"
      auto-show-back-to-top
      back-to-top-bottom="50rpx"
      v-model="pagingSource"
      @query="queryList"
    >
      <view
        class="padding margin-sm bg-white radius-sm flex justify-between align-center"
        v-for="(item, index) in pagingSource"
        :key="`${index}`"
      >
        <view class="flex-sub flex flex-direction justify-center">
          <view class="text-df text-bold text-black">{{ item.paperName }}</view>
          <view class="text-sm padding-top-xs text-gray">
            {{ item.desc }}
          </view>
          <view class="text-sm padding-top-xs text-gray">
            更新时间：{{
              $moment(item.updatedAt).format("YYYY-MM-DD HH:mm:ss")
            }}
          </view>
        </view>
        <view>
          <u-button
            type="primary"
            shape="circle"
            size="small"
            text="发送到邮箱"
            @click="sendEmail(item)"
          ></u-button>
        </view>
      </view>
    </z-paging>
    <u-modal
      :show="modalShow"
      :title="title"
      @confirm="confirm"
      @cancel="modalShow = false"
      showCancelButton
    >
      <u-input v-model="email" placeholder="请输入邮箱" />
    </u-modal>
  </QuiPage>
</template>

<script>
import commonMixin from "@/mixins/commonMixin.vue";
import zPagingMixin from "@/mixins/zPagingMixin.vue";
export default {
  mixins: [commonMixin, zPagingMixin],
  data() {
    return {
      subList: [],
      current: 0,
      subjectId: "",
      modalShow: false,
      title: "请输入邮箱",
      email: "",
      paperId: "",
    };
  },
  computed: {
    apiList() {
      return "/paper/paperList";
    },
  },
  onLoad() {
    this.getTabs();
  },
  methods: {
    confirm() {
      this.$api["/paper/downloadPaper"]({
        paperId: this.paperId,
        email: this.email,
      }).then(() => {
        uni.setStorageSync("email", this.email);
        this.$toast("发送成功");
        this.modalShow = false;
      });
    },
    formatQuery(pageNumber, pageSize) {
      const params = {
        pageNumber,
        pageSize,
        subjectId: this.subjectId,
      };
      return params;
    },
    getTabs() {
      this.$api["/dict/dictList"]({
        pageSize: 10000,
        status: 1,
        dictType: "subject",
      }).then(({ rows }) => {
        if (rows.length) {
          this.subList = (rows || []).map((e) => ({
            name: e.dictName,
            value: e.dictCode,
          }));
          this.current = 0;
          this.clickTab(this.subList[0]);
        }
      });
    },
    clickTab(item) {
      this.subjectId = item?.value;
      this.reload();
    },
    sendEmail(item) {
      const { files = [] } = item;
      const url = this.$uploadUrl + files[0];
      console.log(url);
      this.modalShow = true;
      this.paperId = item.paperId;
      this.email = uni.getStorageSync("email") || "";
    },
    onPageItem(item) {
      console.log(item);
      const { files = [] } = item;
      console.log(this.$uploadUrl + files[0]);
      if (files?.length)
        uni.downloadFile({
          url: this.$uploadUrl + files[0],
          success: (res) => {
            if (res.statusCode === 200) {
              console.log("下载成功");
              // 保存文件到本地
              uni.saveFile({
                tempFilePath: res.tempFilePath,
                success: function (saveRes) {
                  console.log(
                    "文件保存成功，本地路径为：" + saveRes.savedFilePath
                  );

                  // 获取文件路径和文件名
                  const filePath = saveRes.savedFilePath;
                  const fileName = filePath.substring(
                    filePath.lastIndexOf("/") + 1
                  );
                  const fileExt = fileName
                    .substring(fileName.lastIndexOf(".") + 1)
                    .toLowerCase();

                  // 根据文件类型处理
                  if (
                    [
                      "pdf",
                      "doc",
                      "docx",
                      "xls",
                      "xlsx",
                      "ppt",
                      "pptx",
                      "PDF",
                      "DOC",
                      "DOCX",
                      "XLS",
                      "XLSX",
                      "PPT",
                      "PPTX",
                    ].includes(fileExt)
                  ) {
                    // 尝试打开文档类型文件
                    uni.openDocument({
                      filePath: saveRes.savedFilePath,
                      success: function () {
                        console.log("打开文件成功");
                      },
                      fail: function (err) {
                        console.error("打开文件失败：", err);
                        // 提示用户安装相应的应用
                        uni.showModal({
                          title: "提示",
                          content:
                            "无法打开此文件类型，您可能需要安装支持" +
                            fileExt +
                            "文件的应用",
                          showCancel: false,
                        });
                      },
                    });
                  } else if (["jpg", "jpeg", "png", "gif"].includes(fileExt)) {
                    // 图片类型，使用预览图片API
                    uni.previewImage({
                      urls: [saveRes.savedFilePath],
                    });
                  } else {
                    // 其他类型文件，告知用户文件已下载但无法直接打开
                    uni.showModal({
                      title: "文件已下载",
                      content: "文件已保存到: " + saveRes.savedFilePath,
                      showCancel: false,
                    });
                  }
                },
                fail: function (err) {
                  console.error("保存文件失败：", err);
                },
              });
            }
          },
          fail: (err) => {
            console.log(err);
          },
        });
    },
  },
};
</script>

<style lang="scss" scoped></style>
