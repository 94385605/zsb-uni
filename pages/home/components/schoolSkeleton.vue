<template>
	<view class="skeletonWrap flex flex-direction align-center">
		<view class="skeletonItem flex justify-between align-center padding-lr-sm" v-for="(item,index) in 10"
			:key="index">
			<view class="animate-skeleton round" style="width: 115rpx;height: 115rpx;margin: 0;"></view>
			<view class="flex-sub margin-lr-sm">
				<view class="animate-skeleton" style="height: 30rpx;width: 100%"></view>
				<view class="animate-skeleton" style="height: 22rpx;width: 70%"></view>
				<view class="animate-skeleton" style="height: 22rpx;width: 30%"></view>
			</view>
		</view>
	</view>
</template>

<script>
</script>

<style lang="scss">
	.skeletonWrap {
		.skeletonItem {
			margin: 20rpx 30rpx 0;
			height: 162rpx;
			width: calc(100% - 60rpx);
			background: #FFFFFF;
			box-shadow: 0rpx 2rpx 7rpx 0rpx rgba(75, 117, 255, 0.12);
			border-radius: 31rpx 31rpx 31rpx 31rpx;
		}
	}
</style>