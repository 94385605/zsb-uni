<template>
  <QuiPage
    :scrollIntoView="viewId"
    @scroll="onScroll"
    :title="schoolName + '专业分析'"
    background="#F6F6F6"
    headerColor="#fff"
    header-background="rgba(0,0,0,0)"
    backgroundImage="bgpic_head@2x.png"
  >
    <!-- <view class="fixed" style="top: 0;left: 0;opacity: 0.1;z-index: -1;">
			<QuiImg src="//chuhunet.com/api/schoolLogo/31.jpg" width="750rpx" height="750rpx"></QuiImg>
		</view> -->
    <view class="padding-bottom" slot="headerSuf">
      <view class="majorTitle padding">
        {{ specialName }}
      </view>
      <scroll-view
        class="padding-left"
        :scroll-into-view="newViewId"
        style="white-space: nowrap"
        scroll-x
      >
        <view
          :id="item.id"
          :class="['tagItem padding-lr-sm', item.id == newViewId && 'active']"
          v-for="(item, index) in spList"
          @click="
            viewId = item.id;
            newViewId = item.id;
          "
        >
          {{ item.title }}
        </view>
      </scroll-view>
    </view>
    <view
      class="itemContent"
      :id="item.id"
      v-for="(item, index) in spList"
      :key="index"
    >
      <view class="flex align-center">
        <!-- <QuiImg src="home_batch@2x.png" width="38rpx" height="38rpx"></QuiImg> -->
        <QuiImg
          :src="(iconMap[item.title] || 'school_icon15') + '@2x.png'"
          width="38rpx"
          height="38rpx"
        >
        </QuiImg>
        <text class="item-title">{{ item.title }}</text>
      </view>
      <view class="item-content">
        {{ item.content }}
      </view>
    </view>
  </QuiPage>
</template>

<script>
export default {
  data() {
    return {
      newViewId: "",
      viewId: "",
      spAnalysis: {
        学习内容:
          "贵州理工学院的农林经济管理专业主要涵盖农业经济学、林业经济学、资源环境经济学、农村金融、农业政策分析等核心课程。学生将学习如何运用经济学的理论和方法分析农业和林业中的经济问题，掌握农业和林业资源的合理配置与可持续发展策略。此外，课程还包括市场分析、农产品贸易、农业企业管理等内容，培养学生具备跨学科的综合能力。根据教育部发布的《普通高等学校本科专业目录》，该专业属于管理学门类，强调理论与实践相结合，学生需参与农村调研、农业企业实习等实践环节。",
        学习难度:
          "农林经济管理专业的学习难度适中，既需要掌握经济学和管理学的基础理论，又需要了解农业和林业的专业知识。学生需具备较强的数理分析能力，尤其是在统计分析和经济模型构建方面。根据贵州理工学院的课程设置，学生需修读高等数学、统计学、计量经济学等课程，这些课程对逻辑思维和数据分析能力要求较高。此外，学生还需关注农业政策和市场动态，具备较强的信息整合能力。根据历年毕业生反馈，该专业的课程难度相对均衡，但需要学生投入较多时间进行实践和调研。",
        就业方向:
          "农林经济管理专业的毕业生就业方向广泛，主要包括农业企业、林业企业、政府部门、金融机构、咨询公司等。具体岗位包括农业经济分析师、林业资源管理专员、农村发展规划师、农产品市场经理等。根据教育部发布的《高校毕业生就业质量年度报告》，近年来该专业毕业生在农业和林业相关领域的就业率保持在85%以上。此外，部分毕业生选择继续深造，攻读农业经济学、资源环境经济学等相关领域的研究生。",
        薪资待遇:
          "农林经济管理专业的毕业生薪资待遇因地区和岗位而异。根据智联招聘发布的《2022年高校毕业生薪资调查报告》，该专业毕业生在全国范围内的平均起薪约为5000元/月，一线城市的起薪可达6000-8000元/月。在农业和林业资源丰富的地区，如贵州、云南等地，毕业生的薪资水平相对较高，部分岗位的年薪可达8-10万元。此外，随着工作经验的积累和职位的提升，薪资待遇也会逐步提高，部分高级管理岗位的年薪可超过20万元。",
        就业形势:
          "农林经济管理专业的就业形势总体较为乐观。随着国家对农业和林业发展的重视，相关领域的人才需求持续增长。根据国家统计局的数据，2021年全国农业增加值同比增长3.1%，林业产值同比增长4.5%，这为农林经济管理专业的毕业生提供了广阔的就业空间。此外，乡村振兴战略的实施也为该专业毕业生带来了更多的就业机会。根据贵州理工学院的就业数据，近年来该专业的毕业生就业率保持在90%以上，就业满意度较高。",
        发展趋势:
          "农林经济管理专业的发展趋势向好。随着全球气候变化和资源环境问题的加剧，农业和林业的可持续发展成为全球关注的焦点。根据联合国粮农组织的报告，未来十年全球农业和林业领域将需要大量具备经济学和管理学背景的专业人才。在国内，乡村振兴战略和生态文明建设的推进为农林经济管理专业的发展提供了新的机遇。根据《“十四五”农业农村发展规划》，国家将加大对农业和林业的投入，推动农业现代化和林业高质量发展，这将进一步拓宽该专业的职业发展空间。",
      },
      iconMap: {
        发展趋势: "school_icon17",
        学习内容: "school_icon2",
        学习难度: "school_icon9",
        就业形势: "school_icon8",
        就业方向: "school_icon16",
        薪资待遇: "school_icon10",
      },
      schoolName: "",
      schoolId: "",
      major_code: "",
      specialName: "农林经济管理",
      title: "哈尔滨工业大学",
    };
  },
  computed: {
    spList() {
      const { spAnalysis: obj } = this;
      return Object.keys(obj).map((e, i) => ({
        title: e,
        content: obj[e],
        id: `id_${i}`,
      }));
    },
  },
  onLoad(e) {
    for (var key in e) {
      if (e.hasOwnProperty(key)) {
        this[key] = e[key];
      }
    }
    this.getInfo();
  },
  methods: {
    onScroll() {
      uni
        .createSelectorQuery()
        .selectAll(".itemContent")
        .boundingClientRect((res) => {
          res.forEach((item) => {
            if (item.top >= 0 && item.top <= 50) {
              // 判断是否进入可视区域
              this.newViewId = item.id;
            }
          });
        })
        .exec();
    },
    getInfo(key = "spAnalysis") {
      const { major_code, schoolId, specialName } = this;
      this.$api["analysisSpAnalysis"]({
        major_code,
        schoolId,
        specialName,
      }).then((e) => {
        this.viewId = this.spList[0]?.id;
        this.newViewId = this.viewId;
        this.title = e?.specialName;
        this[key] = e?.content;
      });
    },
  },
};
</script>

<style lang="scss">
.itemContent {
  background: #ffffff;
  border-radius: 31rpx 31rpx 31rpx 31rpx;
  padding: 30rpx 38rpx 23rpx;
  margin: 0 28rpx 23rpx;
}

.item-title {
  font-family: PingFang SC, PingFang SC;
  font-weight: 600;
  font-size: 34rpx;
  color: #343432;
  line-height: 40rpx;
  text-align: left;
  font-style: normal;
  text-transform: none;
  padding-left: 15rpx;
}

.item-content {
  font-family: PingFang SC, PingFang SC;
  font-weight: 400;
  font-size: 29rpx;
  color: #343432;
  line-height: 34rpx;
  text-align: justified;
  font-style: normal;
  text-transform: none;
  margin-top: 30rpx;
}

.majorTitle {
  font-weight: 600;
  font-size: 46rpx;
  color: #ffffff;
  line-height: 54rpx;
}

.tagItem {
  height: 53rpx;
  background: #3b69ff;
  border-radius: 15rpx;
  display: inline-flex;
  justify-content: center;
  align-items: center;
  font-weight: 400;
  font-size: 27rpx;
  color: #ffffff;
  line-height: 31rpx;
  margin-right: 28rpx;

  &.active {
    background-color: white;
    font-weight: 600;
    font-size: 27rpx;
    color: #343432;
    line-height: 31rpx;
  }
}
</style>
