<template>
  <QuiPage title="我的课程" background="#F4F8FB">
    <z-paging
      class="zpagingWrap"
      :fixed="false"
      ref="pagingRef"
      auto-show-back-to-top
      back-to-top-bottom="50rpx"
      v-model="pagingSource"
      @query="queryList"
    >
      <view class="class-wrapper">
        <view class="class-list">
          <classItem
            v-for="(item, index) in pagingSource"
            :key="index"
            :classInfo="item.video"
          />
        </view>
      </view>
    </z-paging>
  </QuiPage>
</template>

<script>
import commonMixin from "@/mixins/commonMixin.vue";
import zPagingMixin from "@/mixins/zPagingMixin.vue";
import classItem from "./components/classItem.vue";
export default {
  mixins: [commonMixin, zPagingMixin],
  components: {
    classItem,
  },
  data() {
    return {};
  },
  computed: {
    apiList() {
      return "/collect/collectList";
    },
  },
  onShow() {
    this.reload();
  },
  methods: {
    onPageItem(item) {
      console.log(item);
    },
  },
};
</script>

<style lang="scss" scoped>
.class-wrapper {
  margin-top: 15rpx;
  padding: 20rpx;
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
    gap: 20rpx;
  }
}
</style>
