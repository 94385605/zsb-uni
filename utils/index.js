import pagesMap from "@/utils/pagesMap.js";
import event from "@/utils/event.js";

export function query2string(query) {
  const queryString = Object.keys(query)
    .map((key) => key + "=" + encodeURIComponent(query[key]))
    .join("&");
  return queryString;
}

export function router(
  api = "navigateTo",
  page = "",
  query = {},
  options = {}
) {
  if (pagesMap[page])
    uni[api]({
      url: pagesMap[page] + "?" + query2string(query),
      ...(options || {}),
    });
  else {
    console.log(page, pagesMap);
    uni.showToast({
      title: api + "：TODO",
      icon: "none",
    });
  }
}

export function $tab() {
  router("switchTab", ...arguments);
}
export function $navTo() {
  router("navigateTo", ...arguments);
}
export function $redTo() {
  router("redirectTo", ...arguments);
}
export function $reLaunch() {
  router("reLaunch", ...arguments);
}
export function $back() {
  uni.navigateBack(...arguments);
}

const getUrlKey = (url) => {
  return url
    .split("/")
    .filter((e) => e)
    .map((str, index) => {
      if (index > 0) return str.slice(0, 1).toUpperCase() + str.slice(1);
      return str;
    })
    .join("");
};

export function initApi(arr, method = "get") {
  const res = {};
  arr.forEach((item) => {
    if (typeof item == "string") {
      const key = getUrlKey(item);
      res[key] = {
        url: item,
        method,
      };
      res[item] = res[key];
    } else {
      res[getUrlKey(item.url)] = item;
    }
  });
  console.log(method, Object.keys(res));
  return res;
}

export function formatApi(arr = [], method = "get") {
  const res = {};
  arr.forEach((key) => {
    res[key] = {
      url: `/${key}`,
      method,
    };
  });
  return res;
}

const valKey = "volunteerForm";
export const $vol = {
  maxLen: 6,
  modify(fn) {
    if (typeof fn === "function") {
      const volunteer = this.getVal();
      volunteer.name = volunteer.name || "新志愿表";
      volunteer.xkInfo = volunteer.xkInfo || xkInfo;
      volunteer.schoolList = volunteer.schoolList || [];
      this.setVal(fn(volunteer));
    }
  },
  add(props = {}) {
    const { success, fail } = props;
    try {
      const school = JSON.parse(JSON.stringify(props.school || {}));
      let majorList = JSON.parse(JSON.stringify(props.majorList || []));
      const xkInfo = JSON.parse(JSON.stringify(props.xkInfo || {}));
      const volunteer = this.getVal();
      volunteer.name = volunteer.name || "新志愿表";
      volunteer.xkInfo = volunteer.xkInfo || xkInfo;
      volunteer.schoolList = volunteer.schoolList || [];
      let hasSchool = false;
      for (let i = 0; i < volunteer.schoolList.length; i++) {
        const item = volunteer.schoolList[i];
        if (item.school_id == school.school_id) {
          item.majorList = item.majorList || [];
          hasSchool = true;
          if (majorList.length > this.maxLen)
            return this.handleRes("lenFail", fail);
          else item.majorList = majorList;
        }
      }
      if (!hasSchool) {
        if (majorList.length > this.maxLen)
          return this.handleRes("lenFail", fail);
        else {
          school.majorList = majorList;
          volunteer.schoolList.push(school);
        }
      }
      volunteer.schoolList = volunteer.schoolList.filter(
        (e) => e.majorList.length
      );
      console.log("$vol", volunteer);
      this.setVal(volunteer);
      if (typeof success === "function") success();
    } catch (e) {
      console.log(e);
      //TODO handle the exception
    }
  },
  handleRes(key = "val", fn) {
    const res = {
      lenFail: () => {
        if (typeof fn === "function") fn(`一个学校最多${this.maxLen}个专业`);
        return false;
      },
    };
    if (key && res[key]) {
      return res[key]();
    }
    return false;
  },
  getVal() {
    return uni.getStorageSync(valKey) || {};
  },
  setVal(val) {
    if (val) {
      val.date = +new Date();
      uni.setStorageSync(valKey, val);
      this.refresh();
    }
  },
  clearVal() {
    uni.removeStorageSync(valKey);
  },
  refresh() {
    event.emit(event.EVENT.REFRESH_VOLUNTEER);
  },
};

export const $pagesMap = pagesMap;
