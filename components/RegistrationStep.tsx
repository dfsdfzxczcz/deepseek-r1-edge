'use client';

import React, { useState, useRef } from 'react';
import Link from 'next/link';
import { X, Upload, Image as ImageIcon } from 'lucide-react';

interface RegistrationStepProps {
  stepNumber: number;
  totalSteps: number;
  title: string;
  description: string;
  onNext?: () => void;
  onPrevious?: () => void;
}

export function RegistrationStep({
  stepNumber,
  totalSteps,
  title,
  description,
  onNext,
  onPrevious,
}: RegistrationStepProps) {
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    Array.from(files).forEach((file) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setUploadedImages((prev) => [...prev, event.target!.result as string]);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const handleRemoveImage = (index: number) => {
    setUploadedImages((prev) => prev.filter((_, i) => i !== index));
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">
              步骤 {stepNumber} / {totalSteps}
            </span>
            <span className="text-sm font-medium text-gray-700">
              {Math.round((stepNumber / totalSteps) * 100)}%
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2.5">
            <div
              className="bg-blue-600 h-2.5 rounded-full transition-all duration-300"
              style={{ width: `${(stepNumber / totalSteps) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Step Indicators */}
        <div className="flex items-center justify-between mb-8 overflow-x-auto pb-4">
          {Array.from({ length: totalSteps }, (_, i) => i + 1).map((step) => (
            <div key={step} className="flex items-center">
              <div
                className={`flex items-center justify-center w-10 h-10 rounded-full font-semibold transition-all ${
                  step < stepNumber
                    ? 'bg-green-500 text-white'
                    : step === stepNumber
                    ? 'bg-blue-600 text-white ring-4 ring-blue-200'
                    : 'bg-gray-300 text-gray-600'
                }`}
              >
                {step < stepNumber ? '✓' : step}
              </div>
              {step < totalSteps && (
                <div
                  className={`w-12 sm:w-20 h-1 mx-2 ${
                    step < stepNumber ? 'bg-green-500' : 'bg-gray-300'
                  }`}
                ></div>
              )}
            </div>
          ))}
        </div>

        {/* Main Content Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">{title}</h1>
          <div className="prose max-w-none text-gray-700 leading-relaxed whitespace-pre-line mb-8">
            {description}
          </div>

          {/* Image Upload Section */}
          <div className="border-t border-gray-200 pt-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">上传指引截图</h2>
            
            {/* Upload Button */}
            <div className="mb-6">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                onChange={handleImageUpload}
                className="hidden"
              />
              <button
                onClick={handleUploadClick}
                className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium"
              >
                <Upload className="w-5 h-5" />
                上传图片
              </button>
              <p className="text-sm text-gray-500 mt-2">支持 JPG、PNG 等图片格式，可上传多张</p>
            </div>

            {/* Image Gallery */}
            {uploadedImages.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {uploadedImages.map((image, index) => (
                  <div
                    key={index}
                    className="relative group rounded-lg overflow-hidden border-2 border-gray-200 hover:border-blue-400 transition-colors"
                  >
                    <img
                      src={image}
                      alt={`上传的图片 ${index + 1}`}
                      className="w-full h-48 object-cover"
                    />
                    <button
                      onClick={() => handleRemoveImage(index)}
                      className="absolute top-2 right-2 bg-red-500 text-white p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {uploadedImages.length === 0 && (
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center">
                <ImageIcon className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                <p className="text-gray-500">暂无上传的图片</p>
              </div>
            )}
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between gap-4">
          <div>
            {stepNumber > 1 ? (
              <Link
                href={`/wei-jianwei/registration/step/${stepNumber - 1}`}
                className="inline-flex items-center gap-2 px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors duration-200 font-medium"
              >
                ← 上一步
              </Link>
            ) : (
              <Link
                href="/wei-jianwei"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors duration-200 font-medium"
              >
                ← 返回医生主页
              </Link>
            )}
          </div>

          <div className="flex gap-4">
            <Link
              href="/wei-jianwei"
              className="inline-flex items-center gap-2 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-200 font-medium"
            >
              返回主页
            </Link>
            
            {stepNumber < totalSteps ? (
              <Link
                href={`/wei-jianwei/registration/step/${stepNumber + 1}`}
                className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium"
              >
                下一步 →
              </Link>
            ) : (
              <Link
                href="/wei-jianwei"
                className="inline-flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors duration-200 font-medium"
              >
                完成 ✓
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
