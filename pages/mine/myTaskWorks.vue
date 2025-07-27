<template>
  <QuiPage :title="title" background="#F4F8FB">
    <view class="padding-top"></view>
    <TaskItems :workType="workType" />
  </QuiPage>
</template>

<script>
import commonMixin from "@/mixins/commonMixin.vue";
import zPagingMixin from "@/mixins/zPagingMixin.vue";
import TaskItems from "../components/TaskItems.vue";
export default {
  mixins: [commonMixin, zPagingMixin],
  components: {
    TaskItems,
  },
  data() {
    return {
      workType: "compulsoryWorks",
    };
  },
  computed: {
    apiList() {
      return "newsNewsList";
    },
    title() {
      return this.workType === "compulsoryWorks" ? "必修任务" : "选修任务";
    },
  },
  onLoad(options) {
    this.workType = ["compulsoryWorks", "optionalWorks"].includes(
      options.workType
    )
      ? options.workType
      : "compulsoryWorks";
    console.log(this.workType);
  },
  methods: {
    onPageItem(item) {
      console.log(item);
    },
  },
};
</script>

<style lang="scss" scoped></style>
