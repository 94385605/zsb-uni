<template>
	<schoolMain :defClick='false' @school='onschool' />
</template>

<script>
	import schoolMain from './components/schoolMain.vue'
	export default {
		data() {
			return {
				title: '大学查询',
				query: {}
			}
		},
		components: {
			schoolMain
		},
		onLoad(query) {
			this.query = query
			if (query.title) this.title = query.title
		},
		methods: {
			onschool(school) {
				if (this.query?.planDetail)
					this.$navTo('planDetail', {
						schoolId: school.school_id
					})
				else this.$navTo('schoolDetail', {
					schoolId: school.school_id
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
</style>