/*
 * @Author: Quinn
 * @Date: 2022-08-18 11:29:53
 * @LastEditors: quinn
 * @Description:
 */

export const EVENT = {
	REFRESH_MAP: Symbol("REFRESH_MAP"),
	REFRESH_MONITOR: Symbol("REFRESH_MONITOR"),
	TABBAR_INTERCEPTOR: Symbol("TABBAR_INTERCEPTOR"),
	REFRESH_VOLUNTEER: Symbol("REFRESH_VOLUNTEER"),
};

// 事件队列
const eventQueue = {};

export default {
	EVENT,
	// 监听 必须从 EVENT 引入事件，避免事件到处监听
	on: function(name, callback, handle = null) {
		if (!Object.values(EVENT).includes(name))
			return console.warn(`请勿监听不存在的事件："${name}"`);
		if (!eventQueue[name]) eventQueue[name] = [];
		eventQueue[name].push({
			callback,
			handle
		});
	},

	// 触发
	emit: function(name, ...args) {
		if (!Object.values(EVENT).includes(name))
			return console.warn(`请勿触发不存在的事件："${name}"`);
		(eventQueue[name] || []).forEach(({
			callback,
			handle
		}) => {
			(handle ? callback.bind(handle) : callback)(...args);
		});
	},
	// 移除
	remove: function(name, callback = false, handle = null) {
		if (!eventQueue[name]) return;
		// 清除所有事件
		if (arguments.length === 1) eventQueue[name] = [];
		// 过滤掉需要删除的事件
		eventQueue[name] = (eventQueue[name] || []).filter(
			({
				callback: cb,
				handle: hd
			}) => {
				const isTargetFunc = cb === callback;
				const isTargetHandler = handle === hd;
				if (handle) {
					return !(isTargetFunc && isTargetHandler);
				} else if (callback) {
					return !isTargetFunc;
				} else {
					return false;
				}
			}
		);
	},
};