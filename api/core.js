import { mock, BASE_URL } from "@/utils/define.js";

const isMock = false;

export function request(props) {
  const {
    host = BASE_URL,
    method = "GET",
    url = "",
    formatUrl,
    header = {},
    config = {},
    ...rest
  } = props;
  const {
    loading = "加载中",
    mask = false,
    silence = false,
    json = false,
  } = config;
  // if (loading) console.log(url)

  loading &&
    uni.showLoading({
      title: `${loading}`,
      mask,
    });
  return new Promise((resolve, reject) => {
    let fullUrl = host + url;

    let token = uni.getStorageSync("token");
    try {
      const query = uni.getLaunchOptionsSync().query;
      if (query.token) {
        token = query.token;
      }
    } catch (e) {
      console.log(e);
    }
    if (isMock) {
      const item = Object.keys(mock).find((e) => `/${e}` == url);
      if (item && mock[item]) {
        const val = mock[item];
        uni.hideLoading();
        return resolve(typeof val === "function" ? val(props) : val);
      }
    }
    try {
      if (formatUrl) fullUrl = formatUrl(fullUrl, props);
    } catch (e) {
      //TODO handle the exception
    }

    const opts = {
      ...rest,
      method: method.toLocaleUpperCase(),
      url: fullUrl,
      header: {
        token,
        ...header,
        ...(config.header || {}),
      },
    };
    uni.request({
      ...opts,
      success: (res) => {
        const result = res.data || {};
        // console.log('Success: ' + fullUrl, res)
        if (json && res.statusCode == 200) resolve(res.data);
        else if (result?.code === 200) {
          resolve(result.data);
        } else if ([1001].includes(result?.code)) {
          uni.setStorageSync("token", "");
          reject(result);
          try {
            uniCloud.callFunction({
              name: "report",
              data: {
                slot: "core-request-1001",
                event: opts,
                result,
              },
            });
          } catch (e) {}
        } else {
          !silence &&
            uni.showToast({
              title: result.msg || "请稍后重试",
              icon: "none",
              duration: 1500,
            });

          try {
            uniCloud.callFunction({
              name: "report",
              data: {
                slot: "core-request-err",
                event: opts,
                err,
              },
            });
          } catch (e) {}
          reject(result);
        }
      },
      fail: (err) => {
        console.log("Fail: " + fullUrl, err);
        uni.showToast({
          title: err.errMsg || "请稍后重试",
          icon: "none",
          duration: 1500,
        });
        try {
          uniCloud.callFunction({
            name: "report",
            data: {
              slot: "core-request-fail",
              event: opts,
              err,
            },
          });
        } catch (e) {}
        reject(err);
      },
      complete() {
        uni.hideLoading();
      },
    });
  });
}

export function registerModule(apiMap = {}, apiName, host = BASE_URL) {
  const res = {};
  for (let key in apiMap) {
    res[key] = function (data = {}, config = {}) {
      const api = apiMap[key];
      return request({
        ...api,
        host,
        data,
        config: {
          ...config,
          ...(api.config || {}),
        },
      });
    };
  }
  return res;
}
