<template>
  <web-view :update-title="false" :src="webViewSrc"></web-view>
</template>

<script>
import * as DEF from "@/utils/define.js";
import commonMixinVue from "@/mixins/commonMixin.vue";
export default {
  mixins: [commonMixinVue],
  data() {
    return {
      h5: "",
      src: "",
      title: "",
    };
  },
  computed: {
    webViewSrc() {
      const token = uni.getStorageSync("token");
      let res = this.src || DEF[this.h5] || "";
      if (res.includes("fileUrl")) return res;
      if (!res.includes("?")) res += "?";
      res += `&t=${parseInt(+new Date() / 60000)}&token=${token}`;
      console.log("h5-url: ", res);
      return res;
    },
  },
  watch: {
    title: {
      immediate: true,
      handler(title) {
        if (title)
          setTimeout(() => {
            uni.setNavigationBarTitle({
              title,
            });
          }, 100);
      },
    },
  },
  onLoad(opts) {
    if (opts?.token) uni.setStorageSync("token", opts.token);
    this.onLoaded(opts);
  },
  mounted() {
    console.log(this.webViewSrc);
  },
  methods: {},
};
</script>

<style lang="scss" scoped></style>
