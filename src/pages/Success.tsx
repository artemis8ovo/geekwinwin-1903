import { ArrowLeft, RefreshCw, Copy, Check } from 'lucide-react';
import { useState } from 'react';
import { Nav } from '../components/Nav';
import { Footer } from '../components/Footer';
import { Button } from '../components/Button';
import { ACTIVITY_TYPES } from '../data/mock';
import { formatDateZh } from '../lib/format';
import { navigateAnchor, navigateHome } from '../lib/router';
import { loadSubmissionSnapshot } from '../lib/submission';

interface SuccessPageProps {
  id: string;
}

export function Success({ id }: SuccessPageProps) {
  const snapshot = loadSubmissionSnapshot(id);
  const [copied, setCopied] = useState(false);

  const typeLabel = snapshot
    ? ACTIVITY_TYPES.find((t) => t.id === snapshot.type)?.label ?? snapshot.type
    : null;

  function copy() {
    if (!id) return;
    navigator.clipboard
      ?.writeText(id)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 1600);
      })
      .catch(() => {});
  }

  return (
    <div id="success-anchor" className="bg-bg text-ink min-h-screen flex flex-col">
      <Nav />

      <main className="flex-1 pt-32 md:pt-40 pb-20">
        <div className="container-page max-w-2xl">
          {/* Check */}
          <div className="flex justify-center mb-10">
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-brand-500/20 blur-2xl animate-pulse-soft" />
              <div className="relative w-28 h-28 rounded-full bg-brand-500 flex items-center justify-center shadow-brand">
                <svg
                  width="56"
                  height="56"
                  viewBox="0 0 56 56"
                  fill="none"
                  aria-hidden
                >
                  <path
                    d="M14 28 L24 38 L42 18"
                    stroke="#FFFFFF"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{
                      strokeDasharray: 60,
                      strokeDashoffset: 0,
                      animation: 'check-draw 360ms cubic-bezier(0.16, 1, 0.3, 1) both',
                    }}
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* Headline */}
          <div className="text-center mb-10">
            <p className="eyebrow mb-3">已收到你的预约</p>
            <h1 className="display-tight font-display font-medium text-ink text-3xl md:text-5xl leading-tight">
              24 小时内会有人联系你。
            </h1>
            <p className="mt-4 text-ink-2 text-base md:text-lg">
              我们已经收到你的申请，工作时间我们尽量 2 小时之内回复。
            </p>
          </div>

          {/* Application ID */}
          <div className="card-surface p-5 md:p-6 flex items-center justify-between gap-4 mb-6">
            <div>
              <p className="text-[10px] uppercase tracking-widest2 text-ink-3 mb-1.5">
                申请编号 · BOOKING ID
              </p>
              <p className="font-display mono-num text-lg md:text-xl font-medium text-ink break-all">
                {id || 'GEEK1903-—'}
              </p>
            </div>
            <button
              type="button"
              onClick={copy}
              disabled={!id}
              className="shrink-0 inline-flex items-center gap-1.5 h-9 px-3 rounded-full border border-border hover:border-border-strong text-sm font-medium text-ink-2 hover:text-ink transition"
            >
              {copied ? <Check className="w-4 h-4 text-success" /> : <Copy className="w-4 h-4" />}
              {copied ? '已复制' : '复制'}
            </button>
          </div>

          {/* Receipt */}
          {snapshot && (
            <div className="card-surface p-6 md:p-8 mb-10">
              <p className="eyebrow mb-5">回执信息</p>
              <dl className="space-y-4 text-sm">
                <Row k="姓名" v={snapshot.name} />
                <Row k="公司 / 组织" v={snapshot.organisation} />
                <Row k="联系方式" v={snapshot.contact} />
                <Row k="活动名称" v={snapshot.eventName} />
                <Row k="活动类型" v={typeLabel ?? '—'} />
                <Row k="预约日期" v={formatDateZh(snapshot.date)} />
                <Row k="预计人数" v={`${snapshot.people} 人`} />
              </dl>
            </div>
          )}

          {!snapshot && (
            <div className="card-surface p-6 md:p-8 mb-10 text-sm text-ink-2">
              <p>没有找到本次提交的本地回执（页面可能被刷新或来自其它设备）。</p>
              <p className="mt-2">
                编号：<span className="font-mono text-ink">{id}</span>。我们会通过你提交时的联系方式找到你。
              </p>
            </div>
          )}

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              variant="primary"
              size="lg"
              leftIcon={<ArrowLeft className="w-4 h-4" />}
              onClick={navigateHome}
            >
              返回首页
            </Button>
            <Button
              variant="secondary"
              size="lg"
              leftIcon={<RefreshCw className="w-4 h-4" />}
              onClick={() => navigateAnchor('booking-section')}
            >
              再约一次
            </Button>
          </div>

          <p className="mt-10 text-center text-xs text-ink-3">
            — 极客跳动 · GeekWinWin 1903
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-border/60 last:border-0 pb-3 last:pb-0">
      <dt className="text-ink-3 shrink-0">{k}</dt>
      <dd className="text-ink text-right font-medium break-all">{v}</dd>
    </div>
  );
}
