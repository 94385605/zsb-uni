<template>
  <QuiPage title="我的收据" background="#F4F8FB">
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
        class="padding margin bg-white radius"
        v-for="(item, index) in pagingSource"
        :key="`${index}`"
        @click="onPageItem(item)"
      >
        <view class="flex justify-between align-center">
          <view>{{ item.enrollFormInfo.name }}</view>
          <view>{{ item.actualReceivables }}</view>
        </view>
        <view class="text-grey text-sm padding-top-xs">{{
          $moment(item.createdAt).format("YYYY-MM-DD HH:mm:ss")
        }}</view>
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
    return {};
  },
  computed: {
    apiList() {
      return "/receipt/receiptList";
    },
  },
  methods: {
    formatQuery(pageNumber, pageSize) {
      const params = {
        pageNumber,
        pageSize,
        status: "approved",
      };
      return params;
    },
    onPageItem(item) {
      console.log(item);
    },
  },
};
</script>

<style lang="scss" scoped></style>
