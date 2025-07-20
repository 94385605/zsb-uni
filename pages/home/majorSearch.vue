<template>
	<QuiPage title="新高考选科">
		<template #right>
			<view class="flex align-center text-sm" @click="togglePopup('provinceId')">
				<u-icon name="map"></u-icon>
				<text class="padding-left-xs">{{provinceLabel}}</text>
			</view>
		</template>
		<view class="h-full flex flex-direction bg-white">
			<view class="relative zindex-popup bg-white" :id="filterId">
				<u-tabs v-if="''" :list="tabList" @change="tabChange"></u-tabs>
			</view>
			<view class="flex-sub overflow-auto text-black">
				<view class="padding-sm h-full flex flex-direction" v-show="tabCurrent===0">
					<template v-for="(filter,index) in courseFilterOpts">
						<view class="text-lg padding-sm">{{filter.label||''}}</view>
						<QuiSelector v-model="filter.value" @change="e=>onChangeSubjects(index, e)"
							:options="filter.subjects.map(label=>({label,value: label}))" :maxLen="filter.count||0"
							:multi="true" :columns='3' :showFooter="false" />
					</template>
					<view class="flex-sub flex flex-direction justify-end padding-bottom-xl padding-lr">
						<button :class="['cu-btn bg-blue w-full lg' ]" @click="onConfirmCourse">确定</button>
					</view>
				</view>
				<schoolMain :isHeader="false" @school="onSchool" :defClick="false" v-if="tabCurrent===1" />
				<scroll-view scroll-y="true" class="h-full bg-gray" v-if="tabCurrent===2">
					<view class="bg-white padding-sm">
						<view class="flex align-center flex-sub padding-sm radius-xs"
							style="background-color: #F8F8F8;">
							<u-icon name="search" size="42rpx" color='#BDBCBC' />
							<u--input class="margin-left-xs" clearable border='none' placeholder="搜索你感兴趣的专业"
								v-model="searchValue" @confirm="onSearch" @blur="onSearch">
							</u--input>
						</view>
					</view>
					<view class="flex justify-between align-center padding padding-bottom-sm">
						<text>历史记录</text>
						<view class="cuIcon-delete" @click="deleteHistory"></view>
					</view>
					<view class="flex flex-wrap padding-lr">
						<view @click="handleItem(item)"
							class="bg-white padding-tb-xs padding-lr-sm round margin-right-sm"
							v-for="(item,index) in searchHistory" :key="index">
							{{item}}
						</view>
					</view>
				</scroll-view>
			</view>
		</view>
		<u-picker :show="popupShow" visibleItemCount="7" ref="uPicker" :defaultIndex="provinceValues" keyName='label'
			:columns="provinceColumns" @confirm="provinceChange" @cancel="closePopup"></u-picker>
	</QuiPage>
</template>

<script>
	import searchSchoolItem from './components/searchSchoolItem.vue'
	import schoolMain from './components/schoolMain.vue'
	import commonMixin from '@/mixins/commonMixin.vue'
	import zPagingMixin from '@/mixins/zPagingMixin.vue'
	export default {
		mixins: [commonMixin, zPagingMixin],
		components: {
			schoolMain,
			searchSchoolItem
		},
		data() {
			return {
				subjectList: [],
				searchValue: '',
				searchHistory: [],
				tabCurrent: 0,
				tabList: [{
						name: '按选科查专业'
					},
					{
						name: '按大学查选科'
					}, {
						name: '按专业查专业'
					}
				],
			}
		},
		computed: {
			curType() {
				const {
					provinceId,
					subjectList
				} = this
				const item = subjectList.find(res => (res.provinceIds || []).includes(parseInt(provinceId)))
				const type = (item || {}).type || ''
				if (type == 1 || type == 2) return 3
				return 4
			},
		},
		watch: {
			provinceId() {
				this.getSubFilter()
			}
		},
		onLoad() {
			this.initSubject();
		},
		onShow() {
			this.getHistoryList()
		},
		methods: {
			onProvinceChange(e) {
				this.provinceId = e;
				this.provinceShow = false;
				this.getSubFilter()
			},
			handleItem(item) {
				this.searchValue = item
				this.onSearch()
			},
			deleteHistory() {
				uni.setStorageSync('majorSearchHistory', [])
				this.getHistoryList()
			},
			getHistoryList() {
				this.searchHistory = uni.getStorageSync('majorSearchHistory') || []
			},
			onSearch() {
				const {
					searchHistory: list,
					curType,
					searchValue: keyword,
					provinceId: inProvinceId
				} = this
				list.unshift(keyword)
				this.searchHistory = new Array(...new Set(list))
				uni.setStorageSync('majorSearchHistory', this.searchHistory)
				this.searchValue = ''
				this.$navTo('majorSearchList', {
					curType,
					type: 2,
					inProvinceId,
					keyword,
					title: '按专业查选科',
				})
			},
			onSchool({
				name: title,
				school_id,
				province_id
			}) {
				const {
					curType,
					provinceId: inProvinceId
				} = this
				this.$navTo('majorSearchList', {
					curType,
					title,
					inProvinceId,
					schoolId: school_id,
					schoolProvinceId: province_id,
					type: 1,
				})
			},
			tabChange(e) {
				this.tabCurrent = e.index
			},
			onConfirmCourse() {
				const {
					curType,
					courseFilterOpts,
					provinceId
				} = this
				const course = courseFilterOpts.reduce((pre, next) => {
					return pre.concat(next.value)
				}, []);
				uni.setStorageSync('localCourseFilterOpts', this.courseFilterOpts)
				this.$navTo('majorCourse', {
					course,
					curType,
					provinceId,
				})
			},
		}
	}
</script>

<style lang="scss" scoped>
</style>