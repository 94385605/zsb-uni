<template>
  <view></view>
</template>

<script>
import AgreenText from "../pages/mine/components/AgreenText.vue";

import { REG } from "@/utils/define.js";
export default {
  components: {
    AgreenText,
  },
  data() {
    return {
      agreeBox: [],
      phoneNum: "",
      userName: "",
      password: "",
      openId: "",
      registerType: 2,
      loginType: 1, // 1:手机号码一键登录 2:账号密码登录 3:微信登录 4:验证码登录 5:微信小程序登录
      smsType: 0,
      smsCode: "",
      initTimer: 60,
      smsTimer: 0,
      timer: null,
      isAgree: false,
      btnTxt: "登录",
      delta: 1,
      isIos: false,
      REG,
    };
  },
  computed: {
    smsTxt() {
      const { smsType = 0, smsTimer = 0 } = this;
      if (smsType === 0) return "获取验证码";
      else if (smsType === 1) return `重新获取${smsTimer}s`;
      return "重新获取";
    },
  },
  watch: {
    agreeBox(val) {
      console.log(val);
      this.isAgree = !!val.length;
    },
  },
  mounted() {
    // #ifdef APP-PLUS
    this.isIos = plus.os.name === "iOS";
    // #endif
  },
  methods: {
    btnStatus() {
      const { isAgree, password, phoneNum, REG } = this;
      // if (!REG.phoneNum.test(phoneNum)) return "请输入正确的手机号";
      if (!password) return "请输入密码";
      if (!this.isAgree) return "请勾选协议";
      return "";
    },
    handleSubmit(
      {
        password,
        phoneNum,
        smsCode,
        loginType,
        authResult = {},
        unionId = "",
        openId = "",
      } = this
    ) {
      const txt = this.btnStatus();
      if ([1, 3].includes(loginType)) {
        console.log(loginType);
      } else if (txt) {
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
      //   5:微信小程序登录
      switch (loginType) {
        case 3: // 3:微信登录
          this.$api
            .userLoginWx({
              unionid: unionId,
              openId,
            })
            .then((res) => {
              this.autoLogin(res.token);
            });
          break;
        case 1: // 1:手机号码一键登录
          uniCloud
            .callFunction({
              name: "getPhoneNumber", // 你的云函数名称
              data: authResult || {},
            })
            .then(({ result }) => {
              if (result?.phoneNumber && result?.success) {
                this.$api
                  .userLoginQuick({
                    phoneNum: result.phoneNumber,
                  })
                  .then((e) => {
                    this.autoLogin(e.token);
                  });
              }
            })
            .catch((err) => {
              console.log(err);
            })
            .finally(() => {
              // #ifdef APP-PLUS
              uni.closeAuthView();
              // #endif
            });
          break;
        case 2: // 账号密码登录
          this.$api
            .userLogin({
              password,
              // phoneNum,
              userName: phoneNum,
            })
            .then((res) => {
              this.autoLogin(res.token);
            });
          break;
        case 4: // 4:验证码登录
          this.$api
            .userLoginCode({
              code: smsCode,
              phoneNum,
            })
            .then((res) => {
              this.autoLogin(res.token, 2);
            });
          break;
        case 6: // 6: 注册
          this.$api
            .userRegister({
              password,
              phoneNum,
              code: smsCode,
            })
            .then((res) => {
              uni.showModal({
                title: "温馨提示",
                content: "注册成功!",
                success: () => {
                  this.autoLogin(res.token, 2);
                },
              });
            });
          break;
        default:
          break;
      }
    },
    autoLogin(token, delta = 1) {
      uni.setStorageSync("token", token);
      uni.navigateBack({
        delta,
      });
    },
    handleUniLogin(provider = "univerify", home = "") {
      const params = {
        provider,
        univerifyStyle: {
          fullScreen: true,
          privacyTerms: {
            defaultCheckBoxState: false,
            checkBoxSize: 16,
          },
        },
      };
      // #ifdef H5
      return uni.toast("h5不支持登录");
      // #endif
      uni.login({
        ...params,
        success: (res) => {
          if (provider === "univerify") {
            res.loginType = 1;
            this.handleSubmit(res);
          } else if (provider === "weixin") {
            // #ifdef MP-WEIXIN
            this.handleSubmit(
              {
                code: res?.code || "",
                loginType: 5,
              },
              true
            );
            // #endif
            // #ifdef APP-PLUS
            this.handleSubmit(
              {
                openId: res?.authResult?.openid || "",
                unionId: res?.authResult?.unionid || "",
                loginType: 3,
              },
              true
            );
            // #endif
          }
        },
        fail: (res) => {
          console.log("login-fail: ", params, res);
          try {
            uniCloud.callFunction({
              name: "report",
              data: {
                slot: "login-fail",
                provider,
                event: res,
              },
            });
          } catch (e) {}
          let pages = getCurrentPages();
          const path = pages[pages.length - 1].$page.path;
          console.log("path:", path);
          if (res.code === 30002) {
            // 用户点击了其他登录方式
          } else if (res.code === 30003) {
            // "errMsg": "login:fail 用户关闭验证界面" 30003
          } else if (res.code === 30005) {
            uni.toast("当前设备不支持一键登录");
          }
          // #ifdef APP-PLUS
          uni.closeAuthView();
          // #endif
        },
        complete: (res) => {},
      });
    },
    handleHome() {
      uni.setStorageSync("dev", false);
      let pages = getCurrentPages();
      const path = pages[pages.length - 1].$page.path;
      console.log("path:", path);
      if (path !== "/pages/tabBar/Home/home")
        uni.navigateBack({
          delta: this.delta,
          animationType: "slide-out-bottom",
          success: () => {
            this.home && this.$tab("home");
          },
        });
      else this.$tab("home");
    },
    handleLeft() {
      if (process.env.NODE_ENV !== "development") return;
      const phoneNum = "17752714783";
      const password = "123123";
      this.isAgree = true;
      this.phoneNum = phoneNum;
      this.password = password;
    },
    handleRight() {},
    agreement() {
      this.$navTo("h5", {
        h5: "AGREEMENT",
      });
    },
    privacy() {
      this.$navTo("h5", {
        h5: "PRIVACY",
      });
    },
    handleAreement() {
      this.isAgree = !this.isAgree;
    },
    handleSms() {
      const { phoneNum, smsType, initTimer } = this;
      if (smsType === 1) return;
      if (!REG.phoneNum.test(phoneNum)) return uni.toast("请输入正确手机号");
      this.$api
        .codeGet(
          {
            phoneNum,
          },
          {
            loading: "获取中",
          }
        )
        .then(() => {
          uni.toast("发送成功");
          this.smsType = 1;
          this.smsTimer = this.initTimer;
          this.timer = setInterval(() => {
            this.smsTimer = this.smsTimer - 1;
            if (this.smsTimer <= 0) {
              clearInterval(this.timer);
              this.timer = null;
              this.smsType = 2;
              return;
            }
          }, 1000);
        })
        .catch(() => {
          this.smsType = 2;
        });
    },
  },
};
</script>

<style lang="scss" scoped></style>
