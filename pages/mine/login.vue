<template>
	<QuiPage title="" background="#fff" header-background="rgba(0,0,0,0)" backgroundImage="login_bgpic@2x.png">
		<view class="loginTitle" @click="debuglogin"> 账号密码登录 </view>
		<view class="padding-lr-xl">
			<view class="flex align-center padding bg-white radius-sm margin-top">
				<QuiImg class="margin-right-sm" src="icon_phone@2x.png" width="38rpx" height="38rpx"></QuiImg>
				<u--input v-model="phoneNum" maxlength="11" type="tel" placeholder="请输入您的手机号" border="none" clearable>
				</u--input>
			</view>
			<view class="flex align-center padding bg-white radius-sm margin-top">
				<QuiImg class="margin-right-sm" src="icon_password@2x.png" width="38rpx" height="38rpx"></QuiImg>
				<u--input v-model="password" type="password" placeholder="请输入您的密码" border="none" clearable>
				</u--input>
			</view>
		</view>
		<view class="flex justify-center align-center padding-top-xl margin-top-xl">
			<u-checkbox-group v-model="agreeBox">
				<u-checkbox size="14" iconSize="14" labelSize="14" v-for="(item, index) in [{ name: '' }]" :key="index"
					:label="item.name" :name="item.name">
				</u-checkbox>
				<text class="loginTextBlue text-sm">
					<text class="loginTextBlack">登录/注册即代表您同意</text>
					<text @click="agreement()">《用户协议》</text>
					<text class="loginTextBlack">和</text>
					<text @click="privacy()">《隐私协议》</text>
				</text>
			</u-checkbox-group>
		</view>
		<view class="loginBtn" @click="handleSubmit()"> 登录 </view>
		<view class="flex justify-between align-center padding-lr-xl text-sm margin-top-xl" style="color: #646464">
			<text @click="$navTo('resetPassword')">忘记密码</text>
			<view class="">
				没有账号？去<text class="loginTextBlue" @click="$navTo('register')">注册</text>
			</view>
			<text @click="$navTo('loginCode')">验证码登录</text>
		</view>
		<template #footer>
			<view class="text-center text-sm" style="color: #646464">
				其他登录方式
			</view>
			<view class="flex justify-center align-center margin-bottom-xl margin-top">
				<QuiImg @click="handleWechat('weixin')" src="login_wechat@2x.png" width="91.6rpx" height="91.6rpx">
				</QuiImg>
				<!-- <view style="height: 1rpx; width: 50rpx"></view>
					<QuiImg
					  @click="handleUniLogin('univerify')"
					  src="login_phone1@2x.png"
					  width="91.6rpx"
					  height="91.6rpx"
					>
					</QuiImg> -->
			</view>
			<u-safe-bottom></u-safe-bottom>
		</template>
		<u-modal v-bind="modal" v-on="modal.on">
			<view class="text-left">
				请阅读并同意<text class="loginTextBlue" @click="agreement()">《用户协议》</text>和<text class="loginTextBlue"
					@click="privacy()">《隐私协议》</text>后进行登录
			</view>
		</u-modal>
	</QuiPage>
</template>

<script>
	import commonMixin from "@/mixins/commonMixin.vue";
	import LoginMixin from "@/mixins/loginMixin.vue";
	export default {
		mixins: [commonMixin, LoginMixin],
		data() {
			return {
				loginType: 2,
			};
		},
		computed: {},
		created() {
			// #ifdef APP-PLUS
			// this.handleUniLogin()
			// #endif
		},
		mounted() {},
		methods: {
			debuglogin() {
				// #ifdef H5
				this.phoneNum = "15607488328";
				this.password = "111111";
				this.agreeBox = [""];
				setTimeout(() => {
					this.handleSubmit();
				}, 200);
				// #endif
			},
			handleWechat() {
				if (!this.isAgree)
					return this.showModal({
						title: '温馨提示',
						content: `请阅读并同意《用户协议》、《隐私协议》后进行登录`,
						confirmText: '同意并继续',
						cancelText: '放弃',
						confirm: () => {
							this.hideModal()
							this.agreeBox = [""];
							setTimeout(() => {
								this.handleWechat();
							}, 200);
						}
					})
				this.handleUniLogin("weixin");
			},
		},
	};
</script>

<style scoped lang="scss">
	page {
		background-color: white;
	}
</style>