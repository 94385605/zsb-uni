<template>
	<QuiPage :title="title">
		<detailPlan :showToggle="false" :batchMap="batchMap" :provinceMap="provinceMap" :schoolId="schoolId" />
	</QuiPage>
</template>

<script>
	import commonMixin from '@/mixins/commonMixin.vue'
	import detailPlan from './components/detailPlan.vue'
	export default {
		mixins: [commonMixin],
		components: {
			detailPlan
		},
		data() {
			return {
				title: "招生计划"
			}
		},
		computed: {},
		async onLoad(options) {
			const {
				schoolId = '',
			} = options
			this.schoolId = schoolId || ''
			await this.getBatch()
		},
		methods: {}
	}
</script>

<style lang="scss" scoped>
	::v-deep .quinn {
		color: #333
	}
</style>