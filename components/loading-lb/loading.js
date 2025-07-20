import Vue from 'vue'
import loadingComponent from './loading.vue'
const LoadingConstructor = Vue.extend(loadingComponent)

const instance = new LoadingConstructor({
	el: document.createElement('div')
})

instance.show = false // 默认隐藏
const loading = {
	show(props) { // 显示方法
		props = {
			title: '加载中...',
			icon: '',
			color: '#f5f5f5',
			...(props || {})
		}
		for (let key in props) {
			instance[key] = props[key]
		}
		instance.show = true
		document.body.appendChild(instance.$el)
	},
	hide() { // 隐藏方法
		instance.show = false
	},
	status() { //显示状态
		return instance.show
	}
}
export default loading
