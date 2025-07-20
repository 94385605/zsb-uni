<template>
	<view class="quinn-empty-wrapper">
		<u-empty width="650rpx" :mode="empty.imgUrl" text=' '
			:icon="empty.imgUrl||'`http://cdn.uviewui.com/uview/empty/list.png`'">
			<view class="padding"></view>
			<view v-if="empty.descList.length" class="empty-desc" v-for="(item,index) in empty.descList" :key="index">
				{{item}}
			</view>
			<button v-if="empty.btnTxt" class="cu-btn padding-lr-xl padding-tb-lg bg-blue margin-top-sm"
				@click="$emit('click')">
				{{empty.btnTxt}}
			</button>
		</u-empty>
	</view>
</template>

<script>
	export default {
		options: {
			virtualHost: true,
		},
		props: {
			empty: {
				type: Object,
				default: () => ({
					imgUrl: 'data',
					descList: ['暂无数据', ''],
					btnTxt: ''
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.quinn-empty-wrapper {
		width: 100%;
		display: flex;
		flex-direction: column;
		align-items: center;

		.empty-desc {
			text-align: center;
			font-family: AlibabaPuHuiTiR;
			font-size: 26rpx;
			line-height: 40rpx;
			font-weight: normal;
			color: #909399;
		}
	}
</style>
