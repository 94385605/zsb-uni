<template>
	<view class="flex item" @click="handleItem">
		<image style="height: 86rpx;width: 86rpx" :src="imgSrc" mode=""></image>
		<view class="flex-sub padding-lr-sm">
			<view class="name">
				{{_name}}
			</view>
			<view class="text-sm desc" style="color: #666;">
				{{_info}}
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
			},
		},
		computed: {
			_info() {
				const {
					school = {}
				} = this
				const {
					t_major = {}
				} = school
				return t_major.hightitle || ''
			},
			_name() {
				const {
					school = {}
				} = this
				const {
					t_school = {}
				} = school
				return t_school.name || ''
				school.name
			},
			imgSrc() {
				const {
					school = {}, $schoolHost = ''
				} = this
				return `${$schoolHost}${school.school_id}.jpg`
			}
		},
		methods: {
			handleItem() {
				this.$navTo('schoolDetail', {
					schoolId: this.school.school_id
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.item {
		height: 185rpx;
		border-bottom: 2rpx solid #EBEBEB;
		display: flex;
		align-content: space-between;
		padding: 35rpx 20rpx 30rpx 25rpx;
	}

	.name {
		font-size: 30rpx;
		font-weight: bold;
		color: #333333;
		line-height: 30rpx;
		font-family: Source Han Sans CN;
	}

	.desc {
		padding: 18rpx 0;
		font-size: 24rpx;
		font-family: Source Han Sans CN;
		font-weight: 400;
		color: #666666;
		line-height: 24rpx;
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
		padding: 4rpx 10rpx;
		margin-right: 10rpx;
	}
</style>
