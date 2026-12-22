import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  Check,
  Copy,
  Database,
  Lock,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import {
  BLUEPRINT_TEMPLATE,
  FIREBASE_CONFIG_SAMPLE,
  FIRESTORE_RULES_TEMPLATE,
  GIFT_BOXES,
} from '../data/giftContent';
import { LocalPreviewSubmission } from '../types';
import {
  clearLocalPreviewSubmissions,
  formatThaiDateTime,
  loadLocalPreviewSubmissions,
} from '../utils/sessionStorage';

interface AdminSetupPageProps {
  onBack: () => void;
}

interface CopyBlockProps {
  id: string;
  title: string;
  subtitle: string;
  code: string;
}

const CopyCodeBlock: React.FC<CopyBlockProps> = ({ id, title, subtitle, code }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard blocked in restricted context
    }
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-[#E5D7C9] bg-white">
      <div className="flex items-center justify-between gap-3 border-b border-[#EFE6DC] bg-[#FAF5EE] px-4 py-3">
        <div className="min-w-0">
          <p className="font-mono text-xs sm:text-sm font-medium text-[#4A3F3A] truncate">
            {title}
          </p>
          <p className="text-xs text-[#756760]">{subtitle}</p>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          aria-label={`คัดลอก ${id}`}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#DFCFC0] bg-white px-3.5 py-1.5 text-xs font-medium text-[#4A3F3A] hover:bg-[#FCECEF] hover:border-[#F2CFD6] transition-colors cursor-pointer whitespace-nowrap"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-[#527458]" aria-hidden="true" />
              <span>คัดลอกแล้ว</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
              <span>คัดลอกโค้ด</span>
            </>
          )}
        </button>
      </div>
      <pre className="overflow-x-auto bg-[#2F2A27] p-4 text-xs sm:text-[13px] leading-relaxed text-[#F5EDE6] font-mono">
        <code>{code}</code>
      </pre>
    </div>
  );
};

export const AdminSetupPage: React.FC<AdminSetupPageProps> = ({ onBack }) => {
  const [localEntries, setLocalEntries] = useState<LocalPreviewSubmission[]>([]);

  useEffect(() => {
    setLocalEntries(loadLocalPreviewSubmissions());
  }, []);

  const handleClearLocal = () => {
    clearLocalPreviewSubmissions();
    setLocalEntries([]);
  };

  const questionBoxes = GIFT_BOXES.filter((b) => b.type !== 'message');

  return (
    <section className="relative z-10 mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10 animate-soft-reveal">
      <div className="mb-6 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-full border border-[#E5D7C9] bg-white px-4 py-2 text-sm font-medium text-[#4A3F3A] hover:bg-[#FAF2E9] transition-colors cursor-pointer whitespace-nowrap"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>กลับไปหน้าเว็บไซต์</span>
        </button>
        <span className="text-xs text-[#8B7D76]">Owner Setup &amp; Admin Guide</span>
      </div>

      {/* Honest Firebase Not-Connected Notice */}
      <div className="keepsake-card rounded-[2rem] p-6 sm:p-8">
        <div className="flex items-start gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#FCECEF] text-[#BE5B6E]">
            <AlertCircle className="w-6 h-6" aria-hidden="true" />
          </div>
          <div className="space-y-2">
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#4A3F3A]">
              ยังไม่ได้เชื่อมต่อ Firebase Firestore &amp; Authentication
            </h1>
            <p className="text-sm sm:text-base text-[#5E514B] leading-[1.8]">
              เนื่องจากยังไม่ได้เปิดใช้งานการตั้งค่า Firebase ในโปรเจกต์นี้ ระบบจึง
              <strong className="font-semibold text-[#4A3F3A]">
                {' '}ไม่ได้สร้างระบบบันทึกปลอม และไม่ได้ใส่รหัสผ่าน Admin ไว้ใน Frontend
              </strong>
              {' '}เพื่อความปลอดภัยและเพื่อให้สอดคล้องกับเงื่อนไขที่กำหนดไว้ครับ
            </p>
            <p className="text-xs sm:text-sm text-[#756760] leading-relaxed">
              เมื่อเชื่อมต่อ Firebase และเปิดใช้งาน Google Authentication แล้ว
              หน้านี้จะเปลี่ยนเป็นหน้า Admin Login ที่อ่านคำตอบจาก Firestore จริงได้เฉพาะบัญชีเจ้าของเว็บเท่านั้น
            </p>
          </div>
        </div>

        {/* 3 Clear Pillars */}
        <div className="mt-7 grid grid-cols-1 gap-4 border-t border-[#EFE6DC] pt-6 sm:grid-cols-3">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#4A3F3A]">
              <Database className="w-4 h-4 text-[#6A8D70]" aria-hidden="true" />
              <span>Cloud Firestore</span>
            </div>
            <p className="text-xs sm:text-sm text-[#756760] leading-relaxed">
              สถานะปัจจุบัน: ยังไม่ได้เชื่อมต่อ (รอสร้างโปรเจกต์และฐานข้อมูล)
            </p>
          </div>
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#4A3F3A]">
              <Lock className="w-4 h-4 text-[#D47183]" aria-hidden="true" />
              <span>Firebase Authentication</span>
            </div>
            <p className="text-xs sm:text-sm text-[#756760] leading-relaxed">
              ไม่มีรหัสผ่าน Admin ในโค้ด Frontend ใช้ Google Sign-In + UID allowlist ใน Rules เท่านั้น
            </p>
          </div>
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#4A3F3A]">
              <ShieldCheck className="w-4 h-4 text-[#C69F58]" aria-hidden="true" />
              <span>Security Rules</span>
            </div>
            <p className="text-xs sm:text-sm text-[#756760] leading-relaxed">
              บุคคลทั่วไปส่งคำตอบได้ (create) แต่ไม่สามารถอ่านคำตอบของคนอื่นได้ (get/list เฉพาะ Admin)
            </p>
          </div>
        </div>
      </div>

      {/* Step-by-Step Firebase Setup Guide */}
      <div className="mt-8 space-y-6">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#4A3F3A]">
            ขั้นตอนการตั้งค่า Firebase ให้ใช้งานได้จริง
          </h2>
          <p className="mt-1 text-sm text-[#756760]">
            ทำตามลำดับด้านล่าง หรือพิมพ์บอกผมอีกครั้งว่า “ช่วยตั้งค่า Firebase ให้หน่อย” เพื่อเปิดหน้าต่างยืนยันการติดตั้งอัตโนมัติครับ
          </p>
        </div>

        <ol className="keepsake-card rounded-[2rem] p-6 sm:p-8 space-y-5 text-sm sm:text-base text-[#524640] leading-[1.8]">
          <li className="flex gap-3.5">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#FCECEF] text-xs font-bold text-[#BE5B6E] tabular-nums mt-0.5">
              1
            </span>
            <div>
              <strong className="font-semibold text-[#4A3F3A]">
                สร้างโปรเจกต์บน Firebase Console
              </strong>
              <p className="text-sm text-[#756760]">
                ไปที่ console.firebase.google.com → Create project → เปิดใช้งาน <strong>Cloud Firestore</strong> และ <strong>Authentication (Google Sign-In)</strong>
              </p>
            </div>
          </li>
          <li className="flex gap-3.5">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#EBF2EA] text-xs font-bold text-[#527458] tabular-nums mt-0.5">
              2
            </span>
            <div>
              <strong className="font-semibold text-[#4A3F3A]">
                เพิ่ม UID ของเจ้าของเว็บไว้ในคอลเล็กชัน admins
              </strong>
              <p className="text-sm text-[#756760]">
                หลัง Login ด้วย Google ครั้งแรก ให้คัดลอก User UID จากหน้า Authentication → สร้างเอกสารที่{' '}
                <code className="rounded bg-[#FAF2E9] px-1.5 py-0.5 text-xs text-[#4A3F3A]">
                  admins/&#123;YOUR_UID&#125;
                </code>{' '}
                พร้อมฟิลด์ <code className="rounded bg-[#FAF2E9] px-1.5 py-0.5 text-xs text-[#4A3F3A]">role: &quot;owner&quot;</code> และ <code className="rounded bg-[#FAF2E9] px-1.5 py-0.5 text-xs text-[#4A3F3A]">email</code> (ป้องกันการปลอมสิทธิ์จากฝั่ง Frontend 100%)
              </p>
            </div>
          </li>
          <li className="flex gap-3.5">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#FBF1E3] text-xs font-bold text-[#9C7A3C] tabular-nums mt-0.5">
              3
            </span>
            <div>
              <strong className="font-semibold text-[#4A3F3A]">
                Deploy ไฟล์ Security Rules และตรวจสอบ Schema
              </strong>
              <p className="text-sm text-[#756760]">
                นำกฎความปลอดภัยด้านล่างไปวางใน Firestore Rules แล้วกด Publish จากนั้นทดสอบว่าผู้ใช้ที่ไม่ใช่ Admin จะถูกปฏิเสธเมื่อพยายามอ่านคอลเล็กชัน{' '}
                <code className="rounded bg-[#FAF2E9] px-1.5 py-0.5 text-xs text-[#4A3F3A]">
                  eve_submissions
                </code>
              </p>
            </div>
          </li>
          <li className="flex gap-3.5">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#FCECEF] text-xs font-bold text-[#BE5B6E] tabular-nums mt-0.5">
              4
            </span>
            <div>
              <strong className="font-semibold text-[#4A3F3A]">
                เชื่อมต่อค่า Config และเปลี่ยนจุดบันทึกคำตอบ
              </strong>
              <p className="text-sm text-[#756760]">
                บันทึกค่า Web App Config ลงใน <code className="rounded bg-[#FAF2E9] px-1.5 py-0.5 text-xs text-[#4A3F3A]">firebase-applet-config.json</code> (อย่าใส่รหัสผ่าน Admin) และบันทึกคำตอบด้วย <code className="rounded bg-[#FAF2E9] px-1.5 py-0.5 text-xs text-[#4A3F3A]">serverTimestamp()</code> เพื่อป้องกันการปลอมวันที่และเวลา
              </p>
            </div>
          </li>
        </ol>

        {/* Copy-ready templates */}
        <CopyCodeBlock
          id="firestore.rules"
          title="firestore.rules"
          subtitle="กฎความปลอดภัย Firestore (Strict schema + Server timestamp + Admin-only reads)"
          code={FIRESTORE_RULES_TEMPLATE}
        />

        <CopyCodeBlock
          id="firebase-blueprint.json"
          title="firebase-blueprint.json"
          subtitle="โครงสร้างข้อมูลสำหรับคอลเล็กชัน eve_submissions และ admins"
          code={BLUEPRINT_TEMPLATE}
        />

        <CopyCodeBlock
          id="firebase-applet-config.json"
          title="firebase-applet-config.json (ตัวอย่าง)"
          subtitle="แทนที่ด้วยค่าจาก Project Settings ของ Firebase Console"
          code={FIREBASE_CONFIG_SAMPLE}
        />
      </div>

      {/* Clearly-labeled Local Browser Preview Section */}
      <div className="mt-10 keepsake-card rounded-[2rem] p-6 sm:p-8">
        <div className="flex flex-col gap-3 border-b border-[#EFE6DC] pb-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-xl font-bold text-[#4A3F3A]">
              ตัวอย่างคำตอบในเบราว์เซอร์นี้เท่านั้น (Local Preview)
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-[#756760]">
              ข้อมูลด้านล่างเก็บไว้เฉพาะใน localStorage ของอุปกรณ์นี้เพื่อใช้ทดสอบหน้าเกม{' '}
              <strong>ไม่ใช่ข้อมูลจาก Firebase และจะไม่เห็นคำตอบจากมือถือของอีฟ</strong>
            </p>
          </div>
          {localEntries.length > 0 && (
            <button
              type="button"
              onClick={handleClearLocal}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#F2CFD6] bg-[#FCECEF] px-4 py-2 text-xs font-medium text-[#A54A5C] hover:bg-[#F8DCE1] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>ล้างข้อมูลทดสอบ</span>
            </button>
          )}
        </div>

        {localEntries.length === 0 ? (
          <div className="py-10 text-center text-sm text-[#8B7D76]">
            ยังไม่มีคำตอบทดสอบในเบราว์เซอร์นี้ ลองกลับไปเปิดกล่องของขวัญครบ 5 ใบเพื่อดูตัวอย่างรูปแบบการแสดงคำตอบแยกตามคำถามได้เลยครับ
          </div>
        ) : (
          <div className="mt-5 space-y-5">
            {localEntries.map((entry, idx) => (
              <div
                key={entry.id}
                className="rounded-2xl border border-[#EDE3D8] bg-[#FFFBF5] p-5"
              >
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#EFE6DC] pb-3 text-xs text-[#756760]">
                  <span className="font-semibold text-[#4A3F3A] tabular-nums">
                    รอบทดสอบที่ {localEntries.length - idx}
                  </span>
                  <span className="tabular-nums">
                    {formatThaiDateTime(entry.submittedAt)} · Local Only
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {questionBoxes.map((box) => {
                    const ans = entry.answers[box.id];
                    return (
                      <div key={box.id} className="space-y-1">
                        <p className="text-xs font-medium text-[#8B7D76]">
                          {box.subtitle} · {box.title}
                        </p>
                        <p className="text-xs text-[#6E6059] leading-relaxed">
                          {box.question}
                        </p>
                        {!ans || ans.skipped ? (
                          <p className="text-sm italic text-[#988B84]">ข้ามคำถามนี้</p>
                        ) : (
                          <div className="space-y-1">
                            {ans.selectedOption && (
                              <p className="text-sm font-semibold text-[#B85C6E]">
                                {ans.selectedOption}
                              </p>
                            )}
                            {ans.customText && (
                              <p className="text-sm text-[#4A3F3A] whitespace-pre-wrap rounded-xl bg-white border border-[#EFE6DC] px-3 py-2">
                                {ans.customText}
                              </p>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
