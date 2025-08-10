<template>
  <QuiPage title="院校详情" scrollY>
    <view class="bg-white margin-bottom-sm">
      <view class="flex align-center padding-lg header">
        <image style="height: 100rpx; width: 100rpx" :src="imgSrc" mode="">
        </image>
        <view class="flex-sub padding-lr-sm">
          <view class="name">
            {{ school.name }}
          </view>
          <view
            class="text-sm desc"
            style="color: #666"
            v-if="school.type_name || school.nature_name"
          >
            {{ school.type_name }} | {{ school.nature_name }}
          </view>
          <view class="w-full overflow-auto">
            <view class="tag" v-if="school.dual_class_name">
              {{ school.dual_class_name }}
            </view>
            <view class="tag" v-if="school.f985 == '1'"> 985 </view>
            <view class="tag" v-if="school.f211 == '1'"> 211 </view>
          </view>
        </view>
      </view>
      <view
        class="content padding-sm padding-bottom-lg"
        style="white-space: pre-wrap"
      >
        <view class="text-bold text-black">学校简介</view>
        <view class="padding-top-sm" v-html="school.content"></view>
        <!-- <view class="padding-top-sm" v-html="schoolInfo.canteen"></view> -->
        <!-- <view class="padding-top-sm" v-html="schoolInfo.dormitory"></view> -->
      </view>
    </view>
    <view class="bg-white margin-bottom-sm padding">
      <view class="text-bold text-lg text-black margin-bottom">校园风光</view>
      <scroll-view
        style="white-space: nowrap"
        :scroll-y="false"
        :scroll-x="true"
      >
        <image
          style="width: 450rpx; height: 300rpx; margin-right: 5rpx"
          v-for="(img, index) in schoolImgs"
          :src="img"
          mode="aspectFill"
          @click="onPreviewImgs(schoolImgs, index)"
        >
        </image>
      </scroll-view>
    </view>
    <view class="bg-white margin-bottom-sm padding">
      <view class="flex justify-between align-center margin-bottom">
        <view class="text-bold text-lg text-black flex-sub">招生计划</view>
        <view>
          <QuiSorter @click="togglePopup('year')" :title="`${year}`" />
        </view>
      </view>
      <view class="overflow-x-auto">
        <view class="" style="width: 1500rpx" v-if="admissionList.length">
          <view class="table-cell header padding-0">
            <view class="cell-item"> 专业名称</view>
            <view class="cell-item" style="text-align: left; flex: 2">
              招生计划</view
            >
            <view class="cell-item" style="text-align: left; flex: 2">
              分数线</view
            >
            <view class="cell-item"> 学费</view>
          </view>
          <view
            v-for="(item, index) in admissionList"
            :key="index"
            class="score-item"
          >
            <view class="table-cell">
              <view class="cell-item">
                {{ item.bkSpecial }}
              </view>
              <view
                class="cell-item flex align-center"
                style="text-align: left; flex: 2"
              >
                <view
                  >{{ item.year }}年&nbsp;{{
                    item.thisYearYdmissionsNumber || "--"
                  }}人</view
                >
                <text class="padding-lr-xs">|</text>
                <view
                  >{{ item.year - 1 }}年&nbsp;{{
                    item.lastYearAdmissionsNumber || "--"
                  }}人</view
                >
              </view>
              <view
                class="cell-item flex align-center"
                style="text-align: left; flex: 2"
              >
                <view
                  >{{ item.year }}年&nbsp;{{
                    item.thisYearScore || "--"
                  }}分</view
                >
                <text class="padding-lr-xs">|</text>
                <view
                  >{{ item.year - 1 }}年&nbsp;{{
                    item.lastYearScore || "--"
                  }}分</view
                >
              </view>
              <view class="cell-item">
                {{ item.schoolFee || "--" }}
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
      </view>
      <view class="text-bold text-lg text-black flex-sub margin-tb"
        >考试科目</view
      >
      <view class="overflow-x-auto">
        <view v-if="admissionList.length">
          <view class="table-cell header padding-0">
            <view class="cell-item"> 专业名称</view>
            <view class="cell-item" style="text-align: left; flex: 2">
              考试科目</view
            >
          </view>
          <view
            v-for="(item, index) in admissionList"
            :key="index"
            class="score-item"
          >
            <view class="table-cell">
              <view class="cell-item">
                {{ item.bkSpecial }}
              </view>
              <view class="cell-item" style="text-align: left; flex: 2">
                {{ item.subjects || "--" }}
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
      </view>
    </view>
    <u-picker
      :defaultIndex="defaultIndex"
      :show="popupShow"
      @cancel="closePopup"
      @confirm="onConfirm"
      :columns="pickerOpts"
    ></u-picker>
  </QuiPage>
</template>

<script>
import commonMixin from "@/mixins/commonMixin.vue";
import zPagingMixin from "@/mixins/zPagingMixin.vue";
import detailPlan from "./components/detailPlan.vue";
import detailScore from "./components/detailScore.vue";
import detailMajorScore from "./components/detailMajorScore.vue";
export default {
  mixins: [commonMixin, zPagingMixin],
  components: {
    detailPlan,
    detailScore,
    detailMajorScore,
  },
  data() {
    return {
      intoView: "view_",
      scoreIndex: 0,
      admissionList: [],
      pageNumber: 1,
      pageSize: 10,
      year: "2025",
      years: [],
      scoreTabs: [
        {
          name: "录取分数线",
        },
        {
          name: "专业分数线",
        },
      ],
      PlanIndex: 0,
      PlanTabs: [
        {
          name: "普通批",
        },
        {
          name: "提前批",
        },
      ],
      schoolId: "",
      school: {},
      schoolInfo: {},
      tabList: "主页,校园风光,历史分数线,开设专业,招生简章,就业报告,招生简章"
        .split(",")
        .map((e, i) => ({
          name: e,
          id: `view_${i}`,
        })),
    };
  },
  computed: {
    pickerOpts() {
      let res = [];
      let { popType } = this;
      switch (popType) {
        case "year":
          res = ["2025", "2024", "2023", "2022"].map((value) => ({
            value,
            text: value,
          }));
          break;
        default:
          break;
      }
      return [res];
    },
    schoolImgs() {
      return (this.schoolInfo?.schoolImg || []).map((e) => e.url);
    },
    imgSrc() {
      const { $schoolHost = "", school = {} } = this;
      if (school.school_id) return `${$schoolHost + school.school_id}.jpg`;
      return `https://www.yunhounet.com/api/volunteerImg/icon-avatar-grey.png`;
    },
  },
  watch: {
    year() {
      this.getAdmissionList();
    },
  },
  async onLoad(options) {
    const { schoolId = "" } = options;
    this.schoolId = schoolId || "";
    await this.getBatch();
    this.getDetail();
    this.getImgList();
    this.getAdmissionList();
  },
  methods: {
    onConfirm({ value }) {
      this.confirmPop(this.popType, value[0]?.value || value[0]);
    },
    async getAdmissionList() {
      const { schoolId, pageNumber, pageSize } = this;
      this.$api["/admissions/admissionList"](
        {
          school_id: schoolId,
          pageNumber,
          pageSize: 1000,
          year: this.year,
        },
        {
          loading: false,
        }
      ).then((res) => {
        if (pageNumber === 1) {
          this.admissionList = res.rows;
        } else {
          this.admissionList = [...this.admissionList, ...res.rows];
        }
        this.rowsCount = res.count;
      });
    },
    changTab({ index }) {
      this.scoreIndex = index;
    },
    makeCall() {
      uni.makePhoneCall({
        phoneNumber: this.school?.phone || "",
      });
    },
    changeTab(item) {
      this.intoView = item.id;
    },
    async getImgList() {
      const { schoolId } = this;
      this.$api
        .schoolImgs(
          {
            $id: `${schoolId}.json`,
          },
          {
            loading: false,
          }
        )
        .then((res) => {
          this.schoolInfo = res;
        });
    },
    async getDetail() {
      const { schoolId } = this;
      this.$api
        .schoolDetail(
          {
            $id: `${schoolId}.json`,
          },
          {
            loading: false,
          }
        )
        .then((res) => {
          this.school = res;
        });
    },
  },
};
</script>

<style lang="scss" scoped>
.header {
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
