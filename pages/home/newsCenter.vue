<template>
	<QuiPage title="资讯中心" background="#F4F8FB">
		<z-paging class="zpagingWrap" :fixed="false" ref="pagingRef" auto-show-back-to-top back-to-top-bottom='50rpx'
			v-model="pagingSource" @query="queryList">
			<!-- <newsItem class="margin-lr" v-for="(item,index) in pagingSource" :key="index" :item="item"
				:solid="index!=pagingSource.length-1" /> -->
			<view v-if="pagingSource.length" class="radius bg-white margin-lr padding padding-tb-xs margin-tb">
				<newsItem v-for="(item,index) in pagingSource" :key="index" :item="item"
					:solid="index!=pagingSource.length-1" />
			</view>
		</z-paging>
	</QuiPage>
</template>

<script>
	import commonMixin from '@/mixins/commonMixin.vue'
	import zPagingMixin from '@/mixins/zPagingMixin.vue'
	import newsItem from './components/newsItem.vue'
	export default {
		mixins: [commonMixin, zPagingMixin],
		components: {
			newsItem
		},
		data() {
			return {}
		},
		computed: {
			apiList() {
				return "newsNewsList"
			},
		},
		onLoad(e) {

		},
		methods: {

		}
	}
</script>
<style lang="scss" scoped>

</style>