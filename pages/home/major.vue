<template>
  <QuiPage>
    <template #header>
      <view
        class="padding-sm"
        :style="{
          background: 'linear-gradient(180deg, #85C3FE 0%, #C3E0FC 100%)',
        }"
      >
        <u-status-bar></u-status-bar>
        <view class="flex justify-center">
          <u-icon
            name="arrow-left"
            color="#1C1E20"
            size="24"
            class="margin-right"
            @click="$back"
          ></u-icon>
          <view
            class="flex align-center flex-sub radius"
            style="background: rgba(255, 255, 255, 0.6); padding: 15rpx 25rpx"
          >
            <u-icon name="search" size="42rpx" color="#BDBCBC" />
            <u--input
              class="margin-left-xs"
              clearable
              border="none"
              placeholder="请输入专业名称"
              v-model="searchValue"
              @confirm="search"
              @blur="search"
            >
            </u--input>
          </view>
        </view>
      </view>
      <u-tabs :list="tabList" :current="tabCurrent" @click="clickTab"></u-tabs>
    </template>
    <view class="h-full" v-if="zLoading">
      <view class="text-center margin-top-xl text-gray"> 加载中 </view>
    </view>
    <view
      class="h-full flex"
      style="background-color: #fff"
      v-if="dataList.length"
    >
      <scroll-view
        class="h-full relative bg-white"
        scroll-y
        style="width: 172rpx"
      >
        <view
          :class="[
            'bg-white padding-tb-lg bg-white text-center padding-lr-sm gkTab-item',
            tabIndex == index && 'gkTab-active',
            index - 1 == tabIndex && 'gkTab-after',
            index + 1 == tabIndex && 'gkTab-before',
          ]"
          v-for="(item, index) in dataList"
          :key="index"
          @click="onItem(index, item)"
        >
          {{ item.label }}
        </view>
      </scroll-view>
      <view class="flex-sub overflow-hidden">
        <scroll-view class="h-full" scroll-y="true">
          <view
            v-for="(item, index) in majorList"
            class="padding-lr padding-tb-sm"
            :key="index"
          >
            <view class="text-df text-black">
              {{ item.name }}
            </view>
            <view
              v-for="(e, i) in item.items"
              @click="onMajor(i, e)"
              class="majorItem bg-white margin-top-sm flex align-center justify-between"
              :key="i"
            >
              <view
                class="h-full flex-sub margin-right-sm flex flex-direction justify-between"
              >
                <view class="majorName padding-bottom-xs">
                  {{ e.name }}
                </view>
                <view class="flex justify-between desc padding-bottom-xs">
                  <view class="" style="width: 50%">
                    专业代码：{{ e.spcode }}
                  </view>
                  <view class="" style="width: 50%">
                    男女比例：{{ e.boy_rate }}:{{ e.girl_rate }}
                  </view>
                </view>
                <view class="flex justify-between desc">
                  <view class="" style="width: 50%">
                    修业年限：{{ e.limit_year }}
                  </view>
                  <view class="" style="width: 50%">
                    授予学位：{{ e.degree }}
                  </view>
                </view>
              </view>
              <QuiImg
                src="home-arrow-right1@2x.png"
                width="39rpx"
                height="39rpx"
              ></QuiImg>
            </view>
          </view>
        </scroll-view>
      </view>
    </view>
    <view class="h-full" v-else>
      <view class="text-center margin-top-xl text-gray">
        暂无相关专业数据
      </view>
    </view>
  </QuiPage>
</template>

<script>
import commonMixin from "@/mixins/commonMixin.vue";
export default {
  mixins: [commonMixin],
  props: {
    defClick: {
      type: Boolean,
      default: true,
    },
  },
  data() {
    return {
      dataList: [],
      tabIndex: 0,
      tabList: [
        {
          name: "本科专业",
          value: 1,
        },
        {
          name: "专科专业",
          value: 2,
        },
      ],
    };
  },
  computed: {
    majorList() {
      const { tabIndex = 0, dataList = [] } = this;
      return dataList[tabIndex]?.items || [];
    },
  },
  onLoad() {
    this.getData();
  },
  methods: {
    search() {
      this.tabIndex = 0;
      this.getData();
    },
    onItem(i, e) {
      this.tabIndex = i;
    },
    onMajor(i, e) {
      this.$navTo("majorDetail", {
        spcode: e?.spcode || "",
      });
    },
    clickTab(item) {
      this.tabCurrent = item.index;
      this.tabIndex = 0;
      this.getData();
    },
    getData() {
      const params = {};
      const { searchValue: name, tabCurrent, tabList } = this;
      params.level1 = tabList[tabCurrent].value;
      if (name) params.name = name;
      if (this.zLoading) return;
      this.zLoading = true;
      this.$api
        .specialList(params)
        .then((res) => {
          this.dataList = res.map((e) => {
            e.label = e.name;
            e.value = e.name;
            return e;
          });
        })
        .finally(() => {
          this.zLoading = false;
        });
    },
  },
};
</script>

<style lang="scss" scoped>
.majorItem {
  padding: 21rpx 20rpx 20rpx 25rpx;
  min-height: 152rpx;
  background: #ffffff;
  //   box-shadow: 0rpx 2rpx 7rpx 0rpx rgba(75, 117, 255, 0.12);
  //   border-radius: 31rpx 31rpx 31rpx 31rpx;
  border-bottom: 2rpx solid #eaeef4;

  .majorName {
    font-family: Akshar, Akshar;
    font-weight: bold;
    font-size: 26rpx;
    color: #343432;
    line-height: 30rpx;
    font-style: normal;
    text-transform: none;
  }

  .desc {
    font-family: Akshar, Akshar;
    font-weight: 400;
    font-size: 23rpx;
    color: #869695;
    line-height: 27rpx;
    font-style: normal;
    text-transform: none;
  }
}
</style>
