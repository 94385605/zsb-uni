<template>
  <QuiPage :back="false" background="#F4F8FB">
    <template #header>
      <view></view>
    </template>

    <!-- <view
      class="flex justify-between padding bg-white radius relative"
      style="margin-top: -30rpx"
    >
      <view
        v-for="(item, index) in iconArr"
        :key="index"
        class="flex flex-direction align-center"
      >
        <QuiImg
          :src="`${item.img}@2x.png`"
          width="78rpx"
          height="74rpx"
        ></QuiImg>
        <text>{{ item.label }}</text>
      </view>
    </view> -->

    <z-paging
      class="zpagingWrap"
      :fixed="false"
      ref="pagingRef"
      auto-show-back-to-top
      back-to-top-bottom="50rpx"
      v-model="pagingSource"
      @query="queryList"
    >
      <QuiImg src="classTop.png" width="750rpx" height="335rpx"></QuiImg>

      <view class="class-wrapper">
        <view class="class-title"> 会员免费视频课程 </view>
        <view class="class-list">
          <classItem
            v-for="(item, index) in pagingSource"
            :key="index"
            :classInfo="item"
          />
        </view>
      </view>
    </z-paging>
  </QuiPage>
</template>

<script>
import classItem from "./components/classItem.vue";
import commonMixin from "@/mixins/commonMixin.vue";
import zPagingMixin from "@/mixins/zPagingMixin.vue";
export default {
  mixins: [commonMixin, zPagingMixin],
  components: {
    classItem,
  },
  data() {
    return {
      iconArr: [
        {
          label: "历年真题",
          img: "class_history",
          path: "history",
        },
        {
          label: "错题练习",
          img: "class_wrong",
          path: "mistake",
        },
        {
          label: "我的收藏",
          img: "class_favour",
          path: "collect",
        },
        {
          label: "课程直播",
          img: "class_live",
          path: "live",
        },
      ],
    };
  },
  computed: {
    apiList() {
      return "/video/videoList";
    },
  },
  methods: {
    formatQuery(pageNumber, pageSize) {
      const params = {
        pageNumber,
        pageSize,
        status: "normal",
      };
      return params;
    },
  },
};
</script>

<style lang="scss" scoped>
.class-wrapper {
  padding: 20rpx 15rpx;
  background-color: #fff;
  border-radius: 31rpx;
  margin-top: 15rpx;
  font-family: PingFang SC, PingFang SC;

  .class-title {
    font-weight: 600;
    font-size: 34rpx;
    color: #1e3b62;
    padding-bottom: 15rpx;
  }
  .class-list {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 0;
  }
}
</style>
