<template>
	<view class="flex flex-direction h-full">
		<view class="solid-bottom padding text-lg text-bold">
			{{school.name}}
		</view>
		<view class="flex-sub overflow-hidden">
			<scroll-view scroll-y="true" class="h-full">
				<view class="padding flex solid-bottom" v-for="(item, index) in (school.plans||[])" :key="index">
					<view class="flex-sub">
						<view class="text-bold">
							{{item.spname}}
						</view>
						<view class="padding-top-xs text-sm">
							专业组代码 {{item.sg_name}} {{item.year}}计划 {{item.num}}人 {{item.tuition?'¥'+item.tuition:''}}
						</view>
						<view @click="handleJoin(item)"
							:class="['cu-btn radius-xs margin-top-sm',majorList.some(e=>e.id==item.id)?'bg-blue':'line-blue']">
							填报
						</view>
					</view>
				</view>
			</scroll-view>
		</view>
		<view class="flex justify-end padding-lr padding-tb-sm u-border-top">
			<view class="padding-lr-lg padding-tb-sm round bg-blue" @click="handleSave">
				暂存志愿表{{majorList.length?`(${majorList.length})`:''}}
			</view>
		</view>
		<u-toast ref="uToast"></u-toast>
	</view>
</template>

<script>
	export default {
		props: {
			school: {
				type: Object,
				default: () => ({})
			},
			xkInfo: {
				type: Object,
				default: () => ({})
			},
		},
		data() {
			return {
				majorList: [],
				otherList: []
			}
		},
		mounted() {
			this.$event.on(this.$event.EVENT.REFRESH_VOLUNTEER, this.refresh)
			this.refresh()
		},
		beforeDestroy() {
			this.$event.remove(this.$event.EVENT.REFRESH_VOLUNTEER, this.refresh)
		},
		methods: {
			handleSave() {
				const {
					xkInfo,
					school,
					majorList,
					otherList
				} = this
				this.$vol.add({
					school,
					majorList: [...otherList, ...majorList],
					xkInfo,
					success: () => {
						this.$emit('moidfy', 'showSchoolPop', false)
					},
					fail: res => {
						this.$refs.uToast.show({
							type: 'default',
							title: '',
							message: res,
							iconUrl: 'https://cdn.uviewui.com/uview/demo/toast/default.png',
						})
					}
				})

			},
			refresh() {
				const {
					school
				} = this
				const plans = (school.plans || []).map(e => e.id)
				const val = this.$vol.getVal()
				console.log('refresh', val)
				const schoolList = val.schoolList || []
				const item = schoolList.find(e => e.school_id == school.school_id)
				if (item && item.majorList) {
					this.majorList = item.majorList.filter(e => plans.includes(e.id))
					this.otherList = item.majorList.filter(e => !plans.includes(e.id))
				}
			},
			handleJoin(item) {
				let arr = this.majorList;
				if (arr.some(e => e.id == item.id))
					arr = arr.filter(e => e.id != item.id)
				else
					arr.push(item)
				this.majorList = arr
			},
		}
	}
</script>