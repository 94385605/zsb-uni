<template>
  <QuiPage
    title="我的志愿表"
    background="#F4F8FB"
    headerBackground="#4160FF"
    headerColor="#fff"
  >
    <template #header>
      <view v-if="hideHeader"></view>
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
        class="bg-white margin-lr margin-top padding-sm radius-sm item-wrap"
        v-for="(item, index) in pagingSource"
        :key="item.volunteerId || index"
        @click="handleVolDetail(item)"
      >
        <view class="flex justify-between align-center padding-xs">
          <text class="text-black text-bold" style="font-size: 30rpx">{{
            item.volunteerName
          }}</text>
          <!-- <text class="cuIcon-more"></text> -->
        </view>
        <view
          class="text-sm padding-lr-xs padding-bottom-xs"
          style="font-size: 26rpx"
        >
          {{ getXkInfoLabel(item.scoreInfo) }}
        </view>
        <view
          class="text-sm padding-lr-xs padding-bottom-xs"
          style="font-size: 26rpx"
        >
          {{ getSchoolLabel(item.volunteerLists) }}
        </view>
        <view class="flex justify-between align-center padding-top-sm">
          <view class="flex-sub padding-lr-xs text-sm text-grey">
            {{ $moment(item.updatedAt).format("YYYY-MM-DD HH:mm") }}
          </view>
          <view class="text-blue">
            <text class="cuIcon-delete"></text>
            <text
              class="padding-left-xs"
              @click.stop="handleDelete(item, index)"
              >删除</text
            >
          </view>
        </view>
      </view>
    </z-paging>
    <u-modal v-bind="modal" v-on="modal.on"></u-modal>
  </QuiPage>
</template>

<script>
import commonMixin from "@/mixins/commonMixin.vue";
import zPagingMixin from "@/mixins/zPagingMixin.vue";
export default {
  mixins: [commonMixin, zPagingMixin],
  props: {
    hideHeader: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {};
  },
  computed: {
    apiOpts() {
      return {
        loading: "",
        silence: true,
      };
    },
    apiList() {
      return "volunteerVolunteerList";
    },
  },
  activated() {
    if (uni.getStorageSync("newVolunteer")) {
      this.reload();
      uni.removeStorageSync("newVolunteer");
    }
  },
  methods: {
    handleDelete(item, index) {
      const { volunteerId } = item;
      this.showModal({
        content: "确认删除？",
        confirm: () => {
          this.$api
            .volunteerVolunteerDelete({
              volunteerId,
            })
            .then((res) => {
              this.pagingSource = this.pagingSource.filter(
                (e) => e.volunteerId != volunteerId
              );
              this.hideModal();
            });
        },
      });
    },
  },
};
</script>

<style lang="scss" scoped>
::v-deep .quinn {
  color: #333;
}

.item-wrap {
  background: #ffffff;
  background-size: 100% 100%;
  box-shadow: 0rpx 1rpx 7rpx 0rpx rgba(0, 0, 0, 0.12);
  border-radius: 41rpx 41rpx 41rpx 41rpx;
  background-image: url("//chuhunet.com/gk-static/images/volunteer-bg.png?v=2");
  background-position: top right;
}
</style>
