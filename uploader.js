#!/usr/bin/env node

const fs = require("fs");
const path = require("path");
const https = require("https");
const http = require("http");
const FormData = require("form-data");
const qrcode = require("qrcode-terminal");

// 配置项
const config = {
  apiUrl: "https://chuhunet.com/xsb/common/upload",
  token:
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjEyNTc1OCwiaWF0IjoxNzU1MTgzODc3fQ.Z95mEwxas62f07-7kLHHjb7ygw6E-F672xsRZAmYuGw",
  apkDir: path.join(__dirname, "unpackage", "release", "apk"),
};

// 获取最新的APK文件
function getLatestApk() {
  console.log(`正在查找目录: ${config.apkDir}`);

  try {
    if (!fs.existsSync(config.apkDir)) {
      console.error("APK目录不存在!");
      return null;
    }

    const files = fs
      .readdirSync(config.apkDir)
      .filter((file) => file.endsWith(".apk"))
      .map((file) => {
        const filePath = path.join(config.apkDir, file);
        return {
          name: file,
          path: filePath,
          mtime: fs.statSync(filePath).mtime.getTime(),
        };
      })
      .sort((a, b) => b.mtime - a.mtime);

    if (files.length === 0) {
      console.error("没有找到APK文件!");
      return null;
    }

    console.log(
      `找到最新APK: ${files[0].name} (修改时间: ${new Date(
        files[0].mtime
      ).toLocaleString()})`
    );
    return files[0];
  } catch (err) {
    console.error("获取APK文件时出错:", err);
    return null;
  }
}

// 上传APK文件
function uploadApk(apkFile) {
  return new Promise((resolve, reject) => {
    console.log(`开始上传: ${apkFile.name}`);

    const form = new FormData();
    form.append("file", fs.createReadStream(apkFile.path), apkFile.name);

    const url = new URL(config.apiUrl);
    const requestOptions = {
      protocol: url.protocol,
      hostname: url.hostname,
      path: url.pathname,
      method: "POST",
      headers: {
        ...form.getHeaders(),
        token: config.token,
        "User-Agent":
          "Mozilla/5.0 (iPhone; CPU iPhone OS 16_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko)",
        Accept: "*/*",
      },
    };

    const client = url.protocol === "https:" ? https : http;
    const req = client.request(requestOptions, (res) => {
      if (res.statusCode !== 200) {
        reject(new Error(`上传失败, 状态码: ${res.statusCode}`));
        return;
      }

      let data = "";
      res.on("data", (chunk) => {
        data += chunk;
      });

      res.on("end", () => {
        try {
          const response = JSON.parse(data);
          if (response.code === 200) {
            console.log("上传成功!");
            resolve(response.data.url);
          } else {
            reject(new Error(`API错误: ${response.msg}`));
          }
        } catch (err) {
          reject(new Error(`解析响应失败: ${err.message}`));
        }
      });
    });

    req.on("error", (err) => {
      reject(new Error(`请求失败: ${err.message}`));
    });

    form.pipe(req);
  });
}

// 生成二维码并输出
function generateQRCode(url) {
  const fullUrl = url.startsWith("http")
    ? url
    : `https://chuhunet.com/xsb/uploads/${url}`;
  qrcode.generate(fullUrl, { small: true }, (qrcode) => {
    console.log(qrcode);
  });

  console.log(`APK下载链接: ${fullUrl}`);
  console.log("生成二维码:");
  // 同时保存链接到文件
  const linkFile = path.join(__dirname, "latest-apk-link.txt");
  fs.writeFileSync(linkFile, fullUrl);
  console.log(`链接已保存到: ${linkFile}`);
}

// 主函数
async function main() {
  try {
    console.log("===== APK上传工具 =====");
    console.log(`时间: ${new Date().toLocaleString()}`);

    const latestApk = getLatestApk();
    if (!latestApk) return;

    const downloadUrl = await uploadApk(latestApk);
    generateQRCode(downloadUrl);

    console.log("===== 上传完成 =====");
  } catch (err) {
    console.error("错误:", err.message);
    process.exit(1);
  }
}

main();
