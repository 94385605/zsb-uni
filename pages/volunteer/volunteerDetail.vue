<template>
	<QuiPage :title="volunteerName||'志愿详情'" background="linear-gradient(180deg, #0069FF 0%, #00BBFF 20%, #f5f5f5 40%)"
		header-background="rgba(0,0,0,0)" header-color="#fff">
		<template #headerSuf>
			<view class="padding-lr padding-bottom-sm">
				{{xkInfoLabel}}
			</view>
		</template>
		<view class="margin-lr bg-white radius-xs margin-bottom" v-for="(e,index) in schoolList"
			:key="e.schoolInfo.volunteerListId+'_'+index">
			<view class="flex padding-bottom-sm padding text-black">
				<view class="flex-sub">
					<view class="text-bold flex align-center" style="font-size: 32rpx;color: #006BFF;">
						<QuiImg src="ui-shool.png" width="31rpx" height="30rpx"></QuiImg>
						<text style="margin-left: 10rpx;">{{e.schoolInfo.name}}</text>
					</view>
					<view class="text-sm text-gray padding-top-xs">
						{{e.schoolInfo.level_name}}
						{{e.schoolInfo.nature_name}}
						{{(e.schoolInfo.f985=='1'||e.schoolInfo.f211=='1')?'·':''}}
						{{e.schoolInfo.f985=='1'?'985':''}}
						{{e.schoolInfo.f211=='1'?'211':''}}
					</view>
				</view>
				<view
					:class="['flex flex-direction align-center padding-xs radius-xs',onSchoolRate(e.schoolInfo.rate).color]">
					<text>{{e.schoolInfo.rate}}%</text>
					<text>{{onSchoolRate(e.schoolInfo.rate).label}}</text>
				</view>
			</view>
			<view class="flex flex-direction padding-tb-xs margin-lr radius-xs" v-for="(m,i) in e.sps"
				:key="m.admissionId+'_'+i">
				<view class="flex">
					<view class="major_num margin-right-xs" style="margin-top: 7rpx;">
						{{i+1}}
					</view>
					<view class="text-lg text-black text-bold flex-sub">
						{{m.spname}}
					</view>
				</view>
				<view class="text-grey text-sm padding-left-xl padding-tb-sm">
					代码{{m.sg_name}} {{m.year}}计划 {{m.num}}人
					{{m.tuition?'¥'+m.tuition:''}}
				</view>
			</view>
			<view class="u-border-top padding-tb flex align-center justify-end">
				<view @click="handleItem('up',e,index)" class="flex align-center padding-tb-xs padding-lr"
					style="color: #333333;">
					<view class=" cuIcon-top"></view>
					<text class="padding-left-xs">上移</text>
				</view>
				<view @click="handleItem('down',e,index)" class="flex align-center padding-tb-xs padding-lr"
					style="color: #333333;">
					<view class=" cuIcon-down"></view>
					<text class="padding-left-xs">下移</text>
				</view>
				<view class="u-border-right" style="height: 32rpx;width: 1rpx"></view>
				<view @click="handleItem('delete',e,index)" class="flex align-center padding-tb-xs padding-lr"
					style="color: #FF3131;">
					<view class="cuIcon-delete"></view>
					<text class="padding-left-xs">删除</text>
				</view>
			</view>
		</view>
		<u-modal v-bind="modal" v-on="modal.on"></u-modal>
	</QuiPage>
</template>

<script>
	import commonMixinVue from '../../mixins/commonMixin.vue'
	export default {
		mixins: [commonMixinVue],
		data() {
			return {
				volunteerId: '',
				volunteerName: '',
				xkInfoLabel: '',
				schoolList: []
			}
		},
		onLoad(opts) {
			this.onLoaded(opts)
		},
		methods: {
			handleItem(type, e, i) {
				const {
					volunteerListId
				} = e
				const schoolList = JSON.parse(JSON.stringify(this.schoolList))
				if (type == 'delete') {
					return this.showModal({
						content: '确认删除？',
						confirm: () => {
							this.$api.volunteerVolunteerListDelete({
								volunteerListId,
							}).then(res => {
								this.schoolList = this.schoolList.filter(e => e.volunteerListId !=
									volunteerListId)
								this.hideModal()
							})
						}
					})
				} else if (type === 'up') {
					if (i <= 0) return;
					[schoolList[i], schoolList[i - 1]] = [schoolList[i - 1], schoolList[i]]
					const index = schoolList[i].index
					schoolList[i].index = schoolList[i - 1].index
					schoolList[i - 1].index = index
				} else if (type === 'down') {
					if (i >= schoolList.length - 1) return;
					[schoolList[i], schoolList[i + 1]] = [schoolList[i + 1], schoolList[i]]
					const index = schoolList[i].index
					schoolList[i].index = schoolList[i + 1].index
					schoolList[i + 1].index = index
				}
				this.schoolList = schoolList
				this.$api.volunteerVolunteerIndexUpdate({
					indexs: schoolList.map(e => ({
						volunteerListId: e.volunteerListId,
						index: e.index
					}))
				})
			},
			handleLoad() {
				this.$api.volunteerVolunteerDetails({
					volunteerId: this.volunteerId
				}).then(res => {
					this.schoolList = res || []
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.major_num {
		min-width: 32rpx;
		height: 32rpx;
		line-height: 32rpx;
		background: #E3F1FF;
		border-radius: 32rpx;
		font-size: 24rpx;
		font-family: Source Han Sans CN;
		font-weight: bold;
		color: #006BFF;
		text-align: center;
	}

	.dot {
		width: 11rpx;
		height: 11rpx;
		border-radius: 11rpx;
		background-color: #FF3131;
		display: inline-block;
		margin-right: 10rpx;
	}

	.dot2 {
		background-color: #FFC231;
	}

	.dot3 {
		background-color: #31FF36;
	}
</style>