<template>
	<QuiPage title="匹配院校" background="#fff" headerColor="#fff"
		header-background="linear-gradient(180deg, #3A5AFF 0%, rgba(58, 90, 255, 0) 100%)">
		<template #header>
			<view class="header text-white">
				<view class="text-white padding">
					<u-status-bar></u-status-bar>
					<view class="text-xxl" @click="$back()">
						<text class="cuIcon-back"></text>
					</view>
				</view>
				<view class="padding padding-tb-xs flex justify-between align-center">
					<view class="flex-sub">
						<view class="text-bold text-xxl">
							{{special_name}}
						</view>
						<view class="text-lg padding-top">
							共 <text class="text-bold text-xl text-yellow padding-lr-xs">{{rowsCount}}</text> 所院校
						</view>
					</view>
					<!-- <view class="flex flex-direction align-center">
						<view class="padding-bottom-sm">
							专业匹配率
						</view>
						<view class="text-bold text-xxl text-yellow">
							100%
						</view>
					</view> -->
				</view>
				<view
					class="bg-white padding-lr padding-tb-sm margin-top-lg flex align-center justify-between u-border-bottom"
					style="border-radius: 26rpx 26rpx 0rpx 0rpx;">
					<view class="padding-lr-lg">
						<QuiSorter @click="togglePopup('provinceId')" :title="provinceLabel" />
					</view>
					<view class="flex-sub flex align-center flex-sub padding-sm padding-tb-sm round bg-gray">
						<u-icon name="search" size="42rpx" color='#BDBCBC' />
						<u--input class="margin-left-xs" clearable border='none' placeholder="请输入学校名称" v-model="keyword"
							@confirm="reload()" @clear="reload()">
						</u--input>
					</view>
				</view>
			</view>
		</template>
		<z-paging class="zpagingWrap" :fixed="false" ref="pagingRef" auto-show-back-to-top back-to-top-bottom='50rpx'
			v-model="pagingSource" @query="queryList">
			<view class="flex align-center justify-between school-item" v-for="(school,index) in pagingSource"
				:key="`${school.school_id}${index}`" @click="$navTo('schoolDetail',{schoolId: school.school_id})">
				<image style="height: 115rpx;width: 115rpx" :src="`${$schoolHost}${school.school_id}.jpg`" mode="">
				</image>
				<view class="flex-sub padding-lr-sm">
					<view class="name">
						{{school.name}}
					</view>
					<view class="padding-top-sm padding-bottom-xs">
						<view class="tag1">
							{{school.nature_name}}
						</view>
						<view class="tag1" v-if="school.f985=='1'">
							985
						</view>
						<view class="tag1" v-if="school.f211=='1'">
							211
						</view>
						<view class="tag1" v-if="school.dual_class_name">
							{{school.dual_class_name}}
						</view>
					</view>
					<view class="tag margin-top-xs">
						{{school.province_name}}·{{school.city_name}}
					</view>
				</view>
				<QuiImg src="home-arrow-right1@2x.png" width="39rpx" height="39rpx"></QuiImg>
			</view>
		</z-paging>
		<u-popup :show="popupShow" mode="bottom" @close="closePopup" :overlayStyle="popupStyle"
			:customStyle="popupStyle" :safeAreaInsetBottom="false">
			<QuiSelector v-if="popType==='provinceId'" v-model="provinceId" ref="provinceId"
				@confirm="e=>confirmPop('provinceId',e)" :showReset="false" :options='provinceAllOpts' :multi="false"
				:columns='4' />
		</u-popup>
	</QuiPage>
</template>

<script>
	import commonMixin from '@/mixins/commonMixin.vue'
	import zPagingMixin from '@/mixins/zPagingMixin.vue'
	export default {
		mixins: [commonMixin, zPagingMixin],
		data() {
			return {
				special_id: '',
				special_name: ''
			}
		},
		computed: {
			apiList() {
				return 'xkGetschoolListBySid'
			}
		},
		onLoad(opts) {
			this.provinceId = ''
			this.onLoaded(opts);
		},
		methods: {
			formatQuery(pageNumber, pageSize) {
				const {
					special_id,
					provinceId,
					keyword
				} = this
				const params = {
					pageNumber,
					pageSize,
					special_id
				}
				if (provinceId) params.province_id = provinceId
				if (keyword) params.name = keyword
				return params
			},
		}
	}
</script>

<style>
	.header {
		min-height: 300rpx;
		background: linear-gradient(180deg, #3A5AFF 0%, rgba(58, 90, 255, 0) 100%);
		border-radius: 0rpx 0rpx 0rpx 0rpx;
	}

	.school-item {
		height: 220rpx;
		display: flex;
		align-content: space-between;
		background-color: white;
		padding: 0 30rpx;
		margin: 20rpx 30rpx 0;
		box-shadow: 0rpx 2rpx 12rpx 0rpx rgba(109, 135, 221, 0.22);
		border-radius: 31rpx 31rpx 31rpx 31rpx;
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

	.desc {
		padding: 12rpx 0 0;
		font-size: 24rpx;
		font-family: Source Han Sans CN;
		font-weight: 400;
		color: #666666;
		line-height: 28rpx;
	}

	.tag {
		display: inline-block;
		font-size: 22rpx;
		font-weight: 400;
		color: #999999;
		line-height: 22rpx;
		border: 1rpx solid #EBEBEB;
		font-family: Source Han Sans CN;
		border-radius: 4rpx;
		padding: 4rpx 8rpx;
		margin-right: 10rpx;
	}

	.tag1 {
		display: inline-block;
		height: 35rpx;
		line-height: 35rpx;
		text-align: center;
		padding: 0 16rpx;
		background: rgba(58, 90, 255, 0.12);
		border-radius: 9rpx 9rpx 9rpx 9rpx;
		font-family: Microsoft YaHei, Microsoft YaHei;
		font-weight: bold;
		font-size: 23rpx;
		color: #3A5AFF;
		font-style: normal;
		text-transform: none;
		margin-right: 10rpx;
	}

	::v-deep .header-wrapper {
		z-index: 10069 !important;
	}
</style>