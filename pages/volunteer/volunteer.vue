<template>
	<QuiPage title="志愿表" :back="false" headerBackground="#4160FF" headerColor="#fff">
		<volunteerList hideHeader />
	</QuiPage>
</template>

<script>
	import volunteerList from './volunteerList.vue'
	export default {
		components: {
			volunteerList
		},
		data() {
			return {

			}
		},
		methods: {

		}
	}
</script>

<style>

</style>