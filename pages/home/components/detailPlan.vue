<template>
	<view class="bg-white">
		<view class="flex padding-top padding-lr-xs">
			<QuiSorter class="margin-left-xs" @click="togglePopup('local_province_id')" :title="provinceLabel" />
			<QuiSorter class="margin-left-xs" @click="togglePopup('year')" :title="`${year}`" />
			<QuiSorter class="margin-left-xs" @click="togglePopup('type')" :title="typeTitle" />
			<QuiSorter class="margin-left-xs" @click="togglePopup('local_batch_id')" :title="batchTitle" />
		</view>
		<view class="padding">
			<view class="table-cell header padding-0 table-border-0">
				<view class="cell-item" style="text-align: left;flex:2">
					专业名
				</view>
				<view class="cell-item">
					选科
				</view>
				<view class="cell-item">
					学制/学费
				</view>
				<view class="cell-item">
					招生人数
				</view>
			</view>
			<view v-for="(item,index) in tableList" :key="index" class="score-item">
				<view class="table-cell table-border-0">
					<view class="cell-item" style="text-align: left;flex:2">
						{{item.spname}}
					</view>
					<view class="cell-item">
						{{item.sg_info}}
					</view>
					<view class="cell-item">
						{{item.length}}/{{item.tuition}}
					</view>
					<view class="cell-item">
						{{item.num}}
					</view>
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
			showToggle: {
				type: Boolean,
				default: true
			},
			schoolId: {
				type: String,
				default: ''
			},
			provinceMap: {
				type: Object,
				default: () => ({})
			},
			batchMap: {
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
				type: '',
				types: [],
				local_batch_id: '',
				batchs: [],
				year: '',
				local_province_id: '',
			}
		},
		computed: {
			tableList() {
				const {
					showMore,
					scoreList,
					showToggle
				} = this
				if (!showToggle) return scoreList
				return (!showMore ? scoreList.slice(0, this.maxLen) : scoreList)
			},
			typeTitle() {
				let {
					batchMap,
					type
				} = this
				return batchMap[type] || ''
			},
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
					batchMap,
					local_batch_id
				} = this
				return batchMap[local_batch_id] || ''
			},
			provinceLabel() {
				let {
					provinceMap,
					local_province_id
				} = this
				return provinceMap[local_province_id] || ''
			},
			pickerOpts() {
				let res = []
				let {
					popType,
					provinceMap,
					batchMap,
					newsdata,
					types,
					years,
					batchs
				} = this
				switch (popType) {
					case 'local_province_id':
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
					case 'type':
						res = types.map(value => ({
							value,
							text: batchMap[value] || ''
						}))
						break;
					case 'local_batch_id':
						res = batchs.map(value => ({
							value,
							text: batchMap[value] || ''
						}))
						break;
					default:
						break;
				}
				return [res]
			}
		},
		watch: {
			local_province_id(val) {
				const {
					newsdata,
					local_province_id
				} = this
				if (newsdata.year && `${local_province_id}`) {
					const data = newsdata.year[local_province_id] || []
					this.year = ''
					this.years = data
					if (data[0])
						this.$nextTick(() => this.year = data[0])
				}
			},
			year(val) {
				const {
					newsdata,
					local_province_id,
					year
				} = this
				if (newsdata.type && `${local_province_id}_${year}`) {
					const data = newsdata.type[`${local_province_id}_${year}`] || []
					this.type = ''
					this.types = data
					if (data[0])
						this.$nextTick(() => this.type = data[0])
				}
			},
			type(val) {
				const {
					newsdata,
					local_province_id,
					year,
					type
				} = this
				if (newsdata.type && `${local_province_id}_${year}_${type}`) {
					const data = newsdata.batch[`${local_province_id}_${year}_${type}`] || [];
					this.local_batch_id = '';
					this.batchs = data;
					if (data[0])
						this.$nextTick(() => this.local_batch_id = data[0]);
				}
			},
			local_batch_id(val) {
				if (`${val}`)
					this.getScoreInfo()
			}
		},
		async mounted() {
			const res = await this.$api.schoolDic({
				$id: `${ this.schoolId}.json`
			})
			this.newsdata = res?.newsdata || {}
			this.local_province_id = (res?.newsdata || {})?.province[0]
		},
		methods: {
			getScoreInfo() {
				const {
					schoolId,
					local_province_id,
					local_batch_id,
					year,
					type
				} = this
				this.$api.admissionsAdmissionList({
					schoolId,
					local_type_id: type,
					provinceId: local_province_id,
					local_batch_id,
					year
				}, {
					loading: ''
				}).then(res => {
					this.scoreList = res?.rows || []
					this.scoreLen = res?.count || 0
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