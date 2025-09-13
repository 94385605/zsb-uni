<template>
  <QuiPage title="科目考纲" background="#F4F8FB">
    <view
      v-for="(item, index) in pagingSource"
      :key="`${index}`"
      @click="onPageItem(item)"
      style="min-height: 140rpx"
      class="padding flex justify-between align-center bg-white margin-sm radius-sm"
    >
      <view class="padding-right-lg">
        {{ item.name }}
      </view>
      <u-icon name="arrow-right" />
    </view>
    <view
      class="padding flex justify-center align-center text-gray"
      v-if="pagingSource.length == 0"
    >
      暂无数据
    </view>
    <view class="padding-xs"> </view>
  </QuiPage>
</template>

<script>
import commonMixin from "@/mixins/commonMixin.vue";
import zPagingMixin from "@/mixins/zPagingMixin.vue";
export default {
  mixins: [commonMixin, zPagingMixin],
  data() {
    return {};
  },
  computed: {},
  onLoad(options) {
    this.$api["/admissions/kgList"]({
      schoolName: decodeURIComponent(options.schoolName),
      bkSpecial: decodeURIComponent(options.bkSpecial),
      // year: options.year,
    }).then((res) => {
      this.pagingSource = res;
    });
  },
  methods: {
    onPageItem(item) {
      const url = this.$baseUrl + item.path;
      console.log(url);
      // if (url.includes("pdf")) {
      //   this.onPageItemOther(item);
      //   return;
      // }
      this.$navTo("h5", {
        title: "考纲详情",
        src: `https://chuhunet.com/zsbv2-mobile-dev/#/file-viewer?fileUrl=${encodeURIComponent(
          url
        )}`,
      });
    },

    onPageItemOther(item) {
      const url = this.$baseUrl + item.path;
      console.log(url);
      if (url)
        uni.downloadFile({
          url,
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
