<template>
  <QuiPage
    title=""
    headerColor="#fff"
    background="#F6F6F6"
    header-background="rgba(0,0,0,0)"
    backgroundImage="mine_bgpic@2x.png"
  >
    <view slot="header"></view>
    <u-status-bar></u-status-bar>
    <view
      class="margin-xl margin-lr padding-top flex justify-between align-center text-white"
      @click="onAvatar"
    >
      <!-- $uploadUrl+userInfo.avatar -->
      <QuiImg
        class="round"
        mode="aspectFill"
        :src="avatar"
        v-if="userInfo.avatar"
        width="140rpx"
        height="140rpx"
        style="border: 8rpx solid white"
      >
      </QuiImg>
      <QuiImg
        class="round"
        src="ui-avatar.png"
        width="140rpx"
        height="140rpx"
        v-else
        style="border: 8rpx solid white"
      ></QuiImg>
      <view class="flex-sub margin-lr">
        <view class="text-xl text-bold" style="color: #1e3b62">
          <text v-if="userInfo.nickname">{{ userInfo.nickname }}</text>
          <text v-else>{{ idInfo }}</text>
        </view>
        <view
          @click="$navTo('editInfo')"
          class="text-sm text-grey padding-top-xs"
          v-if="userInfo.nickname"
        >
          查看个人主页或编辑资料
        </view>
      </view>
      <view v-if="isLogin" @click="$navTo('editInfo')">
        <QuiImg
          src="arrow_right_purple@2x.png"
          width="38rpx"
          height="38rpx"
        ></QuiImg>
      </view>
      <view v-else> 去登录 </view>
    </view>
    <view class="padding-bottom-sm flex justify-around align-center">
      <view
        v-for="(item, index) in classList"
        :key="index"
        :class="[
          'flex-sub flex flex-direction align-center',
          index !== classList.length - 1 && 'u-border-right',
        ]"
        @click="handleItem(item)"
        style="border-color: #ffffff !important"
      >
        <view class="scoreLabel padding-bottom-xs">
          {{ item.label }}
        </view>
        <view class="scoreValue">
          {{ item.value }}
        </view>
      </view>
    </view>

    <view class="mineBox">
      <view class="sectionTitle"> 服务帮助 </view>
      <view class="iconWrap">
        <view
          v-for="(item, index) in settingArr"
          :key="index"
          @click="handleItem(item)"
          class="flex flex-direction align-center margin-bottom-sm"
        >
          <QuiImg :src="item.img" width="91rpx" height="91rpx"></QuiImg>
          <text class="helpTitle">{{ item.label }}</text>
        </view>
      </view>
    </view>

    <view class="mineBox" v-if="showEmployee">
      <view class="sectionTitle"> 员工功能 </view>
      <view class="iconWrap-2">
        <view
          v-for="(item, index) in employeeList"
          :key="index"
          @click="handleItem(item)"
          class="flex flex-direction align-center empItem"
          :style="{ backgroundImage: `url(${$bgimgHost}${item.img})` }"
        >
          <text class="empTitle">{{ item.label }}</text>
          <text class="empDesc">{{ item.desc }}</text>
        </view>
      </view>
    </view>

    <view class="text-center text-sm text-grey padding-top-sm">
      © 湖南湘昇本教育科技有限公司 2016-2025 版权所有
    </view>

    <u-modal v-bind="modal" v-on="modal.on"></u-modal>
  </QuiPage>
</template>

<script>
import commonMixin from "@/mixins/commonMixin.vue";
export default {
  mixins: [commonMixin],
  data() {
    return {
      avatar: "head_default@2x.png",
      volunteerList: [],
      offlineClassCount: 0,
      paperDownloadCount: 0,
      employeeList: [
        {
          label: "获取报名链接",
          desc: "获取一个专属报名表的链接",
          img: "mine_function_bgpic1@2x.png",
          method: "getLink",
          params: {
            link: "registration",
          },
        },
        {
          label: "业务跟进",
          desc: "我创建的报名表 的情况跟进",
          img: "mine_function_bgpic2@2x.png",
          method: "getLink",
          params: {
            link: "enrollList",
          },
        },
        {
          label: "收据中心",
          desc: "开收据和查看已开收据",
          img: "mine_function_bgpic2@2x.png",
          method: "getLink",
          params: {
            link: "receipt",
          },
        },
        {
          label: "发布作业",
          desc: "班主任发布作业任务",
          img: "mine_function_bgpic4@2x.png",
          path: "subWork",
        },
      ],
      settingArr: [
        {
          label: "我的收据",
          img: "mine_receipt@2x.png",
          path: "receiptList",
        },
        {
          label: "用户协议",
          img: "mine_user@2x.png",
          path: "h5",
          params: {
            h5: "AGREEMENT",
            title: "用户协议",
          },
        },
        {
          label: "隐私政策",
          img: "mine_privacy@2x.png",
          path: "h5",
          params: {
            h5: "PRIVACY",
            title: "隐私政策",
          },
        },
        {
          label: "设置中心",
          img: "mine_setting@2x.png",
          path: "setting",
        },
        // {
        //   label: "在线咨询",
        //   img: "mine_service@2x.png",
        //   event: "service",
        // },
        // {
        //   label: "账号注销",
        //   img: "mine_logout@2x.png",
        //   path: "setting",
        // },
        // {
        //   label: "学习记录",
        //   img: "home_record@2x.png",
        //   path: "",
        // },
        // {
        //   label: "我的错题",
        //   img: "mine_wrong@2x.png",
        //   path: "",
        // },
      ],
    };
  },
  computed: {
    showEmployee() {
      return (
        this.userInfo.roleCode &&
        !`${this.userInfo.roleCode}`.toLowerCase().includes("student")
      );
    },
    idInfo() {
      return `ID：${this.userInfo?.userId || "--"}`;
    },
    classList() {
      return [
        {
          label: "我的必修",
          value: this.compulsoryWorksCount || 0,
          path: "myTaskWorks",
        },
        {
          label: "我的线下课",
          value: this.offlineClassCount || 0,
          path: "offlineClass",
        },
        {
          label: "我的下载",
          value: this.paperDownloadCount || 0,
          path: "paper",
        },
      ];
    },
  },
  onShow() {
    this.getUserInfo();
    // this.getVolunteerList()
    this.getXkInfo();
    this.getHomeWorkList();
    this.getRecord();
  },
  methods: {
    getRecord() {
      this.$api["/userRecord/userRecordDetail"]().then((res) => {
        this.paperDownloadCount = res.paperDownloadCount || 0;
      });
      this.$api["/offlineCourse/myOfflineCourseCount"]().then((res) => {
        this.offlineClassCount = res.count || 0;
      });
    },
    getLink({ link = "registration" }, { label }) {
      const userInfo = uni.getStorageSync("userInfo");
      console.log(link, userInfo);
      const data = `https://chuhunet.com/zsbv2-mobile-dev/#/${link}?userId=${userInfo.userId}&n=湘昇本报名表`;
      if (link === "registration")
        uni.setClipboardData({
          data,
          success: () => {
            uni.showToast({
              title: "复制成功",
              icon: "success",
            });
          },
        });
      else
        this.$navTo("h5", {
          src: data,
          title: label,
        });
    },
    getVolunteerList() {
      if (this.isLogin)
        this.$api["volunteerVolunteerList"](
          {
            pageSize: 1,
          },
          {
            loading: "",
          }
        ).then((res) => {
          this.volunteerList = res.rows || [];
        });
    },
    onAvatar() {
      if (!this.isLogin) this.$navTo("login");
    },
    onExit() {
      this.showModal({
        content: `确认退出登录?`,
        confirm: () => {
          this.hideModal();
          uni.removeStorageSync("token");
          this.$reLaunch("home");
        },
      });
    },
    handleItemaa(item) {
      if (item.event === "service") {
        // 调用微信客服
        uni.openCustomerServiceChat({
          extInfo: { url: "https://work.weixin.qq.com/kfid/kfc123456789" },
          corpId: "your_corp_id",
          success(res) {
            console.log("客服会话打开成功", res);
          },
          fail(err) {
            console.error("客服会话打开失败", err);
          },
        });
      } else if (item.path) {
        this.$navTo(item.path, item.params);
      } else uni.toast("敬请期待");
    },
  },
};
</script>

<style lang="scss">
.scoreLabel {
  font-weight: 400;
  font-size: 27rpx;
  color: #657f9f;
}
.scoreValue {
  font-weight: 600;
  font-size: 38rpx;
  color: #1e3b62;
}
.iconWrap {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  background: #ffffff;
  border-radius: 31rpx 31rpx 31rpx 31rpx;
}
.iconWrap-2 {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  background: #ffffff;
  border-radius: 31rpx 31rpx 31rpx 31rpx;
  grid-gap: 23rpx;
}

.empItem {
  width: 332rpx;
  height: 156rpx;
  background-size: cover;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  padding-left: 30rpx;
  .empTitle {
    font-weight: 500;
    font-size: 27rpx;
    color: #1e3b62;
    padding-bottom: 6rpx;
  }
  .empDesc {
    width: 187rpx;
    font-weight: 400;
    font-size: 23rpx;
    color: #657f9f;
    text-align: left;
    font-style: normal;
    text-transform: none;
  }
}
.helpTitle {
  font-weight: 400;
  font-size: 27rpx;
  color: #1e3b62;
}
.sectionTitle {
  font-weight: 600;
  font-size: 34rpx;
  color: #1e3b62;
  padding-bottom: 20rpx;
}
.mineBox {
  padding: 30rpx 35rpx;
  margin-bottom: 20rpx;
  background: #ffffff;
  border-radius: 31rpx 31rpx 31rpx 31rpx;
  color: black;
}
.vipBtn {
  width: 153rpx;
  height: 60rpx;
  position: absolute;
  right: 80rpx;
  top: 50%;
  margin-top: -30rpx;
  background: #ffffff;
  border-radius: 48rpx 48rpx 48rpx 48rpx;
  font-family: PingFang SC, PingFang SC;
  font-weight: 600;
  font-size: 27rpx;
  color: #ff6600;
  line-height: 31rpx;
  display: flex;
  justify-content: center;
  align-items: center;
}

.viptxt {
  left: 50rpx;
  bottom: 40rpx;
  font-family: PingFang SC, PingFang SC;
  font-weight: 500;
  font-size: 27rpx;
  color: #ffffff;
  line-height: 31rpx;
  text-align: center;
  font-style: normal;
  text-transform: none;
}
</style>
