import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { ACTIVITY_TYPES, OCCUPIED_DATES, appendSubmissionId, generateBookingId } from '../data/mock';
import { describePeople, formatDateZh } from '../lib/format';
import { hasErrors, validateBooking } from '../lib/validation';
import { Button } from './Button';
import { DatePicker } from './DatePicker';
import { Input } from './Input';
import { Pill } from './Pill';
import { Reveal } from './Reveal';
import { Textarea } from './Textarea';
import { navigateSuccess } from '../lib/router';
import { saveSubmissionSnapshot } from '../lib/submission';
import type { ActivityType, BookingFormValues, BookingSubmission } from '../types';

const initialValues: BookingFormValues = {
  date: '',
  type: '' as ActivityType,
  people: 30,
  name: '',
  organisation: '',
  contact: '',
  eventName: '',
  eventIntro: '',
};

export function Booking() {
  const [values, setValues] = useState<BookingFormValues>(initialValues);
  const [errors, setErrors] = useState<ReturnType<typeof validateBooking>>({});
  const [submitting, setSubmitting] = useState(false);

  function setField<K extends keyof BookingFormValues>(key: K, val: BookingFormValues[K]) {
    setValues((prev) => ({ ...prev, [key]: val }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const v = { ...values, type: values.type as ActivityType };
    const errs = validateBooking(v, OCCUPIED_DATES);
    setErrors(errs);
    if (hasErrors(errs)) return;

    setSubmitting(true);
    // Simulate network round-trip (mock backend)
    await new Promise((r) => setTimeout(r, 700));

    const id = generateBookingId();
    appendSubmissionId(id);

    const submission: BookingSubmission = {
      ...v,
      id,
      submittedAt: new Date().toISOString(),
    };
    saveSubmissionSnapshot(submission);

    setSubmitting(false);
    navigateSuccess(id);
  }

  return (
    <section id="booking-section" className="section">
      <div className="container-page">
        <Reveal>
          <div className="mb-12 md:mb-16 max-w-3xl">
            <p className="eyebrow mb-4">REQUEST · 申请预约</p>
            <h2 className="display-tight font-display font-medium text-ink text-[clamp(2rem,5vw,3.5rem)] leading-[1.05]">
              预约 GeekWinWin 1903。
            </h2>
            <p className="mt-4 text-ink-2 text-base md:text-lg">
              填完下面这些，<span className="text-ink font-semibold">24 小时内</span>我就会联系你。已占用日期会自动禁用。
            </p>
          </div>
        </Reveal>

        <form onSubmit={handleSubmit} noValidate>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
            {/* Left: dates / type / people */}
            <div className="lg:col-span-5 space-y-12">
              <Reveal>
                <div>
                  <p className="field-label">① 预约日期</p>
                  <DatePicker
                    value={values.date}
                    onChange={(d) => setField('date', d)}
                    occupied={OCCUPIED_DATES}
                  />
                  {values.date && (
                    <p className="mt-3 text-sm text-brand-500 font-medium">
                      已选 · {formatDateZh(values.date)}
                    </p>
                  )}
                  {errors.date && <p className="field-error">{errors.date}</p>}
                </div>
              </Reveal>

              <Reveal delay={80}>
                <div>
                  <p className="field-label">② 活动类型</p>
                  <div className="flex flex-wrap gap-2">
                    {ACTIVITY_TYPES.map((t) => (
                      <Pill
                        key={t.id}
                        label={t.label}
                        selected={values.type === t.id}
                        onClick={() => setField('type', t.id)}
                      />
                    ))}
                  </div>
                  {errors.type && <p className="field-error">{errors.type}</p>}
                  {values.type && (
                    <p className="mt-3 text-xs text-ink-2">
                      {ACTIVITY_TYPES.find((t) => t.id === values.type)?.description}
                    </p>
                  )}
                </div>
              </Reveal>

              <Reveal delay={160}>
                <div>
                  <p className="field-label">③ 预计人数</p>
                  <div className="flex items-center gap-4">
                    <input
                      type="range"
                      min={5}
                      max={200}
                      step={5}
                      value={values.people}
                      onChange={(e) => setField('people', Number(e.target.value))}
                      className="flex-1 accent-brand-500 h-2"
                      aria-label="预计人数"
                    />
                    <input
                      type="number"
                      min={5}
                      max={200}
                      step={5}
                      value={values.people}
                      onChange={(e) => setField('people', Number(e.target.value))}
                      className="w-20 h-11 rounded-sm border border-border bg-surface px-3 text-right font-display mono-num text-xl font-medium text-ink focus:border-brand-500 focus:outline-none"
                      aria-label="预计人数数字输入"
                    />
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <p className="text-xs text-ink-3">5 — 200 人，步长 5</p>
                    <p className="text-xs text-ink-2 font-medium">{describePeople(values.people)}</p>
                  </div>
                  {errors.people && <p className="field-error">{errors.people}</p>}
                </div>
              </Reveal>
            </div>

            {/* Right: form */}
            <div className="lg:col-span-7">
              <Reveal delay={120}>
                <div className="card-surface p-6 md:p-10 shadow-sm">
                  <p className="field-label">④ 申请信息</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5">
                    <Input
                      label="姓名"
                      placeholder="怎么称呼你"
                      value={values.name}
                      onChange={(e) => setField('name', e.target.value)}
                      error={errors.name}
                      autoComplete="name"
                    />
                    <Input
                      label="公司 / 组织"
                      placeholder="例如：某某工作室"
                      value={values.organisation}
                      onChange={(e) => setField('organisation', e.target.value)}
                      error={errors.organisation}
                    />
                    <Input
                      label="联系方式"
                      placeholder="手机号（11 位）或微信号"
                      value={values.contact}
                      onChange={(e) => setField('contact', e.target.value)}
                      error={errors.contact}
                      autoComplete="tel"
                      wrapperClassName="sm:col-span-2"
                    />
                    <Input
                      label="活动名称"
                      placeholder="例如：AI 出海的工作坊"
                      value={values.eventName}
                      onChange={(e) => setField('eventName', e.target.value)}
                      error={errors.eventName}
                      wrapperClassName="sm:col-span-2"
                      maxLength={30}
                    />
                    <Textarea
                      label="活动介绍（选填）"
                      placeholder="简单说说流程、目标受众、可加一句你想见到的朋友。"
                      value={values.eventIntro}
                      onChange={(e) => setField('eventIntro', e.target.value)}
                      error={errors.eventIntro}
                      maxLength={200}
                      showCounter
                      wrapperClassName="sm:col-span-2"
                    />
                  </div>

                  <div className="mt-8 flex flex-col gap-4">
                    <p className="text-xs text-ink-3">
                      提交即表示你同意我们通过你填写的联系方式联系你。本 Demo 不存储任何后端数据。
                    </p>
                    <Button
                      type="submit"
                      variant="brand"
                      size="lg"
                      fullWidth
                      loading={submitting}
                      rightIcon={!submitting ? <ArrowRight className="w-4 h-4" /> : undefined}
                    >
                      提交预约
                    </Button>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
