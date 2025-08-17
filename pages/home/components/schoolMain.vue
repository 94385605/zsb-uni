<template>
  <view class="h-full flex flex-direction bg-white">
    <view
      class="padding-sm"
      :style="{
        background: 'linear-gradient(180deg, #85C3FE 0%, #C3E0FC 100%)',
      }"
    >
      <u-status-bar v-if="isHeader"></u-status-bar>
      <view class="flex justify-center">
        <u-icon
          class="margin-right"
          v-if="isHeader"
          name="arrow-left"
          color="#1C1E20"
          size="24"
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
            placeholder="请输入学校名称"
            v-model="searchValue"
            @confirm="search()"
            @clear="search()"
            @input="search()"
          >
          </u--input>
        </view>
      </view>
    </view>
    <view class="flex-sub overflow-auto flex" style="background-color: #fff">
      <!-- <scroll-view
        class="h-full relative bg-white"
        scroll-y
        style="width: 172rpx"
      >
        <view
          :class="[
            'bg-white padding-tb-lg bg-white text-center padding-lr-sm gkTab-item',
            provinceIndex == index && 'gkTab-active',
            index - 1 == provinceIndex && 'gkTab-after',
            index + 1 == provinceIndex && 'gkTab-before',
          ]"
          v-for="(item, index) in provinceAllOpts"
          :key="index"
          @click="onItem(index, item)"
        >
          {{ item.label }}
        </view>
      </scroll-view> -->
      <view class="flex-sub overflow-hidden">
        <z-paging
          :fixed="false"
          ref="pagingRef"
          auto-show-back-to-top
          back-to-top-bottom="50rpx"
          v-model="pagingSource"
          @query="queryList"
        >
          <schoolSkeleton v-if="zLoading && pagingSource.length == 0" />
          <template v-else>
            <schoolItem
              :defClick="defClick"
              @school="(e) => $emit('school', e)"
              v-for="(item, index) in pagingSource"
              :key="index"
              :school="item"
            />
          </template>
        </z-paging>
      </view>
    </view>
  </view>
</template>

<script>
import commonMixin from "@/mixins/commonMixin.vue";
import zPagingMixin from "@/mixins/zPagingMixin.vue";
import schoolItem from "./schoolItem.vue";
import schoolSkeleton from "./schoolSkeleton.vue";
export default {
  mixins: [commonMixin, zPagingMixin],
  props: {
    defClick: {
      type: Boolean,
      default: true,
    },
    isHeader: {
      type: Boolean,
      default: true,
    },
  },
  components: {
    schoolItem,
    schoolSkeleton,
  },
  data() {
    return {
      searchValue: "",
      schoolType: "",
      filters: {
        attr: "",
        level: "",
        nature: "",
      },
      attr: "",
      attrOpts: [
        {
          label: "不限",
          value: "",
        },
        {
          label: "双一流",
          value: "双一流",
        },
        {
          label: "985",
          value: "985",
        },
        {
          label: "211",
          value: "211",
        },
      ],
      level: "",
      levelOpts: [
        {
          label: "不限",
          value: "",
        },
        {
          label: "本科",
          value: "本科",
        },
        {
          label: "专科",
          value: "专科",
        },
      ],
      nature: "",
      natureOpts: [
        {
          label: "不限",
          value: "",
        },
        {
          label: "公办",
          value: "公办",
        },
        {
          label: "民办",
          value: "民办",
        },
      ],
      schoolTypes: [],
    };
  },
  computed: {
    apiList() {
      return "/school/schoolList";
    },
  },
  methods: {
    search() {
      this.provinceIndex = 0;
      this.reload();
    },
    onItem(i, e) {
      if (i == this.provinceIndex) return;
      this.provinceIndex = i;
      this.reload();
    },
    formatQuery(pageNumber, pageSize) {
      const { searchValue: name, provinceIndex, provinceAllOpts } = this;
      const province_id = "43" || provinceAllOpts[provinceIndex].value;
      const params = {
        pageNumber,
        pageSize,
      };
      if (name) params.name = name;
      if (province_id) params.province_id = province_id;
      return params;
    },
  },
};
</script>

<style lang="scss" scoped></style>
