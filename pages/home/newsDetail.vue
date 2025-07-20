<template>
	<QuiPage title="资讯中心" background="white">
		<view class="padding">
			<view v-html="detail.content"></view>
		</view>
	</QuiPage>
</template>

<script>
	import commonMixin from '@/mixins/commonMixin.vue'
	export default {
		mixins: [commonMixin],
		data() {
			return {
				newId: '',
				detail: {}
			}
		},
		onLoad(e) {
			this.newId = e?.newId
			this.getNew()
		},
		methods: {
			getNew() {
				this.$api["newsNewDetail"]({
					newId: this.newId
				}).then(res => {
					this.detail = res
				})
			}
		}
	}
</script>
<style lang="scss" scoped>
.body{
	padding: 0!important;
}
</style>