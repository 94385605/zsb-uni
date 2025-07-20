import moment from '@/utils/moment.min.js'

export default {
	config: {
		initDelay: 0
	},
	debounce: function(fn, delay = 500) {
		let timeout;
		return function() {
			const context = this;
			const args = arguments;
			console.log(delay)
			timeout = setTimeout(function() {
				func.apply(context, args);
			}, wait);
		};
	},
	/**
	 * 生成唯一id
	 */
	guid: () => {
		return ('xxxxxxx-yxxx-' + Date.now()).replace(/[xy]/g, function(c) {
			var r = Math.random() * 16 | 0;
			var v = c === 'x' ? r : r & 0x3 | 0x8;
			return v.toString(16);
		});
	},
	serializeTime(date, format = 'YYYY-MM-DD') {
		if (!date) return ''
		date = moment(date);
		if (!date.isValid()) return '';
		const diff = moment().diff(date) / 1000
		if (diff < 60) {
			return '刚刚'
		} else if (diff < 3600) {
			return Math.ceil(diff / 60) + '分钟前'
		} else if (diff < 3600 * 24) {
			return Math.ceil(diff / 3600) + '小时前'
		} else if (diff < 3600 * 24 * 2) {
			return '昨天'
		}
		return date.format(format)
	},
	serializePhone(phone, start = 3, end = 2, len = 6) {
		if (!phone) return phone
		let res = ''
		phone = `${phone}`;
		res += phone.substr(0, start)
		res += '*'.repeat(len)
		res += phone.substr(0 - end)
		return res
	},
	$acc: (function() {
		/**
		 * floatObj 包含加减乘除四个方法，能确保浮点数运算不丢失精度
		 * floatObj.add(0.1, 0.2) >> 0.3
		 * floatObj.mul(19.9, 100) >> 1990
		 */

		// 不四舍五入
		function getFixed(num, s) {
			var times = Math.pow(10, s);
			var des = num * times;
			des = parseInt(des, 10) / times;
			return des;
		}

		function toFixed(num, s) {
			var times = Math.pow(10, s);
			var des = num * times + 0.5;
			des = parseInt(des, 10) / times;
			return des;
		}

		function isInteger(obj) {
			return Math.floor(obj) === obj;
		}

		function toInteger(floatNum) {
			var ret = {
				times: 1,
				num: 0,
			};
			var isNegative = floatNum < 0;
			if (isInteger(floatNum)) {
				ret.num = floatNum;
				return ret;
			}
			var strfi = floatNum + "";
			var dotPos = strfi.indexOf(".");
			var len = strfi.substr(dotPos + 1).length;
			var times = Math.pow(10, len);
			var intNum = parseInt(Math.abs(floatNum) * times + 0.5, 10);
			ret.times = times;
			if (isNegative) {
				intNum = -intNum;
			}
			ret.num = intNum;
			return ret;
		}

		function operation(a, b, digits, op) {
			var o1 = toInteger(a);
			var o2 = toInteger(b);
			var n1 = o1.num;
			var n2 = o2.num;
			var t1 = o1.times;
			var t2 = o2.times;
			var max = t1 > t2 ? t1 : t2;
			var result = null;
			switch (op) {
				case "add":
					if (t1 === t2) {
						// 两个小数位数相同
						result = n1 + n2;
					} else if (t1 > t2) {
						// o1 小数位 大于 o2
						result = n1 + n2 * (t1 / t2);
					} else {
						// o1 小数位 小于 o2
						result = n1 * (t2 / t1) + n2;
					}
					return result / max;
				case "sub":
					if (t1 === t2) {
						result = n1 - n2;
					} else if (t1 > t2) {
						result = n1 - n2 * (t1 / t2);
					} else {
						result = n1 * (t2 / t1) - n2;
					}
					return result / max;
				case "mul":
					result = (n1 * n2) / (t1 * t2);
					return result;
				case "div":
					result = (n1 / n2) * (t2 / t1);
					return result;
			}
		}

		function add(a, b, digits) {
			return operation(a, b, digits, "add");
		}

		function sub(a, b, digits) {
			return operation(a, b, digits, "sub");
		}

		function mul(a, b, digits) {
			return operation(a, b, digits, "mul");
		}

		function div(a, b, digits) {
			return operation(a, b, digits, "div");
		}
		return {
			getFixed,
			toFixed,
			add,
			sub,
			mul,
			div
		};
	})(),
}