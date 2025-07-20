<template>
	<QuiPage :title="form.name||title" background="linear-gradient(180deg, #0069FF 0%, #00BBFF 20%, #f5f5f5 40%)"
		header-background="none" header-color="#fff">
		<template #headerSuf>
			<view class="padding-lr padding-bottom-sm">
				{{getXkInfoLabel()}}
			</view>
		</template>
		<template v-if="form.schoolList">
			<view class="margin-lr bg-white radius-xs margin-bottom-sm" v-for="(e, index) in form.schoolList"
				:key="e.school_id+index">
				<view class="flex padding-bottom-sm padding text-black">
					<view class="flex-sub">
						<view class="text-bold flex align-center" style="font-size: 32rpx;color: #006BFF;">
							<QuiImg src="ui-shool.png" width="31rpx" height="30rpx"></QuiImg>
							<text style="margin-left: 10rpx;">{{e.name}}</text>
						</view>
						<view class="text-sm text-gray padding-top-xs">
							{{e.level_name}}
							{{e.nature_name}}
							{{(e.f985=='1'||e.f211=='1')?'·':''}}
							{{e.f985=='1'?'985':''}}
							{{e.f211=='1'?'211':''}}
						</view>
					</view>
					<view :class="['flex flex-direction align-center padding-xs radius-xs',onSchoolRate(e.rate).color]">
						<text>{{e.rate}}%</text>
						<text>{{onSchoolRate(e.rate).label}}</text>
					</view>
				</view>
				<view class="flex flex-direction padding-tb-xs margin-lr radius-xs" v-for="(m,i) in e.majorList"
					:key="i">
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
				<!-- <view class="padding-bottom-sm" style="background-color: #F8FAFF;"></view> -->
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
		</template>
		<view class="padding-tb-xl margin-top-xl">
		</view>
		<view class="fixed w-full bg-white padding u-border-top" style="bottom: 0;" v-if="savePre">
			<!-- savePre -->
			<view class="flex justify-end">
				<view class="bg-blue round padding-tb-sm padding-lr" @click="handleAdd">
					保存志愿表
				</view>
			</view>
			<u-safe-bottom></u-safe-bottom>
		</view>

		<u-modal title='修改志愿名称' showCancelButton :show="modalShow" @cancel="modalShow=false" @confirm="confirm"
			ref="uModal">
			<view class="flex align-center w-full">
				<text class="text-bold text-black text-lg">原名称</text>
				<u--input maxlength="18" class="flex-sub" v-model="nameVal" placeholder="请输入名称" border="bottom"
					clearable></u--input>
			</view>
		</u-modal>
	</QuiPage>
</template>

<script>
	import commonMixin from '@/mixins/commonMixin.vue'
	export default {
		mixins: [commonMixin],
		data() {
			return {
				modalShow: false,
				title: "志愿表",
				form: {},
				savePre: false,
				nameVal: '',
				formType: 'pre',
				volunteerId: ''
			}
		},
		computed: {},
		onLoad(props) {
			const {
				formType = 'pre',
					volunteerId = ''
			} = props
			this.volunteerId = volunteerId
			this.formType = formType
			if (formType === 'pre') {
				this.title = '预览志愿表'
				this.savePre = true
				this.$event.on(this.$event.EVENT.REFRESH_VOLUNTEER, this.refresh)
				this.refresh()
			} else {
				volunteerId && this.initVolunteer(volunteerId)
			}
		},
		onShow() {
			this.getXkInfo()
		},
		onUnload() {
			this.$event.remove(this.$event.EVENT.REFRESH_VOLUNTEER, this.refresh)
		},
		methods: {
			handleItem(type, e, i) {
				const form = this.form;
				if (type === 'up') {
					if (i <= 0) return;
					[form.schoolList[i], form.schoolList[i - 1]] = [form.schoolList[i - 1], form.schoolList[i]]
				} else if (type === 'down') {
					if (i >= form.schoolList.length - 1) return;
					[form.schoolList[i], form.schoolList[i + 1]] = [form
						.schoolList[i + 1], form.schoolList[i]
					]
				} else {
					form.schoolList = form.schoolList.filter((item, index) => index !== i)
				}
				this.form = {}
				this.$nextTick(() => {
					this.form = form
				})
			},
			initVolunteer(volunteerId) {
				this.$api.volunteerVolunteerDetails({
					volunteerId
				}).then(res => {
					console.log(res)
				})
			},
			confirm() {
				this.$vol.modify((res) => {
					res.name = this.nameVal
					this.modalShow = false
					return res
				})
			},
			handleAdd() {
				const {
					form
				} = this
				this.$api.volunteerVolunteerAdd({
					items: form.schoolList.map(e => {
						return {
							admissionIds: e.majorList.map(v => v.id),
							schoolId: e.school_id
						}
					})
				}).then(res => {
					uni.showToast({
						title: '保存成功'
					})
					this.$vol.clearVal()
					setTimeout(() => {
						uni.setStorageSync('newVolunteer', true)
						this.$back()
					}, 400)
				})
			},
			handleEdit() {
				this.modalShow = true
				this.nameVal = this.form.name || ''
			},
			refresh() {
				const val = this.$vol.getVal()
				this.form = val
				if (val.xkInfo) {
					this.xkInfo = val.xkInfo
				}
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