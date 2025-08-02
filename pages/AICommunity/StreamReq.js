import { BASE_URL } from "@/utils/define.js";

export const StreamRequest = (data) => {
  return new Promise((resolve, reject) => {
    const response = uni.request({
      url: `${BASE_URL}/aiAssistant/ask`,
      method: "POST", // 你的请求方法
      data,
      header: {
        "Content-Type": "application/json",
        Accept: "text/event-stream",
        Authorization: uni.getStorageSync("token") || "",
      },
      responseType: "text",
      enableChunked: true, // 开启流传输
      onChunkReceived: (chunk) => {
        console.log("chunk", chunk);
        resolve(chunk);
      },
      success: (res) => {
        console.log("res", res);
        resolve(res);
      },
      fail: (err) => {
        console.log("err", err);
        reject(err);
      },
    });

    // 返回请求的响应
    resolve(response);
  });
};
