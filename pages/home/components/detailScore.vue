<template>
	<view class="bg-white">
		<view class="flex padding-right padding-top">
			<QuiSorter class="margin-left" @click="togglePopup('province_id')" :title="provinceLabel" />
			<QuiSorter class="margin-left" @click="togglePopup('year')" :title="`${year}`" />
			<QuiSorter class="margin-left" @click="togglePopup('batch')" :title="batchTitle" />
		</view>
		<view class="padding">
			<view class="table-cell header padding-0 table-border-0">
				<view class="cell-item">
					招生类型
				</view>
				<view class="cell-item">
					最低分/位次
				</view>
				<view class="cell-item">
					省控线
				</view>
				<view class="cell-item">
					录取批次
				</view>
			</view>
			<view v-for="(item,index) in tableList" :key="index" class="score-item">
				<view class="table-cell table-border-0">
					<view class="cell-item">
						{{item.zslx_name}}
					</view>
					<view class="cell-item">
						{{item.min}}/{{item.min_section}}
					</view>
					<view class="cell-item">
						{{item.proscore}}
					</view>
					<view class="cell-item">
						{{item.local_batch_name}}
					</view>
				</view>
				<view class="padding-left padding-bottom-sm text-gray" v-if="item.sg_name&&item.sg_info">
					专业组{{item.sg_name}}- {{item.sg_info}}
				</view>
			</view>
			<view v-if="tableList.length" class="text-center text-blue padding-top padding-bottom-sm"
				@click="showMore=!showMore">
				{{showMore?'收起':'查看详细分数线'}}
			</view>
			<view class="text-center text-gray flex justify-center align-center" style="min-height: 200rpx;" v-else>
				暂无数据
			</view>
		</view>
		<u-picker :defaultIndex="defaultIndex" :show="popupShow" @cancel="closePopup" @confirm="onConfirm"
			:columns="pickerOpts"></u-picker>
	</view>
</template>

<script>
	import zPagingMixin from '@/mixins/zPagingMixin.vue'
	export default {
		mixins: [zPagingMixin],
		props: {
			schoolId: {
				type: String,
				default: ''
			},
			provinceMap: {
				type: Object,
				default: () => ({})
			},
			newBatchMap: {
				type: Object,
				default: () => ({})
			}
		},
		data() {
			return {
				scoreList: [],
				scoreLen: 0,
				newsdata: {},
				years: [],
				batch: '',
				batchs: [],
				year: '',
				province_id: '',
			}
		},
		computed: {
			defaultIndex() {
				const {
					pickerOpts,
					popType
				} = this
				const value = this[popType]
				if (value && pickerOpts[0]) {
					const index = pickerOpts[0].findIndex(e => e.value == value)
					return [index]
				}
				return [0]
			},
			batchTitle() {
				let {
					newBatchMap,
					batch
				} = this
				return newBatchMap[batch] || ''
			},
			provinceLabel() {
				let {
					provinceMap,
					province_id
				} = this
				return provinceMap[province_id] || ''
			},
			pickerOpts() {
				let res = []
				let {
					popType,
					provinceMap,
					newBatchMap,
					newsdata,
					years,
					batchs
				} = this
				switch (popType) {
					case 'province_id':
						res = (newsdata?.province || []).map(value => ({
							value,
							text: provinceMap[value] || ''
						}))
						break;
					case 'year':
						res = years.map(value => ({
							value,
							text: value
						}))
						break;
					case 'batch':
						res = batchs.map(value => ({
							value,
							text: newBatchMap[value] || ''
						}))
						break;
					default:
						break;
				}
				return [res]
			},
			tableList() {
				const {
					showMore,
					scoreList,
				} = this
				return (!showMore ? scoreList.slice(0, this.maxLen) : scoreList)
			},
		},
		watch: {
			province_id(val) {
				const {
					newsdata,
					province_id
				} = this
				if (newsdata.year && `${val}`) {
					const data = newsdata.year[province_id] || []
					this.year = ''
					this.years = data
					if (data[0])
						this.$nextTick(() => this.year = data[0])
				}
			},
			year(val) {
				const {
					newsdata,
					province_id,
					year
				} = this
				if (newsdata.type && `${year}`) {
					const data = newsdata.type[`${province_id}_${year}`]
					this.batch = ''
					this.batchs = data
					if (data[0])
						this.$nextTick(() => this.batch = data[0])
				}
			},
			batch(val) {
				if (`${val}`) this.getScoreInfo()
			}
		},
		async mounted() {
			let res = await this.$api.dicProScore({
				$id: `${ this.schoolId}.json`
			})
			this.newsdata = res?.newsdata || {}
			this.province_id = (res?.newsdata || {})?.province[0]
		},
		methods: {
			getScoreInfo() {
				const {
					schoolId,
					province_id,
					batch,
					year
				} = this
				this.$api.admissionsProvinceScoreList({
					schoolId,
					provinceId: province_id,
					local_type_id: batch,
					year
				}, {
					loading: ''
				}).then(res => {
					this.scoreList = res || []
					this.scoreLen = res?.length || 0
					this.showMore = this.scoreList.length > this.maxLen ? false : true
				})
			},
			onConfirm({
				value
			}) {
				this.confirmPop(this.popType, value[0]?.value || value[0])
			}
		}
	}
</script>

<style lang="scss" scoped>
	::v-deep .sorter-item {
		background-color: #F8F8F8;
		padding: 20rpx 35rpx 20rpx 25rpx;
		justify-content: space-between;
		border-radius: 10rpx;
		overflow: hidden;
	}

	.score-item {
		border-bottom: 1rpx solid #EBEBEB;
	}
</style>