'use client';

import React from 'react';
import Link from 'next/link';
import { CheckCircle2, ArrowRight } from 'lucide-react';

const REGISTRATION_STEPS = [
  {
    id: 1,
    title: '关注入口并绑定就诊卡',
    description: '关注医院公众号，完成就诊卡绑定',
    icon: '📱',
  },
  {
    id: 2,
    title: '选择问诊方式',
    description: '选择科室、医生和合适的问诊方式',
    icon: '🏥',
  },
  {
    id: 3,
    title: '进入诊间',
    description: '填写病情描述，上传检查报告',
    icon: '👨‍⚕️',
  },
  {
    id: 4,
    title: '医生诊断与开方',
    description: '医生在线问诊并开具处方',
    icon: '💊',
  },
  {
    id: 5,
    title: '在线缴费',
    description: '选择支付方式完成费用支付',
    icon: '💳',
  },
  {
    id: 6,
    title: '药品配送',
    description: '选择取药方式，等待药品配送',
    icon: '📦',
  },
];

export default function RegistrationGuidePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <Link
            href="/wei-jianwei"
            className="inline-block mb-6 text-blue-600 hover:text-blue-700 font-medium"
          >
            ← 返回医生主页
          </Link>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            在线挂号流程指引
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            完整的6步在线挂号流程，让您轻松预约魏建伟医生的门诊
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {REGISTRATION_STEPS.map((step, index) => (
            <Link
              key={step.id}
              href={`/wei-jianwei/registration/step/${step.id}`}
              className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transform hover:-translate-y-1 transition-all duration-200 group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="text-5xl mb-4">{step.icon}</div>
                <div className="bg-blue-100 text-blue-600 font-bold rounded-full w-10 h-10 flex items-center justify-center">
                  {step.id}
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                {step.title}
              </h3>
              <p className="text-gray-600 mb-4">{step.description}</p>
              <div className="flex items-center text-blue-600 font-medium">
                查看详情
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>

        {/* Quick Start Button */}
        <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            准备好开始了吗？
          </h2>
          <p className="text-gray-600 mb-6">
            点击下方按钮，从第一步开始您的挂号流程
          </p>
          <Link
            href="/wei-jianwei/registration/step/1"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"
          >
            开始第一步
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>

        {/* Tips Section */}
        <div className="mt-12 bg-blue-50 border-2 border-blue-200 rounded-2xl p-8">
          <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
            <CheckCircle2 className="w-6 h-6 text-blue-600 mr-2" />
            温馨提示
          </h3>
          <ul className="space-y-3 text-gray-700">
            <li className="flex items-start">
              <span className="inline-block w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3"></span>
              <span>请提前准备好身份证、检查报告等相关资料</span>
            </li>
            <li className="flex items-start">
              <span className="inline-block w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3"></span>
              <span>首次使用需要关注医院公众号并绑定就诊卡</span>
            </li>
            <li className="flex items-start">
              <span className="inline-block w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3"></span>
              <span>建议在网络状况良好的环境下进行在线问诊</span>
            </li>
            <li className="flex items-start">
              <span className="inline-block w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3"></span>
              <span>如有紧急情况，请直接前往医院急诊就诊</span>
            </li>
            <li className="flex items-start">
              <span className="inline-block w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3"></span>
              <span>在线问诊不能替代面对面诊疗，请根据实际情况选择</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
