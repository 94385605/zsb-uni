<template>
  <QuiPage title="湘昇本" background="#F4F8FB">
    <template #topper>
      <view class="flex justify-center bg-white padding">
        <view
          class="flex align-center flex-sub radius bg-gray padding-lr padding-tb-xs"
        >
          <u-icon name="search" size="42rpx" color="#BDBCBC" />
          <u--input
            class="margin-left-xs"
            clearable
            border="none"
            placeholder="请输入专科专业查询"
            v-model="searchValue"
            @confirm="search()"
            @clear="search()"
          >
          </u--input>
        </view>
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
        class="padding margin-lr-sm margin-top-sm bg-white radius flex justify-between align-center"
        v-for="(item, index) in pagingSource"
        :key="`${index}`"
        @click="onPageItem(item)"
      >
        <text class="text-df text-black text-bold">{{ item.majorName }}</text>
        <u-icon name="arrow-right" size="28rpx" color="#BDBCBC" />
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
      return "/comparison/zkMajors";
    },
  },
  methods: {
    formatQuery(pageNumber, pageSize) {
      const { searchValue: majorName } = this;
      const params = {
        pageNumber,
        pageSize,
        majorName,
      };
      return params;
    },
    onPageItem(item) {
      this.$navTo("ComparisonDetail", {
        majorName: item.majorName,
      });
    },
  },
};
</script>

<style lang="scss" scoped></style>
