import React from 'react';
import RegistrationStepClient from './RegistrationStepClient';

const TOTAL_STEPS = 6;

export function generateStaticParams() {
  return Array.from({ length: TOTAL_STEPS }, (_, i) => ({
    id: String(i + 1),
  }));
}

const STEP_CONTENT = {
  1: {
    title: '第一步：关注入口并绑定就诊卡',
    description: `1. 微信搜索"中南大学湘雅二医院"公众号并关注

2. 点击底部菜单"就医服务" → "绑定就诊卡"

3. 填写个人信息：
   - 姓名（必填）
   - 身份证号码（必填）
   - 手机号码（必填）
   - 验证码（获取短信验证码）

4. 点击"绑定"按钮完成绑定

5. 绑定成功后，可以在"个人中心"查看就诊卡信息

提示：
- 首次使用需要先绑定就诊卡
- 一个微信号可以绑定多张就诊卡（如家人的就诊卡）
- 请确保填写的信息准确无误`,
  },
  2: {
    title: '第二步：选择问诊方式',
    description: `1. 在公众号主页，点击"就医服务" → "预约挂号"

2. 选择科室：骨科 → 手显微外科

3. 选择医生：魏建伟

4. 选择问诊方式：
   - 图文问诊（24小时内回复）
   - 视频问诊（需预约具体时间）
   - 电话问诊（需预约具体时间）

5. 查看医生排班信息，选择合适的就诊时间

6. 确认就诊信息：
   - 就诊人姓名
   - 就诊时间
   - 问诊方式

提示：
- 图文问诊适合病情咨询、复诊开药等
- 视频/电话问诊适合需要医生实时指导的情况
- 请根据自己的实际情况选择合适的问诊方式`,
  },
  3: {
    title: '第三步：进入诊间',
    description: `1. 预约成功后，在"我的预约"中查看预约详情

2. 在预约时间前15分钟，会收到就诊提醒

3. 点击"进入诊间"按钮

4. 填写病情描述：
   - 主要症状（必填）
   - 发病时间
   - 既往病史
   - 用药情况
   - 过敏史

5. 上传相关检查报告和影像资料：
   - 支持上传图片、PDF等格式
   - 建议上传清晰的检查报告照片
   - 可上传多张图片

6. 提交病情信息，等待医生接诊

提示：
- 请详细描述病情，有助于医生准确诊断
- 上传的检查报告要清晰完整
- 如有紧急情况，请及时到医院急诊就诊`,
  },
  4: {
    title: '第四步：医生诊断与开方',
    description: `1. 医生查看病情描述和检查报告

2. 医生进行在线问诊：
   - 可能会询问更多病情细节
   - 请及时回复医生的问题
   - 如有疑问可随时提问

3. 医生诊断完成后，会给出诊疗方案：
   - 诊断结果
   - 治疗建议
   - 注意事项
   - 复诊时间建议

4. 如需开药，医生会开具电子处方：
   - 查看处方详情
   - 确认药品名称和用量
   - 查看用药说明

5. 确认处方无误后，进入缴费环节

提示：
- 请仔细阅读医生的诊疗建议
- 如有不明白的地方，及时向医生咨询
- 处方开具后24小时内有效，请及时缴费`,
  },
  5: {
    title: '第五步：在线缴费',
    description: `1. 确认处方后，点击"去缴费"按钮

2. 选择缴费方式：
   - 微信支付
   - 支付宝
   - 医保支付（需提前绑定医保卡）

3. 查看费用明细：
   - 诊疗费
   - 药品费用
   - 配送费（如需配送）
   - 总计金额

4. 确认无误后，点击"立即支付"

5. 输入支付密码完成支付

6. 支付成功后，可在"我的订单"中查看订单详情

提示：
- 支持使用医保支付，需提前在个人中心绑定医保卡
- 支付成功后会收到电子发票
- 如需纸质发票，可在个人中心申请邮寄`,
  },
  6: {
    title: '第六步：药品配送',
    description: `1. 缴费成功后，选择取药方式：
   - 到院自取（免配送费）
   - 快递配送（需支付配送费）

2. 如选择快递配送：
   - 填写收货地址
   - 确认收货人信息
   - 选择配送时间

3. 提交配送信息

4. 药房审核处方并配药

5. 药品发货后，可查看物流信息：
   - 在"我的订单"中查看
   - 会收到发货提醒短信
   - 可实时追踪物流进度

6. 收到药品后：
   - 请当面验收药品
   - 核对药品名称和数量
   - 确认无误后签收
   - 查看用药说明，按医嘱服用

提示：
- 药品配送一般2-3个工作日送达
- 请确保收货地址和联系方式准确
- 收货时请仔细核对药品
- 如有问题请及时联系客服`,
  },
};

export default function RegistrationStepPage({ params }: { params: { id: string } }) {
  const stepId = parseInt(params.id);

  if (stepId < 1 || stepId > TOTAL_STEPS || isNaN(stepId)) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center">
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md mx-4">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">页面不存在</h1>
          <p className="text-gray-600 mb-6">您访问的步骤页面不存在，请返回主页。</p>
          <a
            href="/wei-jianwei"
            className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            返回医生主页
          </a>
        </div>
      </div>
    );
  }

  const content = STEP_CONTENT[stepId as keyof typeof STEP_CONTENT];

  return (
    <RegistrationStepClient
      stepNumber={stepId}
      totalSteps={TOTAL_STEPS}
      title={content.title}
      description={content.description}
    />
  );
}
