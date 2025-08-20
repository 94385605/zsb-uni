<template>
  <QuiPage title="本科专业" background="#F4F8FB">
    <view
      class="padding margin bg-white radius flex align-center justify-between"
      v-for="(item, index) in majorResult"
      :key="`${index}`"
      @click="onMajorItem(item)"
    >
      <text>{{ item.name }}</text>
      <u-icon name="arrow-right"></u-icon>
    </view>
    <u-popup
      :show="popupShow"
      mode="bottom"
      @close="closePopup"
      :overlayStyle="popupStyle"
      :customStyle="popupStyle"
      :safeAreaInsetBottom="false"
      closeable
    >
      <view
        class="flex justify-center align-center padding-top padding-lr-sm text-lg text-bold"
      >
        <text class="text-blue">{{ bkSpecial }}</text>
        <text class="padding-left-xs"
          >{{ $moment().format("YYYY") }}专升本招生院校</text
        >
      </view>
      <scroll-view
        scroll-y
        style="height: 60vh"
        class="padding-lr-xs padding-tb"
      >
        <view class="" v-if="dataList.length">
          <view class="table-cell header padding-0">
            <view class="cell-item" style="text-align: left; flex: 1.5">
              学校名称</view
            >
            <view class="cell-item" style="text-align: left; flex: 1.5">
              考试科目</view
            >
            <view class="cell-item">
              {{ $moment().format("YYYY") }}招生计划</view
            >
            <view class="cell-item"> {{ $moment().format("YYYY") }}分数线</view>
          </view>
          <view
            v-for="(item, index) in dataList"
            :key="index"
            class="score-item"
          >
            <view class="table-cell">
              <view class="cell-item" style="text-align: left; flex: 1.5">
                {{ item.school }}
              </view>
              <view class="cell-item" style="text-align: left; flex: 1.5">
                {{ item.subjects || "--" }}
              </view>
              <view class="cell-item">
                {{ item.thisYearYdmissionsNumber || "--" }}
              </view>
              <view class="cell-item">
                {{ item.thisYearScore || "--" }}
              </view>
            </view>
          </view>
        </view>
        <view
          class="text-center text-gray flex justify-center align-center padding-top-lg padding-bottom-xl"
          v-else
        >
          暂无数据
        </view>
      </scroll-view>
    </u-popup>
  </QuiPage>
</template>

<script>
import commonMixin from "@/mixins/commonMixin.vue";
import zPagingMixin from "@/mixins/zPagingMixin.vue";
export default {
  mixins: [commonMixin, zPagingMixin],
  data() {
    return {
      majorResult: [],
      dataList: [],
      bkSpecial: "",
    };
  },
  computed: {},
  onLoad() {
    this.majorResult = uni.getStorageSync("ComparisonMajorResult");
  },
  methods: {
    onMajorItem(item) {
      this.bkSpecial = item.name;
      this.$api["/admissions/admissionList"]({
        bkSpecial: item.name,
        year: "2025",
      }).then((res) => {
        this.dataList = res?.rows || [];
        this.togglePopup();
      });
    },
  },
};
</script>

<style lang="scss" scoped>
.table-cell.header {
  .cell-item {
    background-color: #3f81f1;
    color: white;
    font-weight: normal;
  }
}
.school-header {
  .name {
    font-size: 30rpx;
    line-height: 30rpx;
    font-family: PingFang SC;
    font-weight: 500;
    color: #333333;
  }

  .desc {
    padding: 18rpx 0;
    font-size: 24rpx;
    line-height: 24rpx;
    font-family: PingFang SC;
    font-weight: 400;
    color: #999999;
  }

  .tag {
    display: inline-block;
    font-size: 22rpx;
    font-family: PingFang SC;
    font-weight: 400;
    color: #999999;
    line-height: 22rpx;
    background-color: #f4f4f4;
    font-family: Source Han Sans CN;
    border-radius: 4rpx;
    height: 36rpx;
    line-height: 36rpx;
    padding: 0 12rpx;
    margin-right: 10rpx;
  }
}

.content {
  font-size: 24rpx;
  line-height: 36rpx;
  font-family: PingFang SC;
  font-weight: 400;
  color: #333333;

  .contant-tag {
    width: 200rpx;
    height: 58rpx;
    line-height: 58rpx;
    text-align: center;
  }
}

::v-deep .u-tabs__wrapper__nav__item__text {
  white-space: nowrap;
}

::v-deep .u-sticky {
  // top: 0 !important;
}

.sticky {
  position: sticky;
  top: 0;
}
.cell-item {
  padding: 20rpx 10rpx;
}
</style>
