<template>
	<QuiPage title="选科查专业" background="#fff">
		<template #topper>
			<view class="w-fullrelative zindex-popup" :id="filterId"></view>
			<view class="bg-gray padding">
				<view class="bg-white padding radius-sm">
					<view class="flex justify-between align-center">
						<view class="text-bold text-left text-black flex-sub">
							选科组合
						</view>
						<QuiImg @click="togglePopup('course')" src="corse-edit@2x.png" width="26rpx" height="24rpx">
						</QuiImg>
						<view @click="togglePopup('course')" class="padding-left-xs text-sm text-blue">
							更换选科
						</view>
					</view>
					<view class="flex justify-between align-center padding-top-lg padding-bottom">
						<view class="flex flex-direction align-center flex-sub" v-for="(item,index) in courseList"
							:key="index">
							<QuiImg :src="item.img" width="52rpx" height="52rpx"></QuiImg>
							<text class="padding-top-xs">{{item.label}}</text>
						</view>
					</view>
				</view>
			</view>
			<view class="padding-tb-xs bg-white"></view>
		</template>
		<z-paging :auto="false" class="zpagingWrap" :fixed="false" ref="pagingRef" auto-show-back-to-top
			back-to-top-bottom='50rpx' v-model="pagingSource" @query="queryList">
			<view class="padding u-border-bottom flex justify-between align-center" v-for="(item,index) in pagingSource"
				:key="`${item.sid}${index}`" @click="handleMajor(item)">
				<view class="text-gray flex-sub">
					<view class="text-black flex justify-between align-center">
						<view class="text-bold text-lg">
							{{item.name}}
						</view>
						<view class="cu-tag bg-blue light radius-xs margin-left-sm" style="color: rgba(58, 90, 255, 1); background: rgba(58, 90, 255, 0.10);">
							{{item.level1_name}}
						</view>
					</view>
					<view class="padding-top-xs">
						专业类别：{{item.level2_name}}-{{item.level3_name}}
					</view>
				</view>
				<!-- <view class="text-lg text-blue text-bold">
						100%匹配率
					</view> -->
			</view>
		</z-paging>
		<u-popup :show="popupShow" mode="top" @close="closePopup" :overlayStyle="popupStyle" :customStyle="popupStyle"
			:safeAreaInsetBottom="false">
			<view class="padding-sm h-full flex flex-direction" v-if="popType=='course'">
				<view class="text-lg padding-sm">
					省份：{{provinceLabel}}
				</view>
				<template v-for="(filter,index) in courseFilterOpts">
					<view class="text-lg padding-sm">{{filter.label||''}}：</view>
					<QuiSelector v-model="filter.value" @change="e=>onChangeSubjects(index, e)"
						:options="filter.subjects.map(label=>({label,value: label}))" :maxLen="filter.count||0"
						:multi="true" :columns='3' :showFooter="false" />
				</template>
				<view class="flex-sub flex flex-direction justify-end padding">
					<button :class="['cu-btn bg-blue w-full lg' ]" @click="onConfirmCourse">确定</button>
				</view>
			</view>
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
				course: ''
			}
		},
		computed: {
			apiList() {
				return 'xkXkSpecial'
			},
			courseList() {
				const imgMap = {
					'物理': 'wl',
					'生物': 'sw',
					'政治': 'zz',
					'历史': 'ls',
					'化学': 'hx',
					'技术': 'js',
					'地理': 'dl',
				}
				return this.course.split(',').filter(e => e).map(label => {
					return {
						label,
						img: `corse-${imgMap[label] || 'js'}@2x.png`
					}
				})
			}
		},
		watch: {
			course() {
				this.reload()
			}
		},
		onLoad(opts) {
			this.onLoaded(opts)
			this.courseFilterOpts = uni.getStorageSync('localCourseFilterOpts') || []
		},
		methods: {

			formatQuery(pageNumber, pageSize) {
				const params = {
					pageNumber,
					pageSize
				}
				params.xk = this.courseList.map(e => e.label)
				return params
			},
			onConfirmCourse() {
				const {
					courseFilterOpts,
				} = this
				const course = courseFilterOpts.reduce((pre, next) => {
					return pre.concat(next.value)
				}, []);
				this.course = course.join(',')
				this.closePopup()
			}
		}
	}
</script>

<style>

</style>