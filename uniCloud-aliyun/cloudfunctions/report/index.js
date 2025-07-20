'use strict';
exports.main = async (event, context) => {
	//event为客户端上传的参数
	console.log('Event : ', event)

	//返回数据给客户端
	return {
		message: '成功',
		code: 200
	}
};
