<template>
	<QuiPage title="省控线" background="#fff">
		<template #right>
			<view class="flex align-center text-sm" @click="togglePopup('provinceId')">
				<u-icon name="map"></u-icon>
				<text class="padding-left-xs">{{provinceLabel}}</text>
			</view>
		</template>
		<view v-for="(year, yearIndex) in yearList" :key="yearIndex" class="item-wrap">
			<view class="year">
				{{year}}年
			</view>
			<view class="line-wrap">
				<view class="item-line header">
					<view class="name">
						批次/段
					</view>
					<view class="cell">
						科目
					</view>
					<view class="cell">
						分数线
					</view>
				</view>
				<view class="item-line" v-for="(item,index) in lineData[year]" :key="index+item.name">
					<view class="name">
						{{item.name}}
					</view>
					<view class="cell">
						{{item.batch_name}}
					</view>
					<view class="cell">
						{{item.score}}
					</view>
				</view>
			</view>
		</view>
		<u-picker :show="popupShow" visibleItemCount="7" ref="uPicker" :defaultIndex="provinceValues" keyName='label'
			:columns="provinceColumns" @confirm="provinceChange" @cancel="closePopup"></u-picker>
	</QuiPage>
</template>

<script>
	import zPagingMixin from '@/mixins/zPagingMixin.vue'
	import commonMixin from '@/mixins/commonMixin.vue'
	export default {
		mixins: [commonMixin, zPagingMixin],
		data() {
			return {
				lineData: {},
			}
		},
		computed: {
			yearList() {
				return Object.keys(this.lineData).reverse((a, b) => a - b)
			},
		},
		watch: {
			provinceId() {
				this.reload()
			}
		},
		async onLoad() {
			const province = uni.getStorageSync('location_province');
			const item = this.provinceOpts.find((item) => province
				.includes(item.text)) || {}
			this.provinceId = item?.value || Object.keys(this.provinceMap)[0] || ''
			this.reload()
		},
		methods: {
			reload(flag = false) {
				const {
					provinceId
				} = this
				this.$api.provinceControlLine({
					$id: provinceId
				}).then(res => {
					let result = {}
					for (let year in res) {
						let data = res[year]
						let list = []
						for (let key in data) {
							list = list.concat(data[key])
						}
						result[year] = list
					}
					this.lineData = Object.freeze(result)
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.item-wrap {
		position: relative;
		margin: 0 25rpx 0 50rpx;
		padding-bottom: 30rpx;

		.line-wrap {
			background: #FFFFFF;
			box-shadow: 0rpx 6rpx 28rpx 0rpx rgba(0, 0, 0, 0.1);
			border-radius: 12rpx 12rpx 12rpx 12rpx;
			padding: 15rpx;

		}

		&:last-of-type {

			&::before {
				bottom: 20rpx;
			}

		}

		&::before {
			position: absolute;
			display: inline-block;
			content: '';
			z-index: 1;
			width: 2rpx;
			background-color: #3A5AFF;
			left: -25rpx;
			top: 30rpx;
			bottom: -30rpx;
		}


		&::after {
			position: absolute;
			display: inline-block;
			content: '';
			z-index: 1;
			width: 16rpx;
			height: 16rpx;
			border-radius: 50%;
			background: radial-gradient(#3A5AFF, rgba(60, 128, 245, 0.2));
			left: -33rpx;
			top: 22rpx;
		}

		.year {
			font-family: Microsoft YaHei, Microsoft YaHei;
			font-weight: bold;
			font-size: 27rpx;
			color: #3A5AFF;
			line-height: 32rpx;
			font-style: normal;
			text-transform: none;
			padding-top: 16rpx;
			padding-bottom: 25rpx;
		}

		.item-line {
			display: flex;
			align-items: center;
			text-align: center;
			font-size: 24rpx;
			font-family: Source Han Sans CN;
			font-weight: 400;
			color: #666666;
			line-height: 32rpx;
			padding: 12rpx;

			&.header {
				font-size: 24rpx;
				font-family: Source Han Sans CN;
				font-weight: 400;
				color: #333333;
			}

			&:nth-of-type(even) {
				background-color: #F9FBFF;
			}

			.name {
				width: 330rpx;
				text-align: left;
			}

			.cell {
				flex: 1;
			}
		}
	}
</style>