<template>
  <view> </view>
</template>

<script>
export default {
  data() {
    return {
      showMore: true,
      maxLen: 3,
      zLoading: false,
      onShowed: false,
      cityArea: [],
      pagingSource: [],
      filterId: "filter-" + this.$.guid(),
      bgBlueLg:
        "linear-gradient(180deg, #85C3FE 0, #C3E0FC 170rpx, rgba(195,224,252,0) 600rpx, #F4F8FB 100%);",
      popType: "",
      popupTop: 0,
      rowsCount: 0,
      popupShow: false,
      isLoaded: false,
      keyword: "", // 搜索
      tabCurrent: 0,
      tabList: [
        {
          name: "院校优先",
        },
        {
          name: "专业优先",
        },
      ],
    };
  },
  computed: {
    tableList() {
      const { showMore, scoreList } = this;
      return !showMore ? scoreList.slice(0, this.maxLen) : scoreList;
    },
    defaultIndex() {
      return [0];
    },
    pickerOpts() {
      return [];
    },
    popupStyle() {
      return {
        top: this.popupTop + "px",
      };
    },
    cityAreaTxt() {
      return this.cityArea.join("，");
    },
    apiHost() {
      return "$api";
    },
    apiList() {
      return "schoolList";
    },
    apiOpts() {
      return {
        loading: "",
      };
    },
  },
  onLoad() {},
  onShow() {
    setTimeout(() => {
      this.initFilterTop();
    }, 1000);
  },
  mounted() {
    setTimeout(() => {
      this.initFilterTop();
    }, 500);
  },
  methods: {
    tabChange(e) {
      this.tabCurrent = e.index;
    },
    handleConfirm() {
      if (this.$refs[this.popType]?.confirm) {
        this.$refs[this.popType].confirm();
      }
    },
    initFilterTop() {
      const query = uni.createSelectorQuery().in(this);
      query
        .select(`#${this.filterId}`)
        .boundingClientRect((res = {}) => {
          const { top = 0, height = 0 } = res || {};
          this.popupTop = top + height;
        })
        .exec();
    },
    closePopup() {
      this.popupShow = false;
    },
    togglePopup(popType = "") {
      if (this.popupShow) {
        if (this.popType === popType) {
          this.popupShow = false;
        } else {
          this.popupShow = false;
          setTimeout(() => {
            this.popupShow = true;
            this.popType = popType;
          }, 200);
        }
      } else {
        this.popupShow = true;
        this.popType = popType;
      }
    },
    confirmPop(key, value) {
      this.modify(key, value);
      this.closePopup();
      this.reload();
    },
    provinceChange({ value }) {
      this.provinceId = value[0].value;
      this.closePopup();
    },
    modify(key = "", value) {
      if (key && Object.hasOwnProperty.call(this, key)) {
        this[key] = value;
        if (key === "tabActive") this.reload();
      }
    },
    resetFilter(key = "", value = "", close = true) {
      if (key) {
        this[key] = value;
        close && this.closePopup();
        this.reload();
      }
    },
    formatQuery(pageNumber, pageSize) {
      const params = {
        pageNumber,
        pageSize,
      };
      return params;
    },
    formatData(res, pageNumber, pageSize) {
      const data = res?.rows || res;
      this.rowsCount = res?.count || 0;
      this.isLoaded = true;
      if (data.length) {
        this.$refs.pagingRef.complete(data);
        // setTimeout(() => {
        // 	this.$refs.pagingRef.complete(data);
        // }, 20000)
      } else this.$refs.pagingRef.complete();
    },
    async formatQueryFn() {
      return new Promise((resolve) => {
        resolve(this.formatQuery(...arguments));
      });
    },
    formatOptsFn() {
      return {};
    },
    clickTab(item) {
      this.tabCurrent = item.index;
      this.reload();
    },
    async queryList() {
      const { apiHost, apiList, apiOpts } = this;
      const params = await this.formatQueryFn(...arguments);
      const opts = this.formatOptsFn(...arguments);
      if (!params || this.zLoading) return;
      this.zLoading = true;
      this[apiHost][apiList](params, {
        ...apiOpts,
        ...opts,
      })
        .then((data) => {
          this.formatData(data, ...arguments);
        })
        .catch((e) => {
          this.$refs.pagingRef.complete();
        })
        .finally(() => {
          this.zLoading = false;
        });
    },
    search() {
      this.reload();
    },
    reload() {
      if (this.$refs.pagingRef) this.$refs.pagingRef.reload();
    },
    updateCompany(company) {
      const { companyId } = company;
      if (company?.hasMonitor)
        this.$monitorApi
          .remove({
            companyId,
          })
          .then(() => {
            this.pagingSource = this.pagingSource.map((item) => {
              if (item.companyId === companyId) item.hasMonitor = false;
              return item;
            });
            uni.toast("取消成功");
            uni.setStorageSync("refreshCompany", true);
          });
      else
        this.$monitorApi
          .add({
            companyId,
          })
          .then(() => {
            this.pagingSource = this.pagingSource.map((item) => {
              if (item.companyId === companyId) item.hasMonitor = true;
              return item;
            });
            uni.toast("监控成功");
            uni.setStorageSync("refreshCompany", true);
          });
    },
  },
};
</script>

<style lang="scss" scoped></style>
