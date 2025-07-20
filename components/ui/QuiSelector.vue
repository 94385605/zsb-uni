<template>
	<view class="seletor-main">
		<view class="seletor-wrapper" :style="style">
			<view @click="handleItem(item.value)" :class="['seletor-item padding-xs text-center bg-gray radius-xs overflow-hidden flex justify-center align-center',
				selectorValue.includes(item.value)&&'active', isDis(item)]" v-for="(item, index) in options" :key="index">
				{{item.label}}
			</view>
		</view>
		<!-- <view class="padding padding-tb-sm" v-if="showConfirm">
			<button class="cu-btn bg-blue w-full lg" @click="confirm">确定</button>
		</view> -->
		<view class="flex padding-sm" v-if="showFooter&&(showConfirm||showReset)">
			<button class="cu-btn line-grey w-full lg margin-lr-sm" v-if="showReset" @click="reset">重置</button>
			<button class="cu-btn bg-blue w-full lg margin-lr-sm" v-if="showConfirm" @click="confirm">确定</button>
		</view>
	</view>
</template>

<script>
	const app = getApp()
	export default {
		options: {
			virtualHost: true,
		},
		props: {
			value: {
				type: [String, Number, Array],
				default: () => []
			},
			columns: {
				type: Number,
				default: 3
			},
			options: {
				type: Array,
				default: () => []
			},
			showFooter: {
				type: Boolean,
				default: true
			},
			showConfirm: {
				type: Boolean,
				default: true
			},
			showReset: {
				type: Boolean,
				default: true
			},
			multi: {
				type: Boolean,
				default: true
			},
			maxLen: {
				type: Number,
				default: 0
			}
		},
		data() {
			return {
				selectorValue: []
			}
		},
		model: {
			prop: 'value',
			event: 'changeValue'
		},
		watch: {
			value: {
				handler(val) {
					if (this.multi)
						this.selectorValue = JSON.parse(JSON.stringify(val))
					else {
						if (Array.isArray(val)) this.selectorValue = val
						else
							this.selectorValue = [val]
					}
				},
				immediate: true,
				deep: true
			}
		},
		computed: {
			style() {
				const {
					columns = 3
				} = this
				let res = ''
				if (columns)
					res += `grid-template-columns: repeat(${columns}, 1fr)`
				else
					res += 'display: flex;flex-wrap: wrap;'
				return res
			}
		},
		mounted() {},
		methods: {
			isDis() {
				const {
					multi,
					maxLen = 0,
					selectorValue
				} = this
				if (selectorValue.length >= maxLen && maxLen && multi) return 'text-grey'
				return ''
			},
			confirm() {
				this.$emit('confirm', this.multi ? this.selectorValue : this.selectorValue[0])
			},
			reset() {
				this.selectorValue = this.multi ? [] : ''
				this.$emit('reset', this.selectorValue)
			},
			handleItem(value) {
				if (this.multi) {
					if (!this.selectorValue.includes(value) && this.maxLen && this.selectorValue.length >= this.maxLen)
						return;
					if (this.selectorValue.includes(value))
						this.selectorValue = this.selectorValue.filter(e => e !== value)
					else
						this.selectorValue.push(value)
					this.$emit('change', this.selectorValue)
				} else {
					this.selectorValue = [value]
					this.$emit('change', this.selectorValue[0])
				}
			}
		}
	}
</script>

<style lang="scss" scoped>
	.seletor-main {
		display: flex;
		flex-direction: column;

		.seletor-wrapper {
			display: grid;
			grid-gap: 15rpx;
			padding: 10px;
			word-break: break-all;
		}
	}

	.active {
		background-color: #0A87FF;
		color: white;
	}
</style>