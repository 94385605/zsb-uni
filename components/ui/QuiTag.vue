<template>
	<view class="tag-orange margin-right-xs margin-bottom-xs" v-if="text" :style="style">
		{{text}}
	</view>
</template>

<script>
	export default {
		options: {
			virtualHost: true,
		},
		props: {
			text: {
				type: String,
				default: 'tag'
			},
			size: {
				type: String,
				default: '24rpx'
			},
			color: {
				type: String,
				default: 'rgba(250, 247, 254, 1)'
			},
			bgColor: {
				type: String,
				default: ''
			},
			opacity: {
				type: String,
				default: '0.1'
			},
			radius: {
				type: String,
				default: '4rpx'
			}
		},
		computed: {
			style() {
				const {
					color = '', bgColor
				} = this

				const bg = bgColor ? bgColor : this.getOpacityColor
				let res = `color: ${color};`
				res += `background: ${bg};`
				return res
			}
		},
		data() {
			return {}
		},
		methods: {

		}
	}
</script>

<style lang="scss" scoped>
</style>
