<template>
  <QuiPage :back="false" background="#F4F8FB">
    <template #header>
      <view></view>
    </template>
    <view class="relative">
      <view class="absolute" style="z-index: 1; top: 0; left: 0; right: 0">
        <QuiImg src="home_bgpic.png" width="750rpx" height="610.7rpx"></QuiImg>
      </view>
      <!-- 顶部 -->
      <view class="padding-top relative" style="z-index: 2">
        <u-status-bar></u-status-bar>
        <view
          class="padding-lr padding-bottom-xl text-school"
          style="margin-top: 260rpx"
        >
          <!-- <text class="text-orange">50</text> -->
          <text>查看适合你的本科学校</text>
        </view>
        <!-- 分数匹配 -->
        <view :class="['margin-lr margin-bottom padding scoreBox']">
          <view
            class="school-btn flex justify-center align-center margin-top"
            @click="onMatching"
          >
            院校专业查询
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
    <u-modal ref="modal" v-bind="modal" v-on="modal.on"></u-modal>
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
      userScore: {},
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
          label: "线下课",
          img: "home_table",
          path: "offlineClass",
        },
        {
          label: "单词打卡",
          img: "home_word",
          path: "dailyWord",
        },
        {
          label: "试卷下载",
          img: "mine_paper",
          path: "paper",
        },
        {
          label: "我的课程",
          img: "home_class",
          path: "myClass",
        },
        {
          label: "学习记录",
          img: "home_record",
          method: "getLink",
          params: {
            link: "study-record",
          },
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
    isScore() {
      const { scoreArr } = this;
      return scoreArr.every((item) => item.value !== "--");
    },
    scoreArr() {
      let candidateTypeLabel = "--";
      let scoreLabel = "--";
      let provinceLabel = "--";
      const { isLogin, userScore, provinceMap } = this;
      const { score, belongZkClass, provinceId = "43" } = userScore || {};

      if (isLogin && score && belongZkClass) {
        provinceLabel = "湖南" || provinceMap[provinceId];
        scoreLabel = score;
        candidateTypeLabel = belongZkClass;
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
  watch: {},
  onShow() {
    this.getUserInfo();
    this.getUserScore();
  },
  mounted() {
    let v = "1.0.0";
    let channel = "h5";
    // #ifdef APP-PLUS
    v = plus.runtime.version || "1.0.0";
    channel = plus.runtime.channel || "h5";
    // #endif
    console.log("version", v);
    this.$api["/common/getAppConfig"]({
      channel,
      v,
    }).then((res) => {
      if (res?.imageVersion)
        uni.setStorageSync("imageVersion", res?.imageVersion || "1");
      if (res.force) this.handleVersion(res.msg || "发现新版本啦");
    });
    this.getNewsFn();
  },
  methods: {
    getLink({ link = "registration" }, { label }) {
      if (!this.isLogin) return this.goLogin();
      const { userId } = this.userInfo;
      const data = `https://chuhunet.com/zsbv2-mobile-dev/#/${link}?userId=${userId}`;
      // const data = `https://chuhunet.com/zsbv2-mobile-dev/#/${link}`;
      this.$navTo("h5", {
        src: data,
        title: "我的学习记录",
      });
    },
    onMatching(category = 0) {
      // if (!this.isLogin) return this.$navTo("login");
      return this.$navTo("ComparisonMajor");
      const { scoreArr } = this;
      console.log(scoreArr);
      if (scoreArr.some((e) => e.value == "--")) return uni.toast("请完整信息");
      this.$navTo("AiHelper", {
        message: `${scoreArr[0].value}地区今年${scoreArr[2].value}专升本考生${scoreArr[1].value}分有哪些适合的本科学校`,
      });
    },
    getUserScore() {
      this.$api["/userScore/userScoreDetail"]().then((res) => {
        this.userScore = res;
      });
    },
    getNewsFn(provinceId = this.provinceId) {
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
            let appurl =
              "market://details?id=com.xsb.zhuanshengbenkaoshibaodian";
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
