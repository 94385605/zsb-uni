<template>
	<QuiPage title='' :scrollY="userInfo.isVip" headerColor="#fff" background="#f6f6f6"
		header-background="rgba(0,0,0,0)" backgroundImage="bgpic_head@2x.png">
		<view slot="header">
			<view class="padding-tb-lg">
				<u-status-bar></u-status-bar>
			</view>
			<view class="radius bg-white margin padding padding-tb-lg relative">
				<view class="scoreTitle">
					<view class="">
						{{scoreTitle[0]}}
					</view>
					<view class="flex align-center" @click="$navTo('editScore')">
						<text>{{scoreTitle[1]}}</text>
						<QuiImg src="arrow_right_purple@2x.png" width="38rpx" height="38rpx"></QuiImg>
					</view>
				</view>
				<view class="absolute" style="right: 8rpx;top: -76rpx;z-index: 9;">
					<QuiImg src="student@2x.png" width="204rpx" height="236rpx"></QuiImg>
				</view>
				<template v-if="!conditionItems.length">
					<view class="addBtn margin-top" @click="togglePopup()">
						添加目标院校信息
					</view>
					<view class="tipTxt margin-top">
						添加后算法精准度↑30%
					</view>
				</template>
				<template v-else>
					<view class="flex justify-between align-center margin-top">
						<view class="tipTitle">
							目标院校信息
						</view>
						<view class="tipTxt">
							添加后算法精准度↑30%
						</view>
					</view>
					<view class="flex flex-wrap align-start margin-top-sm">
						<template v-for="(item,index) in conditionItems">
							<view class="matchItem flex justify-center align-center margin-right-sm margin-top-sm">
								<text class="padding-right-sm">{{item.content}}</text>
								<u-icon @click='onDeleteItem(item,index)' name="close" size="18"
									color="rgba(75,117,255,0.5)"></u-icon>
							</view>
						</template>
						<view v-if="conditionItems.length<4" @click="onAddCondition"
							class="matchItem flex justify-center align-center margin-right-sm margin-top-sm "
							style="padding: 12rpx;">
							<u-icon name="plus" size="18" color="rgba(75,117,255,0.5)"></u-icon>
						</view>
					</view>
				</template>
			</view>
			<view class="padding-top padding-left-sm fixed" style="left: 0;top: 0;z-index: 99;">
				<u-status-bar></u-status-bar>
				<u-icon name="arrow-left" @click="$back()" size="24" color="#fff"></u-icon>
			</view>
		</view>
		<!-- 匹配结果 -->
		<template v-if="progress>=100&&aiResult.length">
			<matchSchool v-for="(item,index) in aiResult" :key="item.school_id" :school="item" />
			<view v-if="aiResult.length<pageCount" class="flex justify-center align-center text-grey padding-bottom"
				@click="onAiIng(true)">
				<u-loading-icon v-if="fetching" size='20'></u-loading-icon>
				<text v-else class="padding-right-xs">加载更多</text>
			</view>
			<view class="padding-top-xs padding-xl text-sm" style="color: #646464;">
				<view>1.录取概率是基于往年录取分数线和考生总分{{myScore}}分的估算值，仅供参考。</view>
				<view class="padding-top-xs">2.建议考生结合自身兴趣、专业倾向以及学校的综合实力进行选择，并关注当年的招生政策和录取动态。</view>
			</view>
			<view class="padding-tb-xl"></view>
			<u-safe-bottom></u-safe-bottom>
		</template>
		</view>
		<!-- 匹配中 -->
		<view v-if="fetching" class="flex flex-direction justify-center align-center margin-top-xl padding-top-xl">
			<QuiImg src="loading.png" width="255rpx" height="255rpx"></QuiImg>
			<view class="padding-top-sm">
				{{fetchingTxt[txtIndex]}}
			</view>
		</view>
		<!-- 非会员 -->
		<view v-if="progress>=100&&aiResult.length&&!userInfo.isVip"
			class="notVip flex flex-direction justify-end align-center">
			<view class="vipBox"></view>
			<view class="bg-white padding-bottom-lg flex flex-direction justify-end align-center">
				<QuiImg @click="$tab('vipPage')" class="bg-white margin-bottom-lg" src="school_vip@2x.png"
					width="635rpx" height="355rpx">
				</QuiImg>
				<u-safe-bottom></u-safe-bottom>
			</view>
		</view>
		<!-- 匹配按钮 -->
		<view v-else-if="progress>=100&&!aiResult.length"
			class="flex flex-direction align-center margin-top-xl padding-top-xl">
			<QuiImg src="match_default@2x.png" width="167rpx" height="167rpx"></QuiImg>
			<view class="padding-top padding-bottom-lg">
				暂无匹配结果
			</view>
			<view class="aiBtn restart" @click="onStartAi">
				点击重试
			</view>
		</view>
		<view v-else-if="progress>=100"
			class="fixed text-blue bg-white text-lg padding-bottom-lg padding-top flex flex-direction justify-center align-center"
			style="bottom: 0;left: 0;right: 0;z-index: 90" @click="onStartAi">
			<view>
				重新匹配志愿规划
			</view>
			<u-safe-bottom></u-safe-bottom>
		</view>
		<view v-else class="absolute padding-bottom-lg padding-top flex flex-direction justify-center align-center"
			style="bottom: 0;left: 0;right: 0;">
			<view class="aiBtn loading" @click="onStop" v-if="fetching">
				停止匹配
			</view>
			<view class="aiBtn" @click="onStartAi" v-else>
				开始匹配志愿规划
			</view>
			<u-safe-bottom></u-safe-bottom>
		</view>

		<!-- 左侧弹窗 -->
		<u-popup :show="popupShow" mode='left' @close="closePopup">
			<view class="flex flex-direction justify-between padding-tb-xl padding-lr"
				style="width: 550rpx;height: 100vh;">
				<u-status-bar></u-status-bar>
				<view class="pop-title padding-bottom-sm">
					选择目标院校信息
				</view>
				<view class="flex-sub overflow-hidden">
					<scroll-view class="h-full relative" :scroll-y="true">
						<view v-for="(item,index) in filterItems" :key="index">
							<view class="itemTitle">
								{{item.label}}
							</view>
							<view class="itemWrap">
								<view v-for="(e,i) in item.items" :key="i+e.value"
									:class="['item',item.value.includes(e.label)&&'active']" @click="onItem(index,e)">
									{{e.label}}
								</view>
							</view>
						</view>
					</scroll-view>
				</view>
				<view class="flex justify-between align-center padding-top-lg">
					<view class="btn" @click="onReset">
						重置
					</view>
					<view class="btn confirm" @click="onConfirm">
						确定
					</view>
				</view>
				<u-safe-bottom></u-safe-bottom>
			</view>
		</u-popup>
	</QuiPage>
</template>

<script>
	import commonMixin from '@/mixins/commonMixin.vue'
	import zPagingMixin from '@/mixins/zPagingMixin.vue'
	import matchSchool from './components/matchSchool.vue'

	import {
		SCORE_CONDITION
	} from '@/utils/define.js'

	export default {
		mixins: [commonMixin, zPagingMixin],
		components: {
			matchSchool,
		},
		data() {
			return {
				pageCount: 0,
				pageSize: 10,
				pageNumber: 1,
				aiResult: [],
				txtIndex: 0,
				condition: [],
				filterItems: SCORE_CONDITION,
				questionId: '',
				progress: 0,
				timer: null,
				tip: '志愿规划生成中，您的填报条件已锁定，规划完成前暂不支持修改哦',
				time: 10 // 轮训间隔
			}
		},
		watch: {
			condition: {
				deep: true,
				handler(v) {
					uni.setStorageSync('condition', v)
				}
			},
			provinceColumns: {
				deep: true,
				handler(v) {
					this.filterItems[0].items = v[0]
				}
			},
			popupShow(val) {
				if (val) {
					const {
						filterItems,
						condition
					} = this
					this.filterItems = filterItems.map((e, i) => {
						if (condition[i]?.value)
							e.value = condition[i].value;
						return e
					})
				}
			}
		},
		computed: {
			conditionKey() {
				let conditionKey = ''
				this.condition.forEach(e => {
					if (e.value?.length) {
						conditionKey += e.value.join('、')
					}
				})
				return conditionKey;
			},
			myScore() {
				const {
					xkInfo,
					provinceMap,
				} = this;
				const {
					totalScore,
				} = xkInfo?.scoreInfo || {}
				return totalScore
			},
			fetchingTxt() {
				const {
					xkInfo,
					provinceMap,
				} = this;
				const {
					provinceId,
				} = xkInfo?.scoreInfo || {}
				return [
					'🚀 正在扫描全国高校2025招生简章...',
					'筛选适配专业中...',
					`检测到「${provinceMap[provinceId]}考生」，策略调优中...`,
					'正在优化志愿梯度：冲5稳3保2策略生成中...'
				]
			},
			conditionItems() {
				const max = 3;
				return this.condition.filter(e => e.value.length).map(e => {
					if (e.value.length > max) e.content = e.value.slice(0, max).concat([`+${e.value.length-max}`])
						.join(',')
					else e.content = e.value.join(',')
					return e
				})
			},
			scoreTitle() {
				const arr = []
				const {
					xkInfo,
					provinceMap,
				} = this;
				const {
					provinceId,
					batch,
					rank,
					candidateType,
					fkm,
					skm,
				} = xkInfo?.scoreInfo || {}

				if (provinceId)
					arr.push(provinceMap[provinceId] + '考生')
				if (fkm?.length) {
					let res = ''
					res += fkm.join('')
					if (skm?.length) res += skm.join('')
					arr.push(res)
				}
				if (candidateType) arr.push(candidateType)
				const list = []
				if (batch) list.push(batch)
				if (rank) list.push(`第${rank}名`)
				if (arr.length)
					return [arr.join(' | '), list.join(' | ')]
				return [' ', ' ']
			}
		},
		onShow() {
			try {
				const condition = uni.getStorageSync('condition')
				if (Array.isArray(condition))
					this.condition = condition
				const localKey = uni.getStorageSync('conditionKey')
				// if (this.conditionKey == localKey) {
				// 	const aiResult = uni.getStorageSync('aiResult') || []
				// 	if (Array.isArray(aiResult)) {
				// 		this.progress = 100;
				// 		this.aiResult = aiResult
				// 	}
				// }
			} catch (error) {
				console.log(error)
				//TODO handle the exception
			}
			setTimeout(this.getXkInfo, 200)
			this.getUserInfo()
		},
		beforeDestroy() {
			clearInterval(this.timer)
			this.timer = null
		},
		methods: {
			onStop() {
				clearInterval(this.timer)
				this.timer = null
				this.fetching = false
			},
			onStartAi() {
				if (!this.isLogin) return this.$navTo('login');
				// if (!this.conditionItems.length) return this.togglePopup()
				this.fetching = true
				this.aiResult = [];
				this.progress = 0;
				this.pageCount = 0;
				this.pageNumber = 1;
				this.onAiIng()
				// this.timer = setInterval(() => {
				// 	this.onAiIng()
				// }, this.time * 1000, )
			},
			onAiIng(showLoading = '') {
				const {
					questionId,
					fetchingTxt,
					pageNumber,
					pageSize,
					fetching
				} = this
				if (showLoading && fetching) return;
				this.fetching = true;
				const condition = {};
				this.condition.forEach(e => {
					if (e.value?.length) {
						condition[e.label] = e.value.join('、')
					}
				})
				this.$api.aiAiPrediction({
					condition,
					pageNumber,
					pageSize,
					questionId
				}, {
					loading: ''
				}).then(res => {
					const {
						content = [],
							count,
							questionId,
							progress
					} = res

					this.pageNumber = this.pageNumber + 1;
					this.pageCount = count;
					this.questionId = questionId
					this.progress = progress
					if (progress == 100 || content?.length) {
						this.progress = 100
						this.fetching = false
						clearInterval(this.timer)
						this.timer = null
						this.aiResult = [...this.aiResult, ...content]
					} else this.aiResult = []
					uni.setStorageSync('conditionKey', this.conditionKey)
					// if (this.aiResult.length)
					// 	uni.setStorageSync('aiResult', this.aiResult)
					let i = this.txtIndex + 1;
					if (i < 0) i = 0;
					if (i >= fetchingTxt.length - 1) i = fetchingTxt.length - 1
					this.txtIndex = i
				}).finally(() => {
					this.fetching = false
				})
			},
			onAddCondition() {
				let {
					condition,
					fetching,
					tip
				} = this;
				if (fetching) return uni.toast(tip)
				this.togglePopup()
			},
			onDeleteItem(item) {
				console.log(item)
				let {
					condition,
					fetching,
					tip
				} = this;
				if (fetching) return uni.toast(tip)
				condition = condition.map(e => {
					if (e.label == item.label)
						e.value = []
					return e
				})
				this.condition = JSON.parse(JSON.stringify(condition))
			},
			onReset() {
				this.filterItems = this.filterItems.map(e => {
					e.value = []
					return e
				})
			},
			onItem(index, {
				label
			}) {
				let {
					value: list
				} = this.filterItems[index]
				if (list.includes((label)))
					list = list.filter((e => e != label))
				else list = [].concat(list, label)
				this.filterItems[index].value = list
			},
			onConfirm() {
				this.condition = this.filterItems.map(({
					label,
					value
				}) => ({
					label,
					value
				}));
				this.closePopup();
			}
		},
	}
</script>

<style lang="scss">
	.scoreTitle {
		font-weight: 600;
		font-size: 33rpx;
		color: #343432;
		line-height: 1.5em;
		padding-bottom: 22rpx;
		border-bottom: 2rpx solid #EDEDED;
		padding-right: 160rpx;
	}

	.addBtn {
		height: 86rpx;
		background: rgba(75, 117, 255, 0.1);
		border-radius: 15rpx;
		font-weight: 600;
		font-size: 31rpx;
		color: #4B75FF;
		line-height: 36rpx;
		display: flex;
		justify-content: center;
		align-items: center;
	}

	.tipTitle {
		font-weight: 600;
		font-size: 27rpx;
		color: #343432;
		line-height: 31rpx;
	}

	.vipBox {
		width: 695rpx;
		height: 229rpx;
		background: linear-gradient(180deg, rgba(255, 255, 255, 0) 0%, #FFFFFF 100%);
		border-radius: 0rpx 0rpx 0rpx 0rpx;
	}

	.tipTxt {
		font-weight: 400;
		font-size: 23rpx;
		color: #FF8400;
		line-height: 27rpx;
		text-align: center;
	}

	.matchItem {
		background: rgba(75, 117, 255, 0.1);
		border-radius: 15rpx;
		font-weight: 600;
		font-size: 27rpx;
		color: #4B75FF;
		line-height: 31rpx;
		padding: 12rpx 18rpx;
	}

	.pop-title {
		font-weight: 600;
		font-size: 34rpx;
		color: #343432;
		line-height: 20rpx;
	}

	.btn {
		width: 230rpx;
		height: 76rpx;
		background: rgba(75, 117, 255, 0.1);
		border-radius: 15rpx;
		display: flex;
		justify-content: center;
		align-items: center;
		font-weight: 600;
		font-size: 27rpx;
		color: #4B75FF;
		line-height: 31rpx;

		&.confirm {
			background: #4B75FF;
			color: #FFFFFF;
		}
	}

	.itemWrap {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		grid-gap: 15rpx;

		.item {
			background: #F5F5F5;
			border-radius: 15rpx;
			display: flex;
			justify-content: center;
			align-items: center;
			padding: 20rpx;
			font-weight: 600;
			font-size: 27rpx;
			color: #646464;
			line-height: 31rpx;
			box-sizing: border-box;
			border: 2rpx solid #F5F5F5;

			&.active {
				background: rgba(75, 117, 255, 0.1);
				border-radius: 15rpx 15rpx 15rpx 15rpx;
				border: 2rpx solid #4B75FF;
				color: #4B75FF;
			}
		}
	}

	.itemTitle {
		font-weight: 600;
		font-size: 27rpx;
		color: #343432;
		line-height: 31rpx;
		padding: 40rpx 0 25rpx;
	}

	.aiBtn {
		width: 382rpx;
		height: 107rpx;
		background: #4B75FF;
		border-radius: 23rpx 23rpx 23rpx 23rpx;
		font-weight: 600;
		font-size: 31rpx;
		color: #FFFFFF;
		line-height: 36rpx;
		display: flex;
		justify-content: center;
		align-items: center;

		&.restart {
			width: 229rpx;
			height: 76rpx;
			border-radius: 15rpx 15rpx 15rpx 15rpx;
			font-size: 27rpx;
		}

		&.loading {
			background: #EEEEEE;
			color: #4B75FF;
		}
	}

	.notVip {
		position: fixed;
		left: 0;
		bottom: 0;
		right: 0;
		z-index: 96;
	}

	::v-deep .header-wrapper {
		z-index: 9 !important;
	}
</style>