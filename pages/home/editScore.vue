<template>
	<QuiPage title="完善资料" header-background="#5E7CFE" header-color="#FFF" background="#FFF">
		<view @click="onSave" slot="right">
			保存
		</view>
		<view class="itemInfo">
			<text class="itemLabel">考生地区</text>
			<view class="itemValue " @click="togglePopup('provinceId')">
				<text class="padding-right-xs">{{provinceLabel}}</text>
				<u-icon name="arrow-down" color="#9C9C9C" size="20"></u-icon>
			</view>
		</view>
		<view class="itemInfo">
			<view class="itemLabel">类别</view>
			<u-radio-group v-model="candidateType" placement="row">
				<u-radio class="margin-left" v-for="(item, index) in radioList" :key="item.name" :label="item.label"
					:name="item.name">
				</u-radio>
			</u-radio-group>
		</view>
		<view class="itemInfo">
			<view class="itemLabel">批次</view>
			<u-radio-group v-model="batch" placement="row">
				<u-radio class="margin-left" v-for="(item, index) in batchList" :key="item.name" :label="item.label"
					:name="item.name">
				</u-radio>
			</u-radio-group>
		</view>
		<view class="itemInfo" v-for="(item,index) in xkOpts" :key="index">
			<view class="itemLabel flex flex-direction align-center">
				<text>{{item.label}}</text>
				<text class="text-sm">（{{item.subjects.length}}选{{item.count}}）</text>
			</view>
			<view class="subWrap flex-sub">
				<view @click="onSub(item,index,e,i)"
					:class="['subItem flex justify-center align-center',item.value.includes(e)&&'active', 'item'+item.subjects.length]"
					v-for="(e,i) in item.subjects" :key="i">
					{{e}}
				</view>
			</view>
		</view>

		<view class="itemWrap">
			<view class="itemInfo" v-for="(e,i) in showList" :key="i+e">
				<view class="itemLabel padding-right-xl">
					{{e}}
				</view>
				<u--input class="scoreInput" clearable border='none' :placeholder="`最大${xkMaxScore[e]}分`" type='number'
					v-model="scoreMap[e]" @blur="v=>onNumInput(v,e)"></u--input>
			</view>
		</view>


		<view class="descInfo">
			<text>*部分专业对单科成绩有硬性门槛（例：金融数学要求≥115分，外语类需≥120分）</text>
			<text class="padding-top-xs">*系统推荐结果基于历史数据模型推算，仅供参考；</text>
			<text class="padding-top-xs">*最终志愿决策请结合当年招生政策及个人情况。</text>
		</view>
		<view class="descInfo active">
			<text>我们持续为你护航</text>
			<text class="padding-top-xs">但人生的选择权永远在你手中❤</text>
		</view>
		<view class="padding-tb">
			<u-safe-bottom></u-safe-bottom>
		</view>
		<u-picker :show="popupShow" visibleItemCount="7" ref="uPicker" :defaultIndex="provinceValues" keyName='label'
			:columns="provinceColumns" @confirm="provinceChange" @cancel="closePopup"></u-picker>
	</QuiPage>
</template>

<script>
	import commonMixin from '@/mixins/commonMixin.vue'
	import zPagingMixin from '@/mixins/zPagingMixin.vue'
	export default {
		mixins: [commonMixin, zPagingMixin],
		data() {
			return {
				xkMaxScore: {},
				scoreMap: {},
				publics: [],

				radioList: [{
						label: '普通类',
						name: '普通类',
					},
					// {
					// 	label: '艺术类',
					// 	name: '艺术类',
					// },
				],
				candidateType: '普通类',
				batch: '本科批',
				batchList: [{
					label: '本科批',
					name: '本科批',
				}, {
					label: '专科批',
					name: '专科批',
				}],
				xkOpts: [],
			}
		},
		watch: {
			provinceId: {
				immediate: true,
				handler() {
					this.onPrivince()
				}
			},
			xkInfo: {
				deep: true,
				handler(xkInfo = {}) {
					try {
						const {
							provinceId,
							rank,
							score,
							candidateType,
							batch,
						} = xkInfo?.scoreInfo || {}
						if (provinceId)
							this.onPrivince(provinceId, true)
						setTimeout(() => {
							if (candidateType) this.candidateType = candidateType
							if (batch) this.batch = batch
						}, 10)
					} catch (e) {
						//TODO handle the exception
					}
				}
			}
		},
		computed: {
			showList() {
				let {
					publics,
					xkOpts
				} = this;
				xkOpts.forEach(item => {
					publics = publics.concat(item.value)
				})
				return publics
			}
		},
		onShow() {
			setTimeout(() => {
				this.getXkInfo(false)
			}, 100)
		},
		methods: {
			onSub(item, index, e, i) {
				let {
					value = [], count = 1, subjects = []
				} = item;
				if (value.includes(e)) value = value.filter(v => v != e)
				else value.push(e)
				if (value.length > count) value.shift();
				value = value.sort((a, b) => subjects.indexOf(a) - subjects.indexOf(b))
				this.xkOpts[index].value = value
			},
			onNumInput(val, e) {
				const {
					xkMaxScore
				} = this
				const max = xkMaxScore[e];
				val = `${val}`.trim();
				if (val) val = parseInt(val)
				if (isNaN(val) || val == '') return;
				if (val >= max) val = max;
				const scoreMap = JSON.parse(JSON.stringify(this.scoreMap))
				scoreMap[e] = val
				console.log(scoreMap)
				this.scoreMap = scoreMap
			},
			onPrivince(provinceId = this.provinceId, immdiate = false) {
				if (this.fetching) return;
				this.fetching = true;
				if (immdiate) this.provinceId = provinceId;
				this.$api.xkConfig({
					provinceId,
				}, {
					loading: ''
				}).then(res => {
					const publics = res?.publics || [
						"语文",
						"数学",
						"英语"
					]
					this.publics = publics

					this.xkMaxScore = res?.scores || {
						"语文": 150,
						"数学": 150,
						"英语": 150,
						"物理": 100,
						"历史": 100,
						"化学": 100,
						"生物": 100,
						"地理": 100,
						"政治": 100
					}
					const {
						score = {},
							fkm = [],
							skm = [],
					} = this.xkInfo?.scoreInfo || {}

					const scoreMap = this.scoreMap
					publics.forEach(e => {
						scoreMap[e] = 0
					})

					this.xkOpts = (res?.options || []).map(e => {
						e.value = []
						e.subjects.forEach(k => {
							scoreMap[k] = '';
						})
						try {
							const arr = [].concat(fkm, skm)
							if (arr && immdiate) {
								e.value = arr.filter(v => e.subjects.includes(v))
							}
						} catch (error) {}
						return e;
					})

					if (score) {
						for (var key in scoreMap) {
							if (scoreMap.hasOwnProperty(key)) {
								scoreMap[key] = score[key] || ''
							}
						}

					}
					this.scoreMap = scoreMap

				}).finally(() => {
					this.fetching = false;
				})
			},
			onSave() {
				setTimeout(() => {
					this.$nextTick(() => {
						this.onSaveFn()
					})
				}, 10)
			},
			onSaveFn() {
				let {
					batch,
					scoreMap,
					xkOpts,
					candidateType,
					provinceId,
					showList,
					fkm = [],
					skm = []
				} = this;
				const score = {}
				xkOpts.forEach((item, index) => {
					if (index == 0) {
						fkm = item.value;
					} else if (index == 1) {
						skm = item.value;
					}
				})

				for (var i = 0; i < showList.length; i++) {
					var e = showList[i];
					const v = parseInt(scoreMap[e])
					if (v >= 0 && v <= this.xkMaxScore[e])
						score[e] = v
					else {
						return uni.toast(`请填写${e}分数`)
					}
				}

				const params = {
					score,
					fkm,
					batch,
					skm,
					provinceId,
					candidateType
				}
				this.$api.xkSetXk(params).then(res => {
					uni.toast('保存成功')
					setTimeout(() => {
						this.$back()
					}, 800)
				})
			}
		},
	}
</script>

<style lang="scss">
	::v-deep .uni-input-wrapper {
		text-align: right;

		input::placeholder {
			text-align: right !important;
		}
	}

	.itemInfo {
		flex: 1;
		min-height: 110rpx;
		margin: 0 28rpx;
		padding: 10rpx 0;
		border-bottom: 2rpx solid #EDEDED;
		display: flex;
		justify-content: space-between;
		align-items: center;

		.u-radio-group {
			justify-content: flex-end;

			::v-deep .u-radio__text {
				span {
					font-weight: 400;
					font-size: 31rpx;
					color: #343432;
					line-height: 36rpx;
				}
			}
		}

		.itemLabel {
			font-weight: 600;
			font-size: 31rpx;
			color: #343432;
			line-height: 36rpx;
		}

		.itemValue {
			font-weight: 400;
			font-size: 31rpx;
			color: #343432;
			line-height: 36rpx;
			display: flex;
			align-items: center
		}
	}

	.subWrap {
		display: flex;
		justify-content: flex-end;
		align-items: center;
		flex-wrap: wrap;
		// display: grid;
		// grid-template-columns: repeat(4, 1fr);
		// grid-gap: 15rpx;
	}

	.itemWrap {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		grid-gap: 0 45rpx;
		padding: 0 28rpx;

		.itemInfo {
			margin: 0;
			padding: 0;
		}

		&>*:nth-last-child(1):nth-child(odd) {
			grid-column: span 2;
			/* 如果最后一行只有一个元素，它占满两列 */
			padding-right: 370rpx;
		}

	}

	.subItem {
		width: 125rpx;
		height: 69rpx;
		box-sizing: border-box;
		border-radius: 15rpx;
		font-weight: 600;
		font-size: 27rpx;
		color: #646464;
		background: #F5F5F5;
		margin: 8rpx 0 8rpx 22rpx;

		&.item1,
		&.item2,
		&.item3,
		&.item4,
		&.item7 {
			width: 120rpx;
		}


		&.active {
			color: #4B75FF;
			background: rgba(75, 117, 255, 0.1);
			border: 2rpx solid #4B75FF;
		}
	}

	.descInfo {
		font-weight: 400;
		font-size: 23rpx;
		color: #646464;
		line-height: 27rpx;
		display: flex;
		flex-direction: column;
		align-items: center;
		margin: 25rpx 28rpx;
		padding: 22rpx;
		text-align: center;

		text {
			width: 520rpx;
		}

		&.active {
			background: #F5F5F5;
			border-radius: 31rpx;
			font-weight: 600;
			font-size: 23rpx;
			color: #4B75FF;
			line-height: 27rpx;
		}
	}

	::v-deep .uni-input-input {
		text-align: right !important;
	}
</style>