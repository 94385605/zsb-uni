<template>
	<view class="biddingItem flex flex-direction justify-between">
		<view>
			<view class="animate-skeleton"></view>
			<view class="animate-skeleton" style="width: 70%;"></view>
		</view>
		<view class="flex align-center justify-between margin-top">
			<view class="animate-skeleton" style="width: 15%;margin-bottom: 0;"></view>
			<view class="animate-skeleton margin-left-sm" style="width: 15%;margin-bottom: 0;"></view>
			<view class="flex-sub"></view>
			<view class="animate-skeleton" style="width: 20%;margin-bottom: 0;"></view>
		</view>
	</view>
</template>

<script>
	export default {
		options: {
			virtualHost: true,
		},
		data() {
			return {}
		},
		methods: {

		}
	}
</script>

<style lang="scss" scoped>
	.biddingItem {
		min-height: 164rpx;
	}
</style>
