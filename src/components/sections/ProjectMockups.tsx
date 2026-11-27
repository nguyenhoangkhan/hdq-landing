"use client";

import React from "react";
import type { CaseStudyItem, TemplateItem } from "@/content/projects";

export function CaseStudyMockup({
  type,
}: {
  type: CaseStudyItem["mockupType"];
}) {
  return (
    <figure className="mockup-stage flex flex-col gap-2.5 h-full">
      {type === "storefront" && (
        <div className="rounded-2xl border border-border bg-bg-alt p-4 sm:p-5 flex-1 flex flex-col justify-between shadow-inner text-ink">
          {/* Top bar */}
          <div className="flex items-center justify-between gap-3 pb-3 border-b border-border">
            <div className="flex items-center gap-2 text-xs font-bold text-brand-700">
              <span className="w-2.5 h-2.5 rounded-full bg-brand-600" />
              <span>Cổng Bán Hàng Đa Kênh</span>
            </div>
            <span className="px-2.5 py-0.5 rounded-full bg-white border border-border text-xs font-semibold text-brand-700">
              Đồng bộ kho
            </span>
          </div>

          {/* Navigation tabs */}
          <div className="mt-3 flex flex-wrap gap-2 text-xs font-semibold">
            <span className="px-3 py-1 rounded-lg bg-brand-600 text-white">
              Đơn hàng mới
            </span>
            <span className="px-3 py-1 rounded-lg bg-white border border-border text-ink">
              Danh mục sản phẩm
            </span>
            <span className="px-3 py-1 rounded-lg bg-white border border-border text-ink">
              Thanh toán
            </span>
          </div>

          {/* Order management table */}
          <div className="mt-3 rounded-xl bg-white border border-border overflow-hidden">
            <div className="grid grid-cols-12 gap-2 px-3 py-2 bg-brand-50 border-b border-border text-xs font-bold text-brand-800">
              <span className="col-span-4">Mã đơn</span>
              <span className="col-span-4">Kênh bán</span>
              <span className="col-span-4 text-right">Trạng thái</span>
            </div>
            <div className="divide-y divide-border text-xs">
              <div className="grid grid-cols-12 gap-2 px-3 py-2.5 items-center">
                <span className="col-span-4 font-semibold text-ink">
                  Đơn trực tuyến
                </span>
                <span className="col-span-4 text-muted">Website B2C</span>
                <span className="col-span-4 text-right">
                  <span className="inline-block px-2 py-0.5 rounded-full bg-brand-50 border border-brand-200 text-brand-700 font-semibold">
                    Đã thanh toán
                  </span>
                </span>
              </div>
              <div className="grid grid-cols-12 gap-2 px-3 py-2.5 items-center">
                <span className="col-span-4 font-semibold text-ink">
                  Đơn đại lý
                </span>
                <span className="col-span-4 text-muted">Cổng B2B</span>
                <span className="col-span-4 text-right">
                  <span className="inline-block px-2 py-0.5 rounded-full bg-bg-alt border border-border text-ink font-semibold">
                    Đang xuất kho
                  </span>
                </span>
              </div>
              <div className="grid grid-cols-12 gap-2 px-3 py-2.5 items-center">
                <span className="col-span-4 font-semibold text-ink">
                  Đơn giao nhanh
                </span>
                <span className="col-span-4 text-muted">Sàn TMĐT</span>
                <span className="col-span-4 text-right">
                  <span className="inline-block px-2 py-0.5 rounded-full bg-brand-600 text-white font-semibold">
                    Hoàn tất
                  </span>
                </span>
              </div>
            </div>
          </div>

          {/* Footer status bar */}
          <div className="mt-3 rounded-xl bg-white border border-border px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-ink">
              Kho trung tâm &amp; Giao vận
            </span>
            <span className="font-semibold text-brand-700">
              Cổng API trực tuyến
            </span>
          </div>
        </div>
      )}

      {type === "ai-crm" && (
        <div className="rounded-2xl border border-brand-200 bg-white text-ink p-4 sm:p-5 flex-1 flex flex-col justify-between shadow-lg">
          <div className="flex items-center justify-between pb-3 border-b border-border">
            <span className="text-xs font-bold text-brand-700">
              Luồng Trợ lý AI → CRM Doanh nghiệp
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-700 bg-brand-50 px-2.5 py-0.5 rounded-full border border-brand-200">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan" />
              Trực tuyến
            </span>
          </div>

          {/* Conversation preview */}
          <div className="mt-3 space-y-2.5 text-xs">
            <div className="rounded-xl bg-bg-alt border border-border p-3">
              <p className="font-bold text-brand-700">Khách hàng</p>
              <p className="mt-1 text-ink leading-relaxed">
                Cần tư vấn giải pháp quản lý bán hàng đa kênh cho hệ thống phân
                phối.
              </p>
            </div>

            <div className="rounded-xl bg-brand-700 text-white p-3 ml-5">
              <p className="font-bold text-brand-100">Trợ lý AI HDQ</p>
              <p className="mt-1 leading-relaxed">
                Đã ghi nhận nhu cầu giải pháp DMS &amp; đồng bộ sang bộ phận tư
                vấn kỹ thuật.
              </p>
            </div>
          </div>

          {/* Flow nodes */}
          <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs font-semibold">
            <div className="rounded-xl bg-bg-alt border border-border py-2 px-2 text-ink">
              Tiếp nhận
            </div>
            <div className="rounded-xl bg-brand-50 border border-brand-200 py-2 px-2 text-brand-700">
              Phân loại AI
            </div>
            <div className="rounded-xl bg-brand-600 py-2 px-2 text-white">
              Hồ sơ CRM
            </div>
          </div>

          {/* CRM Ticket output */}
          <div className="mt-3 rounded-xl bg-bg-alt border border-border p-3 flex items-center justify-between gap-2 text-xs">
            <div>
              <p className="font-bold text-ink">Phiếu yêu cầu tự động</p>
              <p className="text-muted">Phân công chuyên viên phụ trách</p>
            </div>
            <span className="px-2.5 py-1 rounded-lg bg-white border border-brand-200 font-semibold text-brand-700 shrink-0">
              Webhook
            </span>
          </div>
        </div>
      )}

      {type === "db-cluster" && (
        <div className="rounded-2xl border border-brand-200 bg-white p-4 sm:p-5 flex-1 flex flex-col justify-between shadow-soft text-ink">
          <div className="flex items-center justify-between pb-3 border-b border-border">
            <span className="text-xs font-bold text-brand-700">
              Kiến trúc Cụm CSDL Phân tán
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-brand-50 border border-brand-200 text-xs font-semibold text-brand-700">
              High Availability
            </span>
          </div>

          {/* Cluster topology */}
          <div className="mt-3 rounded-xl bg-bg-alt border border-border p-3 space-y-3">
            <div className="mx-auto w-fit px-4 py-1.5 rounded-xl bg-brand-700 text-white text-xs font-bold">
              Cụm CSDL Chính (Primary)
            </div>
            <div className="grid grid-cols-3 gap-2 text-center text-xs font-semibold">
              <div className="rounded-xl bg-white border border-brand-200 p-2">
                <p className="text-brand-700">Nút Đọc</p>
                <p className="text-muted font-normal mt-0.5">Cân bằng tải</p>
              </div>
              <div className="rounded-xl bg-white border border-brand-200 p-2">
                <p className="text-brand-700">Bộ nhớ đệm</p>
                <p className="text-muted font-normal mt-0.5">Redis Cluster</p>
              </div>
              <div className="rounded-xl bg-white border border-brand-200 p-2">
                <p className="text-brand-700">Chỉ mục</p>
                <p className="text-muted font-normal mt-0.5">Tìm kiếm</p>
              </div>
            </div>
          </div>

          {/* Backup & monitoring table */}
          <div className="mt-3 rounded-xl bg-bg-alt border border-border p-3 space-y-2 text-xs">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-ink">
                Sao lưu tự động định kỳ
              </span>
              <span className="px-2 py-0.5 rounded-md bg-white border border-brand-200 font-semibold text-brand-700">
                Đang hoạt động
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-semibold text-ink">
                Giám sát truy vấn chậm
              </span>
              <span className="px-2 py-0.5 rounded-md bg-brand-600 font-semibold text-white">
                Đã tối ưu
              </span>
            </div>
          </div>
        </div>
      )}

      <figcaption className="text-xs font-medium text-center opacity-80">
        Hình minh hoạ giao diện
      </figcaption>
    </figure>
  );
}

export function TemplateThumbnail({
  variant,
}: {
  variant: TemplateItem["variant"];
}) {
  return (
    <div className="relative h-36 rounded-2xl border border-border bg-bg-alt p-3.5 overflow-hidden flex flex-col justify-between">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-brand-300" />
          <span className="w-2 h-2 rounded-full bg-brand-400" />
          <span className="w-2 h-2 rounded-full bg-brand-600" />
        </div>
        <span className="text-xs font-semibold text-brand-700 uppercase tracking-wide">
          {variant}
        </span>
      </div>

      {variant === "intranet" && (
        <div className="grid grid-cols-4 gap-2 h-22">
          <div className="col-span-1 rounded-lg bg-brand-700 p-2 flex flex-col justify-between text-white text-xs font-semibold">
            <span>Menu</span>
            <span className="text-brand-200">SSO</span>
          </div>
          <div className="col-span-3 grid grid-cols-2 gap-2">
            <div className="rounded-lg bg-white border border-border p-2 text-xs font-semibold text-ink">
              Phê duyệt
            </div>
            <div className="rounded-lg bg-white border border-border p-2 text-xs font-semibold text-ink">
              Tài liệu
            </div>
            <div className="col-span-2 rounded-lg bg-white border border-border px-2 py-1.5 text-xs text-muted flex items-center justify-between">
              <span>Quy trình nội bộ</span>
              <span className="text-brand-700 font-semibold">Role-based</span>
            </div>
          </div>
        </div>
      )}

      {variant === "ecommerce" && (
        <div className="space-y-2">
          <div className="h-8 rounded-lg bg-brand-700 px-3 flex items-center justify-between text-white text-xs font-semibold">
            <span>Gian hàng B2B / B2C</span>
            <span>Giỏ hàng</span>
          </div>
          <div className="grid grid-cols-3 gap-2 h-12">
            <div className="rounded-md bg-white border border-border p-1.5 text-xs font-medium text-ink flex items-end">
              Danh mục
            </div>
            <div className="rounded-md bg-white border border-border p-1.5 text-xs font-medium text-ink flex items-end">
              Đặt nhanh
            </div>
            <div className="rounded-md bg-white border border-border p-1.5 text-xs font-medium text-brand-700 flex items-end">
              API Pay
            </div>
          </div>
        </div>
      )}

      {variant === "dashboard" && (
        <div className="grid grid-cols-3 gap-2 h-22 items-end">
          <div className="col-span-2 rounded-lg bg-white border border-border p-2.5 h-full flex items-end gap-2">
            <div className="w-1/4 h-5 rounded-t bg-brand-200" />
            <div className="w-1/4 h-10 rounded-t bg-brand-400" />
            <div className="w-1/4 h-8 rounded-t bg-brand-300" />
            <div className="w-1/4 h-14 rounded-t bg-brand-600" />
          </div>
          <div className="col-span-1 rounded-lg bg-white border border-border h-full flex flex-col items-center justify-center gap-1">
            <div className="w-9 h-9 rounded-full border-4 border-brand-600 border-t-accent-cyan" />
            <span className="text-xs font-semibold text-brand-700">KPI</span>
          </div>
        </div>
      )}

      {variant === "wms" && (
        <div className="space-y-2">
          <div className="rounded-md bg-white border border-border px-2.5 py-1.5 flex items-center justify-between text-xs">
            <span className="font-semibold text-ink">Phiếu nhập kho</span>
            <span className="text-brand-700 font-semibold">SKU</span>
          </div>
          <div className="rounded-md bg-white border border-border px-2.5 py-1.5 flex items-center justify-between text-xs">
            <span className="font-semibold text-ink">Kiểm kê định kỳ</span>
            <span className="text-brand-700 font-semibold">Cảnh báo</span>
          </div>
        </div>
      )}

      {variant === "saas" && (
        <div className="flex flex-col items-center justify-center h-22 space-y-2 rounded-xl bg-white border border-border p-3">
          <span className="text-xs font-bold text-ink">
            Trang giới thiệu giải pháp
          </span>
          <span className="px-4 py-1 rounded-full bg-brand-600 text-white text-xs font-semibold">
            Đăng ký Demo
          </span>
        </div>
      )}

      {variant === "search" && (
        <div className="space-y-2">
          <div className="h-8 rounded-full bg-white border border-brand-300 px-3 flex items-center justify-between text-xs">
            <span className="text-muted">Nhập mã hồ sơ...</span>
            <span className="px-2 py-0.5 rounded-full bg-brand-600 text-white font-semibold">
              Tra cứu
            </span>
          </div>
          <div className="h-11 rounded-lg bg-white border border-border px-3 flex items-center text-xs font-medium text-ink">
            Kết quả trạng thái xử lý
          </div>
        </div>
      )}

      {variant === "corporate" && (
        <div className="grid grid-cols-12 gap-2 h-22">
          <div className="col-span-7 rounded-lg bg-white border border-border p-2.5 flex flex-col justify-between text-xs">
            <span className="font-bold text-ink">Hồ sơ năng lực</span>
            <span className="text-muted">Nhà máy &amp; Chứng nhận</span>
          </div>
          <div className="col-span-5 rounded-lg bg-brand-100 border border-brand-200 flex items-center justify-center">
            <div className="w-7 h-7 bg-brand-600 hdq-slant" />
          </div>
        </div>
      )}

      {variant === "edtech" && (
        <div className="grid grid-cols-2 gap-2 h-22">
          <div className="rounded-lg bg-white border border-border p-2.5 flex flex-col justify-between text-xs">
            <span className="font-bold text-brand-700">Khóa học</span>
            <span className="text-muted">Lịch học LMS</span>
          </div>
          <div className="rounded-lg bg-white border border-border p-2.5 flex flex-col justify-between text-xs">
            <span className="font-bold text-brand-700">Tài liệu</span>
            <span className="text-muted">Tiến độ học</span>
          </div>
        </div>
      )}
    </div>
  );
}
