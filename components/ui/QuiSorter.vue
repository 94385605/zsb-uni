<template>
	<view class="flex-sub overflow-hidden">
		<view class="w-full flex justify-center align-center sorter-item" :style="'color: '+(active?activeColor:color)"
			@click="$emit('click')">
			<view class="sorter-title text-cut">{{title}}</view>
			<view class="sort-icon">
				<u-icon v-if="active" name="arrow-up-fill" :color="activeColor" />
				<u-icon v-else name="arrow-down-fill" :color="color" />
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		options: {
			virtualHost: true,
		},
		options: {
			virtualHost: true,
		},
		props: {
			title: {
				type: String,
				default: '全国'
			},
			active: {
				type: Boolean,
				default: false
			},
			color: {
				type: String,
				default: '#606266'
			},
			activeColor: {
				type: String,
				default: '#3D8CF5'
			}
		},
		data() {
			return {}
		},
		methods: {

		}
	}
</script>

<style lang="scss" scoped>
	.sorter-title {
		font-family: AlibabaPuHuiTiR;
		font-size: 26rpx;
		max-width: 100%;
	}

	.sort-icon {
		transform: scale(0.5);
	}
</style>