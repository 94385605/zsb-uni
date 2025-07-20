<template>
	<view class="padding-lr padding-top-sm overflow-hidden w-full" style="height: 350rpx;background-color: #f7f7f5;">
		<view class="bg-white padding-lr padding-top h-full relative radius-sm">
			<view class="flex margin-bottom-sm" v-if="person">
				<QuiImg src="icon-person.png" width="38rpx" height="38rpx" />
				<view class="flex-sub overflow-hidden">
					<text class="padding-left-xs text-black text-cut2">
						{{person[personKey]||''}}
					</text>
				</view>
				<view class="flex align-center">
					<text class="padding-right-xs">{{person.province||''}}</text>
					<text>{{person.city||''}}</text>
				</view>
			</view>
			<view class="grid col-2 text-sm text-grey margin-bottom-sm">
				<view class="flex align-center">
					<QuiImg src='monitor-icon-point.png' width="26rpx" height="26rpx" />
					<text class="padding-lr-xs">近一年中标<text class="text-blue">{{person.pointNum||0}}</text>个</text>
				</view>
			</view>
			<view class="bg-gray padding" @click="handleDetail" v-if="person.t_tender">
				<view class="flex align-center">
					<view class="bg-olive text-white padding-lr-xs text-sm"
						style="border-radius: 16rpx 0 12rpx 0;height: 37rpx;line-height: 37rpx;">
						{{typeMap[person.t_tender.type]||''}}
					</view>
					<view class="flex-sub overflow-hidden">
						<view class="w-full padding-lr-xs text-cut">
							{{person.t_tender.title||''}}
						</view>
					</view>
				</view>
				<view class="flex justify-between align-center text-sm margin-top-sm">
					<text class="text-blue">{{person.t_tender.city||'' }}</text>
					<text class="text-grey">{{$.serializeTime(person.t_tender.update) ||''}}</text>
				</view>
			</view>
			<view class="bg-gray padding" v-else>
				暂无相关动态
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		options: {
			virtualHost: true,
		},
		props: {
			person: {
				type: Object,
				default: () => ({})
			},
			personKey: {
				type: String,
				default: 'expertName'
			}
		},
		data() {
			return {
				typeMap: uni.getStorageSync('typeMap') || {},
				show: false
			}
		},
		computed: {},
		mounted() {},
		methods: {
			handleDetail() {
				this.$navTo('biddingDetail', {
					tenderId: this.person?.t_tender?.tenderId
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
</style>
