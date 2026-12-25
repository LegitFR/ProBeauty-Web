"use client";

import { Button } from "./ui/button";
import { ArrowRight, ShoppingBag, Calendar, Star } from "lucide-react";
import { motion } from "motion/react";
import { navigationActions } from "./ScrollManager";
import { useLanguage } from "@/lib/hooks/useLanguage";

export function Hero() {
  const language = useLanguage();
  const text =
      language === "zh-CN"
        ? {
            titleLine1: "预约附近的",
            titleLine2: "美容服务",
            subtitle: "智能推荐适合您的美容产品，轻松预约优质沙龙服务。",
            shopCta: "选购产品",
            bookCta: "立即预约",
            statScans: "美容检测次数",
            statPartners: "合作沙龙",
            statProducts: "产品",
            hairSpa: "头发护理",
            todayTime: "今天 · 16:30",
            ratingLabel: "客户评分",
          }
      : language === "pt"
        ? {
            titleLine1: "Reserve o seu serviço de beleza",
            titleLine2: "Serviço nas proximidades",
            subtitle:
              "Descubra produtos de beleza personalizados e agende serviços de salão premium com o nosso sistema de recomendação inteligente.",
            shopCta: "Comprar produto",
            bookCta: "Agendar reserva",
            statScans: "Procura de serviço de beleza",
            statPartners: "Salões parceiros",
            statProducts: "Produtos",
            hairSpa: "Spa capilar",
            todayTime: "Hoje · 4:30",
            ratingLabel: "Avaliação dos clientes",
          }
      : {
          titleLine1: "Book Beauty",
          titleLine2: "Services Nearby",
          subtitle:
            "Discover personalized beauty products and book premium salon services with our intelligent recommendation system.",
          shopCta: "Shop Product",
          bookCta: "Book Appointment",
          statScans: "Beauty Scans",
          statPartners: "Partner Salons",
          statProducts: "Products",
          hairSpa: "Hair Spa",
          todayTime: "Today · 4:30 PM",
          ratingLabel: "Customer Rating",
        };

  return (
    <section
      id="home"
      translate={language === "zh-CN" ? "no" : undefined}
      className={`relative min-h-screen flex items-center overflow-hidden bg-hero ${language === "zh-CN" ? "notranslate" : ""}`}
    >
      {/* Orange Gradient - Left Center Hemisphere */}
      <div
        className="absolute bg-[#FF6B0233] -left-10 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full blur-[198.1px] pointer-events-none"
        // style={{
        //   background:
        //     "radial-gradient(circle, rgba(255, 106, 0, 0.3) 0%, rgba(255, 106, 0, 0.15) 40%, transparent 70%)",
        // }}
      ></div>

      {/* Orange Gradient - Bottom Right Hemisphere */}
      <div
        className="absolute bg-[#FF6B0233] -bottom-20 -right-8 w-96 h-96 rounded-full blur-[198.1px] pointer-events-none"
        // style={{
        //   background:
        //     "radial-gradient(circle, rgba(255, 106, 0, 0.3) 0%, rgba(255, 106, 0, 0.15) 40%, transparent 70%)",
        // }}
      ></div>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12 w-full">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center min-h-screen py-16 sm:py-20">
          {/* Left Side - Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="text-left max-w-2xl mx-auto lg:mx-0"
          >
            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="text-5xl sm:text-6xl md:text-6xl lg:text-6xl font-bold leading-tight mb-6"
            >
              <span className="text-white font-display">{text.titleLine1}</span>
              <br />
              <span className="text-[#FF6A00] font-display">
                {text.titleLine2}
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 1 }}
              className="text-base sm:text-lg text-gray-400 mb-10 max-w-xl leading-relaxed"
            >
              {text.subtitle}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 1 }}
              className="flex flex-col sm:flex-row gap-4 mb-16"
            >
              {/* Shop Products Button */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full sm:w-auto"
              >
                <Button
                  onClick={() => navigationActions.shop()}
                  className="w-full sm:w-auto bg-[#FF6A00] hover:bg-[#FF7A00] text-white text-base font-semibold px-8 py-6 h-14 rounded-lg group transition-all duration-300 border-0"
                >
                  <ShoppingBag className="h-5 w-5 mr-2" />
                  <span>{text.shopCta}</span>
                  <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </motion.div>

              {/* Book Appointment Button */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full sm:w-auto"
              >
                <Button
                  onClick={() => navigationActions.bookSalon()}
                  className="w-full sm:w-auto bg-transparent border-2 border-[#F44A01] text-[#F44A01] hover:bg-[#FF6A00]/10 text-base font-semibold px-8 py-6 h-14 rounded-lg group transition-all duration-300"
                >
                  <Calendar className="h-5 w-5 mr-2 text-[#F44A01]" />
                  <span>{text.bookCta}</span>
                  <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform text-[#F44A01]" />
                </Button>
              </motion.div>
            </motion.div>

            {/* Stats Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1, duration: 1 }}
              className="grid grid-cols-3 gap-6 sm:gap-12 mb-10 max-w-xl"
            >
              <div className="text-left">
                <div className="text-2xl sm:text-3xl md:text-4xl font-regular text-white mb-1">
                  50K+
                </div>
                <div className="text-white text-xs sm:text-sm font-normal">
                  {text.statScans}
                </div>
              </div>
              <div className="text-left">
                <div className="text-2xl sm:text-3xl md:text-4xl font-regular text-white mb-1">
                  1K+
                </div>
                <div className="text-white text-xs sm:text-sm font-normal">
                  {text.statPartners}
                </div>
              </div>
              <div className="text-left">
                <div className="text-2xl sm:text-3xl md:text-4xl font-regular text-white mb-1">
                  10K+
                </div>
                <div className="text-white text-xs sm:text-sm font-normal">
                  {text.statProducts}
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Side - Hero Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="relative flex justify-center items-center"
          >
            <div className="hero-svg-wrap relative">
              <img
                src="/probeauty-hero.png"
                alt={language === "zh-CN" ? "美发服务展示" : "Beauty service showcase"}
                className="hero-svg-image"
              />
              {/* The original artwork contains two English badges. */}
              {language === "zh-CN" && (
                <div className="absolute inset-0 text-white text-center [container-type:inline-size]">
                  <div className="absolute left-0 top-[31%] flex h-[16.5%] w-[31%] flex-col items-center justify-center rounded-[2cqw] bg-linear-to-r from-stone-600 to-stone-800 text-[3cqw] leading-tight">
                    <span>{text.hairSpa}</span>
                    <span>{text.todayTime}</span>
                  </div>
                  <div className="absolute right-0 top-[69.2%] flex h-[12.5%] w-[28%] items-center justify-center rounded-[2cqw] bg-linear-to-r from-stone-800 to-stone-600 text-[2.7cqw]">
                    4.9 ★ {text.ratingLabel}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
