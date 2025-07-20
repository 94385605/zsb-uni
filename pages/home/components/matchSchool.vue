<template>
	<view class="radius bg-white margin-lr margin-bottom padding padding-tb-lg relative">
		<view class="flex justify-between">
			<image style="height: 115rpx;width: 115rpx" :src="imgSrc" mode=""></image>
			<view class="flex-sub padding-lr flex flex-direction justify-center">
				<text class="schoolName">{{school.name}}</text>
				<view class="flex flex-wrap align-center">
					<view class="schoolTag">
						{{school.type_name}}
					</view>
					<view class="schoolTag" v-if="school.f985=='1'">
						985
					</view>
					<view class="schoolTag" v-if="school.f211=='1'">
						211
					</view>
					<!-- <view class="schoolTag" v-if="school.dual_class_name">
						{{school.dual_class_name}}
					</view> -->
				</view>
			</view>
			<view class="percent">
				{{$.$acc.mul(school.school_rate, 100)}}%
			</view>
		</view>
		<view class="table-cell header margin-top">
			<view class="cell-item c1">专业</view>
			<view class="cell-item">计划</view>
			<view class="cell-item">录取概率</view>
			<view class="cell-item"></view>
		</view>
		<view :class="['body-wrap overflow-hidden',expand?'':'bodyActive']">
			<view class="table-cell body" v-for="(item,index) in school.majors" :key="index">
				<view class="cell-item c1">{{item.major_name}}</view>
				<view class="cell-item">{{item.plan_num}}人</view>
				<view class="cell-item">{{$.$acc.mul(item.major_rate,100)}}%</view>
				<view class="cell-item c4" @click="onMajor(item)">更多</view>
			</view>
		</view>
		<view class="expand flex justify-center align-center" v-if="school.majors.length>3">
			<u-icon :name="expand?'arrow-up':'arrow-down'" size="14" color="#9C9C9C" @click="expand=!expand"></u-icon>
			<text class="padding-left-xs" @click="expand=!expand">{{expand?'收起':'展开'}}</text>
		</view>
		<view class="flex justify-between align-center margin-top-xs">
			<view class="schoolBtn">
				<QuiImg src="school@2x.png" width="38rpx" height="38rpx"></QuiImg>
				<text class="padding-left-xs" @click="onSchool(school)">院校分析</text>
			</view>
			<view class="schoolBtn">
				<QuiImg src="analysis@2x.png" width="38rpx" height="38rpx"></QuiImg>
				<text class="padding-left-xs" @click="onSchool(school,1)">就业分析</text>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		props: {
			school: {
				type: Object,
				default: () => ({})
			}
		},
		data() {
			return {
				expand: false
			}
		},
		computed: {
			imgSrc() {
				const {
					school = {}, $schoolHost = ''
				} = this
				return `${$schoolHost}${school.school_id}.jpg`
			}
		},
		methods: {
			onSchool({
				school_id: schoolId
			}, activeTab = 0) {
				this.$navTo('schoolAnalysis', {
					schoolId,
					activeTab
				})
			},
			onMajor(e) {
				const {
					school_id: schoolId,
					name: schoolName
				} = this.school
				const {
					major_code,
					major_name: specialName
				} = e
				this.$navTo('majorAnalysis', {
					major_code,
					schoolId,
					schoolName,
					specialName
				})
			},
		},
	}
</script>

<style lang="scss">
	.schoolName {
		font-weight: 600;
		font-size: 34rpx;
		color: #343432;
		line-height: 40rpx;
		padding-bottom: 15rpx;
	}

	.schoolTag {
		background: #F5F5F5;
		border-radius: 8rpx;
		font-weight: 400;
		font-size: 23rpx;
		color: #646464;
		line-height: 36rpx;
		margin-bottom: 10rpx;
		padding: 0 15rpx;
		height: 36rpx;
		margin-right: 12rpx;
	}

	.percent {
		height: 65rpx;
		font-weight: 600;
		font-size: 46rpx;
		color: #FF8400;
		line-height: 54rpx;
	}

	.header {
		background: #F8F8F8;
		border-radius: 0rpx;

		.cell-item {
			background: none;
			font-weight: 400;
			font-size: 23rpx;
			color: #646464;
			line-height: 27rpx;
		}

		&>view {
			border-top: none;
		}
	}

	.body {
		.cell-item {
			font-weight: 500;
			font-size: 23rpx;
			color: #343432;
			line-height: 27rpx;
		}
	}

	.cell-item {
		background: #fff;
		border: none;
		border-bottom: 2rpx solid #F8F8F8;

		&.c1 {
			flex: 2;
			text-align: left;
			padding-left: 20rpx;
		}

		&.c4 {
			font-weight: 500;
			font-size: 23rpx;
			color: #4B75FF;
			line-height: 27rpx;
		}

		&:last-of-type {
			border-right: none;
		}
	}

	.expand {
		height: 68rpx;
		font-weight: 400;
		font-size: 23rpx;
		color: #646464;
		line-height: 27rpx;
	}

	.body-wrap {
		height: unset;

		&.bodyActive {
			height: 204rpx;
		}
	}

	.schoolBtn {
		width: 301rpx;
		height: 76rpx;
		background: rgba(75, 117, 255, 0.1);
		border-radius: 15rpx 15rpx 15rpx 15rpx;
		font-weight: 600;
		font-size: 27rpx;
		color: #4B75FF;
		line-height: 31rpx;
		display: flex;
		justify-content: center;
		align-items: center;
	}
</style>