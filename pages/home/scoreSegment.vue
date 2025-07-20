<template>
	<QuiPage headerBackground="#fff" title="一分一段">
		<template #topper>
			<view class="w-full bg-white padding flex justify-around relative zindex-popup" :id="filterId">
				<QuiSorter @click="togglePopup('provinceId')" :title="provinceMap[provinceId]" />
				<QuiSorter @click="togglePopup('year')" :title="year" />
				<QuiSorter @click="togglePopup('menu')" :title="menuTitle" />
			</view>
			<view class="padding-lr-sm padding-top-sm">
				<view class="table-cell header">
					<view class="cell-item">
						得分
					</view>
					<view class="cell-item">
						总数
					</view>
					<view class="cell-item">
						排名
					</view>
				</view>
			</view>
		</template>
		<view class="padding-lr-sm padding-bottom-sm" style="background-color: rgba(246, 246, 246, 1);">
			<view class="table-cell" v-for="(item,index) in resultList" :key="index">
				<view class="cell-item">
					{{item.score}}
				</view>
				<view class="cell-item">
					{{item.total}}
				</view>
				<view class="cell-item">
					{{item.rank}}
				</view>
			</view>
		</view>
		<u-popup :show="popupShow" mode="top" @close="closePopup" :overlayStyle="popupStyle" :customStyle="popupStyle"
			:safeAreaInsetBottom="false">
			<QuiSelector v-if="popType==='provinceId'" v-model="provinceId" ref="provinceId"
				@confirm="e=>confirmPop('provinceId',e)" :showReset="false" :options='provinceAllOpts' :multi="false"
				:columns='4' />
			<QuiSelector v-if="popType==='year'" v-model="year" ref="year" @confirm="e=>confirmPop('year',e)"
				:options='yearOpts' :multi="false" :columns='4' :showReset="false" />
			<QuiSelector v-if="popType==='menu'" v-model="menu" ref="menu" @confirm="e=>confirmPop('menu',e)"
				:options='menuOpts' :multi="false" :columns='4' :showReset="false" />

		</u-popup>
	</QuiPage>
</template>

<script>
	import commonMixin from '@/mixins/commonMixin.vue'
	import zPagingMixin from '@/mixins/zPagingMixin.vue'
	export default {
		mixins: [commonMixin, zPagingMixin],
		data() {
			return {
				provinceId: '',
				year: '',
				menu: '',
				conditionData: {},
				resultList: [],
			}
		},
		computed: {
			provinceOpts() {
				const {
					conditionData,
					provinceMap
				} = this
				const keys = Object.keys(conditionData)
				return keys.map(value => ({
					label: provinceMap[value],
					value
				}))
			},
			yearOpts() {
				const {
					conditionData,
					provinceId,
				} = this
				return Object.keys(conditionData[provinceId]).map(label => ({
					label,
					value: label
				}))
			},
			menuTitle() {
				const {
					menuOpts,
					menu
				} = this
				const item = menuOpts.find(e => e.value === menu) || {}
				return item?.label || ''
			},
			menuOpts() {
				const {
					conditionData,
					provinceId,
					year
				} = this
				if (!provinceId || !year) return []
				const provinceData = conditionData[provinceId]
				const {
					level,
					...rest
				} = provinceData[year]
				const {
					kemu,
					...restData
				} = level
				let isAll = false
				let res = Object.values(rest).map(e => {
					e.label = e.name;
					e.value = `${e.id}`;
					if (!isAll && e.label == '综合' && e.value == 3) isAll = e
					const item = Object.values(restData).find(e => e.name == '不分层次' && e.id == 3) || restData[0] ||
						kemu[0] || {}
					return {
						type: '科目',
						levelId: e.id,
						kemuId: item.id || '',
						...e
					}
				})
				if (isAll) {
					res = Object.values(restData).map(e => {
						e.label = e.name;
						e.value = `${e.id}`;
						return {
							type: '综合',
							levelId: isAll?.id || '',
							kemuId: e.value,
							...e
						}
					})
				}
				return res
			}
		},
		watch: {
			provinceId(val) {
				const {
					conditionData,
					provinceId,
				} = this
				if (val) {
					this.year = ''
					this.$nextTick(() => {
						this.year = Object.keys(conditionData[provinceId]).slice(-1)[0]
					})
				}
			},
			year(val) {
				if (val) {
					this.menu = ''
					this.$nextTick(() => {
						this.menu = this.menuOpts[0]?.value || ''
					})
				}
			},
			menu(val) {
				if (val) {
					this.getResult()
				}
			}
		},
		async mounted() {
			await this.getData()
		},
		methods: {
			async getData() {
				try {
					this.$api.dicScoreSection().then(res => {
						this.conditionData = res.data
						this.provinceId = this.provinceOpts[0].value
					})

				} catch (e) {
					console.error(e)
					//TODO handle the exception
				}
			},
			getResult() {
				const {
					provinceId,
					year,
					menu,
					menuOpts
				} = this
				const menuItem = menuOpts.find(e => e.value == menu) || {}

				console.log(menuOpts, menuItem)
				this.$api.scoreSection({
					$year: year,
					$provinceId: provinceId,
					$root: menuItem.levelId,
					$type: menuItem.kemuId,
				}).then(res => {
					this.resultList = res.list
				})

				// this.$scoreSegment.result({
				// 	provinceId,
				// 	year,
				// 	levelId: menuItem.levelId,
				// 	kemuId: menuItem.kemuId,
				// }).then(res => {
				// 	this.resultList = res.list
				// })
			}
		}
	}
</script>

<style lang="scss" scoped>
	.header {
		background: #E7F0F7;
		border-radius: 0rpx 0rpx 0rpx 0rpx;

		.cell-item {
			background: none;
			font-weight: 400;
			font-size: 25rpx;
			color: #666666;
			line-height: 31rpx;
			font-style: normal;
			text-transform: none;
		}

		&>view {
			border-top: none;
		}
	}

	.cell-item {
		background: #fff;
		border: none;
		border-bottom: 2rpx solid #E8E8E8;

		&:last-of-type {
			border-right: none;
		}
	}
</style>