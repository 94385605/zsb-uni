<template>
  <QuiPage :back="false" background="#F4F8FB">
    <template #header>
      <view></view>
    </template>
    <view class="relative">
      <view class="absolute" style="z-index: 1; top: 0; left: 0; right: 0">
        <QuiImg
          src="home_bgpic@2x.png"
          width="750rpx"
          height="610.7rpx"
        ></QuiImg>
      </view>
      <!-- 顶部 -->
      <view class="padding-top relative" style="z-index: 2">
        <u-status-bar></u-status-bar>
        <view
          class="padding-lr margin-top-xl padding-top-xl padding-bottom-xl text-school"
        >
          <text class="text-orange">50</text>
          <text>所本科学校适合你</text>
        </view>
        <!-- 分数匹配 -->
        <view
          :class="[
            'bg-white margin-lr margin-bottom padding scoreBox',
            isScore && 'isScore',
          ]"
        >
          <view class="editBox">
            <u-icon
              @click="onEditScore"
              name="edit-pen"
              size="18"
              color="#4B99FF"
            ></u-icon>
          </view>
          <view class="padding-bottom flex justify-around align-center">
            <view
              v-for="(item, index) in scoreArr"
              :key="index"
              :class="[
                'flex-sub flex flex-direction align-center',
                index !== scoreArr.length - 1 && 'u-border-right',
              ]"
            >
              <view class="scoreLabel padding-bottom-xs">
                {{ item.label }}
              </view>
              <view class="scoreValue">
                {{ item.value }}
              </view>
            </view>
          </view>
          <view
            @click="onEditScore"
            class="radius-sm padding flex flex-direction align-center"
            style="background: rgba(75, 117, 255, 0.1)"
            v-if="!isScore"
          >
            <view class="flex align-center">
              <text class="text-info">去完善信息</text>
              <QuiImg
                src="arrow_right_purple@2x.png"
                width="38rpx"
                height="38rpx"
              ></QuiImg>
            </view>
            <view class="padding-top-xs" style="color: #4b75ff">
              快来完善资料，开启你的志愿规划吧～
            </view>
          </view>
          <view
            v-if="isScore"
            class="school-btn flex justify-center align-center margin-top"
            @click="onMatching"
          >
            AI智能匹配本科学校
          </view>
        </view>
      </view>
      <!-- icon列表 -->
      <view
        class="iconWrap padding-tb-sm relative margin-bottom"
        style="z-index: 2"
      >
        <view
          v-for="(item, index) in iconArr"
          :key="index"
          @click="handleItem(item)"
          class="flex flex-direction align-center padding-tb-sm iconItem"
        >
          <QuiImg
            :src="`${item.img}@2x.png`"
            width="78rpx"
            height="74rpx"
          ></QuiImg>
          <text class="padding-top-xs">{{ item.label }}</text>
        </view>
      </view>
      <!-- 咨询列表 -->
      <view
        class="radius bg-white padding padding-tb-xs margin-tb"
        v-if="newsList.length"
      >
        <view class="text-lg text-bold text-black padding-top">热门资讯</view>
        <newsItem
          v-for="(item, index) in newsList"
          :key="index"
          :item="item"
          :solid="index != newsList.length - 1"
        />
      </view>
      <view
        class="flex justify-center align-center padding-tb margin-tb text-gray"
        v-else
      >
        暂无相关咨询
      </view>
      <!-- 更多 -->
      <view
        class="padding-bottom-xl text-blue flex justify-center"
        @click="$navTo('newsCenter')"
      >
        点击查看更多
      </view>
    </view>
    <u-modal v-bind="modal" v-on="modal.on"></u-modal>
  </QuiPage>
</template>

<script>
import commonMixin from "@/mixins/commonMixin.vue";
import newsItem from "./components/newsItem.vue";
export default {
  mixins: [commonMixin],
  components: {
    newsItem,
  },
  data() {
    return {
      timer: null,
      hots: [],
      newsList: [],
      pageSize: 10,
      newsCount: 0,
      pageNumber: 1,
      matchCount: ["??", "??", "??", "??"],
      iconArr: [
        {
          label: "查院校",
          img: "home_school",
          path: "school",
        },
        {
          label: "查专业",
          img: "home_major",
          path: "major",
        },
        {
          label: "对照表",
          img: "home_table",
          path: "majorSearch",
        },
        {
          label: "单词打卡",
          img: "home_word",
          path: "wordMark",
        },
        {
          label: "试卷下载",
          img: "mine_paper",
          path: "schoolRank",
        },
        {
          label: "我的课程",
          img: "home_class",
          path: "scoreSegment",
        },
        {
          label: "学习记录",
          img: "home_record",
          path: "proLine",
        },
        {
          label: "在线客服",
          img: "home_service",
          event: "service",
        },
      ],
    };
  },
  computed: {
    myProvinceId() {
      const { provinceId } = this?.xkInfo?.scoreInfo || {};
      return provinceId || this.provinceId;
    },
    isScore() {
      const { scoreArr } = this;
      return scoreArr.every((item) => item.value !== "--");
    },
    scoreArr() {
      let candidateTypeLabel = "--";
      let scoreLabel = "--";
      let provinceLabel = "--";
      const { isLogin, xkInfo, provinceMap } = this;
      const { provinceId, rank, batch, totalScore, candidateType } =
        xkInfo?.scoreInfo || {};

      if (isLogin) {
        if (candidateType) candidateTypeLabel = candidateType;
        if (totalScore) scoreLabel = totalScore;
        if (provinceId) provinceLabel = provinceMap[provinceId];
      }
      return [
        {
          label: "地区",
          value: provinceLabel,
        },
        {
          label: "分数",
          value: scoreLabel,
        },
        {
          label: "专业类",
          value: candidateTypeLabel,
        },
      ];
    },
  },
  watch: {
    myProvinceId: {
      immediate: true,
      handler(v) {
        this.getNewsFn();
      },
    },
    isLogin(v) {
      v && this.getNewsFn();
    },
  },
  onShow() {
    this.getUserInfo();
    this.getXkInfo();
  },
  mounted() {
    let v = "1.0.0";
    let channel = "h5";
    // #ifdef APP-PLUS
    v = plus.runtime.version || "1.0.0";
    channel = plus.runtime.channel || "h5";
    // #endif
    console.log("version", v);
    this.$api
      .configVersion({
        channel,
        v,
      })
      .then((res) => {
        if (res?.imageVersion)
          uni.setStorageSync("imageVersion", res?.imageVersion || "1");
        if (res.force) this.handleVersion(res.msg || "发现新版本啦");
      });
    this.getProvince();
  },
  methods: {
    getNewsFn(provinceId = this.myProvinceId) {
      const {
        fetching = false,
        pageSize = 10,
        newsCount = 0,
        pageNumber = 1,
      } = this;
      if (fetching || (newsCount && pageNumber * pageSize >= newsCount)) return;
      this.fetching = true;
      this.$api["newsNewsList"]({
        provinceId,
        pageNumber,
        pageSize: 3,
      })
        .then((res) => {
          const { count, rows } = res;
          this.newsList = [...this.newsList, ...Object.freeze(rows)];
          this.newsCount = count;
          this.pageNumber = pageNumber + 1;
          setTimeout(() => {
            this.fetching = false;
          }, 100);
        })
        .catch(() => {
          this.fetching = false;
        });
    },
    getProvince() {
      this.$api
        .provinceList(
          {},
          {
            loading: "",
          }
        )
        .then((res) => {
          const provinceMap = {};
          const newGkProvince = [];
          try {
            for (var i = 0; i < res.length; i++) {
              const e = res[i];
              provinceMap[e.provinceId] = e.provinceName;
              if (e.isNewGk == 1) newGkProvince.push(e.provinceId);
            }
          } catch (e) {
            //TODO handle the exception
          }
          uni.setStorageSync("provinceMap", provinceMap);
          uni.setStorageSync("newGkProvince", newGkProvince);
          // console.log(provinceMap, newGkProvince)
        });
    },
    handleVersion(content = "发现新版本啦") {
      this.showModal({
        content,
        title: "版本提示",
        confirmText: "前往更新",
        cancelText: "暂不更新",
        confirm: () => {
          if (plus.os.name === "iOS") {
            // let appleId = '6449398566'
            // plus.runtime.launchApplication({
            // 	action: `itms-apps://itunes.apple.com/cn/app/id${appleId}?mt=8`
            // });
          } else {
            let appurl = "market://details?id=com.yxgaokaozhiyuan.ch";
            plus.runtime.openURL(appurl);
          }
        },
      });
    },
    getMatchInfo() {
      if (!this.isLogin) return;
      this.$api
        .userMatchBatch(
          {},
          {
            loading: false,
          }
        )
        .then((res) => {
          if (res?.count?.length) this.matchCount = res?.count;
          else this.matchCount = ["??", "??", "??", "??"];
        });
    },
    onEditScore() {
      if (!this.isLogin) return this.$navTo("login");
      this.$navTo("editScore");
    },
    onSchool(e) {
      this.$navTo("schoolDetail", {
        schoolId: e.school_id,
      });
    },
    getSchool() {
      const { hotPageNum = 1 } = this;
      this.$api
        .schoolList({
          pageSize: 4,
          pageNumber: hotPageNum,
        })
        .then((res) => {
          this.hots = res?.rows || [];
        });
    },
  },
};
</script>

<style lang="scss">
.scoreBox {
  background: rgba(255, 255, 255, 0.5);
  border-radius: 31rpx 31rpx 46rpx 46rpx;
  border: 2rpx solid #ffffff;
  position: relative;
  font-family: PingFang SC, PingFang SC;
  .editBox {
    position: absolute;
    top: 0;
    right: 0;
    width: 50rpx;
    height: 50rpx;
    background: rgba(75, 153, 255, 0.1);
    border-radius: 0rpx 31rpx 0rpx 27rpx;
    display: flex;
    justify-content: center;
    align-items: center;
  }
  &.isScore {
    padding-bottom: 80rpx;
  }
  .scoreLabel {
    font-weight: 400;
    font-size: 27rpx;
    color: #657f9f;
  }
  .scoreValue {
    font-weight: 600;
    font-size: 31rpx;
    color: #1e3b62;
  }
  .school-btn {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    background: linear-gradient(90deg, #53a9ff 0%, #4b75ff 100%);
    border-radius: 92rpx 92rpx 92rpx 92rpx;
    font-family: PingFang SC, PingFang SC;
    font-weight: 600;
    font-size: 34rpx;
    color: #ffffff;
    height: 92rpx;
    background: linear-gradient(90deg, #53a9ff 0%, #4b75ff 100%);
    border-radius: 92rpx 92rpx 92rpx 92rpx;
  }
}

.school-title {
  font-weight: 600;
  font-size: 34rpx;
  color: #343432;
  line-height: 40rpx;
}

.text-info {
  font-weight: 600;
  font-size: 34rpx;
  color: #4b75ff;
  line-height: 40rpx;
}

.line-blue {
  width: 10rpx;
  height: 33rpx;
  background: #4b75ff;
  border-radius: 5rpx 5rpx 5rpx 5rpx;
}

.block-1,
.block-2 {
  min-height: 160rpx;
  border-radius: 30rpx 30rpx 30rpx 30rpx;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 18rpx 0 18rpx 16rpx;
}

.block-1 {
  width: 180rpx;
  background: #4b75ff;
}

.block-2 {
  flex: 1;
  overflow: hidden;
  background: #e4eafe;
  margin-left: 18rpx;
}

.home-score {
  position: relative;

  .score-main {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    display: flex;
    flex-direction: column;

    .score-header {
      flex: 1;
      overflow: hidden;
      margin: 30rpx 35rpx 0;
      padding: 0 40rpx;
      display: flex;
      flex-direction: column;
      justify-content: center;
    }

    .score-footer {
      height: 80rpx;
      margin-bottom: 40rpx;
      font-family: Microsoft YaHei, Microsoft YaHei;
      font-weight: bold;
      font-size: 26rpx;
      color: #ffffff;
      line-height: 80rpx;
      text-align: center;
      font-style: normal;
      text-transform: none;
    }
  }
}

.school-item {
  min-height: 118rpx;
  background-color: white;
  // background: linear-gradient(180deg, #EEF1FE 0%, #FFFFFF 100%);
  box-shadow: 0rpx 2rpx 7rpx 0rpx rgba(75, 117, 255, 0.12);
  border-radius: 31rpx 31rpx 31rpx 31rpx;
}

.iconWrap {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  background: #ffffff;
  border-radius: 31rpx 31rpx 31rpx 31rpx;
}
.text-school {
  font-family: PingFang SC, PingFang SC;
  font-weight: 600;
  font-size: 38rpx;
  color: #1e3b62;
  text-align: left;
  font-style: normal;
  text-transform: none;
}
</style>
