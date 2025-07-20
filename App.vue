<script>
export default {
  onLaunch: function () {
    this.getProvince();
  },
  onShow: function () {},
  onHide: function () {},
  methods: {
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
  },
};
</script>

<style lang="scss">
@import "@/uni_modules/uview-ui/index.scss";
@import "@/colorui/main.css";
@import "@/colorui/icon.css";
@import "@/global.scss";

$cellBorder: 2rpx solid #e8e8e8;
$cdnHost: "//chuhunet.com/gk-static/images/";

.popupselect {
  ::v-deep .seletor-item {
    background-color: white;
  }

  ::v-deep .active {
    background-color: #0a87ff;
  }
}

::v-deep .u-modal__content__text {
  text-align: center;
}

::v-deep .u-tabs__wrapper__nav__item {
  white-space: nowrap;
}

::v-deep .nav-title {
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow: hidden;
}

.pagecolor {
  background: linear-gradient(0deg, #f5f5f5 0%, #00bbff 40%, #0069ff 100%);
  background-size: 100% 350rpx;
  background-repeat: no-repeat;
}

.gkTab-item {
  font-family: Akshar, Akshar;
  font-weight: 400;
  font-size: 26rpx;
  color: #a4a7ab;
  background-color: #f4f8fb;
  line-height: 30rpx;
  font-style: normal;
  text-transform: none;
}

.gkTab-active {
  background-color: #fff;
  position: relative;
  font-family: Akshar, Akshar;
  font-weight: bold;
  font-size: 26rpx;
  color: #3a5aff;
  line-height: 30rpx;
  font-style: normal;
  text-transform: none;

  &:before {
    position: absolute;
    content: "";
    display: inline-block;
    width: 9rpx;
    height: 36rpx;
    background: #3a5aff;
    border-radius: 4rpx 4rpx 4rpx 4rpx;
    left: 0;
    top: 50%;
    margin-top: -18rpx;
  }
}

.gkTab-before {
  position: relative;

  &:before {
    display: inline-block;
    content: "";
    position: absolute;
    right: 0;
    bottom: 0;
    width: 28rpx;
    height: 28rpx;
    border-radius: 28rpx 0 0 0;
    background-color: #fff;
  }

  &::after {
    display: inline-block;
    content: "";
    position: absolute;
    right: 0;
    bottom: 0;
    width: 28rpx;
    height: 28rpx;
    background-color: #f4f8fb;
    border-radius: 28rpx 0 28rpx 0;
  }
}

.gkTab-after {
  position: relative;

  &:before {
    display: inline-block;
    content: "";
    position: absolute;
    right: 0;
    top: 0;
    width: 28rpx;
    height: 28rpx;
    border-radius: 0 0 0 28rpx;
    background-color: #fff;
  }

  &::after {
    display: inline-block;
    content: "";
    position: absolute;
    right: 0;
    top: 0;
    width: 28rpx;
    height: 28rpx;
    background-color: #f4f8fb;
    border-radius: 0 28rpx 0 28rpx;
  }
}

.table-cell {
  display: flex;
  color: #666;

  &.table-border-0 {
    .cell-item {
      border: none !important;
    }
  }

  &.stripe {
    &:nth-of-type(even) {
      background-color: #f8f8f8;
    }
  }

  &.header {
    font-weight: bolder;

    & > view {
      border-top: $cellBorder;
      color: #333;
    }
  }

  .cell-item {
    flex: 1;
    padding: 20rpx 0;
    text-align: center;
    border: $cellBorder;
    border-top: none;
    border-right: none;
    color: #333;

    &:last-of-type {
      border-right: $cellBorder;
    }

    // &.cell-middle {
    // 	border-left: none;
    // 	border-right: none;
    // }
  }
}
</style>
