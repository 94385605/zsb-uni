<template>
  <QuiPage :title="title">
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
        class="text-black padding-lr padding-tb-sm bg-white u-border-bottom"
      >
        <view class="flex justify-between align-center padding-bottom-xs">
          <text>{{ item.product && item.product.productName }}</text>
          <view class="flex flex-direction align-end text-grey text-sm">
            <text class="text-orange text-xl">
              <text class="text-df padding-right-xs">¥</text>
              {{ item.totalMoney }}
            </text>
            <text class="padding-top-xs">{{
              $moment(item.createdAt).format("YYYY-MM-DD HH:mm:ss")
            }}</text>
          </view>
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
          name: "全部订单",
          value: "",
        },
        {
          name: "待支付",
          value: "NEED_PAY",
        },
        {
          name: "已付款",
          value: "PAID",
        },
        {
          name: "售后订单",
          value: "REFUNDED",
        },
        {
          name: "已取消",
          value: "CANCEL",
        },
      ],
    };
  },
  computed: {
    apiList() {
      return "orderOrderList";
    },
  },
  onLoad(opts) {
    this.tabCurrent = opts.tab || 0;
  },
  methods: {
    formatQuery(pageNumber, pageSize) {
      const { tabCurrent, tabList } = this;
      const status = tabList[tabCurrent].value;
      const params = {
        pageNumber,
        pageSize,
      };
      if (status) params.status = status;
      return params;
    },
  },
};
</script>

<style lang="scss" scoped>
::v-deep .quinn {
  color: #333;
}
</style>
