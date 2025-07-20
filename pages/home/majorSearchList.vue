<template>
	<QuiPage :title="title">
		<view class="h-full flex flex-direction bg-white">
			<view class="relative zindex-popup bg-white">
				<!-- :id="filterId" -->
				<!-- <view class="w-full bg-white padding flex justify-around">
					<QuiSorter @click="togglePopup('filter')" title="筛选" />
				</view> -->
			</view>
			<view class="flex-sub overflow-auto">
				<z-paging default-page-size="20" :fixed="false" ref="pagingRef" auto-show-back-to-top
					back-to-top-bottom='50rpx' v-model="pagingSource" @query="queryList">
					<view class="table-cell header padding-0 table-border-0" slot="top">
						<view class="cell-item">
							院校名称
						</view>
						<view class="cell-item">
							专业名称
						</view>
						<view class="cell-item" v-if="query.curType==4">
							首选要求
						</view>
						<view class="cell-item">
							选科要求
						</view>
					</view>
					<view v-for="(item,index) in pagingSource" :key="index" class="table-cell table-border-0 stripe">
						<view class="cell-item">
							{{item.t_school.name}}
						</view>
						<view class="cell-item">
							{{item.majorName}}
						</view>
						<!-- 4: courseCondition, 3, type_name -->
						<view class="cell-item" v-if="query.curType==4">
							{{item.courseCondition?item.courseCondition[0]:item.type_name}}
						</view>
						<view class="cell-item">
							{{item.courseCondition?item.courseCondition[1]:item.type_name}}
						</view>
					</view>
				</z-paging>
			</view>
		</view>
	</QuiPage>
</template>

<script>
	import commonMixin from '@/mixins/commonMixin.vue'
	import zPagingMixin from '@/mixins/zPagingMixin.vue'
	export default {
		mixins: [commonMixin, zPagingMixin],
		data() {
			return {
				title: "新高考选科",
				query: {}
			}
		},
		computed: {
			apiHost() {
				return '$major'
			},
			apiList() {
				return 'search'
			},
		},
		onLoad(options) {
			const {
				title = '', ...query
			} = options
			this.query = query
			if (title) this.title = title
		},
		methods: {
			formatQuery(pageNum, pageSize) {
				const params = {
					...this.query,
					pageNum,
					pageSize,
				}
				return params
			},
		}
	}
</script>

<style lang="scss" scoped>
	.table-cell {
		padding: 0 15rpx;
	}

	.cell-item {
		padding: 25rpx 0;
	}
</style>