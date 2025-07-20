<template>
	<u-modal :show="show" :showConfirmButton='false' :closeOnClickOverlay="true" width="552rpx">
		<view class="slot-content">
			<view class="flex justify-end padding-top padding-right">
				<u-icon name="close" color="#333" @click="$emit('close')"></u-icon>
			</view>
			<QuiImg src="home-mini-wechat.png" width="552rpx" height="500rpx" />
			<view class="flex justify-center padding-bottom">
				<view class="cu-btn bg-blue round padding-lr-xl" @click="openMini">
					去开启
				</view>
			</view>
		</view>
	</u-modal>
</template>

<script>
	export default {
		options: {
			virtualHost: true,
		},
		props: {
			show: {
				type: Boolean,
				default: false
			}
		},
		data() {
			return {
				sweixin: null
			}
		},
		mounted() {
			// #ifdef APP-PLUS
			this.getPlus()
			// #endif
		},
		methods: {
			getPlus() {
				try {
					//获取当前显示的webview
					var pages = getCurrentPages()
					var page = pages[pages.length - 1]
					console.log(page)
					var currentWebview = page.$getAppWebview()
					//调用H5+APP的扩展API
					var shares = null;
					let that = this
					var pusher = plus.share.getServices(function(s) {
						console.log(s)
						shares = {};
						for (var i in s) {
							var t = s[i];
							shares[t.id] = t;
						}
						that.sweixin = shares['weixin'];
					}, function(e) {
						console.log("获取分享服务列表失败：" + e.message);
					});
					//放入当前的webview
					currentWebview.append(pusher);
				} catch (e) {
					console.log(e)
				}
			},
			openMini() {
				this.$emit('close')
				const userId = (uni.getStorageSync('userInfo') || {})?.userId
				// #ifdef MP-WEIXIN
				this.$navTo('followWechat', {
					userId
				})
				// #endif
				// #ifdef APP-PLUS
				this.sweixin.launchMiniProgram({
					id: 'gh_cd2d3b15044a',
					path: 'pages/wechat/followWechat?userId=' + userId,
					type: 2, // 0-正式版； 1-测试版； 2-体验版。
				})
				// #endif
			}
		}
	}
</script>

<style lang="scss" scoped>
	::v-deep .u-modal__content {
		padding: 0 !important;
	}
</style>
