<template>
  <view> </view>
</template>

<script>
import { NEW_MAP, PROVINCE_MAP } from "@/utils/define.js";
export default {
  data() {
    return {
      showAgreement: false,
      isAgree: false,
      isShowAgree: false,
      isLogin: false,
      showRefresh: false,
      modal: {},
      zLoading: false,
      commonModal: {
        key: "modal",
        show: true,
        showCancelButton: true,
        title: "温馨提示",
        content: "确认删除",
        on: {
          cancel: () => {
            this.hideModal();
          },
          confirm: () => {
            this.hideModal();
          },
        },
      },
      searchValue: "",
      bgBlueLg:
        "linear-gradient(180deg, #85C3FE 0, #C3E0FC 170rpx, rgba(195,224,252,0) 600rpx, #F4F8FB 100%);",
      allMajorList: [],
      subjectList: [],
      provinceIndex: 0,
      provinceMap: PROVINCE_MAP,
      newGkProvince: [11, 12, 13, 21, 31, 32, 33, 35, 37, 42, 43, 44, 46, 50],
      newMap: NEW_MAP,
      product: {},
      compulsoryWorksCount: 0,
      fileList: [],
      tabCurrent: 0,
      tabList: [],
      batchMap: {},
      userInfo: {
        isVip: false,
      },
      province: "湖南",
      provinceId: "43",
      provinceShow: false,
      courseFilterOpts: [],
      utilTypes: [],
      utilNatures: [],
      utilFeatures: [],
      isAllow: false,
      corpId: "wwc120a6d3ca8008f2",
      cordUrl: "https://work.weixin.qq.com/kfid/kfc48dc2890451f8323",
      iosPayShow: false,
      isIos: false,
      xkInfo: {},
      isVip: false,
      fetching: false,
    };
  },
  computed: {
    provinceLabel() {
      return this.provinceMap[this.provinceId] || "院校地区";
    },
    provinceValue() {
      return this.provinceOpts.findIndex((e) => e.value == this.provinceId);
    },
    provinceValues() {
      return [this.provinceValue];
    },
    provinceOpts() {
      return Object.keys(this.provinceMap).map((value) => ({
        label: this.provinceMap[value],
        value,
      }));
    },
    provinceColumns() {
      return [this.provinceOpts];
    },
    provinceAllOpts() {
      return [
        {
          label: "全国",
          value: "",
        },
        ...this.provinceOpts,
      ];
    },
  },
  mounted() {
    // #ifdef APP-PLUS
    this.isIos = plus.os.name === "iOS";
    // #endif
  },
  onShow() {
    this.isLogin = uni.getStorageSync("token") ? true : false;
    this.provinceMap = uni.getStorageSync("provinceMap");
    this.newGkProvince = uni.getStorageSync("newGkProvince");
  },
  methods: {
    getHomeWorkList() {
      this.$api["/homework/mobile/homeworkList"](
        {
          type: "require",
          pageSize: 10000,
        },
        { loading: "" }
      ).then((res) => {
        uni.setStorageSync("compulsoryWorks", res.rows || []);
        this.compulsoryWorksCount = res.rows.length || 0;
        const compulsoryWorks = this.$refs.compulsoryWorks;
        compulsoryWorks && compulsoryWorks.setWorks();
      });
      this.$api["/homework/mobile/homeworkList"](
        {
          type: "un-require",
          pageSize: 10000,
        },
        { loading: "" }
      ).then((res) => {
        uni.setStorageSync("optionalWorks", res.rows || []);
        const optionalWorks = this.$refs.optionalWorks;
        optionalWorks && optionalWorks.setWorks();
      });
    },
    handleVip() {
      if (!this.isLogin) return this.$navTo("login");
      this.$tab("vipPage");
    },
    onPreviewImgs(urls = [], index = 0) {
      uni.previewImage({
        urls,
        current: urls[index],
      });
    },
    onMatching(category = 0) {},
    handleVolDetail(item) {
      this.$navTo("volunteerDetail", {
        formType: "volunteer",
        volunteerId: item.volunteerId,
        volunteerName: item.volunteerName,
        xkInfoLabel: this.getXkInfoLabel(item.scoreInfo),
      });
    },
    getXkInfoLabel(xkInfo = this.xkInfo) {
      const { score = "", rank = "", provinceId = "", km = [] } = xkInfo || {};
      return `${this.provinceMap[provinceId] || ""} ${score || ""} ${km.join(
        "/"
      )} ${rank ? rank + "名" : ""}`.trim();
    },
    getSchoolLabel(e) {
      const arr = e.map((item, index) => {
        const { name = "" } = item.schoolInfo || {};
        return `${index + 1}.${name}`;
      });
      return arr.join("；");
    },
    async getXkInfo(refresh = true) {},
    initSubject() {
      this.$api.configSpSku().then((res) => {
        this.subjectList = res || [];
        this.getSubFilter();
      });
    },
    handleMajor(e) {
      const { special_id, name: special_name } = e;
      this.$navTo("majorSchool", {
        special_id,
        special_name,
      });
    },
    onLoaded(opts) {
      for (let key in opts) {
        try {
          if (Object.hasOwnProperty.call(this, key)) {
            this[key] = opts[key];
          }
        } catch (e) {
          //TODO handle the exception
        }
      }
      this.handleLoad(opts);
    },
    handleLoad() {},
    getSubFilter() {
      const item = this.subjectList.find(({ provinces }) =>
        (provinces || []).some((e) => this.provinceLabel.includes(e))
      );
      if (item && item?.options) {
        this.courseFilterOpts = (item?.options || []).map((item) => {
          item.subjects = item.subjects || [];
          item.value = (item?.course || []).filter((c) =>
            item.subjects.includes(c)
          );
          return item;
        });
        console.log(this.courseFilterOpts);
      }
    },
    // 获取用户信息
    async getUserInfo() {
      try {
        if (this.isLogin) {
          const res = await this.$api.userUserInfo(
            {},
            {
              loading: "",
            }
          );
          this.userInfo = res;
          this.isVip = res.isVip || false;
          uni.setStorageSync("userInfo", res);
        }
      } catch (e) {}
    },
    showProvince() {
      this.provinceShow = true;
    },
    checkAllow(courseFilterOpts) {
      courseFilterOpts = courseFilterOpts || [];
      let isAllow = this.isAllow;
      isAllow = courseFilterOpts.every(
        ({ count, value }) => count == value.length
      );
      this.isAllow = isAllow;
    },
    onChangeSubjects(index, value) {
      const courseFilterOpts = this.courseFilterOpts;
      courseFilterOpts[index].value = value;
      this.courseFilterOpts = courseFilterOpts;
      this.checkAllow(this.courseFilterOpts);
    },
    onSchoolRate(rate) {
      if (rate < 70)
        return {
          label: "冲",
          color: "bg-orange",
        };
      else if (rate < 85)
        return {
          label: "稳",
          color: "bg-blue",
        };
      return {
        label: "保",
        color: "bg-green",
      };
    },
    getSum(arr, key = "num") {
      return (arr || []).reduce(
        (pre, next) => parseInt(pre) + parseInt(key ? next[key] : next),
        0
      );
    },
    // 通用点击
    handleItem(e = {}) {
      if (
        [
          "setting",
          "receiptList",
          "myTaskWorks",
          "AiHelper",
          "paper",
          "offlineClass",
          "dailyWord",
        ].includes(e?.path) &&
        !this.isLogin
      ) {
        return uni.showModal({
          title: "温馨提示",
          content: "请先前往登录",
          success: (res) => {
            res?.confirm && this.$navTo("login");
          },
        });
      }
      try {
        const { path = "", method = "", event = "", params = {} } = e || {};
        // console.log(path, method, event, params);
        if (path) this.$navTo(path, params);
        else if (method) this[method](params, e);
        else if (event) {
          switch (event) {
            case "service":
              this.handleService();
              break;
            default:
              break;
          }
        } else uni.toast("敬请期待");
      } catch (err) {
        uni.toast(JSON.stringify(err));
      }
    },
    onChangeProvince(val) {
      const { provinceOpts } = this;
      const item = provinceOpts.find((e) => e.value === val);
      this.provinceId = item?.value || provinceOpts[0].value;
      this.provinceShow = false;
    },
    async getBatch() {
      try {
        // const res = await this.$api.batchinfo();
        // this.batchMap = Object.freeze(res);
      } catch (e) {
        //TODO handle the exception
      }
    },
    // 展示弹窗
    showModal(props = {}) {
      // 隐藏弹窗
      const { key = "modal" } = props;
      const modal = this.commonModal;
      ["cancel", "confirm"].forEach((fn) => {
        if (props[fn]) {
          modal.on[fn] = props[fn];
          delete props[fn];
        }
      });
      this[key] = {
        ...modal,
        ...props,
      };
    },
    provincePickerChange(e) {
      const { value } = e.detail;
      this.provinceId = this.provinceOpts[value].value;
    },
    hideModal(modal = this.modal) {
      const { key } = modal;
      this[key].show = false;
    },
    handleService() {
      this.$api["/common/getRandomPhoneNumber"]().then((res) => {
        console.log(res);
        if (res?.phoneNumber) {
          uni.makePhoneCall({
            phoneNumber: res.phoneNumber,
          });
        } else {
          this.showModal({
            content: `即将前往客服?`,
            confirm: () => {
              this.hideModal();
              this.goService();
            },
          });
        }
      });
    },
    // 跳客服
    goService() {
      // #ifdef H5
      uni.toast("客服功能");
      // #endif
      const { corpId, cordUrl } = this;
      // #ifdef MP-WEIXIN
      wx.openCustomerServiceChat({
        corpId,
        extInfo: {
          url: cordUrl,
        },
        success: (e) => {
          console.log("e", e);
        },
        fail: (err) => {
          console.log("err", err);
          try {
            uniCloud.callFunction({
              name: "report",
              data: {
                slot: "openCustomerServiceChat-fail",
                event: err,
              },
            });
          } catch (e) {}
        },
      });
      // #endif
      // #ifdef APP-PLUS
      let sweixin = null;
      plus.share.getServices(
        (res) => {
          sweixin = res.find((i) => i.id === "weixin");
          if (sweixin) {
            sweixin.openCustomerServiceChat({
              corpid: corpId,
              url: cordUrl,
            });
          } else {
            // plus.nativeUI.alert('当前环境不支持微信操作')
            uni.showToast({
              title: "当前环境不支持微信操作",
              icon: "error",
            });
          }
        },
        () => {
          uni.showToast({
            title: "获取服务失败，不支持该操作。" + JSON.stringify(e),
            icon: "error",
          });
        }
      );
      // #endif
    },
    // 删除图片
    deletePic(event) {
      this[event.name].splice(event.index, 1);
      this.uploadDone("", this[event.name]);
    },
    // 新增图片
    async afterRead(event) {
      // 当设置 multiple 为 true 时, file 为数组格式，否则为对象格式
      let lists = [].concat(event.file);
      let fileListLen = this[event.name].length;
      lists.map((item) => {
        this[event.name].push({
          ...item,
          status: "uploading",
          message: "上传中",
        });
      });
      for (let i = 0; i < lists.length; i++) {
        const result = await this.uploadFilePromise(lists[i].url);
        let item = this[event.name][fileListLen];
        this[event.name].splice(
          fileListLen,
          1,
          Object.assign(item, {
            status: "success",
            message: "",
            url: result,
          })
        );
        fileListLen++;
      }
    },
    uploadFilePromise(url) {
      return new Promise((resolve, reject) => {
        let a = uni.uploadFile({
          url: this.$baseUrl + "/common/upload", // 仅为示例，非真实的接口地址
          filePath: url,
          name: "file",
          header: {
            token: uni.getStorageSync("token"),
          },
          formData: {},
          success: (res) => {
            res = JSON.parse(res.data);
            const url = res.data.url;
            resolve(url);
            this.uploadDone(url);
          },
        });
      });
    },
    uploadDone(url = "", list = this.fileList) {
      console.log(url, list);
    },
    goVip() {
      this.$navTo("h5", {
        h5: "VIP",
      });
    },
    getProduct() {
      return new Promise((resolve, reject) => {
        let v = "1.0.0";
        let channel = "h5";
        // #ifdef APP-PLUS
        v = plus.runtime.version || "1.0.0";
        channel = plus.runtime.channel || "h5";
        // #endif
        this.$api
          .productDetail({
            type: "MEMBER",
            v,
            channel,
          })
          .then((res) => {
            this.product = res;
            this.showAgreement = res?.showAgreement || false;
          })
          .finally(() => {
            resolve();
          });
      });
    },
    async tryPay() {
      const { isShowAgree = false, isAgree = false, isLogin } = this;
      if (!this.isLogin) return this.$navTo("login");
      if (isShowAgree && !isAgree)
        return this.showModal({
          title: "温馨提示",
          content: `请阅读并同意《会员服务协议》`,
          confirmText: "同意并继续",
          cancelText: "取消",
          confirm: () => {
            this.hideModal();
            this.isAgree = true;
            setTimeout(() => {
              this.tryPay();
            }, 200);
          },
        });
      const { productId, price } = this.product;
      if (!price && !productId) await this.getProduct();
      const params = {
        type: "APP",
        productId: this.product?.productId,
      };
      // #ifdef MP-WEIXIN
      params.type = "MINI";
      // #endif
      this.$api
        .payGetWxpayConf(params)
        .then((data) => {
          this.onPay(data, params);
        })
        .catch((e) => {
          try {
            uniCloud.callFunction({
              name: "payGetWxpayConf",
              data: {
                slot: "pay-fail",
                e,
                params,
                data,
              },
            });
          } catch (e) {}
        });
    },
    onPaySuccess(res) {
      this.$back();
    },
    onPayFail(e) {
      console.log(e);
    },
    onPay(data = {}, params = {}) {
      return new Promise((resolve, reject) => {
        if (data) {
          let payParams = {};
          // #ifdef APP-PLUS
          payParams.orderInfo = data;
          // #endif
          // #ifdef MP-WEIXIN
          payParams = {
            timeStamp: `${data.timestamp}`,
            nonceStr: data.noncestr,
            ...data,
          };
          // #endif
          uni.requestPayment({
            provider: "wxpay",
            ...payParams,
            success: (res) => {
              console.log("支付成功", res);
              console.log(payParams);
              uni.toast("支付成功");
              resolve(res);
              this.onPaySuccess(res);
              try {
                uniCloud.callFunction({
                  name: "report",
                  data: {
                    slot: "pay-success",
                    event: res,
                    params,
                    data,
                  },
                });
              } catch (e) {}
            },
            fail: (e) => {
              reject(e);
              this.onPayFail(e);
              console.log("支付失败", e);
              console.log(payParams);
              uni.toast("支付失败");
              try {
                uniCloud.callFunction({
                  name: "report",
                  data: {
                    slot: "pay-fail",
                    event: e,
                    params,
                    data,
                  },
                });
              } catch (e) {}
            },
          });
        } else reject();
      });
    },
  },
};
</script>

<style lang="scss" scoped></style>
