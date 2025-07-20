import {
	initApi
} from '@/utils/index.js'

const formatUrl = (url, opts) => {
	const {
		data
	} = opts
	const keys = url.split('/').filter(e => e.includes('$'));
	for (var i = 0; i < keys.length; i++) {
		const e = keys[i]
		url = url.replace(e, data[e])
	}
	return `${url}`;
};

const getList = [
	'/statistics/historyData',
	'/school/list', // 学校列表
	'/code/get', // 获取验证码
	'/user/info', // 获用户信息
	'/order/orderList', // 订单列表
	'/province/list', // 省份
	'/special/list', // 专业列表
	'/admissions/admissionList', // 招生计划
	'/admissions/scoreList', // 专业分数线
	'/xk/config', // 选科配置信息
	'/xk/maxScore', // 选科配置满分
	'/xk/rank', // 选科获取位次
	'/xk/xkInfo', // 选科信息
	'/xk/xkSpecial', // 选科查询专业
	'/user/match/batch', // 大学匹配
	'/config/spSku', // 按选科查专业
	'/school/rank', // 学校排行
	'/xk/getschoolListBySid', // 根据专业ID查询学校
	'/admissions/provinceScoreList', // 录取分数线
	'/volunteer/volunteerList', // 志愿表
	'/volunteer/volunteerDetails', // 志愿表详情
	'/config/version', // 版本更新
	'/product/detail', // 获取产品详情
	'/pay/getWxpayConf', // 获取支付参数
	'/analysis/jobAnalysis',
	'/analysis/schoolAnalysis',
	'/analysis/spAnalysis',
	'/news/newsList',
	'/news/newDetail'
]
const postList = [
	'/ai/aiPrediction', // ai匹配
	'/user/login', // 密码登录
	'/user/login/code', // 验证码登录
	'/user/register', // 注册
	'/user/passwordUpdate', // 修改密码
	'/user/delete', // 用户注销
	'/user/login/quick', // 一键登录
	'/user/login/wx', // 微信登录
	'/user/info/update', // 用户信息修改
	'/xk/setXk', // 配置选科
	'/xk/xkSpecial', // 选科查专业
	'/volunteer/volunteerIndexUpdate', // 志愿表顺序调整
	'/volunteer/volunteerAdd', // 志愿表新增
	'/volunteer/volunteerDelete', // 志愿删除
	'/volunteer/volunteerListDelete', // 志愿表删除
]

export default {
	...initApi(getList),
	...initApi(postList, 'post'),
	dicProScore: { // 学校详情录取分数线配置
		url: '/dic/provincescore/$id',
		formatUrl,
		config: {
			json: true,
			loading: ''
		}
	},
	matchTag: { // 大学匹配配置
		url: '/config/tag.json',
		config: {
			json: true,
			loading: ''
		}
	},
	schoolScoreDic: { // 专业分数线配置文件
		url: '/dic/specialscore/$id',
		formatUrl,
		config: {
			json: true,
			loading: ''
		}
	},
	schoolDic: { // 招生计划筛选项配置文件
		url: '/dic/$id',
		formatUrl,
		config: {
			json: true,
			loading: ''
		}
	},
	provinceControlLine: { // 省控线
		url: '/provinceControlLine/$id/pro.json',
		formatUrl,
		config: {
			json: true,
			loading: ''
		}
	},
	scoreSection: { // 一分一段
		url: '/scoreSection/$year/$provinceId/$root/$type/lists.json',
		formatUrl,
		config: {
			json: true,
			loading: ''
		}
	},
	specialDetail: { // 专业详情
		url: '/specialDetail/$id',
		formatUrl,
		config: {
			json: true,
			loading: ''
		}
	},
	schoolDetail: { // 学校详情
		url: '/schoolDetail/$id',
		formatUrl,
		config: {
			json: true,
			loading: ''
		}
	},
	schoolImgs: { // 学校详情
		url: '/schoolImgs/$id',
		formatUrl,
		config: {
			json: true,
			loading: ''
		}
	},
	dicScoreSection: { // 一分一段配置文件
		url: '/scoreSection/dicScoreSection.json',
		config: {
			json: true,
			loading: ''
		}
	},
	rankConfig: { // 学校排行配置
		url: '/rank/config.json',
		config: {
			json: true,
			loading: ''
		}
	},
	schoolRankJson: { // 学校排行
		url: '/rank/$type',
		formatUrl,
		config: {
			json: true,
			loading: ''
		}
	},
	batchinfo: { // 学校排行
		url: '/batchinfo.json',
		config: {
			json: true,
			loading: ''
		}
	},
};