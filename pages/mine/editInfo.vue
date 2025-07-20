<template>
	<QuiPage title="编辑资料" background="#fff">
		<u--form labelPosition="left" :model="userForm" ref="uForm" class="padding">
			<u-form-item label="姓名" prop="userForm.userName" borderBottom ref="userName">
				<u--input v-model="userForm.userName" placeholder='请输入姓名' border="none"></u--input>
			</u-form-item>
			<u-form-item label="昵称" prop="userForm.nickname" borderBottom ref="nickname">
				<u--input v-model="userForm.nickname" placeholder="请输入昵称" border="none"></u--input>
			</u-form-item>
			<!-- <u-form-item label="头像">
				<u-upload :fileList="fileList" @afterRead="afterRead" @delete="deletePic" name="fileList" multiple
					:maxCount="1"></u-upload>
			</u-form-item> -->
		</u--form>
		<view class="padding">
			<u-button type="primary" @click="submitForm">修改</u-button>
		</view>
	</QuiPage>
</template>

<script>
	import commonMixin from '@/mixins/commonMixin.vue'
	export default {
		mixins: [commonMixin],
		data() {
			return {
				userForm: {
					avatar: '',
					userName: '',
					nickname: '',
				}
			}
		},
		async onShow() {
			await this.getUserInfo();
			const {
				userInfo: e
			} = this
			this.userForm.userName = e.userName || ''
			this.userForm.nickname = e.nickname || ''
			if (e.avatar) {
				this.userForm.avatar = e.avatar
				this.fileList = [{
					url: this.$uploadUrl + e.avatar
				}]
			}
		},
		methods: {
			uploadDone(url, list) {
				this.userForm.avatar = url
			},
			submitForm() {
				this.$api.userInfoUpdate(this.userForm).then(res => {
					uni.toast('修改成功')
					setTimeout(() => {
						this.$back()
					}, 1000)
				})
			}
		}
	}
</script>

<style lang="scss">

</style>