<template>
	<web-view v-if="webSrc" :src="webSrc"></web-view>
</template>

<script>
	import commonMixinVue from '../../mixins/commonMixin.vue'
	import {
		H5_BASE_URL
	} from '@/utils/define.js'
	commonMixinVue
	export default {
		mixins: [commonMixinVue],
		data() {
			return {
				isLoad: false
			}
		},
		computed: {
			webSrc() {
				const {
					isLoad,
					statusBarHeight = 0,
					provinceId
				} = this
				if (!isLoad) return '';
				const token = uni.getStorageSync('token');
				const {
					provinceId: id
				} = uni.getStorageSync('scoreInfo') || {}
				let res = H5_BASE_URL + '/#/newHistoryData?';
				res +=
					`provinceId=${id||provinceId}&&statusBarHeight=${statusBarHeight}&token=${token}&t=${parseInt((+new Date())/60000)}`
				console.log(res)
				return res
			}
		},
		onLoad() {
			uni.getSystemInfo({
				success: (info) => {
					this.statusBarHeight = info.statusBarHeight
					this.isLoad = true;
				}
			});
		},
		methods: {

		}
	}
</script>

<style>

</style>