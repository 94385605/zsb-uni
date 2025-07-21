<template>
  <QuiPage
    title="完善资料"
    header-background="#5E7CFE"
    header-color="#FFF"
    background="#FFF"
  >
    <view @click="onSave" slot="right"> 保存 </view>
    <view class="itemInfo">
      <text class="itemLabel">考生地区</text>
      <view class="itemValue">
        <text class="padding-right-xs text-gray">{{ "湖南" }}</text>
        <u-icon name="arrow-down" color="#9C9C9C" size="20"></u-icon>
      </view>
    </view>
    <view class="itemInfo">
      <text class="itemLabel">考生分数</text>
      <u--input
        class="scoreInput"
        clearable
        border="none"
        placeholder="请输入分数"
        type="number"
        v-model="scoreValue"
        @blur="(v) => onNumInput(v, e)"
      ></u--input>
    </view>
    <view class="itemInfo">
      <text class="itemLabel">专业类</text>
      <view class="itemValue" @click="togglePopup('specialId')">
        <text class="padding-right-xs">{{ specialLabel }}</text>
        <u-icon name="arrow-down" color="#9C9C9C" size="20"></u-icon>
      </view>
    </view>

    <view class="itemWrap">
      <view class="itemInfo" v-for="(e, i) in showList" :key="i + e">
        <view class="itemLabel padding-right-xl">
          {{ e }}
        </view>
        <u--input
          class="scoreInput"
          clearable
          border="none"
          :placeholder="`最大${xkMaxScore[e]}分`"
          type="number"
          v-model="scoreMap[e]"
          @blur="(v) => onNumInput(v, e)"
        ></u--input>
      </view>
    </view>

    <view class="descInfo active">
      <text>我们持续为你护航</text>
      <text class="padding-top-xs">但人生的选择权永远在你手中❤</text>
    </view>
    <view class="padding-tb">
      <u-safe-bottom></u-safe-bottom>
    </view>
    <u-picker
      :show="popupShow"
      visibleItemCount="7"
      ref="uPicker"
      :defaultIndex="specialValues"
      keyName="label"
      :columns="specialColumns"
      @confirm="specialChange"
      @cancel="closePopup"
    ></u-picker>
  </QuiPage>
</template>

<script>
import commonMixin from "@/mixins/commonMixin.vue";
import zPagingMixin from "@/mixins/zPagingMixin.vue";
export default {
  mixins: [commonMixin, zPagingMixin],
  data() {
    return {
      xkMaxScore: {},
      scoreMap: {},
      publics: [],
      specialId: "",
      specialValues: [],
      specialColumns: [],
      scoreValue: "",
      radioList: [
        {
          label: "普通类",
          name: "普通类",
        },
        // {
        // 	label: '艺术类',
        // 	name: '艺术类',
        // },
      ],
      candidateType: "普通类",
      batch: "本科批",
      batchList: [
        {
          label: "本科批",
          name: "本科批",
        },
        {
          label: "专科批",
          name: "专科批",
        },
      ],
      xkOpts: [],
    };
  },
  computed: {
    specialLabel() {
      let { specialColumns, specialId } = this;
      if (!specialColumns.length) return "";
      return specialColumns[0].find((e) => e.value == specialId)?.label;
    },
    showList() {
      let { publics, xkOpts } = this;
      xkOpts.forEach((item) => {
        publics = publics.concat(item.value);
      });
      return publics;
    },
  },
  onShow() {
    setTimeout(() => {
      this.getUserScore(false);
    }, 100);
  },
  onLoad() {
    this.getSpecialList();
  },
  methods: {
    getUserScore() {
      this.$api["/userScore/userScoreDetail"]().then((res) => {
        if (res?.score) this.scoreValue = res.score;
        if (res?.belongZkClass) this.specialId = res.belongZkClass;
      });
    },
    getSpecialList() {
      this.$api.comparisonZkClass().then((res) => {
        this.specialColumns = [
          res.map((e) => ({ label: e.belongZkClass, value: e.belongZkClass })),
        ];
        console.log(this.specialColumns);
        this.specialValues = [];
      });
    },
    specialChange({ value }) {
      this.specialId = value[0].value;
      this.closePopup();
    },
    onSub(item, index, e, i) {
      let { value = [], count = 1, subjects = [] } = item;
      if (value.includes(e)) value = value.filter((v) => v != e);
      else value.push(e);
      if (value.length > count) value.shift();
      value = value.sort((a, b) => subjects.indexOf(a) - subjects.indexOf(b));
      this.xkOpts[index].value = value;
    },
    onNumInput(val, e) {
      val = `${val}`.trim();
      if (val) val = parseInt(val);
      if (isNaN(val) || val == "") return;
      this.scoreValue = val;
    },
    onSave() {
      setTimeout(() => {
        this.$nextTick(() => {
          this.onSaveFn();
        });
      }, 10);
    },
    onSaveFn() {
      let { specialId: belongZkClass, scoreValue: score } = this;

      const params = {
        score,
        belongZkClass,
      };
      this.$api["/userScore/updateUserScore"](params).then((res) => {
        uni.toast("保存成功");
        setTimeout(() => {
          this.$back();
        }, 800);
      });
    },
  },
};
</script>

<style lang="scss">
::v-deep .uni-input-wrapper {
  text-align: right;

  input::placeholder {
    text-align: right !important;
  }
}

.itemInfo {
  flex: 1;
  min-height: 110rpx;
  margin: 0 28rpx;
  padding: 10rpx 0;
  border-bottom: 2rpx solid #ededed;
  display: flex;
  justify-content: space-between;
  align-items: center;

  .u-radio-group {
    justify-content: flex-end;

    ::v-deep .u-radio__text {
      span {
        font-weight: 400;
        font-size: 31rpx;
        color: #343432;
        line-height: 36rpx;
      }
    }
  }

  .itemLabel {
    font-weight: 600;
    font-size: 31rpx;
    color: #343432;
    line-height: 36rpx;
  }

  .itemValue {
    font-weight: 400;
    font-size: 31rpx;
    color: #343432;
    line-height: 36rpx;
    display: flex;
    align-items: center;
  }
}

.subWrap {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  flex-wrap: wrap;
  // display: grid;
  // grid-template-columns: repeat(4, 1fr);
  // grid-gap: 15rpx;
}

.itemWrap {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  grid-gap: 0 45rpx;
  padding: 0 28rpx;

  .itemInfo {
    margin: 0;
    padding: 0;
  }

  & > *:nth-last-child(1):nth-child(odd) {
    grid-column: span 2;
    /* 如果最后一行只有一个元素，它占满两列 */
    padding-right: 370rpx;
  }
}

.subItem {
  width: 125rpx;
  height: 69rpx;
  box-sizing: border-box;
  border-radius: 15rpx;
  font-weight: 600;
  font-size: 27rpx;
  color: #646464;
  background: #f5f5f5;
  margin: 8rpx 0 8rpx 22rpx;

  &.item1,
  &.item2,
  &.item3,
  &.item4,
  &.item7 {
    width: 120rpx;
  }

  &.active {
    color: #4b75ff;
    background: rgba(75, 117, 255, 0.1);
    border: 2rpx solid #4b75ff;
  }
}

.descInfo {
  font-weight: 400;
  font-size: 23rpx;
  color: #646464;
  line-height: 27rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 25rpx 28rpx;
  padding: 22rpx;
  text-align: center;

  text {
    width: 520rpx;
  }

  &.active {
    background: #f5f5f5;
    border-radius: 31rpx;
    font-weight: 600;
    font-size: 23rpx;
    color: #4b75ff;
    line-height: 27rpx;
  }
}

::v-deep .uni-input-input {
  text-align: right !important;
}
</style>
