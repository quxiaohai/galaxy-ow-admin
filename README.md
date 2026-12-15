narwal-ow-admin

# 淘宝镜像
- npm install -g cnpm --registry=https://registry.npm.taobao.org
# 安装
- cnpm install

# 启动命令
# 开发模式(开发)
- npm run dev
# 监听模式(改BUG)
- npm run watch
# 构建模式(生产)
- npm run build

项目结构
│  .eslintignore
│  .prettierrc.json
│  aa.md
│  favicon.ico
│  index.html
│  package.json
│  postcss.config.js
│  README.md
│  scss.template.mustache
│  webpack.config.js
│
├─assets
│  ├─font 静态资源, 字体包
│  │  └─han-serif
│  │          font.eot
│  │          font.svg
│  │          font.ttf
│  │          font.woff
│  │
│  └─images 静态资源图片
│      │  narwal.png
│      │  narwal.svg
│      │
│      ├─icons 雪碧图
│      │      add.png
│      │      plus.png
│      │      message.png
│      │      radio.png
│      │      radio-selected.png
│      │
│      ├─index.js 图片配置引入文件, 方便配置cdn
│      │
│      └─sprites 生成的雪碧图
│             sprite.png
│
└─src
    ├─common
    │  ├─api
    │  │      index.js 全局接口配置文件
    │  │
    │  ├─components 通用模块组件
    │  │      default-full.vue
    │  │      footer-bar.vue
    │  │      navigation-bar.vue
    │  │      progress-bar.vue
    │  │      skeleton.vue
    │  │
    │  ├─config 通用配置
    │  │      index.js
    │  │
    │  ├─directives 通用指令
    │  │      hover.js
    │  │      href.js
    │  │
    │  ├─mixins 通用mixins
    │  ├─plugin 通用组件, 可以独立使用
    │  │  ├─button
    │  │  │      button.vue
    │  │  │      index.js
    │  │  │
    │  │  ├─countdown
    │  │  │      countdown.vue
    │  │  │      index.js
    │  │  │
    │  │  ├─dialog
    │  │  │      action-sheet.vue
    │  │  │      content.vue
    │  │  │      index.js
    │  │  │      toast.vue
    │  │  │
    │  │  ├─href
    │  │  │      index.js
    │  │  │
    │  │  ├─lazy-image
    │  │  │      index.js
    │  │  │      lazy-image.vue
    │  │  │
    │  │  ├─scroll-load
    │  │  │      index.js
    │  │  │      scroll-load.vue
    │  │  │
    │  │  └─swiper
    │  │      │  index.js
    │  │      │  slide.vue
    │  │      │  swiper.vue
    │  │      │
    │  │      ├─css
    │  │      │      swiper.css
    │  │      │      swiper.min.css
    │  │      │
    │  │      └─js
    │  │          │  swiper.jquery.js
    │  │          │  swiper.jquery.min.js
    │  │          │  swiper.jquery.umd.js
    │  │          │  swiper.jquery.umd.min.js
    │  │          │  swiper.js
    │  │          │  swiper.min.js
    │  │          │
    │  │          └─maps
    │  │                  swiper.jquery.min.js.map
    │  │                  swiper.jquery.umd.min.js.map
    │  │                  swiper.min.js.map
    │  │
    │  ├─router 全局路由配置
    │  │      fix-browser.js
    │  │      index.js
    │  │      modules.js
    │  │
    │  ├─runtime 运行环境
    │  │      index.js
    │  │
    │  ├─store vuex配置
    │  │      actions.js
    │  │      getters.js
    │  │      index.js
    │  │      mutations.js
    │  │
    │  ├─style 全局通用样式
    │  │      iconfont.scss
    │  │      sprites.scss
    │  │      static.scss
    │  │      _common.scss 通用样式
    │  │      _mixin.scss 函数库
    │  │      _reset.scss 重置样式
    │  │      _variable.scss 通用变量
    │  │
    │  └─util 工具类
    │          constant.js
    │          http.js
    │          page-scroll.js
    │          router-map.js
    │          touch-slide.js
    │
    ├─lib 功能库
    │  ├─ani 动画
    │  │      transform.js
    │  │      velocity.js
    │  │
    │  ├─comp 核心
    │  │      broadcast.js
    │  │      bus.js
    │  │
    │  ├─console 日志
    │  │      vconsole.min.js
    │  │
    │  ├─dom
    │  │      closest.js
    │  │      contains.js
    │  │      getOffset.js
    │  │      getSelectionStart.js
    │  │      matches.js
    │  │      scroll.js
    │  │      siblings.js
    │  │      transitionEnd.js
    │  │
    │  ├─evt 事件
    │  │      fastclick.js
    │  │      tap.js
    │  │
    │  ├─form 表单
    │  │      form.js
    │  │      regular.js
    │  │      verify.js
    │  │
    │  ├─io 请求
    │  │      axios.js
    │  │
    │  ├─json
    │  │      assign.js
    │  │      clone.js
    │  │      filterData.js
    │  │      merge.js
    │  │      query.js
    │  │
    │  ├─layer 弹层
    │  │  ├─dialog
    │  │  │      dialog.vue
    │  │  │      index.js
    │  │  │
    │  │  ├─overlay
    │  │  │      index.js
    │  │  │      overlay.vue
    │  │  │
    │  │  └─popup
    │  │          animate.js
    │  │          index.js
    │  │          popup.vue
    │  │
    │  ├─str 字符串处理
    │  │      base64.js
    │  │      byteLength.js
    │  │      md5.js
    │  │      shadow.js
    │  │
    │  └─util 工具
    │          calendar.js
    │          dataType.js
    │          debounce.js
    │          digit.js
    │          formatDate.js
    │          formatNumber.js
    │          getSize.js
    │          getStyle.js
    │          history.js
    │          lock.js
    │          qrcode.js
    │          storage.js
    │          toThousand.js
    │          URL.js
    │          viewport.js
    │
    └─views 视图
        │  App.vue
        │  main.js 主入口文件
        │
        ├─404
        │      App.vue
        │
        ├─500
        │      App.vue
        │
        ├─help
        │  │  App.vue
        │  │  child.vue
        │  │  list.vue
        │  │
        │  ├─play
        │  │  │  App.vue
        │  │  │
        │  │  ├─button
        │  │  │      App.vue
        │  │  │
        │  │  └─progress
        │  │          App.vue
        │  │
        │  └─scroll
        │          App.vue
        │          list.vue
        │
        └─login
                App.vue
                content.vue

