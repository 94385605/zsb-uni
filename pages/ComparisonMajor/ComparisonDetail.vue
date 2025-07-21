<template>
  <QuiPage title="对照表详情" background="#F4F8FB">
    <template #topper>
      <view class="padding padding-lr-lg bg-white marginbo">
        当前专科专业：<text class="text-bold text-black">{{ majorName }}</text>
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
      <ComparisonItem
        v-for="(item, index) in pagingSource"
        :key="`${index}${item.name}`"
        :item="item"
        :index="index"
        @click="onPageItem(item)"
      />
    </z-paging>
  </QuiPage>
</template>

<script>
import commonMixin from "@/mixins/commonMixin.vue";
import zPagingMixin from "@/mixins/zPagingMixin.vue";
import ComparisonItem from "./components/ComparisonItem.vue";
export default {
  mixins: [commonMixin, zPagingMixin],
  components: {
    ComparisonItem,
  },
  data() {
    return {
      majorName: "",
    };
  },
  computed: {
    apiList() {
      return "/comparison/bkClassTree";
    },
  },
  onLoad(e) {
    this.majorName = e?.majorName;
  },
  methods: {
    formatQuery(pageNumber, pageSize) {
      const { majorName } = this;
      const params = {
        pageNumber,
        pageSize,
        majorName,
      };
      return params;
    },
  },
};
</script>

<style lang="scss" scoped></style>
