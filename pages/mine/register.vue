<template>
  <QuiPage
    title=""
    background="#fff"
    header-background="rgba(0,0,0,0)"
    backgroundImage="login_bgpic@2x.png"
  >
    <view class="loginTitle"> 账号注册 </view>
    <view class="padding-lr-xl">
      <view class="flex align-center padding bg-white radius-sm margin-top">
        <u-icon name="man-add-fill" color="#2979ff" size="28"></u-icon>
        <u--input
          v-model="userName"
          placeholder="请输入您的用户名"
          border="none"
          clearable
        >
        </u--input>
      </view>
      <view class="flex align-center padding bg-white radius-sm margin-top">
        <QuiImg
          class="margin-right-sm"
          src="icon_phone@2x.png"
          width="38rpx"
          height="38rpx"
        ></QuiImg>
        <u--input
          v-model="phoneNum"
          maxlength="11"
          type="tel"
          placeholder="请输入您的手机号"
          border="none"
          clearable
        >
        </u--input>
      </view>
      <view class="flex align-center padding bg-white radius-sm margin-top">
        <QuiImg
          class="margin-right-sm"
          src="icon_code@2x.png"
          width="38rpx"
          height="38rpx"
        ></QuiImg>
        <view class="flex-sub">
          <u--input
            v-model="smsCode"
            maxlength="6"
            type="number"
            placeholder="请输入验证码"
            border="none"
            clearable
          >
          </u--input>
        </view>
        <view class="inline-block">
          <u-button
            class="loginSmsbtn"
            :disabled="smsType === 1"
            @click="handleSms"
            type="text"
            :text="smsTxt"
          >
          </u-button>
        </view>
      </view>
      <view class="flex align-center padding bg-white radius-sm margin-top">
        <QuiImg
          class="margin-right-sm"
          src="icon_password@2x.png"
          width="38rpx"
          height="38rpx"
        ></QuiImg>
        <u--input
          v-model="password"
          type="password"
          placeholder="请输入您的密码"
          border="none"
          clearable
        >
        </u--input>
      </view>
    </view>
    <view class="flex justify-center align-center padding-top-xl margin-top-xl">
      <u-checkbox-group v-model="agreeBox">
        <u-checkbox
          size="14"
          iconSize="14"
          labelSize="14"
          v-for="(item, index) in [{ name: '' }]"
          :key="index"
          :label="item.name"
          :name="item.name"
        >
        </u-checkbox>
        <text class="text-blue text-sm">
          <text class="text-black">登录/注册即代表您同意</text>
          <text @click="agreement()">《用户协议》</text>
          <text class="text-black">和</text>
          <text @click="privacy()">《隐私协议》</text>
        </text>
      </u-checkbox-group>
    </view>
    <view class="loginBtn" @click="handleSubmit()"> 注册 </view>
    <view
      class="flex justify-end align-center padding-lr-xl text-sm margin-top-xl"
      style="color: #646464"
    >
      已有账号，直接<text class="text-blue" @click="$back()">登录</text>
    </view>
    <u-modal v-bind="modal" v-on="modal.on">
      <view class="text-left">
        请阅读并同意<text class="loginTextBlue" @click="agreement()"
          >《用户协议》</text
        >和<text class="loginTextBlue" @click="privacy()">《隐私协议》</text
        >后进行登录
      </view>
    </u-modal>
  </QuiPage>
</template>

<script>
import commonMixin from "@/mixins/commonMixin.vue";
import LoginMixin from "@/mixins/loginMixin.vue";
export default {
  mixins: [LoginMixin, commonMixin],
  data() {
    return {
      btnTxt: "注册",
      loginType: 6,
      userName: "",
    };
  },
  computed: {},
  mounted() {},
  methods: {
    btnStatus() {
      const { isAgree, userName, password, smsCode, phoneNum, REG } = this;
      if (!userName) return "请输入用户名";
      if (!REG.phoneNum.test(phoneNum)) return "请输入正确的手机号";
      if (!smsCode) return "请输入验证码";
      if (!password) return "请输入密码";
      if (!isAgree) return "请勾选协议";
      return "";
    },
    handleSubmit() {
      const { userName, phoneNum, password, smsCode } = this;
      if (this.btnStatus()) return uni.toast(this.btnStatus());
      this.$api["/user/addUser"]({
        password,
        userName,
        phoneNum,
        code: smsCode,
        roleCode: "outStudent",
      }).then((res) => {
        uni.showModal({
          title: "温馨提示",
          content: "注册成功!",
          success: () => {
            this.$back();
          },
        });
      });
    },
  },
};
</script>

<style scoped lang="scss">
page {
  background-color: white;
}

.title {
  font-size: 50rpx;
  font-family: Source Han Sans CN;
  font-weight: 500;
  color: #333333;
  line-height: 72rpx;
  padding: 80rpx 50rpx 60rpx;
}
</style>
