<template>
	<QuiPage>
		<template #header>
			<QuiImg src="shcoolRank@2x.png" width="750rpx" height="450rpx"></QuiImg>
			<view class="u-border-bottom padding-top-xl padding-lr-xl relative overflow-hidden"
				style="z-index: 1;min-height: 112rpx;margin-top: -100rpx;">
				<scroll-view :scroll-y="false" :scroll-x="true" style="white-space: nowrap;">
					<view :class="['flex-sub padding-bottom inline-block tabItem',tabCurrent==index&&'active']"
						v-for="(item,index) in tabList" :key="index" @click="onTab(index)">
						{{item.name}}
					</view>
				</scroll-view>
			</view>
			<view class="fixed padding" style="top: 0;left: 0;right: 0;">
				<u-status-bar></u-status-bar>
				<u-icon name="arrow-left" size="16" @click="$back()"></u-icon>
			</view>
		</template>
		<z-paging :auto="false" class="zpagingWrap" :fixed="false" ref="pagingRef" auto-show-back-to-top
			back-to-top-bottom='50rpx' v-model="pagingSource" @query="queryList">
			<schoolSkeleton v-if="zLoading&&pagingSource.length==0" />
			<template v-else>
				<view class="school-item overflow-hidden padding-lr flex justify-between align-center relative"
					@click="handleSchool(school)" v-for="(school,index) in pagingSource" :key="index">
					<view :class="['rank flex justify-center align-center',	'rank'+index]">
						{{index+1}}
					</view>
					<image style="height: 88rpx;width: 88rpx" :src="$schoolHost+school.school_id+'.jpg'" mode="">
					</image>
					<view class="h-full flex-sub flex flex-direction margin-lr-sm">
						<view class="name">
							{{school.name}}
						</view>
						<view style="margin: 21rpx 0 18rpx;">
							<view class="tag" v-if="school.type_name">
								{{school.type_name}}
							</view>
							<view class="tag" v-if="school.f985=='1'">
								985
							</view>
							<view class="tag" v-if="school.f211=='1'">
								211
							</view>
							<view class="tag" v-if="school.dual_class_name">
								{{school.dual_class_name}}
							</view>
						</view>
						<view class="desc">
							{{school.province_name}}
						</view>
					</view>
					<view class="views">
						{{school.view_total}}人
					</view>
				</view>
			</template>
		</z-paging>
	</QuiPage>
</template>

<script>
	import commonMixin from '@/mixins/commonMixin.vue'
	import zPagingMixin from '@/mixins/zPagingMixin.vue'
	import schoolSkeleton from './components/schoolSkeleton.vue'
	export default {
		mixins: [commonMixin, zPagingMixin],
		components: {
			schoolSkeleton
		},
		data() {
			return {
				tabList: []
			}
		},
		computed: {
			apiList() {
				return "schoolRank"
			},
			$type() {
				const {
					tabList,
					tabCurrent
				} = this
				return tabList[tabCurrent]?.field;
			}
		},
		mounted() {
			this.getConfig();
		},
		methods: {
			getConfig() {
				this.$api.rankConfig().then(res => {
					this.tabList = res.child || []
					this.reload()
				})
			},
			handleSchool(school) {
				this.$navTo('schoolDetail', {
					schoolId: school.school_id
				})
			},
			formatQuery(pageNumber, pageSize) {
				const params = {
					pageNumber,
					pageSize,
					field: `${this.$type}`
				}
				return params
			},
			onTab(index) {
				this.tabCurrent = index
				this.reload()
			}
		}
	}
</script>

<style lang="scss">
	.tabItem {
		white-space: nowrap;
		font-family: Microsoft YaHei, Microsoft YaHei;
		font-weight: bold;
		font-size: 26rpx;
		color: #313236;
		line-height: 30rpx;
		text-align: center;
		font-style: normal;
		text-transform: none;
		position: relative;
		margin: 0 12rpx;

		&.active {
			color: #3A5AFF;

			&::before {
				content: '';
				position: absolute;
				display: inline-block;
				width: 60rpx;
				height: 14rpx;
				background: #3A5AFF;
				border-radius: 7rpx 7rpx 7rpx 7rpx;
				bottom: 0;
				left: 50%;
				margin-left: -30rpx;
			}
		}
	}

	.school-item {
		min-height: 184rpx;
		background: #FFFFFF;
		box-shadow: 0rpx 2rpx 12rpx 0rpx rgba(109, 135, 221, 0.22);
		border-radius: 31rpx 31rpx 31rpx 31rpx;
		margin: 20rpx 30rpx 0;

		.rank {
			position: absolute;
			top: 0;
			left: 0;
			width: 61rpx;
			height: 49rpx;
			background: #EFF5FB;
			border-radius: 31rpx 0rpx 31rpx 0rpx;
			font-family: Microsoft YaHei, Microsoft YaHei;
			font-weight: bold;
			font-size: 26rpx;
			color: #8AADC5;
			line-height: 30rpx;
			text-align: left;
			font-style: normal;
			text-transform: none;

			&.rank0 {
				background: rgba(254, 240, 219, 0.4);
				color: #F3991F;
			}

			&.rank1 {
				background: #F7ECEF;
				color: #D591A6;
			}
		}

		.name {
			font-family: Microsoft YaHei, Microsoft YaHei;
			font-weight: bold;
			font-size: 26rpx;
			color: #343432;
			line-height: 30rpx;
			font-style: normal;
			text-transform: none;
		}

		.views {
			font-family: Microsoft YaHei, Microsoft YaHei;
			font-weight: bold;
			font-size: 23rpx;
			color: #343432;
			line-height: 27rpx;
			font-style: normal;
			text-transform: none;
		}

		.tag {
			background: rgba(58, 90, 255, 0.12);
			border-radius: 9rpx 9rpx 9rpx 9rpx;
			font-family: Microsoft YaHei, Microsoft YaHei;
			font-weight: bold;
			font-size: 23rpx;
			color: #3A5AFF;
			line-height: 27rpx;
			text-align: left;
			font-style: normal;
			text-transform: none;
			display: inline-block;
			padding: 4rpx 10rpx;
			margin-right: 10rpx;
		}

		.desc {
			font-family: Microsoft YaHei, Microsoft YaHei;
			font-weight: 400;
			font-size: 23rpx;
			color: #869695;
			line-height: 27rpx;
			text-align: left;
			font-style: normal;
			text-transform: none;
		}
	}

	.zpagingWrap {
		background: linear-gradient(180deg, #FFFFFF 0%, #F4F5FF 100%);
	}
</style>