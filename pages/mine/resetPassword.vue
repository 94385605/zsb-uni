<template>
  <QuiPage
    title=""
    background="#fff"
    header-background="rgba(0,0,0,0)"
    backgroundImage="login_bgpic@2x.png"
  >
    <view class="loginTitle"> 忘记密码 </view>
    <view class="padding-lr-xl">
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
    <!-- <view class="flex justify-center align-center padding-top-xl margin-top-xl">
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
    </view> -->
    <view class="loginBtn" @click="handleReset"> 修改 </view>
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
import LoginMixin from "@/mixins/loginMixin.vue";
import commonMixin from "@/mixins/commonMixin.vue";
export default {
  mixins: [LoginMixin, commonMixin],
  data() {
    return {
      title: "修改密码",
      btnTxt: "修改",
    };
  },
  computed: {},
  onLoad(options) {},
  methods: {
    btnStatus() {
      const { password, phoneNum, smsCode, REG } = this;
      if (!REG.phoneNum.test(phoneNum)) return "请输入正确的手机号";
      if (!password) return "请输入密码";
      if (!smsCode) return "请输入验证码";
      return "";
    },
    handleReset() {
      const { phoneNum, password, smsCode } = this;
      const txt = this.btnStatus();
      if (txt) {
        if (txt == "请勾选协议")
          return this.showModal({
            title: "温馨提示",
            content: `请阅读并同意《用户协议》、《隐私协议》后进行登录`,
            confirmText: "同意并继续",
            cancelText: "放弃",
            confirm: () => {
              this.hideModal();
              this.agreeBox = [""];
              setTimeout(() => {
                this.handleSubmit();
              }, 200);
            },
          });
        else return uni.toast(txt);
      }
      this.$api
        .userResetPassword({
          phoneNum,
          password,
          code: smsCode,
        })
        .then(() => {
          this.showModal({
            title: "修改成功！",
            content: "点击返回使用密码登录",
            confirm: () => {
              this.hideModal();
              this.$back();
            },
          });
        });
    },
  },
};
</script>

<style lang="scss" scoped>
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
