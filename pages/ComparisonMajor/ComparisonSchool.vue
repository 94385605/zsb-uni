<template>
  <QuiPage title="湘昇本" background="#fff">
    <view
      v-for="(item, index) in pagingSource"
      :key="`${index}`"
      @click="onPageItem(item)"
    >
      <schoolItem :school="item" />
    </view>
    <view
      class="padding flex justify-center align-center text-gray"
      v-if="pagingSource.length == 0"
    >
      暂无数据
    </view>
  </QuiPage>
</template>

<script>
import commonMixin from "@/mixins/commonMixin.vue";
import zPagingMixin from "@/mixins/zPagingMixin.vue";
import schoolItem from "../home/components/schoolItem.vue";
export default {
  mixins: [commonMixin, zPagingMixin],
  components: {
    schoolItem,
  },
  data() {
    return {
      pagingSource: [],
    };
  },
  computed: {},
  onLoad(opts) {
    this.queryList(opts?.name);
  },
  methods: {
    queryList(name) {
      this.$api["/comparison/getSchoolsByBkMajor"]({
        bkMajor: name,
      }).then((res) => {
        this.pagingSource = res;
      });
    },
    onPageItem(item) {
      console.log(item);
    },
  },
};
</script>

<style lang="scss" scoped></style>
