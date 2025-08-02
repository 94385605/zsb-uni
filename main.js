import App from "./App";
import api from "@/api/index.js";
import $ from "@/utils/common.js";
import moment from "@/utils/moment.min.js";
import event from "@/utils/event.js";
import {
  CDN_HOST,
  LOCAL_HOST,
  SCHOOL_HOST,
  BASE_URL,
  UPLOAD_HOST,
  BGIMG_HOST,
  QUINN,
} from "@/utils/define.js";

import uView from "@/uni_modules/uview-ui";
import {
  $tab,
  $navTo,
  $redTo,
  $back,
  $reLaunch,
  $pagesMap,
  $vol,
  $toH5,
} from "@/utils/index.js";

// #ifndef VUE3
import Vue from "vue";

Vue.prototype.$ = $;
Vue.prototype.$event = event;
Vue.prototype.$pagesMap = $pagesMap;
Vue.prototype.$vol = $vol;
Vue.prototype.$tab = $tab;
Vue.prototype.$navTo = $navTo;
Vue.prototype.$redTo = $redTo;
Vue.prototype.$back = $back;
Vue.prototype.$reLaunch = $reLaunch;
Vue.prototype.$toH5 = $toH5;
Vue.prototype.$moment = moment;
Vue.prototype.$cdnHost = CDN_HOST;
Vue.prototype.$localHost = LOCAL_HOST;
Vue.prototype.$schoolHost = SCHOOL_HOST;
Vue.prototype.$baseUrl = BASE_URL;
Vue.prototype.$uploadUrl = UPLOAD_HOST;
Vue.prototype.$bgimgHost = BGIMG_HOST;
Vue.prototype.$quinn = QUINN;

uni.toast = (props) => {
  const opts = {};
  if (typeof props === "string") {
    opts.title = props;
    opts.icon = "none";
  }
  return uni.showToast(opts);
};
// api模块
for (let key in api) {
  Vue.prototype[key] = api[key];
}

Vue.use(uView);
Vue.config.productionTip = false;
App.mpType = "app";
const app = new Vue({
  ...App,
});

app.$mount();
// #endif
