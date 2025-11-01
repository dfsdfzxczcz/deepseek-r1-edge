'use client';

import React from 'react';
import Link from 'next/link';

export default function DoctorInfoPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      <div className="max-w-5xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden mb-8">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-12 text-white">
            <h1 className="text-4xl font-bold mb-2">魏建伟 医生</h1>
            <p className="text-xl opacity-90">副主任医师 · 副研究员 · 硕士研究生导师</p>
          </div>
          
          <div className="px-8 py-6 border-b border-gray-200">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <p className="text-sm text-gray-600 mb-1">所属医院</p>
                <p className="text-lg font-semibold text-gray-900">中南大学湘雅二医院</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">科室</p>
                <p className="text-lg font-semibold text-gray-900">骨科（手显微专科）</p>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="space-y-6">
          {/* 擅长领域 */}
          <section className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
              <span className="w-1 h-8 bg-blue-600 mr-3 rounded"></span>
              擅长领域
            </h2>
            <div className="text-gray-700 leading-relaxed space-y-3">
              <p>周围神经（包括臂丛神经）损伤和卡压的修复及功能重建，&ldquo;左右颈七神经交叉移位术&rdquo;和&ldquo;T1神经根切断术&rdquo;等治疗中枢性偏瘫（包括脑外伤、脑中风、脑瘫等）及偏瘫后肢体功能重建，手部先天和后天畸形矫形，股骨头缺血坏死的显微外科保髋治疗，断指、断肢再植，复杂手部骨折治疗，游离骨（皮）瓣和各种皮瓣（手部小皮瓣、带蒂皮瓣、游离皮瓣、穿支皮瓣等），慢性创面（糖尿病足、褥疮等）的治疗，骨不连及慢性骨髓炎的处理等。</p>
            </div>
          </section>

          {/* 个人简介 */}
          <section className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
              <span className="w-1 h-8 bg-blue-600 mr-3 rounded"></span>
              个人简介
            </h2>
            <div className="text-gray-700 leading-relaxed">
              <p>男，医学博士，副主任医师、副研究员、硕士研究生导师。从事相关专业20余年，每年主刀手术量500余台，年门诊量2000余人次。</p>
            </div>
          </section>

          {/* 社会任职 */}
          <section className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
              <span className="w-1 h-8 bg-blue-600 mr-3 rounded"></span>
              社会任职
            </h2>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-start">
                <span className="inline-block w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3"></span>
                <span>中华医学会显微外科学分会青年委员</span>
              </li>
              <li className="flex items-start">
                <span className="inline-block w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3"></span>
                <span>中国医师协会显微外科医师分会委员</span>
              </li>
              <li className="flex items-start">
                <span className="inline-block w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3"></span>
                <span>中国康复医学会修复重建外科专业委员会显微外科学组委员</span>
              </li>
              <li className="flex items-start">
                <span className="inline-block w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3"></span>
                <span>中国医疗保健国际交流促进会骨科分会手外科学组委员</span>
              </li>
              <li className="flex items-start">
                <span className="inline-block w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3"></span>
                <span>湖南省康复医学会手外科专业委员会委员</span>
              </li>
              <li className="flex items-start">
                <span className="inline-block w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3"></span>
                <span>湖南省康复医学会肢体残疾康复专业委员会委员</span>
              </li>
              <li className="flex items-start">
                <span className="inline-block w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3"></span>
                <span>湖南省医学会显微外科学专业委员会委员</span>
              </li>
              <li className="flex items-start">
                <span className="inline-block w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3"></span>
                <span>湖南省医学会骨科学专业委员会手外科学组委员</span>
              </li>
            </ul>
          </section>

          {/* 学术成就 */}
          <section className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
              <span className="w-1 h-8 bg-blue-600 mr-3 rounded"></span>
              学术成就
            </h2>
            <div className="text-gray-700 leading-relaxed space-y-3">
              <p>主持国家和省级科研项目5项，发表SCI论文19篇、CSCD论文9篇，主编专著《远端蒂腓肠皮瓣》，获多项科技进步奖等。</p>
              <ul className="space-y-2 mt-4">
                <li className="flex items-start">
                  <span className="inline-block w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3"></span>
                  <span>主持国家级和省级科研项目共5项</span>
                </li>
                <li className="flex items-start">
                  <span className="inline-block w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3"></span>
                  <span>发表SCI论文19篇</span>
                </li>
                <li className="flex items-start">
                  <span className="inline-block w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3"></span>
                  <span>发表CSCD论文9篇</span>
                </li>
                <li className="flex items-start">
                  <span className="inline-block w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3"></span>
                  <span>主编专著《远端蒂腓肠皮瓣》</span>
                </li>
                <li className="flex items-start">
                  <span className="inline-block w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3"></span>
                  <span>荣获多项科技进步奖</span>
                </li>
              </ul>
            </div>
          </section>

          {/* CTA Section */}
          <section className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl shadow-lg p-8 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">在线挂号指引</h2>
            <p className="text-white text-lg mb-6 opacity-90">
              点击下方按钮查看详细的挂号流程指引
            </p>
            <Link
              href="/wei-jianwei/registration/step/1"
              className="inline-block bg-white text-blue-600 font-semibold px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"
            >
              开始挂号流程 →
            </Link>
          </section>
        </div>

        {/* Footer */}
        <footer className="mt-12 text-center text-gray-600 text-sm">
          <p>© 2024 中南大学湘雅二医院 骨科（手显微专科）</p>
        </footer>
      </div>
    </div>
  );
}
