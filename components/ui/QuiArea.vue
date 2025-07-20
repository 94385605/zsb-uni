<template>
	<view class="area-main">
		<view class="area-wrapper">
			<scroll-view scroll-y class="province-wrapper">
				<!-- <view class="area-item" @click="handleALl" v-if="provinceOpts.length">全选</view> -->
				<view class="area-item" @click="getLocation" v-if="showLocation">
					<text>
						<text class="cuIcon-locationfill text-blue margin-right-xs"></text>
						<text>{{activeProvince==='定位'?cityValue.join(''):'定位'}}</text>
					</text>
					<text :class="['text-blue cuIcon-roundcheckfill', activeProvince==='定位'? '' : 'icon-hide']"></text>
				</view>
				<view v-for="(item,index) in provinceOpts" :key="index" :class="['area-item',item.active&&'active']"
					@click="handleProvince(item.value)">
					<text class="padding-right-sm">{{item.label}}</text>
					<text :class="['text-blue', item.chooseClass]"></text>
				</view>
			</scroll-view>
			<scroll-view scroll-y class="city-wrapper">
				<view class="area-item" @click="handleAllCity" v-if="cityOpts.length">全选</view>
				<view v-for="(item,index) in cityOpts" :key="index" :class="['area-item',item.choose&&'choose']"
					@click="handleCity(item.value)">
					{{item.label}}
				</view>
			</scroll-view>
		</view>
		<view class="padding padding-tb-sm" v-if="showConfirm&&multi">
			<view class="flex">
				<button class="cu-btn line-grey w-full lg margin-lr-sm" @click="reset">重置</button>
				<button class="cu-btn bg-blue w-full lg margin-lr-sm" @click="confirm">确定</button>
			</view>
			<u-safe-bottom></u-safe-bottom>
		</view>
	</view>
</template>

<script>
	import {
		AREA_JSON
	} from '@/utils/define.js'
	export default {
		options: {
			virtualHost: true,
		},
		props: {
			showLocation: {
				type: Boolean,
				default: true
			},
			value: {
				type: Array,
				default: () => []
			},
			areaOpts: {
				type: Array,
				default: () => AREA_JSON
			},
			showReset: {
				type: Boolean,
				default: false
			},
			showConfirm: {
				type: Boolean,
				default: false
			},
			multi: {
				type: Boolean,
				default: true
			},
		},
		model: {
			prop: 'value',
			event: 'changeValue'
		},
		data() {
			return {
				activeProvince: '',
				cityValue: []
			};
		},
		watch: {
			value: {
				handler(val) {
					this.cityValue = JSON.parse(JSON.stringify(val))
					for (let i = 0; i < this.provinceOpts.length; i++) {
						const e = this.provinceOpts[i]
						if (e.choose) {
							this.activeProvince = e.value
							break;
						}
					}
				},
				immediate: true,
				deep: true
			}
		},
		computed: {
			provinceOpts() {
				return this.areaOpts.map(({
					province,
					cities
				}) => {
					let choose = 0
					let chooseClass = 'cuIcon-roundcheck icon-hide'
					if ((cities || []).some(e => this.cityValue.includes(e.name))) {
						choose = 1
						chooseClass = 'cuIcon-roundcheck'
					}
					if ((cities || []).every(e => this.cityValue.includes(e.name))) {
						choose = 2
						chooseClass = 'cuIcon-roundcheckfill'
					}
					return {
						active: this.activeProvince === province,
						choose,
						chooseClass,
						label: province,
						value: province,
					}
				})
			},
			cityOpts() {
				const findItem = this.areaOpts.find(e => e.province === this.activeProvince)
				return (findItem?.cities || []).map(({
					name: label
				}) => ({
					choose: this.cityValue.includes(label),
					label,
					value: label
				}))
			}
		},
		mounted() {},
		methods: {
			getLocation() {
				let fn = uni.getLocation
				// #ifdef MP-WEIXIN
				fn = uni.getFuzzyLocation
				// #endif
				uni.showLoading({
					title: '获取中'
				})
				fn({
					type: 'wgs84',
					success: (res) => {
						console.log('success: ', res);
						this.$commonApi.translateCoord({
							lat: res.latitude,
							lng: res.longitude
						}).then(data => {
							this.activeProvince = '定位'
							this.cityValue = [data.city || '北京市']
							uni.setStorageSync('localCity', this.cityValue)
							if (!this.multi) {
								this.$emit('confirmProvince', '')
								return this.confirm()
							}
						})
					},
					fail: (res) => {
						console.log('fail: ', res);
						uni.toast('fail: ' + res);
					},
					complete: () => {
						uni.hideLoading()
					}
				});
			},
			confirm() {
				this.$emit('confirm', this.cityValue)
			},
			reset() {
				this.cityValue = []
				this.$emit('reset', this.cityValue)
			},
			handleProvince(value) {
				this.activeProvince = value
			},
			handleCity(value) {
				if (!this.multi) {
					this.cityValue = [value]
					this.$emit('confirmProvince', '')
					return this.confirm()
				}
				if (this.cityValue.length >= 30) return this.toast('最多可选30个城市')
				if (this.cityValue.includes(value))
					this.cityValue = this.cityValue.filter(e => e !== value)
				else
					this.cityValue.push(value)
			},
			handleAllCity() {
				if (!this.multi) {
					this.cityValue = this.cityOpts.map(e => e.value)
					this.$emit('confirmProvince', this.activeProvince)
					return this.confirm()
				}
				if (this.cityOpts.some(e => (!this.cityValue.includes(e.value))))
					this.cityOpts.forEach(e => {
						if (!this.cityValue.includes(e.value))
							this.cityValue.push(e.value)
					})
				else
					this.cityOpts.forEach(item => this.cityValue = this.cityValue.filter(e => e !== item.value))
			},
			handleALl() {
				let len = 0
				this.areaOpts.forEach(e => len += ((e.cities || []).length))
				if (this.cityValue.length < len) {
					this.areaOpts.forEach(item => {
						item.cities.forEach(e => {
							if (!this.cityValue.includes(e.name))
								this.cityValue.push(e.name)
						})
					})
				} else this.cityValue = []
			}
		}
	}
</script>

<style lang="scss" scoped>
	.area-main {
		width: 100%;
		height: 100%;
		display: flex;
		flex-direction: column;
		background-color: #fff;

		.area-wrapper {
			flex: 1;
			overflow: hidden;
			display: flex;
			justify-content: space-between;

			&>* {
				height: 100%;
			}

			.province-wrapper {
				width: 45%;
				background-color: #eee;

				.active {
					background-color: white;

				}

				.choose {
					color: #0284FE;
				}
			}

			.city-wrapper {
				width: 55%;

				.choose {
					color: #0284FE;
				}
			}

			.area-item {
				padding: 10px;
				display: flex;
				justify-content: space-between;
				align-items: center;
			}

			.icon-hide {
				color: transparent;
			}
		}
	}
</style>