# AWS 部署说明

## 当前推荐路线

这版项目是纯静态前端，最适合先用 `AWS Amplify Hosting` 手动部署。

为什么选它：

- 部署快
- 自带 HTTPS
- 自带全球 CDN
- 不需要先配复杂服务器
- 很适合现在这个 MVP 阶段

AWS 官方相关文档：

- [Manual deploys in Amplify Hosting](https://docs.aws.amazon.com/amplify/latest/userguide/manual-deploys.html)
- [Deploy a static website from S3 using the Amplify console](https://docs.aws.amazon.com/amplify/latest/userguide/deploy--from-amplify-console.html)
- [S3 static website hosting page that recommends Amplify Hosting](https://docs.aws.amazon.com/AmazonS3/latest/userguide/WebsiteHosting.html)

## 最快的部署方式

### 方式 A：直接上传 zip 到 Amplify

1. 在本地项目根目录运行：

```cmd
cd C:\Users\chend\OneDrive\Desktop\mbti_plus
make-deploy-package.cmd
```

2. 会生成：

`C:\Users\chend\OneDrive\Desktop\mbti_plus\deploy\mbti-plus-amplify.zip`

3. 打开 Amplify 控制台：

[https://console.aws.amazon.com/amplify/](https://console.aws.amazon.com/amplify/)

4. 选择：

- `Create new app`
- `Deploy without Git`
- `Next`

5. 填写：

- `App name`: 例如 `mbti-plus`
- `Branch name`: 例如 `production`
- `Method`: `Drag and drop`

6. 上传刚才生成的 `mbti-plus-amplify.zip`

7. 点击 `Save and deploy`

部署完成后，Amplify 会给你一个公开 HTTPS 地址，你的朋友就可以直接访问。

## 方式 B：用 S3 再接 Amplify

如果你后面希望把更新流程做得更稳定，可以先传到 `S3`，再让 `Amplify` 从 `S3` 拉取。

但对你当前这个 MVP，不建议先走这条路，因为步骤会更多。

## 当前限制

- 我这边还没有你的 AWS 账号登录态，不能直接替你点控制台完成最后那一步
- 你本机当前也没有 `AWS CLI`
- 所以目前最省事的方式就是：我准备好 zip，你自己登录 AWS 做一次手动上传

## 上线后建议立刻做的事

1. 把 Amplify 给你的公开链接发给 3 到 10 个朋友试用
2. 记录他们对以下内容的反馈：
   - 界面是否顺手
   - 题目是否难懂
   - 结果是否像自己
   - 是否愿意分享给别人
3. 根据反馈再改第二轮 UI 和题目
