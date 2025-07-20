<template>
	<QuiPage @scroll="onScroll" :scroll-into-view="viewId" :title="title" background="#F6F6F6" headerColor='#fff'
		header-background="rgba(0,0,0,0)" backgroundImage="bgpic_head@2x.png">
		<view slot='headerSuf'>
			<view class="relative margin-top-sm">
				<QuiImg src="school_tab_bgpic@2x.png" width="750rpx" height="80rpx"></QuiImg>
				<view class="flex justify-between align-center absolute"
					style="bottom: 0;left: 0;right: 0;top: 0;z-index: 1">
					<view @click="activeTab=0" :class="['tabItem',activeTab==0&&'active']">
						<QuiImg :src="activeTab==0?'school@2x.png':'school_normal@2x.png'" width="38rpx" height="38rpx">
						</QuiImg>
						<text class="padding-left-xs">院校分析</text>
					</view>
					<view @click="activeTab=1" :class="['tabItem',activeTab==1&&'active']">
						<QuiImg :src="activeTab==1?'analysis@2x.png':'analysis_normal@2x.png'" width="38rpx"
							height="38rpx"></QuiImg>
						<text class="padding-left-xs">就业分析</text>
					</view>
					<QuiImg v-if="activeTab==0" style="position: absolute;bottom:0;left:0;z-index: 2;"
						src="school_tab_left@2x.png" width="374rpx" height="91.6rpx"></QuiImg>
					<QuiImg v-else style="position: absolute;bottom:0;right:0;z-index: 2;" src="school_tab_right@2x.png"
						width="374rpx" height="91.6rpx"></QuiImg>
				</view>
			</view>
			<scroll-view :scroll-into-view="newViewId" style="white-space: nowrap;" class="bg-gray padding-bottom-xs padding-left"
				scroll-x>
				<view :id="item.id" :class="['tagItem inline-block',item.id==newViewId&&'active']"
					v-for="(item,index) in activeTab==0?schoolList:jobList" @click="onTag(item)">
					{{item.title}}
				</view>
			</scroll-view>
		</view>
		<view class="bg-gray itemMain" :id="item.id" v-for="(item,index) in activeTab==0?schoolList:jobList"
			:key="index">
			<view class="itemContent">
				<view class="flex align-center">
					<QuiImg :src="(iconMap[item.title]||'school_icon15')+'@2x.png'" width="38rpx" height="38rpx">
					</QuiImg>
					<text class="item-title">{{item.title}}</text>
				</view>
				<view class="item-content">
					{{item.content}}
				</view>
			</view>
		</view>
	</QuiPage>
</template>


<script>
	export default {
		data() {
			return {
				newViewId: '',
				viewId: '',
				schoolId: '',
				activeTab: 0,
				title: '哈尔滨工业大学',
				iconMap: {
					'学校概况': 'school_icon1',
					'学科实力': 'school_icon2',
					'师资与科研力量': 'school_icon3',
					'特色与优势专业': 'school_icon4',
					'培养政策': 'school_icon5',
					'地理位置与环境': 'school_icon6',
					'招生政策与规则': 'school_icon7',
					'毕业生总体就业率': 'school_icon9',
					'本科生升学率': 'school_icon9',
					'校招企业': 'school_icon14',
					'毕业生平均月薪': '',
					'强势就业的专业': '',
					'毕业发展趋势': '', // 
					"总体就业率": 'school_icon9',
					"本科生升学率": '',
					"毕业生平均月薪": 'school_icon10',
					"重点单位就业占比": 'school_icon15',
					"就业行业分布": 'school_icon13',
				},
				schoolAnalysis: {}, // 院校分析
				jobAnalysis: {}, // 就业分析
			}
		},
		computed: {
			schoolList() {
				const {
					schoolAnalysis: obj
				} = this
				return Object.keys(obj).map((e, i) => ({
					title: e,
					content: obj[e],
					id: `id_${i}`
				}))
			},
			jobList() {
				const {
					jobAnalysis: obj
				} = this
				return Object.keys(obj).map((e, i) => ({
					title: e,
					content: obj[e],
					id: `id_${i}`
				}))
			}
		},
		watch: {
			activeTab: {
				immediate: true,
				handler(e) {
					const {
						schoolList,
						jobList
					} = this
					this.viewId = e == 0 ? schoolList[0]?.id || '' : jobList[0]?.id || ''
					this.newViewId = this.viewId
				}
			}
		},
		onLoad(e) {
			this.schoolId = e?.schoolId || ''
			this.activeTab = e?.activeTab || 0
			this.getInfo('schoolAnalysis', "analysisSchoolAnalysis")
			this.getInfo('jobAnalysis', "analysisJobAnalysis")
		},
		methods: {
			onScroll() {
				uni.createSelectorQuery()
					.selectAll('.itemMain')
					.boundingClientRect((res) => {
						res.forEach((item) => {
							if (item.top >= 0 && item.top <= 50) { // 判断是否进入可视区域
								 this.newViewId = item.id
							}
						});
					})
					.exec();
			},
			onTag(e) {
				this.viewId = e.id
				this.newViewId = this.viewId
			},
			getInfo(key = 'schoolAnalysis', api = 'analysisSchoolAnalysis') {
				const {
					schoolId
				} = this
				this.$api[api]({
					schoolId
				}).then(e => {
					this.title = e?.schoolName
					this[key] = e?.content
					const {
						schoolList,
						jobList,
						activeTab
					} = this;
					this.viewId = activeTab == 0 ? schoolList[0]?.id || '' : jobList[0]?.id || ''
					this.newViewId = this.viewId
				})
			}
		}
	}
</script>

<style lang="scss">
	.itemMain {
		background-color: #F6F6F6;
		padding: 0 28rpx 23rpx 28rpx;

		.itemContent {
			background: #FFFFFF;
			border-radius: 31rpx 31rpx 31rpx 31rpx;
			padding: 30rpx 38rpx 23rpx;
		}
	}

	.tabItem {
		position: relative;
		z-index: 3;
		font-family: PingFang SC, PingFang SC;
		font-weight: 400;
		font-size: 31rpx;
		color: #646464;
		line-height: 36rpx;
		flex: 1;
		display: flex;
		justify-content: center;
		align-items: center;

		&.active {
			font-weight: 600;
			font-size: 31rpx;
			color: #343432;
			line-height: 36rpx;
		}
	}

	.item-title {
		font-weight: 600;
		font-size: 34rpx;
		color: #343432;
		line-height: 40rpx;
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
		text-indent: 2em;
		margin-top: 30rpx;
	}

	.majorTitle {
		font-weight: 600;
		font-size: 46rpx;
		color: #FFFFFF;
		line-height: 54rpx;
	}

	.tagItem {
		display: inline-flex;
		justify-content: center;
		align-items: center;
		font-weight: 400;
		font-size: 27rpx;
		color: #343432;
		line-height: 31rpx;
		padding: 16rpx 25rpx 16rpx 0;

		&.active {
			color: #4B75FF;
		}
	}
</style>