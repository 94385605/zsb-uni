<template>
  <QuiPage title="线下课" background="#F4F8FB">
    <template #headerSuf>
      <view class="relative zindex-popup bg-white">
        <u-tabs
          :list="tabList"
          :current="tabCurrent"
          @click="clickTab"
        ></u-tabs>
      </view>
    </template>
    <z-paging
      class="zpagingWrap"
      :fixed="false"
      ref="pagingRef"
      auto-show-back-to-top
      back-to-top-bottom="50rpx"
      v-model="pagingSource"
      @query="queryList"
    >
      <view
        v-for="(item, index) in pagingSource"
        :key="index"
        class="bg-white margin-sm padding radius"
        style="color: #1e3b62"
      >
        <view
          class="text-black margin-bottom-xs flex justify-between align-center"
        >
          <text class="text-bold text-lg">{{ item.offlineCourseName }}</text>
          <text class="padding-left-sm text-sm text-gray"
            >{{ item.status }}
          </text>
        </view>
        <view class="flex align-center padding-bottom-xs">
          <view style="width: 180rpx; color: #92a4bb">课程内容：</view>
          <view>{{ item.content }}</view>
        </view>
        <view class="flex align-center padding-bottom-xs">
          <view style="width: 180rpx; color: #92a4bb">上课地址：</view>
          <view>{{ item.address }}</view>
        </view>
        <view class="flex align-center padding-bottom-xs">
          <view style="width: 180rpx; color: #92a4bb">上课时间：</view>
          <view>{{
            $moment(item.startTime).format("YYYY-MM-DD HH:mm:ss")
          }}</view>
        </view>
      </view>
    </z-paging>
  </QuiPage>
</template>

<script>
import commonMixin from "@/mixins/commonMixin.vue";
import zPagingMixin from "@/mixins/zPagingMixin.vue";
export default {
  mixins: [commonMixin, zPagingMixin],
  data() {
    return {
      tabCurrent: 0,
      title: "订单列表",
      tabList: [
        {
          name: "全部",
          value: "全部",
        },
        {
          name: "未开始",
          value: "未开始",
        },
        {
          name: "进行中",
          value: "进行中",
        },
        {
          name: "已结束",
          value: "已结束",
        },
      ],
    };
  },
  computed: {
    apiList() {
      return "/offlineCourse/studentOfflineCourseList";
    },
  },
  methods: {
    onPageItem(item) {
      console.log(item);
    },
    formatQuery(pageNumber, pageSize) {
      const params = {
        pageNumber,
        pageSize,
        status: this.tabList[this.tabCurrent].value,
      };
      return params;
    },
  },
};
</script>

<style lang="scss" scoped></style>
