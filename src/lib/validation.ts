import type { BookingFormValues } from '../types';

export type FieldErrors = Partial<Record<keyof BookingFormValues, string>>;

const PHONE_RE = /^1[3-9]\d{9}$/;
const WECHAT_RE = /^[A-Za-z0-9_-]{6,}$/;

export function validateBooking(values: BookingFormValues, occupiedDates: string[]): FieldErrors {
  const errs: FieldErrors = {};

  if (!values.date) {
    errs.date = '请选择预约日期';
  } else if (occupiedDates.includes(values.date)) {
    errs.date = '该日期已被占用，请改天';
  }

  if (!values.type) errs.type = '请选择活动类型';

  if (!values.people || values.people < 5) {
    errs.people = '预计人数至少 5 人';
  } else if (values.people > 200) {
    errs.people = '人数较多，请联系运营单独沟通';
  }

  if (!values.name || values.name.trim().length < 1) {
    errs.name = '请填写姓名';
  } else if (values.name.trim().length > 20) {
    errs.name = '姓名不要超过 20 字';
  }

  if (!values.organisation || values.organisation.trim().length < 1) {
    errs.organisation = '请填写公司或组织';
  } else if (values.organisation.trim().length > 40) {
    errs.organisation = '组织名过长（≤40 字）';
  }

  const contact = values.contact.trim();
  if (!contact) {
    errs.contact = '请填写手机号或微信号';
  } else if (!PHONE_RE.test(contact) && !WECHAT_RE.test(contact)) {
    errs.contact = '手机号需 11 位，或微信号 ≥ 6 位';
  }

  if (!values.eventName || values.eventName.trim().length < 4) {
    errs.eventName = '活动名称至少 4 字';
  } else if (values.eventName.trim().length > 30) {
    errs.eventName = '活动名称不超过 30 字';
  }

  if (values.eventIntro && values.eventIntro.length > 200) {
    errs.eventIntro = '活动介绍不超过 200 字';
  }

  return errs;
}

export function hasErrors(errs: FieldErrors): boolean {
  return Object.values(errs).some(Boolean);
}
