<template>
  <QuiPage title="湘昇本" background="#F4F8FB">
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
        {{ index }}
      </view>
    </z-paging>
	<template #footer>
		<u-button>aaa</u-button>
	</template>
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
      return "/school/schoolList";
    },
  },
  methods: {
    onPageItem(item) {
      console.log(item);
    },
  },
};
</script>

<style lang="scss" scoped></style>
