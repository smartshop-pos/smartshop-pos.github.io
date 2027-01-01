// SMART SHOP POS — Owner Financial Reports Lazy Bundle (v75)
// Loaded lazily & non-blockingly for owners only (zero download for cashiers/employees)
// Uses `var` for all top-level bindings so re-evaluation is 100% safe.
window.__appReportsVersion = 75;

    function __skyRealShowCockpitHub(pushHist = false) {
      activeCockpitSub = 'hub';
      document.getElementById('ck-hub')?.classList.remove('hidden');
      ['overview', 'performance', 'top_items', 'income', 'balance', 'debts', 'cashflow'].forEach(k => {
        document.getElementById('ck-sub-' + k)?.classList.add('hidden');
      });
      document.getElementById('sub-screen-title').textContent = '📊 التقارير المالية';
      if (pushHist) pushAppHistoryState({ sec: 'cockpit', sub: 'hub', title: 'التقارير المالية' });
    }

    function __skyRealOpenCockpitSub(subKey, fromPop = false) {
      if (me?.role !== 'owner') return;
      activeCockpitSub = subKey;
      syncAllReportCurrButtons();
      document.getElementById('ck-hub')?.classList.add('hidden');
      ['overview', 'performance', 'top_items', 'income', 'balance', 'debts', 'cashflow'].forEach(k => {
        document.getElementById('ck-sub-' + k)?.classList.toggle('hidden', k !== subKey);
      });
      const titles = {
        overview: '📊 الموقف المالي',
        performance: '📈 مقارنة أداء المحل',
        top_items: '🏆 المواد الأكثر ربحية',
        income: '📑 الأرباح والمصاريف',
        balance: '🏛️ ثروة المحل',
        debts: '👥 الذمم والسيولة',
        cashflow: '💧 حركة الكاش والسيولة'
      };
      const titleTxt = titles[subKey] || 'التقارير المالية';
      document.getElementById('sub-screen-title').textContent = titleTxt;
      if (subKey === 'overview') { toggleSmartFilterBar('ov', false); loadStoreCockpit(); }
      else if (subKey === 'performance') { toggleSmartFilterBar('perf', false); loadPerformanceReport(); }
      else if (subKey === 'top_items') { toggleSmartFilterBar('top', false); loadTopItemsReport(); }
      else if (subKey === 'income') { toggleSmartFilterBar('inc', false); loadIncomeStatement(); }
      else if (subKey === 'balance') { toggleSmartFilterBar('bs', false); loadBalanceSheet(); }
      else if (subKey === 'debts') loadDebtsAndLiquidity();
      else if (subKey === 'cashflow') { toggleSmartFilterBar('cf', false); loadCashFlowReport(); }
      if (!fromPop) pushAppHistoryState({ sec: 'cockpit', sub: subKey, title: titleTxt });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    async function jumpToFxRevaluationFromAlert() {
      if (!(await confirmLeaveUnsavedInvoice())) return;
      applyStoreRoute({ sec: 'manage', sub: 'fx', title: 'إعادة التقييم' });
      pushAppHistoryState({ sec: 'manage', sub: 'fx', title: 'إعادة التقييم' }, false);
      setTimeout(() => previewFxRevaluation(), 180);
    }

    // --- 1) 📊 الموقف المالي (عرض ذكي حسب سياسة المحل + الحفاظ على الفعلي بالدولار) ---
    function toggleOverviewCurrency() {
      ovDisplayCurr = (ovDisplayCurr === 'SYP') ? 'USD' : 'SYP';
      syncCurrencyToggleBtn('btn-ov-curr', ovDisplayCurr);
      renderOverviewCards();
    }

    async function loadStoreCockpit() {
      if (me?.role !== 'owner') return;
      const f = document.getElementById('ck-from')?.value || null;
      const t = document.getElementById('ck-to')?.value || null;
      const { data, error } = await sb.rpc('rpc_get_shop_financial_cockpit', { p_date_from: f, p_date_to: t });
      if (error || !data) {
        toast('تعذّر تحميل الموقف المالي: ' + (error?.message || 'لا توجد استجابة من السيرفر'), 'error');
        return;
      }
      lastOverviewData = data;
      renderOverviewCards();
    }

    async function drillDownFromOverview(target) {
      if (me?.role !== 'owner') return;
      if (target === 'income') { openCockpitSub('income'); return; }
      if (target === 'balance') { openCockpitSub('balance'); return; }
      if (target === 'debts') { openCockpitSub('debts'); return; }
      if (target === 'cashbox') {
        applyStoreRoute({ sec: 'cashbox', sub: 'statement', title: 'كشف الصندوق' });
        pushAppHistoryState({ sec: 'cashbox', sub: 'statement', title: 'كشف الصندوق' });
        return;
      }
      if (target === 'stock') {
        applyStoreRoute({ sec: 'items', sub: 'stock', title: 'موجودات المخزن' });
        pushAppHistoryState({ sec: 'items', sub: 'stock', title: 'موجودات المخزن' });
        return;
      }
      if (target === 'sales' || target === 'purchases') {
        const mode = target === 'purchases' ? 'purchases' : 'sales';
        const title = mode === 'purchases' ? 'سجل المشتريات' : 'سجل المبيعات';
        const f = document.getElementById('ck-from')?.value || '';
        const t = document.getElementById('ck-to')?.value || '';
        const lf = document.getElementById('inv-log-from');
        const lt = document.getElementById('inv-log-to');
        if (lf) lf.value = f;
        if (lt) lt.value = t;
        applyStoreRoute({ sec: 'invoices', sub: 'log', mode, title });
        pushAppHistoryState({ sec: 'invoices', sub: 'log', mode, title });
      }
    }

    function applySmartDualCard({ cardId = '', dualId, sypBoxId, usdBoxId, sypValId, usdValId, footId, eqLblId, eqValId, sypAmt, usdAmt, eqUsd, dispCurr, rate, usdDec = 2 }) {
      const sypNum = Number(sypAmt || 0);
      const usdNum = Number(usdAmt || 0);
      const hasSyp = Math.abs(sypNum) > 0.5;
      const hasUsd = Math.abs(usdNum) > 0.005;

      let showSyp = hasSyp || (!hasUsd && dispCurr === 'SYP');
      let showUsd = hasUsd || (!hasSyp && dispCurr === 'USD');
      if (!showSyp && !showUsd) {
        showSyp = (dispCurr === 'SYP');
        showUsd = (dispCurr === 'USD');
      }

      const bothActive = Boolean(showSyp && showUsd);
      const dualEl = document.getElementById(dualId);
      document.getElementById(sypBoxId)?.classList.toggle('hidden', !showSyp);
      document.getElementById(usdBoxId)?.classList.toggle('hidden', !showUsd);
      if (dualEl) dualEl.classList.toggle('fc-single', !bothActive);
      if (cardId) {
        document.getElementById(cardId)?.classList.toggle('ov-span-full', bothActive);
      }

      const sEl = document.getElementById(sypValId);
      if (sEl) sEl.innerHTML = fmtSypHtml(sypNum, 0);
      const uEl = document.getElementById(usdValId);
      if (uEl) uEl.innerHTML = fmtUsdHtml(usdNum, usdDec);

      const needFoot = (showSyp && showUsd) || (showSyp && !showUsd && dispCurr === 'USD') || (showUsd && !showSyp && dispCurr === 'SYP');
      const footEl = document.getElementById(footId);
      if (footEl) footEl.classList.toggle('hidden', !needFoot);
      const eqLbl = document.getElementById(eqLblId);
      if (eqLbl) eqLbl.textContent = dispCurr === 'SYP' ? 'الإجمالي المعادل بالليرة' : 'الإجمالي المعادل بالدولار';
      const eqVal = document.getElementById(eqValId);
      if (eqVal) eqVal.innerHTML = fmtReportMoneyHtml(eqUsd, dispCurr, rate);
    }

    function renderOverviewCards() {
      if (!lastOverviewData) return;
      const data = lastOverviewData;
      const dispCurr = ovDisplayCurr;
      const rate = Math.max(1, Number(data.exchange_rate || storeCfg.exchange_rate || 15000));
      const fm = v => fmtReportMoney(v, dispCurr, rate);
      const fmHtml = v => fmtReportMoneyHtml(v, dispCurr, rate);
      syncCurrencyToggleBtn('btn-ov-curr', dispCurr);
      syncSmartFilterPills('ov');

      const fxAlert = document.getElementById('ck-fx-smart-alert');
      const fxTxt = document.getElementById('ck-fx-smart-txt');
      const openAbs = Number(data.open_fx_gross_abs_usd || 0);
      const openNet = Number(data.open_fx_net_diff_usd || 0);
      if (fxAlert && fxTxt) {
        if (openAbs >= 1) {
          fxTxt.textContent = `💱 يوجد فرق صرف مفتوح على أرصدة الليرة (${openNet >= 0 ? '+' : ''}${fm(openNet)}) — يُنصح بمعاينته وتسويته.`;
          fxAlert.classList.remove('hidden');
        } else {
          fxAlert.classList.add('hidden');
        }
      }

      document.getElementById('ck-cap-lbl').textContent = dispCurr === 'SYP' ? 'رأس المال (بالليرة السورية)' : 'رأس المال (بالدولار)';
      document.getElementById('ck-cap-val').innerHTML = fmHtml(data.capital_usd);
      document.getElementById('ck-cap-rate-lbl').innerHTML = fmtSypHtml(rate, 0);

      const activeCbs = (Math.abs(Number(data.cash_syp || 0)) > 0.5 ? 1 : 0) + (Math.abs(Number(data.cash_usd || 0)) > 0.005 ? 1 : 0);
      document.getElementById('ck-cash-pill').textContent = activeCbs === 2 ? '2 صندوق' : 'صندوق نشط';
      applySmartDualCard({
        cardId: 'ck-cash-card', dualId: 'ck-cash-dual', sypBoxId: 'ck-cash-syp-box', usdBoxId: 'ck-cash-usd-box',
        sypValId: 'ck-cash-syp', usdValId: 'ck-cash-usd',
        footId: 'ck-cash-foot', eqLblId: 'ck-cash-eq-lbl', eqValId: 'ck-cash-eq-val',
        sypAmt: data.cash_syp, usdAmt: data.cash_usd, eqUsd: data.cash_eq_usd,
        dispCurr, rate, usdDec: 3
      });

      document.getElementById('ck-cust-pill').textContent = `${fmt(data.cust_cnt || 0, 0)} زبون`;
      applySmartDualCard({
        cardId: 'ck-cust-card', dualId: 'ck-cust-dual', sypBoxId: 'ck-cust-syp-box', usdBoxId: 'ck-cust-usd-box',
        sypValId: 'ck-cust-syp', usdValId: 'ck-cust-usd-orig',
        footId: 'ck-cust-foot', eqLblId: 'ck-cust-eq-lbl', eqValId: 'ck-cust-eq-val',
        sypAmt: data.cust_syp, usdAmt: data.cust_usd, eqUsd: data.cust_eq_usd,
        dispCurr, rate
      });

      document.getElementById('ck-supp-pill').textContent = `${fmt(data.supp_cnt || 0, 0)} مورد`;
      applySmartDualCard({
        cardId: 'ck-supp-card', dualId: 'ck-supp-dual', sypBoxId: 'ck-supp-syp-box', usdBoxId: 'ck-supp-usd-box',
        sypValId: 'ck-supp-syp', usdValId: 'ck-supp-usd-orig',
        footId: 'ck-supp-foot', eqLblId: 'ck-supp-eq-lbl', eqValId: 'ck-supp-eq-val',
        sypAmt: data.supp_syp, usdAmt: data.supp_usd, eqUsd: data.supp_eq_usd,
        dispCurr, rate
      });

      document.getElementById('ck-inv-pill').textContent = `${fmt(data.inv_cnt || 0, 0)} مادة`;
      document.getElementById('ck-inv-lbl').textContent = dispCurr === 'SYP' ? 'قيمة المخزن بالتكلفة (ل.س)' : 'قيمة المخزن بالتكلفة ($)';
      document.getElementById('ck-inv-val').innerHTML = fmHtml(data.inv_usd);

      const f = document.getElementById('ck-from')?.value || '';
      const t = document.getElementById('ck-to')?.value || '';
      const periodLbl = (f && t) ? (f === t ? `تاريخ: ${f}` : `من ${f} إلى ${t}`) : (f ? `من ${f}` : (t ? `حتى ${t}` : 'كامل السجل'));
      document.getElementById('ck-period-sub').textContent = periodLbl;

      document.getElementById('ck-sales-pill').textContent = `${fmt(data.sales_cnt || 0, 0)} فاتورة`;
      applySmartDualCard({
        cardId: 'ck-sales-card', dualId: 'ck-sales-dual', sypBoxId: 'ck-sales-syp-box', usdBoxId: 'ck-sales-usd-box',
        sypValId: 'ck-sales-syp', usdValId: 'ck-sales-usd-orig',
        footId: 'ck-sales-foot', eqLblId: 'ck-sales-eq-lbl', eqValId: 'ck-sales-eq-val',
        sypAmt: data.sales_syp, usdAmt: data.sales_usd, eqUsd: data.sales_eq_usd,
        dispCurr, rate
      });

      document.getElementById('ck-purch-pill').textContent = `${fmt(data.purch_cnt || 0, 0)} فاتورة`;
      applySmartDualCard({
        cardId: 'ck-purch-card', dualId: 'ck-purch-dual', sypBoxId: 'ck-purch-syp-box', usdBoxId: 'ck-purch-usd-box',
        sypValId: 'ck-purch-syp', usdValId: 'ck-purch-usd-orig',
        footId: 'ck-purch-foot', eqLblId: 'ck-purch-eq-lbl', eqValId: 'ck-purch-eq-val',
        sypAmt: data.purch_syp, usdAmt: data.purch_usd, eqUsd: data.purch_eq_usd,
        dispCurr, rate
      });

      const netP = Number(data.net_profit_usd || 0);
      const grossP = Number(data.gross_profit_usd || 0);
      const grossPct = Number(data.gross_margin_pct || 0);
      const netPct = Number(data.net_margin_pct || 0);
      const pCard = document.getElementById('ck-profit-card');
      if (pCard) {
        pCard.classList.remove('fc-profit', 'fc-loss');
        pCard.classList.add(netP < -0.005 ? 'fc-loss' : 'fc-profit');
      }
      document.getElementById('ck-profit-title').textContent = netP < -0.005 ? '📉 صافي الخسارة' : '📈 صافي الربح';
      document.getElementById('ck-net-margin-pill').textContent = `هامش صافي: ${fmt(netPct, 1)}%`;
      document.getElementById('ck-profit-lbl').textContent = dispCurr === 'SYP' ? 'صافي النتيجة (بالليرة السورية)' : 'صافي النتيجة (بالدولار)';
      document.getElementById('ck-profit-val').innerHTML = fmHtml(netP);
      document.getElementById('ck-gross-foot').innerHTML = `${fmHtml(grossP)} <span class="text-xs">(${fmt(grossPct, 1)}%)</span>`;
    }

    function exportOverviewPdf() {
      if (!lastOverviewData) { toast('لا توجد بيانات للتصدير', 'error'); return; }
      const d = lastOverviewData;
      const dispCurr = ovDisplayCurr;
      const rate = Math.max(1, Number(d.exchange_rate || storeCfg.exchange_rate || 15000));
      const fm = v => fmtReportMoney(v, dispCurr, rate);
      const currTag = dispCurr === 'SYP' ? 'ل.س' : '$';
      const f = document.getElementById('ck-from')?.value || '';
      const t = document.getElementById('ck-to')?.value || '';
      const periodLine = (f || t) ? `الفترة: ${f || 'البداية'} إلى ${t || 'اليوم'}` : 'الفترة: كامل السجل';
      const actualMix = (syp, usd) => {
        const parts = [];
        if (Math.abs(Number(syp || 0)) > 0.5) parts.push(fmtSyp(syp, 0));
        if (Math.abs(Number(usd || 0)) > 0.005) parts.push(fmtSignedUsd(usd, 2));
        return parts.length ? parts.join(' + ') : '0';
      };

      const rows = [
        ['صافي المبيعات (للفترة)', fm(d.sales_eq_usd), `الفعلي: ${actualMix(d.sales_syp, d.sales_usd)} (${d.sales_cnt} فاتورة)`, ''],
        ['صافي المشتريات (للفترة)', fm(d.purch_eq_usd), `الفعلي: ${actualMix(d.purch_syp, d.purch_usd)} (${d.purch_cnt} فاتورة)`, ''],
        ['مجمل ربح البضاعة', fm(d.gross_profit_usd), `هامش مجمل: ${fmt(d.gross_margin_pct, 1)}%`, ''],
        ['صافي الربح / الخسارة', fm(d.net_profit_usd), `هامش صافي: ${fmt(d.net_margin_pct, 1)}%`, 'row-totals'],
        ['النقدية في الصندوق', fm(d.cash_eq_usd), `الفعلي: ${actualMix(d.cash_syp, d.cash_usd)}`, ''],
        ['لنا عند الزبائن', fm(d.cust_eq_usd), `الفعلي: ${actualMix(d.cust_syp, d.cust_usd)} (${d.cust_cnt} زبون)`, ''],
        ['علينا للموردين', fm(d.supp_eq_usd), `الفعلي: ${actualMix(d.supp_syp, d.supp_usd)} (${d.supp_cnt} مورد)`, ''],
        ['قيمة البضاعة في المخزن', fm(d.inv_usd), `${d.inv_cnt} مادة متوفرة (بالتكلفة المرجّحة)`, ''],
        ['رأس المال', fm(d.capital_usd), 'رصيد تراكمي', 'row-opening']
      ];

      renderEditorialStatementPdf({
        title: 'تقرير الموقف المالي للمحل',
        metaLines: [periodLine, `سعر الصرف: ${fmtSyp(rate, 0)}`],
        subjectLabel: 'عملة التقرير',
        subjectValue: dispCurr === 'SYP' ? 'الليرة السورية (ل.س)' : 'الدولار الأمريكي ($)',
        stripRight: 'أداء الفترة + الأرصدة التراكمية',
        kpis: [
          { label: 'صافي المبيعات', value: fm(d.sales_eq_usd) },
          { label: 'صافي الربح', value: fm(d.net_profit_usd), isFinal: true },
          { label: 'إجمالي النقدية', value: fm(d.cash_eq_usd) },
          { label: 'قيمة المخزن', value: fm(d.inv_usd) }
        ],
        headers: ['البند', `القيمة (${currTag})`, 'التفاصيل والأرصدة الفعلية'],
        descColIdx: 0,
        rowsHtml: rows.map(r => `
          <tr${r[3] ? ` class="${r[3]}"` : ''}>
            <td class="col-desc"><strong>${escapeHtml(r[0])}</strong></td>
            <td class="num"><strong>${escapeHtml(r[1])}</strong></td>
            <td class="col-desc">${escapeHtml(r[2])}</td>
          </tr>
        `).join('')
      });
    }

    // --- 2) 📈 مقارنة أداء المحل (بطاقات مقارنة بصرية مبسّطة + مخطط SVG للتصدير PDF) ---
    function setPerfMode(mode) {
      perfModeVal = (mode === 'yearly') ? 'yearly' : 'monthly';
      document.getElementById('perf-mode-monthly')?.classList.toggle('active', perfModeVal === 'monthly');
      document.getElementById('perf-mode-yearly')?.classList.toggle('active', perfModeVal === 'yearly');
      document.getElementById('perf-year-wrap')?.classList.toggle('hidden', perfModeVal === 'yearly');
      loadPerformanceReport();
    }

    function togglePerformanceCurrency() {
      perfDisplayCurr = (perfDisplayCurr === 'SYP') ? 'USD' : 'SYP';
      syncCurrencyToggleBtn('btn-perf-curr', perfDisplayCurr);
      renderPerformanceReport();
    }

    function togglePerfEmptyPeriods() {
      perfShowEmpty = !perfShowEmpty;
      renderPerformanceReport();
    }

    async function loadPerformanceReport() {
      if (me?.role !== 'owner') return;
      const mode = perfModeVal || 'monthly';
      const yVal = document.getElementById('perf-year')?.value || '';
      const pYear = (mode === 'monthly' && yVal) ? Number(yVal) : null;
      const { data, error } = await sb.rpc('rpc_get_performance_comparison', { p_mode: mode, p_year: pYear });
      if (error || !data) {
        if (error) toast(error.message, 'error');
        return;
      }
      lastPerfData = data;
      const ySel = document.getElementById('perf-year');
      if (ySel && Array.isArray(data.available_years)) {
        const curV = ySel.value;
        ySel.innerHTML = '<option value="">آخر 12 شهراً</option>' + data.available_years.map(y => `<option value="${y}">سنة ${y}</option>`).join('');
        if (curV && data.available_years.some(y => String(y) === String(curV))) ySel.value = curV;
      }
      renderPerformanceReport();
    }

    function buildPerformanceSvgChart(series, dispCurr, rate) {
      if (!series || !series.length) {
        return '<div class="text-muted text-sm" style="text-align:center;padding:24px;">لا توجد بيانات للفترة المختارة</div>';
      }
      const mult = dispCurr === 'SYP' ? rate : 1;
      const vals = [];
      series.forEach(s => {
        vals.push(Number(s.sales_usd || 0) * mult);
        vals.push(Number(s.net_profit_usd || 0) * mult);
      });
      const maxPos = Math.max(0, ...vals);
      const minNeg = Math.min(0, ...vals);
      const span = Math.max(maxPos - minNeg, 1);

      const n = series.length;
      const W = Math.max(360, n * 54 + 54);
      const H = 220;
      const padT = 18, padB = 42, padL = 16, padR = 16;
      const plotH = H - padT - padB;
      const plotW = W - padL - padR;
      const zeroY = padT + (maxPos / span) * plotH;
      const groupW = plotW / n;
      const barW = Math.max(9, Math.min(18, groupW * 0.32));

      const drawBar = (x, val, posColor, negColor, titleTxt) => {
        const h = (Math.abs(val) / span) * plotH;
        const safeH = Math.max(h, Math.abs(val) > 0.001 ? 2 : 0);
        const col = val >= 0 ? posColor : negColor;
        return `<rect x="${x.toFixed(1)}" y="${(val >= 0 ? zeroY - safeH : zeroY).toFixed(1)}" width="${barW.toFixed(1)}" height="${safeH.toFixed(1)}" rx="3" fill="${col}"><title>${escapeHtml(titleTxt)}</title></rect>`;
      };

      let barsSvg = '';
      series.forEach((s, idx) => {
        const cx = padL + groupW * idx + groupW / 2;
        const sVal = Number(s.sales_usd || 0) * mult;
        const pVal = Number(s.net_profit_usd || 0) * mult;
        const xSales = cx - barW - 1.5;
        const xProf = cx + 1.5;

        barsSvg += drawBar(xSales, sVal, '#0284c7', '#f59e0b', `${s.full_label}: مبيعات ${fmtReportMoney(s.sales_usd, dispCurr, rate)}`);
        barsSvg += drawBar(xProf, pVal, '#0d9488', '#e11d48', `${s.full_label}: صافي ربح ${fmtReportMoney(s.net_profit_usd, dispCurr, rate)}`);

        barsSvg += `<text x="${cx.toFixed(1)}" y="${H - 16}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#47677d">${escapeHtml(s.label)}</text>`;
      });

      return `
        <svg viewBox="0 0 ${W} ${H}" style="width:100%;min-width:${Math.min(W, 560)}px;height:auto;display:block;" role="img" aria-label="مخطط مقارنة المبيعات والأرباح">
          <line x1="${padL}" y1="${padT}" x2="${W - padR}" y2="${padT}" stroke="#e2f1fa" stroke-dasharray="3 3" />
          <line x1="${padL}" y1="${(padT + plotH / 2).toFixed(1)}" x2="${W - padR}" y2="${(padT + plotH / 2).toFixed(1)}" stroke="#e2f1fa" stroke-dasharray="3 3" />
          <line x1="${padL}" y1="${zeroY.toFixed(1)}" x2="${W - padR}" y2="${zeroY.toFixed(1)}" stroke="#64748b" stroke-width="1.3" />
          ${barsSvg}
        </svg>
      `;
    }

    function renderPerformanceReport() {
      if (!lastPerfData) return;
      const d = lastPerfData;
      const dispCurr = perfDisplayCurr;
      const rate = Math.max(1, Number(d.exchange_rate || storeCfg.exchange_rate || 15000));
      const fm = v => fmtReportMoney(v, dispCurr, rate);
      const sum = d.summary || {};
      syncCurrencyToggleBtn('btn-perf-curr', dispCurr);
      syncSmartFilterPills('perf');

      const bestEl = document.getElementById('perf-hero-best');
      if (bestEl) {
        if (sum.best_profit_label && sum.best_profit_label !== '—') {
          bestEl.textContent = `${sum.best_profit_label} — صافي ربح ${fm(sum.best_profit_usd)}`;
        } else {
          bestEl.textContent = 'لا توجد مبيعات مسجّلة بعد';
        }
      }

      const trendEl = document.getElementById('perf-hero-trend');
      const trendBox = document.getElementById('perf-hero-trend-box');
      if (trendEl) {
        const periodWord = d.mode === 'yearly' ? 'السنة السابقة' : 'الشهر السابق';
        if (sum.growth_profit_pct != null) {
          trendBox?.classList.remove('hidden');
          const gp = Number(sum.growth_profit_pct);
          const up = gp >= 0;
          trendEl.textContent = up
            ? `📈 ارتفع الربح في ${sum.latest_label} عن ${periodWord} بنسبة +${fmt(gp, 1)}%`
            : `📉 انخفض الربح في ${sum.latest_label} عن ${periodWord} بنسبة ${fmt(gp, 1)}%`;
          trendEl.style.color = up ? 'var(--tone-green-ink)' : 'var(--danger)';
          if (trendBox) {
            trendBox.style.background = up ? 'var(--tone-green-bg)' : 'var(--tone-red-bg)';
            trendBox.style.borderColor = up ? 'var(--tone-green-bd2)' : 'var(--tone-red-bd)';
          }
        } else if (sum.growth_sales_pct != null) {
          trendBox?.classList.remove('hidden');
          const gs = Number(sum.growth_sales_pct);
          const up = gs >= 0;
          trendEl.textContent = up
            ? `📈 ارتفعت المبيعات في ${sum.latest_label} بنسبة +${fmt(gs, 1)}%`
            : `📉 انخفضت المبيعات في ${sum.latest_label} بنسبة ${fmt(gs, 1)}%`;
          trendEl.style.color = up ? 'var(--primary-dark)' : 'var(--danger)';
          if (trendBox) {
            trendBox.style.background = 'var(--tone-blue-bg)';
            trendBox.style.borderColor = 'var(--border)';
          }
        } else {
          // إخفاء بطاقة المقارنة تلقائياً عند وجود فترة نشطة واحدة فقط لتوفير المساحة (أسلوب Square)
          trendBox?.classList.add('hidden');
        }
      }

      const allSeries = Array.isArray(d.series) ? d.series : [];
      const activeSeries = allSeries.filter(s =>
        Math.abs(Number(s.sales_usd || 0)) > 0.005
        || Math.abs(Number(s.expenses_usd || 0)) > 0.005
        || Math.abs(Number(s.net_profit_usd || 0)) > 0.005
        || Number(s.sales_cnt || 0) > 0
      );
      const emptyBtn = document.getElementById('btn-perf-toggle-empty');
      if (emptyBtn) {
        const hiddenCnt = allSeries.length - activeSeries.length;
        emptyBtn.classList.toggle('hidden', hiddenCnt <= 0);
        emptyBtn.classList.toggle('active', perfShowEmpty);
        emptyBtn.textContent = perfShowEmpty ? `إخفاء الفارغة (${hiddenCnt})` : `عرض الكل (${allSeries.length})`;
      }

      const shown = (perfShowEmpty ? allSeries : activeSeries).slice().reverse();
      const listEl = document.getElementById('perf-cards-list');
      if (!listEl) return;
      if (!shown.length) {
        listEl.innerHTML = '<div class="text-muted text-sm" style="text-align:center;padding:18px;">لا توجد حركات مسجّلة خلال الفترة المختارة</div>';
        return;
      }

      const maxSales = Math.max(...shown.map(s => Math.abs(Number(s.sales_usd || 0))), 0.01);
      listEl.innerHTML = shown.map(s => {
        const pVal = Number(s.net_profit_usd || 0);
        const sVal = Number(s.sales_usd || 0);
        const isLoss = pVal < -0.005;
        const isBest = Boolean(sum.best_profit_label && sum.best_profit_label === s.full_label && pVal > 0.005);
        const barPct = Math.min(100, Math.max(sVal > 0.005 ? 6 : 0, Math.round((Math.abs(sVal) / maxSales) * 100)));
        const barColor = isLoss ? '#e11d48' : (isBest ? '#0d9488' : '#0284c7');
        return `
          <div class="perf-row-card ${isBest ? 'is-best' : ''} ${isLoss ? 'is-loss' : ''}">
            <div class="perf-row-top">
              <div class="perf-row-title">
                <span>${escapeHtml(s.full_label)}</span>
                ${isBest ? '<span class="badge badge-success">🏆 الأفضل</span>' : ''}
              </div>
              <div class="perf-row-val num" style="color:${isLoss ? 'var(--danger)' : 'var(--pos)'};">
                ${isLoss ? '' : '+'}${escapeHtml(fm(pVal))}
              </div>
            </div>
            <div class="viz-bar-track">
              <div class="viz-bar-fill" style="width:${barPct}%;background:${barColor};"></div>
            </div>
            <div class="perf-row-meta">
              <span>🛒 المبيعات: <strong class="num" style="color:var(--secondary);">${escapeHtml(fm(sVal))}</strong></span>
              <span>📤 المصاريف: <strong class="num">${escapeHtml(fm(s.expenses_usd))}</strong></span>
              <span>🧾 ${fmt(s.sales_cnt || 0, 0)} فاتورة</span>
            </div>
          </div>
        `;
      }).join('');
    }

    function exportPerformancePdf() {
      if (!lastPerfData) { toast('لا توجد بيانات للتصدير', 'error'); return; }
      const d = lastPerfData;
      const dispCurr = perfDisplayCurr;
      const rate = Math.max(1, Number(d.exchange_rate || storeCfg.exchange_rate || 15000));
      const series = Array.isArray(d.series) ? d.series : [];
      const sum = d.summary || {};
      const svgHtml = `<div style="border:1px solid #cbd5e1;border-radius:8px;padding:10px;margin-bottom:12px;background:#ffffff;">${buildPerformanceSvgChart(series, dispCurr, rate)}</div>`;
      const rangeLbl = d.year ? `سنة ${d.year}` : (d.mode === 'yearly' ? 'مقارنة السنوات' : 'آخر 12 شهراً');
      renderEditorialStatementPdf({
        title: d.mode === 'yearly' ? 'مقارنة أداء المحل — سنوياً' : 'مقارنة أداء المحل — شهرياً',
        metaLines: [rangeLbl, `عملة العرض: ${dispCurr === 'SYP' ? 'ليرة سورية' : 'دولار ($)'}`],
        subjectLabel: 'النطاق',
        subjectValue: rangeLbl,
        stripRight: `أفضل فترة: ${sum.best_profit_label || '—'}`,
        kpis: [
          { label: 'إجمالي المبيعات', value: fmtReportMoney(sum.total_sales_usd, dispCurr, rate) },
          { label: 'إجمالي صافي الربح', value: fmtReportMoney(sum.total_profit_usd, dispCurr, rate), isFinal: true },
          { label: 'أفضل فترة ربحاً', value: sum.best_profit_label || '—' }
        ],
        beforeTableHtml: svgHtml,
        headers: ['الفترة', 'المبيعات', 'المصاريف', 'صافي الربح', 'الفواتير'],
        descColIdx: 0,
        rowsHtml: series.map(s => `
          <tr>
            <td class="col-desc"><strong>${escapeHtml(s.full_label)}</strong></td>
            <td class="num">${escapeHtml(fmtReportMoney(s.sales_usd, dispCurr, rate))}</td>
            <td class="num">${escapeHtml(fmtReportMoney(s.expenses_usd, dispCurr, rate))}</td>
            <td class="num"><strong>${escapeHtml(fmtReportMoney(s.net_profit_usd, dispCurr, rate))}</strong></td>
            <td class="num">${fmt(s.sales_cnt || 0, 0)}</td>
          </tr>
        `).join('')
      });
    }

    // --- 3) 🏆 المواد الأكثر ربحية ومبيعاً (بطاقات ترتيب بصرية مبسّطة) ---
    function toggleTopItemsCurrency() {
      topDisplayCurr = (topDisplayCurr === 'SYP') ? 'USD' : 'SYP';
      syncCurrencyToggleBtn('btn-top-curr', topDisplayCurr);
      renderTopItemsReport();
    }

    function setTopItemsSort(sortKey) {
      topItemsSort = sortKey;
      ['profit', 'sales', 'qty'].forEach(k => {
        document.getElementById('top-sort-' + k)?.classList.toggle('active', k === sortKey);
      });
      loadTopItemsReport();
    }

    function toggleTopItemDetail(itemId) {
      topExpandedItemId = (topExpandedItemId === itemId) ? null : itemId;
      renderTopItemsReport();
    }

    async function loadTopItemsReport() {
      if (me?.role !== 'owner') return;
      const f = document.getElementById('top-from')?.value || null;
      const t = document.getElementById('top-to')?.value || null;
      const { data, error } = await sb.rpc('rpc_get_top_items_profitability', {
        p_date_from: f, p_date_to: t, p_sort_by: topItemsSort, p_limit: 100
      });
      if (error || !data) { if (error) toast(error.message, 'error'); return; }
      lastTopItemsData = data;
      renderTopItemsReport();
    }

    function renderTopItemsReport() {
      if (!lastTopItemsData) return;
      const data = lastTopItemsData;
      const dispCurr = topDisplayCurr;
      const rate = Math.max(1, Number(data.exchange_rate || storeCfg.exchange_rate || 15000));
      const fm = v => fmtReportMoney(v, dispCurr, rate);
      const sum = data.summary || {};
      syncCurrencyToggleBtn('btn-top-curr', dispCurr);
      syncSmartFilterPills('top');

      document.getElementById('top-sum-sales').innerHTML = fmtReportMoneyHtml(sum.total_net_sales_usd, dispCurr, rate);
      document.getElementById('top-sum-profit').innerHTML = fmtReportMoneyHtml(sum.total_profit_usd, dispCurr, rate);
      document.getElementById('top-sum-margin').textContent = `${fmt(sum.overall_margin_pct, 1)}%`;

      const rows = Array.isArray(data.rows) ? data.rows : [];
      const listEl = document.getElementById('top-items-list');
      if (!listEl) return;
      if (!rows.length) {
        listEl.innerHTML = '<div class="text-muted text-sm" style="text-align:center;padding:18px;">لا توجد مبيعات مسجّلة خلال الفترة المحددة</div>';
        return;
      }

      const metricVal = r => topItemsSort === 'sales'
        ? Math.max(0, Number(r.net_sales_usd || 0))
        : topItemsSort === 'qty'
          ? Math.max(0, Number(r.net_qty || 0))
          : Math.max(0, Number(r.profit_usd || 0));
      const peak = Math.max(...rows.map(metricVal), 0.01);

      listEl.innerHTML = rows.map((r, idx) => {
        const qtyStr = `${fmt(r.net_qty, r.allow_decimals ? 2 : 0)}${r.unit_name ? ' ' + r.unit_name : ''}`;
        const pVal = Number(r.profit_usd || 0);
        const margin = Number(r.margin_pct || 0);
        const rankCls = idx === 0 ? 'gold' : (idx === 1 ? 'silver' : (idx === 2 ? 'bronze' : ''));
        const rankLbl = idx === 0 ? '🥇 1' : (idx === 1 ? '🥈 2' : (idx === 2 ? '🥉 3' : `${idx + 1}`));
        const mainValTxt = topItemsSort === 'sales'
          ? fm(r.net_sales_usd)
          : topItemsSort === 'qty'
            ? qtyStr
            : fm(pVal);
        const mainColor = topItemsSort === 'profit'
          ? (pVal < -0.005 ? 'var(--danger)' : 'var(--pos)')
          : 'var(--primary-dark)';
        const barPct = Math.min(100, Math.max(6, Math.round((metricVal(r) / peak) * 100)));
        const barColor = pVal < -0.005 ? '#e11d48' : (idx === 0 ? '#0d9488' : '#0284c7');
        const isOpen = (topExpandedItemId === r.item_id);
        return `
          <div class="top-item-card clickable" onclick="toggleTopItemDetail(${r.item_id})">
            <div class="top-item-top">
              <div class="top-item-title">
                <span class="rank-pill ${rankCls}">${rankLbl}</span>
                <span>${escapeHtml(r.item_name)}</span>
              </div>
              <div class="top-item-val num" style="color:${mainColor};">${escapeHtml(mainValTxt)}</div>
            </div>
            <div class="viz-bar-track">
              <div class="viz-bar-fill" style="width:${barPct}%;background:${barColor};"></div>
            </div>
            <div class="top-item-meta">
              <span>📦 الكمية: <strong class="num" style="color:var(--secondary);">${escapeHtml(qtyStr)}</strong></span>
              <span>🛒 المبيعات: <strong class="num">${escapeHtml(fm(r.net_sales_usd))}</strong></span>
              <span class="badge ${margin >= 15 ? 'badge-success' : (margin > 0 ? 'badge-info' : 'badge-danger')} num">هامش ${fmt(margin, 1)}%</span>
            </div>
            ${isOpen ? `
              <div class="top-item-extra">
                <span>التكلفة: <strong class="num">${escapeHtml(fm(r.cogs_usd))}</strong></span>
                <span>صافي الربح: <strong class="num" style="color:${pVal < -0.005 ? 'var(--danger)' : 'var(--pos)'};">${escapeHtml(fm(pVal))}</strong></span>
              </div>
            ` : ''}
          </div>
        `;
      }).join('');
    }

    function exportTopItemsPdf() {
      if (!lastTopItemsData || !(lastTopItemsData.rows || []).length) { toast('لا توجد بيانات للتصدير', 'error'); return; }
      const d = lastTopItemsData;
      const dispCurr = topDisplayCurr;
      const rate = Math.max(1, Number(d.exchange_rate || storeCfg.exchange_rate || 15000));
      const fm = v => fmtReportMoney(v, dispCurr, rate);
      const currTag = dispCurr === 'SYP' ? 'ل.س' : '$';
      const f = document.getElementById('top-from')?.value || '';
      const t = document.getElementById('top-to')?.value || '';
      const periodLine = (f || t) ? `الفترة: ${f || 'البداية'} إلى ${t || 'اليوم'}` : 'الفترة: كامل السجل';
      const sortLbl = topItemsSort === 'sales' ? 'الأعلى مبيعاً' : topItemsSort === 'qty' ? 'الأكثر كمية' : 'الأعلى ربحاً';
      const sum = d.summary || {};

      renderEditorialStatementPdf({
        title: 'تقرير المواد الأكثر ربحية ومبيعاً',
        metaLines: [periodLine, `عملة العرض: ${dispCurr === 'SYP' ? 'ليرة سورية' : 'دولار ($)'}`],
        subjectLabel: 'الترتيب',
        subjectValue: sortLbl,
        stripRight: `عدد المواد: ${fmt(sum.items_count || d.rows.length, 0)}`,
        kpis: [
          { label: 'صافي المبيعات', value: fm(sum.total_net_sales_usd) },
          { label: 'تكلفة البضاعة', value: fm(sum.total_cogs_usd) },
          { label: 'إجمالي الربح', value: fm(sum.total_profit_usd), isFinal: true },
          { label: 'هامش الربح', value: `${fmt(sum.overall_margin_pct, 1)}%` }
        ],
        headers: ['#', 'المادة', 'الصنف', 'صافي الكمية', `المبيعات (${currTag})`, `التكلفة (${currTag})`, `الربح (${currTag})`, 'الهامش %'],
        descColIdx: 1,
        rowsHtml: d.rows.map((r, i) => `
          <tr>
            <td class="num" style="width:32px;">${i + 1}</td>
            <td class="col-desc"><strong>${escapeHtml(r.item_name)}</strong></td>
            <td>${escapeHtml(getItemCategoryLabel(r.item_id, r.category_name))}</td>
            <td class="num">${escapeHtml(fmt(r.net_qty, r.allow_decimals ? 2 : 0) + (r.unit_name ? ' ' + r.unit_name : ''))}</td>
            <td class="num">${escapeHtml(fm(r.net_sales_usd))}</td>
            <td class="num">${escapeHtml(fm(r.cogs_usd))}</td>
            <td class="num"><strong>${escapeHtml(fm(r.profit_usd))}</strong></td>
            <td class="num">${fmt(r.margin_pct, 1)}%</td>
          </tr>
        `).join('')
      });
    }

    // --- 4) 📑 الأرباح والمصاريف (قائمة دخل هرمية بلسان التاجر) ---
    function toggleIncomeCurrency() {
      incDisplayCurr = (incDisplayCurr === 'USD') ? 'SYP' : 'USD';
      syncCurrencyToggleBtn('btn-inc-curr', incDisplayCurr);
      renderIncomeStatement();
    }

    function toggleIncSection(which) {
      if (which === 'exp') incExpExpanded = !incExpExpanded;
      else if (which === 'other') incOtherExpanded = !incOtherExpanded;
      renderIncomeStatement();
    }

    async function loadIncomeStatement() {
      if (me?.role !== 'owner') return;
      const f = document.getElementById('inc-from')?.value || null;
      const t = document.getElementById('inc-to')?.value || null;
      const { data, error } = await sb.rpc('rpc_get_income_statement', { p_date_from: f, p_date_to: t });
      if (error || !data) { if (error) toast(error.message, 'error'); return; }
      lastIncomeData = data;
      renderIncomeStatement();
    }

    function renderIncomeStatement() {
      const box = document.getElementById('inc-tree-body');
      if (!box || !lastIncomeData) return;
      const d = lastIncomeData;
      const rate = Math.max(1, Number(d.exchange_rate || storeCfg.exchange_rate || 15000));
      const fm = v => fmtReportMoney(v, incDisplayCurr, rate);
      syncCurrencyToggleBtn('btn-inc-curr', incDisplayCurr);
      syncSmartFilterPills('inc');
      const expRows = Array.isArray(d.operating_expenses_rows) ? d.operating_expenses_rows : [];
      const othRows = Array.isArray(d.other_and_fx_rows) ? d.other_and_fx_rows : [];

      let out = '';
      out += `<div class="inc-row"><span>🛒 صافي المبيعات</span><span class="num">${escapeHtml(fm(d.net_sales_usd))}</span></div>`;
      if (Number(d.sales_returns_usd || 0) > 0.005) {
        out += `<div class="inc-row sub"><span>إجمالي المبيعات</span><span class="num">${escapeHtml(fm(d.gross_sales_usd))}</span></div>`;
        out += `<div class="inc-row sub"><span>− مرتجعات المبيعات</span><span class="num" style="color:var(--danger);">-${escapeHtml(fm(d.sales_returns_usd))}</span></div>`;
      }
      out += `<div class="inc-row"><span>− تكلفة البضاعة المباعة</span><span class="num" style="color:var(--orange-ink);">-${escapeHtml(fm(d.cogs_usd))}</span></div>`;
      out += `<div class="inc-row subtotal"><span>= مجمل ربح البضاعة <span class="badge badge-info num">${fmt(d.gross_margin_pct, 1)}%</span></span><span class="num">${escapeHtml(fm(d.gross_profit_usd))}</span></div>`;

      const expArrow = expRows.length ? (incExpExpanded ? '▾' : '◂') : '';
      out += `<div class="inc-row ${expRows.length ? 'clickable' : ''}" ${expRows.length ? 'onclick="toggleIncSection(\'exp\')"' : ''}>
        <span>${expArrow} − المصاريف التشغيلية والتالف ${expRows.length ? `<span class="text-xs text-muted">(${expRows.length} بنود)</span>` : ''}</span>
        <span class="num" style="color:var(--danger);">-${escapeHtml(fm(d.operating_expenses_total_usd))}</span>
      </div>`;
      if (incExpExpanded && expRows.length) {
        expRows.forEach(r => {
          out += `<div class="inc-row sub"><span>• ${escapeHtml(r.name)}</span><span class="num">-${escapeHtml(fm(r.amount_usd))}</span></div>`;
        });
      }

      const othVal = Number(d.other_and_fx_total_usd || 0);
      if (othRows.length || Math.abs(othVal) > 0.005) {
        const othArrow = othRows.length ? (incOtherExpanded ? '▾' : '◂') : '';
        out += `<div class="inc-row ${othRows.length ? 'clickable' : ''}" ${othRows.length ? 'onclick="toggleIncSection(\'other\')"' : ''}>
          <span>${othArrow} ± فروقات الصرف وزيادة الجرد</span>
          <span class="num" style="color:${othVal < 0 ? 'var(--danger)' : 'var(--pos)'};">${othVal > 0 ? '+' : ''}${escapeHtml(fm(othVal))}</span>
        </div>`;
        if (incOtherExpanded && othRows.length) {
          othRows.forEach(r => {
            const rv = Number(r.amount_usd || 0);
            out += `<div class="inc-row sub"><span>• ${escapeHtml(r.name)}</span><span class="num" style="color:${rv < 0 ? 'var(--danger)' : 'var(--pos)'};">${rv > 0 ? '+' : ''}${escapeHtml(fm(rv))}</span></div>`;
          });
        }
      }

      const netP = Number(d.net_profit_usd || 0);
      out += `<div class="inc-row ${netP < -0.005 ? 'final-loss' : 'final-profit'}">
        <span>${netP < -0.005 ? '📉 صافي الخسارة النهائية' : '📈 صافي الربح النهائي'} <span class="badge ${netP < -0.005 ? 'badge-danger' : 'badge-success'} num">${fmt(d.net_margin_pct, 1)}%</span></span>
        <span class="num">${escapeHtml(fm(netP))}</span>
      </div>`;

      box.innerHTML = out;
    }

    function exportIncomeStatementPdf() {
      if (!lastIncomeData) { toast('لا توجد بيانات للتصدير', 'error'); return; }
      const d = lastIncomeData;
      const rate = Math.max(1, Number(d.exchange_rate || storeCfg.exchange_rate || 15000));
      const fm = v => fmtReportMoney(v, incDisplayCurr, rate);
      const f = document.getElementById('inc-from')?.value || '';
      const t = document.getElementById('inc-to')?.value || '';
      const periodLine = (f || t) ? `الفترة: ${f || 'البداية'} إلى ${t || 'اليوم'}` : 'الفترة: كامل السجل';
      const rows = [
        ['صافي المبيعات', fm(d.net_sales_usd), true, ''],
        ['− تكلفة البضاعة المباعة', '-' + fm(d.cogs_usd), false, ''],
        [`= مجمل ربح البضاعة (${fmt(d.gross_margin_pct, 1)}%)`, fm(d.gross_profit_usd), true, 'row-opening'],
        ['− إجمالي المصاريف التشغيلية والتالف', '-' + fm(d.operating_expenses_total_usd), true, '']
      ];
      (d.operating_expenses_rows || []).forEach(r => rows.push([`   • ${r.name}`, '-' + fm(r.amount_usd), false, '']));
      rows.push(['± فروقات الصرف وزيادة الجرد', (Number(d.other_and_fx_total_usd) > 0 ? '+' : '') + fm(d.other_and_fx_total_usd), true, '']);
      (d.other_and_fx_rows || []).forEach(r => rows.push([`   • ${r.name}`, (Number(r.amount_usd) > 0 ? '+' : '') + fm(r.amount_usd), false, '']));
      rows.push([`= صافي الربح النهائي (${fmt(d.net_margin_pct, 1)}%)`, fm(d.net_profit_usd), true, 'row-totals']);

      renderEditorialStatementPdf({
        title: 'تقرير الأرباح والمصاريف',
        metaLines: [periodLine, `سعر الصرف: ${fmtSyp(rate, 0)}`],
        subjectLabel: 'عملة التقرير',
        subjectValue: incDisplayCurr === 'SYP' ? 'الليرة السورية (ل.س)' : 'الدولار الأمريكي ($)',
        stripRight: `هامش صافي: ${fmt(d.net_margin_pct, 1)}%`,
        kpis: [
          { label: 'صافي المبيعات', value: fm(d.net_sales_usd) },
          { label: 'مجمل الربح', value: fm(d.gross_profit_usd) },
          { label: 'صافي الربح النهائي', value: fm(d.net_profit_usd), isFinal: true }
        ],
        headers: ['البند', 'القيمة'],
        descColIdx: 0,
        rowsHtml: rows.map(([lbl, val, bold, cls]) => `
          <tr${cls ? ` class="${cls}"` : ''}>
            <td class="col-desc">${bold ? `<strong>${escapeHtml(lbl)}</strong>` : escapeHtml(lbl)}</td>
            <td class="num">${bold ? `<strong>${escapeHtml(val)}</strong>` : escapeHtml(val)}</td>
          </tr>
        `).join('')
      });
    }

    // --- 5) 🏛️ ثروة المحل (ما لي وما عليّ — الميزانية العمومية التاريخية) ---
    function toggleBalanceCurrency() {
      bsDisplayCurr = (bsDisplayCurr === 'USD') ? 'SYP' : 'USD';
      syncCurrencyToggleBtn('btn-bs-curr', bsDisplayCurr);
      renderBalanceSheet();
    }

    async function loadBalanceSheet() {
      if (me?.role !== 'owner') return;
      const asOf = document.getElementById('bs-date')?.value || null;
      const { data, error } = await sb.rpc('rpc_get_balance_sheet', { p_as_of_date: asOf });
      if (error || !data) { if (error) toast(error.message, 'error'); return; }
      lastBalanceData = data;
      renderBalanceSheet();
    }

    function renderBalanceSheet() {
      if (!lastBalanceData) return;
      const d = lastBalanceData;
      const rate = Math.max(1, Number(d.exchange_rate || storeCfg.exchange_rate || 15000));
      const fm = v => fmtReportMoney(v, bsDisplayCurr, rate);
      syncCurrencyToggleBtn('btn-bs-curr', bsDisplayCurr);
      syncSmartFilterPills('bs');
      const dist = d.distribution || {};
      const a = d.assets || {};
      const le = d.liabilities_and_equity || {};

      document.getElementById('bs-lock-note').textContent = (d.lock_date ? `آخر إقفال: ${d.lock_date}` : 'لا يوجد إقفال مالي سابق') + ' • القيم دفترية';
      document.getElementById('bs-balanced-badge')?.classList.toggle('hidden', !d.is_balanced);

      const bsFxAlert = document.getElementById('bs-fx-smart-alert');
      const bsFxTxt = document.getElementById('bs-fx-smart-txt');
      const bsFxGross = Number(d.open_fx_gross_abs_usd || 0);
      const bsFxNet = Number(d.open_fx_net_diff_usd || 0);
      if (bsFxAlert && bsFxTxt) {
        if (bsFxGross >= 1.0 && Number(d.open_fx_lines_count || 0) > 0) {
          bsFxTxt.textContent = `💱 الميزانية بالقيمة الدفترية — يوجد فرق صرف مفتوح (${bsFxNet >= 0 ? '+' : ''}${fm(bsFxNet)}) لتطابق 100% مع السعر اللحظي`;
          bsFxAlert.classList.remove('hidden');
        } else {
          bsFxAlert.classList.add('hidden');
        }
      }

      const segs = [
        { pct: Number(dist.cash_pct || 0), color: '#0d9488', label: 'نقدية' },
        { pct: Number(dist.inventory_pct || 0), color: '#0284c7', label: 'بضاعة' },
        { pct: Number(dist.customers_pct || 0), color: '#6366f1', label: 'ذمم زبائن' },
        { pct: Number(dist.other_assets_pct || 0), color: '#f59e0b', label: 'أصول أخرى' }
      ].filter(s => s.pct > 0);
      document.getElementById('bs-dist-bar').innerHTML = segs.length
        ? segs.map(s => `<div class="wealth-seg" style="width:${s.pct}%;background:${s.color};" title="${s.label} ${s.pct}%"></div>`).join('')
        : '<div class="wealth-seg" style="width:100%;background:#cbd5e1;"></div>';
      document.getElementById('bs-dist-legend').innerHTML = segs.length
        ? segs.map(s => `<span><span class="chart-dot" style="background:${s.color};"></span>${s.label} ${fmt(s.pct, 1)}%</span>`).join('')
        : '<span class="text-muted">لا توجد أرصدة موجبة بعد</span>';

      const cashDetails = [];
      if (Math.abs(Number(a.cash_syp_orig || 0)) > 0.5) cashDetails.push(`الليرة: ${fmtSyp(a.cash_syp_orig, 0)}`);
      if (Math.abs(Number(a.cash_usd || 0)) > 0.005) cashDetails.push(`الدولار: ${fmtSignedUsd(a.cash_usd, 2)}`);

      let aHtml = '';
      aHtml += `<div class="bs-line"><span>💵 النقدية في الصندوق</span><span class="num">${escapeHtml(fm(a.total_cash_usd))}</span></div>`;
      if (cashDetails.length > 0) {
        aHtml += `<div class="bs-line" style="font-size:12px;color:var(--muted);padding-right:12px;"><span>• فعلي: ${escapeHtml(cashDetails.join(' • '))}</span><span></span></div>`;
      }
      aHtml += `<div class="bs-line"><span>📦 البضاعة في المخزن (بالتكلفة)</span><span class="num">${escapeHtml(fm(a.inventory_usd))}</span></div>`;
      aHtml += `<div class="bs-line"><span>📈 لنا عند الزبائن</span><span class="num">${escapeHtml(fm(a.customers_usd))}</span></div>`;
      if (Math.abs(Number(a.supplier_advances_usd || 0)) > 0.005) {
        aHtml += `<div class="bs-line" style="color:var(--pos);"><span>💳 سلف ودفعات مقدمة لدى الموردين</span><span class="num">${escapeHtml(fm(a.supplier_advances_usd))}</span></div>`;
      }
      (a.other_assets_rows || []).forEach(r => {
        aHtml += `<div class="bs-line"><span>• ${escapeHtml(r.name)}</span><span class="num">${escapeHtml(fm(r.amount_usd))}</span></div>`;
      });
      document.getElementById('bs-assets-lines').innerHTML = aHtml;
      document.getElementById('bs-assets-total').textContent = fm(a.total_assets_usd);

      let leHtml = '';
      leHtml += `<div class="bs-line"><span>📉 علينا للموردين</span><span class="num" style="color:var(--warn-ink);">${escapeHtml(fm(le.suppliers_usd))}</span></div>`;
      if (Math.abs(Number(le.customer_credits_usd || 0)) > 0.005) {
        leHtml += `<div class="bs-line" style="color:var(--warn-ink);"><span>💳 دفعات مقدمة / أرصدة دائنة للزبائن</span><span class="num">${escapeHtml(fm(le.customer_credits_usd))}</span></div>`;
      }
      (le.other_liabilities_rows || []).forEach(r => {
        leHtml += `<div class="bs-line"><span>• ${escapeHtml(r.name)}</span><span class="num">${escapeHtml(fm(r.amount_usd))}</span></div>`;
      });
      leHtml += `<div class="bs-line"><span>🏛️ رأس المال</span><span class="num">${escapeHtml(fm(le.capital_usd))}</span></div>`;
      if (Math.abs(Number(le.retained_earnings_usd || 0)) > 0.005) {
        leHtml += `<div class="bs-line"><span>💼 الأرباح المدوّرة</span><span class="num">${escapeHtml(fm(le.retained_earnings_usd))}</span></div>`;
      }
      leHtml += `<div class="bs-line"><span>📈 أرباح الفترة المفتوحة</span><span class="num" style="color:${Number(le.open_period_profit_usd) < 0 ? 'var(--danger)' : 'var(--pos)'};">${escapeHtml(fm(le.open_period_profit_usd))}</span></div>`;
      if (Math.abs(Number(le.owner_draw_usd || 0)) > 0.005) {
        leHtml += `<div class="bs-line"><span>− مسحوبات المالك الشخصية</span><span class="num" style="color:var(--purple-ink-2);">-${escapeHtml(fm(le.owner_draw_usd))}</span></div>`;
      }
      document.getElementById('bs-liab-eq-lines').innerHTML = leHtml;
      document.getElementById('bs-liab-eq-total').textContent = fm(le.total_liabilities_and_equity_usd);
    }

    function exportBalanceSheetPdf() {
      if (!lastBalanceData) { toast('لا توجد بيانات للتصدير', 'error'); return; }
      const d = lastBalanceData;
      const rate = Math.max(1, Number(d.exchange_rate || storeCfg.exchange_rate || 15000));
      const fm = v => fmtReportMoney(v, bsDisplayCurr, rate);
      const a = d.assets || {};
      const le = d.liabilities_and_equity || {};
      const rows = [
        ['ما يملكه المحل — النقدية في الصندوق', fm(a.total_cash_usd), ''],
        ['ما يملكه المحل — البضاعة بالتكلفة', fm(a.inventory_usd), ''],
        ['ما يملكه المحل — لنا عند الزبائن', fm(a.customers_usd), ''],
        ...(Math.abs(Number(a.supplier_advances_usd || 0)) > 0.005 ? [['ما يملكه المحل — سلف ودفعات مقدمة لدى الموردين', fm(a.supplier_advances_usd), '']] : []),
        ['إجمالي ما يملكه المحل', fm(a.total_assets_usd), 'row-opening'],
        ['ما على المحل — علينا للموردين', fm(le.suppliers_usd), ''],
        ...(Math.abs(Number(le.customer_credits_usd || 0)) > 0.005 ? [['ما على المحل — دفعات مقدمة من الزبائن', fm(le.customer_credits_usd), '']] : []),
        ['حقوق المالك — رأس المال', fm(le.capital_usd), ''],
        ...(Math.abs(Number(le.retained_earnings_usd || 0)) > 0.005 ? [['حقوق المالك — الأرباح المدوّرة', fm(le.retained_earnings_usd), '']] : []),
        ['حقوق المالك — أرباح الفترة المفتوحة', fm(le.open_period_profit_usd), ''],
        ...(Math.abs(Number(le.owner_draw_usd || 0)) > 0.005 ? [['حقوق المالك — مسحوبات شخصية (−)', '-' + fm(le.owner_draw_usd), '']] : []),
        ['إجمالي الالتزامات وحقوق المالك', fm(le.total_liabilities_and_equity_usd), 'row-totals']
      ];

      renderEditorialStatementPdf({
        title: 'تقرير ثروة المحل (ما لي وما عليّ)',
        metaLines: [`كما هي بتاريخ: ${d.as_of_date || (serverTodayStr || todayIso())}`, `سعر الصرف: ${fmtSyp(rate, 0)}`],
        subjectLabel: 'عملة التقرير',
        subjectValue: bsDisplayCurr === 'SYP' ? 'الليرة السورية (ل.س)' : 'الدولار الأمريكي ($)',
        stripRight: d.is_balanced ? '✓ الميزانية متوازنة 100%' : '',
        kpis: [
          { label: 'ما يملكه المحل', value: fm(a.total_assets_usd) },
          { label: 'علينا للموردين', value: fm(le.total_liabilities_usd) },
          { label: 'صافي حقوق المالك', value: fm(le.total_equity_usd), isFinal: true }
        ],
        headers: ['البند', 'القيمة'],
        descColIdx: 0,
        rowsHtml: rows.map(([l, v, cls]) => `
          <tr${cls ? ` class="${cls}"` : ''}>
            <td class="col-desc">${cls ? `<strong>${escapeHtml(l)}</strong>` : escapeHtml(l)}</td>
            <td class="num"><strong>${escapeHtml(v)}</strong></td>
          </tr>
        `).join('')
      });
    }

    // --- 6) 👥 الذمم والسيولة ---
    function toggleDebtsCurrency() {
      dbtDisplayCurr = (dbtDisplayCurr === 'SYP') ? 'USD' : 'SYP';
      syncCurrencyToggleBtn('btn-dbt-curr', dbtDisplayCurr);
      renderDebtsAndLiquidity();
    }

    async function loadDebtsAndLiquidity() {
      if (me?.role !== 'owner') return;
      const { data, error } = await sb.rpc('rpc_get_debts_and_liquidity', { p_limit: 50 });
      if (error || !data) { if (error) toast(error.message, 'error'); return; }
      lastDebtsData = data;
      renderDebtsAndLiquidity();
    }

    function renderDebtsAndLiquidity() {
      if (!lastDebtsData) return;
      const data = lastDebtsData;
      const dispCurr = dbtDisplayCurr;
      const rate = Math.max(1, Number(data.exchange_rate || storeCfg.exchange_rate || 15000));
      const fm = v => fmtReportMoney(v, dispCurr, rate);
      const eqHeaderTxt = dispCurr === 'SYP' ? 'المعادل (ل.س)' : 'المعادل ($)';
      syncCurrencyToggleBtn('btn-dbt-curr', dispCurr);

      document.getElementById('dbt-cash-eq').innerHTML = fmtReportMoneyHtml(data.cash?.cash_eq_usd, dispCurr, rate);
      document.getElementById('dbt-cust-eq').innerHTML = fmtReportMoneyHtml(data.customers_summary?.total_eq_usd, dispCurr, rate);
      document.getElementById('dbt-supp-eq').innerHTML = fmtReportMoneyHtml(data.suppliers_summary?.total_eq_usd, dispCurr, rate);
      document.getElementById('dbt-net-liq').innerHTML = fmtReportMoneyHtml(data.net_liquidity_usd, dispCurr, rate);
      document.getElementById('dbt-cust-cnt').textContent = `${fmt(data.customers_summary?.count || 0, 0)} زبون`;
      document.getElementById('dbt-supp-cnt').textContent = `${fmt(data.suppliers_summary?.count || 0, 0)} مورد`;
      const thC = document.getElementById('dbt-cust-eq-th');
      if (thC) thC.textContent = eqHeaderTxt;
      const thS = document.getElementById('dbt-supp-eq-th');
      if (thS) thS.textContent = eqHeaderTxt;

      const renderDebtRows = (list, emptyMsg) => list.length ? list.map(p => `
        <tr class="stmt-doc-row" onclick="jumpToPartyStatement(${p.party_id})">
          <td class="font-bold">${escapeHtml(p.name)}${p.phone ? `<div class="text-xs text-muted" dir="ltr">${escapeHtml(p.phone)}</div>` : ''}</td>
          <td class="num font-bold">${escapeHtml(fmtCurrVal(p.balance_orig, p.currency))}</td>
          <td class="num">${escapeHtml(p.currency === dispCurr ? '—' : fm(p.balance_usd))}</td>
          <td class="num text-xs">${escapeHtml(p.last_move_date || '—')}</td>
          <td onclick="event.stopPropagation()"><button type="button" class="btn-outline btn-sm" onclick="jumpToPartyStatement(${p.party_id})">📄 كشف</button></td>
        </tr>
      `).join('') : `<tr><td colspan="5" class="text-muted" style="text-align:center;">${emptyMsg}</td></tr>`;

      const renderDebtCards = (list, emptyMsg, toneCls, pillCls) => list.length ? list.map(p => {
        const showEq = p.currency !== dispCurr;
        return `
          <div class="itm-row-card ${toneCls}" onclick="jumpToPartyStatement(${p.party_id})">
            <div class="itm-row-l1">
              <div class="itm-row-title-wrap">
                <div class="itm-row-name">${escapeHtml(p.name)}</div>
                ${p.phone ? `<div class="itm-row-sub num" dir="ltr" style="text-align:right;">📞 ${escapeHtml(p.phone)}</div>` : ''}
              </div>
              <div style="text-align:left;flex-shrink:0;">
                <span class="itm-stock-pill ${pillCls} num">${escapeHtml(fmtCurrVal(p.balance_orig, p.currency))}</span>
                ${showEq ? `<div class="dbt-eq-sub num">≈ ${escapeHtml(fm(p.balance_usd))}</div>` : ''}
              </div>
            </div>
            <div class="itm-row-l2">
              <span class="text-xs text-muted num">آخر حركة: ${escapeHtml(p.last_move_date || '—')}</span>
              <button type="button" class="itm-act-mini" onclick="event.stopPropagation(); jumpToPartyStatement(${p.party_id})">📄 كشف</button>
            </div>
          </div>
        `;
      }).join('') : `<div class="text-muted text-sm" style="text-align:center;padding:12px;">${emptyMsg}</div>`;

      document.getElementById('dbt-cust-tbody').innerHTML = renderDebtRows(data.top_customers || [], 'لا توجد ذمم على الزبائن');
      document.getElementById('dbt-supp-tbody').innerHTML = renderDebtRows(data.top_suppliers || [], 'لا توجد مستحقات للموردين');
      const cFeed = document.getElementById('dbt-cust-feed');
      const sFeed = document.getElementById('dbt-supp-feed');
      if (cFeed) cFeed.innerHTML = renderDebtCards(data.top_customers || [], 'لا توجد ذمم على الزبائن', 'tone-ok', 'is-sky');
      if (sFeed) sFeed.innerHTML = renderDebtCards(data.top_suppliers || [], 'لا توجد مستحقات للموردين', 'tone-low', 'is-low');
    }

    function jumpToPartyStatement(partyId) {
      applyStoreRoute({ sec: 'parties', sub: 'statement', partyId, title: 'كشف حساب تفصيلي' });
      pushAppHistoryState({ sec: 'parties', sub: 'statement', partyId, title: 'كشف حساب تفصيلي' });
    }

    function exportDebtsLiquidityPdf() {
      if (!lastDebtsData) { toast('لا توجد بيانات للتصدير', 'error'); return; }
      const d = lastDebtsData;
      const dispCurr = dbtDisplayCurr;
      const rate = Math.max(1, Number(d.exchange_rate || storeCfg.exchange_rate || 15000));
      const fm = v => fmtReportMoney(v, dispCurr, rate);
      const currTag = dispCurr === 'SYP' ? 'ل.س' : '$';
      const custRows = (d.top_customers || []).map(p => `
        <tr>
          <td>زبون</td>
          <td class="col-desc"><strong>${escapeHtml(p.name)}</strong></td>
          <td class="num">${escapeHtml(fmtCurrVal(p.balance_orig, p.currency))}</td>
          <td class="num"><strong>${escapeHtml(fm(p.balance_usd))}</strong></td>
          <td class="num">${escapeHtml(p.last_move_date || '—')}</td>
        </tr>
      `).join('');
      const suppRows = (d.top_suppliers || []).map(p => `
        <tr>
          <td>مورد</td>
          <td class="col-desc"><strong>${escapeHtml(p.name)}</strong></td>
          <td class="num">${escapeHtml(fmtCurrVal(p.balance_orig, p.currency))}</td>
          <td class="num"><strong>${escapeHtml(fm(p.balance_usd))}</strong></td>
          <td class="num">${escapeHtml(p.last_move_date || '—')}</td>
        </tr>
      `).join('');

      renderEditorialStatementPdf({
        title: 'تقرير الذمم والسيولة',
        metaLines: [`التاريخ: ${serverTodayStr || todayIso()}`, `سعر الصرف: ${fmtSyp(rate, 0)}`],
        subjectLabel: 'عملة التقرير',
        subjectValue: dispCurr === 'SYP' ? 'الليرة السورية (ل.س)' : 'الدولار الأمريكي ($)',
        stripRight: `الزبائن: ${fmt(d.customers_summary?.count || 0, 0)} • الموردون: ${fmt(d.suppliers_summary?.count || 0, 0)}`,
        kpis: [
          { label: 'النقدية المتوفرة', value: fm(d.cash?.cash_eq_usd) },
          { label: 'لنا عند الزبائن', value: fm(d.customers_summary?.total_eq_usd) },
          { label: 'علينا للموردين', value: fm(d.suppliers_summary?.total_eq_usd) },
          { label: 'صافي السيولة', value: fm(d.net_liquidity_usd), isFinal: true }
        ],
        headers: ['النوع', 'الاسم', 'الرصيد الفعلي', `المعادل (${currTag})`, 'آخر حركة'],
        descColIdx: 1,
        rowsHtml: (custRows + suppRows) || '<tr><td colspan="5" style="text-align:center;">لا توجد ذمم مفتوحة</td></tr>'
      });
    }



    // --- 7) 💧 حركة الكاش والسيولة (التدفقات النقدية المباشرة بالليرة والدولار — بلا مصطلحات محاسبية) ---
    var lastCashFlowData = null;

    function classifyCashFlowRow(r) {
      const st = String(r.source_type || '').toLowerCase();
      const sub = String(r.sub_type || '').toLowerCase();
      const desc = String(r.desc || '');
      if (sub === 'exchange' || /تصريف/.test(desc)) return 'exchange';
      if (sub === 'cash_overage' || sub === 'cash_shortage' || /جرد صندوق|تسوية.*صندوق/.test(desc)) return 'reconcile';
      if (sub === 'owner_inject' || sub === 'opening_cash' || /رأس المال|زيادة رأس|افتتاحي/.test(desc)) return 'owner_in';
      if (sub === 'owner_draw' || /سحب شخصي|مسحوبات/.test(desc)) return 'owner_out';
      if (sub === 'expense' || /مصروف/.test(desc)) return 'expenses';
      if (sub === 'payment_supplier' || sub === 'purchase' || sub === 'purchase_return' || /مورد|شراء|مشتريات/.test(desc)) return 'suppliers';
      if (sub === 'other_income' || sub === 'bad_debt_recovery' || /إيراد|مشطوب/.test(desc)) return 'other_in';
      if (st === 'invoice' || sub === 'sale' || sub === 'sale_return' || sub === 'receipt_customer' || /بيع|مبيعات|قبض/.test(desc)) return 'sales_in';
      return Number(r.inAmt || 0) > 0.0005 ? 'other_in' : 'expenses';
    }

    function summarizeCashFlowForCurrency(rpcData, curr) {
      const d = rpcData || {};
      const openBal = Number(d.opening_balance ?? 0);
      const rawRows = Array.isArray(d) ? d : (Array.isArray(d.rows) ? d.rows : []);
      const b = {
        curr, openBal,
        salesIn: 0, otherIn: 0, suppOut: 0, expOut: 0,
        ownerIn: 0, ownerOut: 0, exNet: 0, recNet: 0,
        totIn: 0, totOut: 0, endBal: openBal, count: rawRows.length
      };
      rawRows.forEach(r => {
        const inc = Number(r.amt_in ?? r.in_amount ?? r.debit ?? r.cash_in ?? 0);
        const out = Number(r.amt_out ?? r.out_amount ?? r.credit ?? r.cash_out ?? 0);
        b.totIn += inc;
        b.totOut += out;
        const k = classifyCashFlowRow({
          source_type: r.source_type || '',
          sub_type: r.sub_type || '',
          desc: r.memo ?? r.description ?? r.notes ?? r.label ?? '',
          inAmt: inc, outAmt: out
        });
        if (k === 'sales_in') b.salesIn += (inc - out);
        else if (k === 'other_in') b.otherIn += (inc - out);
        else if (k === 'suppliers') b.suppOut += (out - inc);
        else if (k === 'expenses') b.expOut += (out - inc);
        else if (k === 'owner_in') b.ownerIn += (inc - out);
        else if (k === 'owner_out') b.ownerOut += (out - inc);
        else if (k === 'exchange') b.exNet += (inc - out);
        else if (k === 'reconcile') b.recNet += (inc - out);
      });
      b.opsNet = b.salesIn + b.otherIn - b.suppOut - b.expOut;
      b.ownerNet = b.ownerIn - b.ownerOut;
      b.fxRecNet = b.exNet + b.recNet;
      b.netChange = b.opsNet + b.ownerNet + b.fxRecNet;
      b.endBal = Number(d.ending_balance ?? d.closing_balance ?? (openBal + b.netChange));
      return b;
    }

    async function loadCashFlowReport() {
      if (me?.role !== 'owner') return;
      const fEl = document.getElementById('cf-from');
      const tEl = document.getElementById('cf-to');
      const td = serverTodayStr || todayIso();
      if (fEl && !fEl.value) fEl.value = `${td.slice(0, 7)}-01`;
      if (tEl && !tEl.value) tEl.value = td;
      syncSmartFilterPills('cf');

      const body = document.getElementById('cf-report-body');
      if (body) body.innerHTML = '<div class="text-muted text-sm" style="text-align:center;padding:18px;">جاري حساب حركة الكاش والسيولة...</div>';

      const dFrom = fEl?.value || null;
      const dTo = tEl?.value || null;
      try {
        const [sypRes, usdRes] = await Promise.all([
          sb.rpc('rpc_get_cashbox_statement', { p_currency: 'SYP', p_date_from: dFrom, p_date_to: dTo }),
          sb.rpc('rpc_get_cashbox_statement', { p_currency: 'USD', p_date_from: dFrom, p_date_to: dTo })
        ]);
        if (sypRes.error && usdRes.error) {
          toast('تعذّر تحميل حركة الكاش والسيولة: ' + (sypRes.error.message || ''), 'error');
          if (body) body.innerHTML = '<div class="text-muted text-sm" style="text-align:center;padding:18px;">تعذّر تحميل البيانات</div>';
          return;
        }
        lastCashFlowData = {
          from: dFrom || '',
          to: dTo || '',
          rate: getOfficialRate(),
          syp: summarizeCashFlowForCurrency(sypRes.data, 'SYP'),
          usd: summarizeCashFlowForCurrency(usdRes.data, 'USD')
        };
        renderCashFlowReport();
      } catch (err) {
        toast('تعذّر تحميل حركة الكاش: ' + (err?.message || err), 'error');
      }
    }

    function fmtCfSignedVal(val, curr) {
      const n = Number(val || 0);
      const tol = curr === 'USD' ? 0.005 : 0.5;
      if (Math.abs(n) <= tol) return '—';
      return (n > 0 ? '+' : '-') + fmtCurrVal(Math.abs(n), curr);
    }

    function renderCashFlowReport() {
      if (!lastCashFlowData) return;
      syncSmartFilterPills('cf');
      const d = lastCashFlowData;
      const s = d.syp;
      const u = d.usd;
      const hasUsd = Math.abs(u.openBal) > 0.005 || Math.abs(u.endBal) > 0.005 || u.count > 0;

      const sNetEl = document.getElementById('cf-kpi-syp-end');
      const sChgEl = document.getElementById('cf-kpi-syp-chg');
      const uNetEl = document.getElementById('cf-kpi-usd-end');
      const uChgEl = document.getElementById('cf-kpi-usd-chg');
      if (sNetEl) sNetEl.innerHTML = fmtSypHtml(s.endBal, 0);
      if (sChgEl) {
        sChgEl.textContent = `صافي التغيّر: ${s.netChange >= 0 ? '+' : '-'}${fmtSyp(Math.abs(s.netChange), 0)}`;
        sChgEl.style.color = s.netChange >= 0 ? 'var(--pos)' : 'var(--danger)';
      }
      if (uNetEl) uNetEl.innerHTML = fmtUsdHtml(u.endBal, 2);
      if (uChgEl) {
        uChgEl.textContent = `صافي التغيّر: ${u.netChange >= 0 ? '+' : '-'}$${fmt(Math.abs(u.netChange), 2)}`;
        uChgEl.style.color = u.netChange >= 0 ? 'var(--pos)' : 'var(--danger)';
      }

      const mkRow = (label, sypV, usdV, cls = '', signed = true) => {
        const sTxt = signed ? fmtCfSignedVal(sypV, 'SYP') : fmtSyp(sypV, 0);
        const uTxt = signed ? fmtCfSignedVal(usdV, 'USD') : `$${fmt(usdV, 2)}`;
        const sCol = signed && Math.abs(sypV) > 0.5 ? (sypV > 0 ? 'var(--pos)' : 'var(--danger)') : '';
        const uCol = signed && Math.abs(usdV) > 0.005 ? (usdV > 0 ? 'var(--pos)' : 'var(--danger)') : '';
        return `
          <div class="inc-row ${cls}">
            <span>${label}</span>
            <span class="cf-vals-pair num">
              <strong style="${sCol ? 'color:' + sCol : ''}">${escapeHtml(sTxt)}</strong>
              ${hasUsd ? `<span class="cf-usd-chip" style="${uCol ? 'color:' + uCol : ''}">${escapeHtml(uTxt)}</span>` : ''}
            </span>
          </div>
        `;
      };

      const parts = [
        mkRow('🏛️ رصيد الصندوق أول الفترة', s.openBal, u.openBal, 'subtotal', false),
        mkRow('🛒 مبيعات وتحصيلات الزبائن', s.salesIn, u.salesIn, 'sub', true),
        ...(Math.abs(s.otherIn) > 0.5 || Math.abs(u.otherIn) > 0.005 ? [mkRow('💰 إيرادات أخرى وتحصيل مشطوب', s.otherIn, u.otherIn, 'sub', true)] : []),
        mkRow('🚚 مشتريات ودفعات الموردين', -s.suppOut, -u.suppOut, 'sub', true),
        mkRow('📤 مصاريف المحل التشغيلية', -s.expOut, -u.expOut, 'sub', true),
        mkRow('= صافي حركة العمل اليومية', s.opsNet, u.opsNet, 'subtotal', true),
        ...(Math.abs(s.ownerIn) > 0.5 || Math.abs(u.ownerIn) > 0.005 ? [mkRow('🏛️ إيداعات المالك وزيادة رأس المال', s.ownerIn, u.ownerIn, 'sub', true)] : []),
        ...(Math.abs(s.ownerOut) > 0.5 || Math.abs(u.ownerOut) > 0.005 ? [mkRow('👤 مسحوبات المالك الشخصية', -s.ownerOut, -u.ownerOut, 'sub', true)] : []),
        ...(Math.abs(s.exNet) > 0.5 || Math.abs(u.exNet) > 0.005 ? [mkRow('💱 حركة تصريف العملة', s.exNet, u.exNet, 'sub', true)] : []),
        ...(Math.abs(s.recNet) > 0.5 || Math.abs(u.recNet) > 0.005 ? [mkRow('⚖️ فروقات جرد الصندوق', s.recNet, u.recNet, 'sub', true)] : []),
        mkRow('💵 رصيد الصندوق آخر الفترة (الفعلي)', s.endBal, u.endBal, 'final-profit', false)
      ];

      const body = document.getElementById('cf-report-body');
      if (body) body.innerHTML = parts.join('');
    }

    function exportCashFlowPdf() {
      if (!lastCashFlowData) { toast('لا توجد بيانات للتصدير', 'error'); return; }
      const d = lastCashFlowData;
      const s = d.syp;
      const u = d.usd;
      const periodLine = (d.from || d.to) ? `الفترة: ${d.from || 'البداية'} إلى ${d.to || 'اليوم'}` : 'الفترة: كامل السجل';
      const rows = [
        ['رصيد الصندوق أول الفترة', fmtSyp(s.openBal, 0), `$${fmt(u.openBal, 2)}`, 'row-opening'],
        ['مبيعات وتحصيلات الزبائن', fmtCfSignedVal(s.salesIn, 'SYP'), fmtCfSignedVal(u.salesIn, 'USD'), ''],
        ['إيرادات أخرى وتحصيل مشطوب', fmtCfSignedVal(s.otherIn, 'SYP'), fmtCfSignedVal(u.otherIn, 'USD'), ''],
        ['مشتريات ودفعات الموردين', fmtCfSignedVal(-s.suppOut, 'SYP'), fmtCfSignedVal(-u.suppOut, 'USD'), ''],
        ['مصاريف المحل التشغيلية', fmtCfSignedVal(-s.expOut, 'SYP'), fmtCfSignedVal(-u.expOut, 'USD'), ''],
        ['صافي حركة العمل اليومية', fmtCfSignedVal(s.opsNet, 'SYP'), fmtCfSignedVal(u.opsNet, 'USD'), 'row-opening'],
        ['إيداعات المالك وزيادة رأس المال', fmtCfSignedVal(s.ownerIn, 'SYP'), fmtCfSignedVal(u.ownerIn, 'USD'), ''],
        ['مسحوبات المالك الشخصية', fmtCfSignedVal(-s.ownerOut, 'SYP'), fmtCfSignedVal(-u.ownerOut, 'USD'), ''],
        ['حركة تصريف العملة', fmtCfSignedVal(s.exNet, 'SYP'), fmtCfSignedVal(u.exNet, 'USD'), ''],
        ['فروقات جرد الصندوق', fmtCfSignedVal(s.recNet, 'SYP'), fmtCfSignedVal(u.recNet, 'USD'), ''],
        ['رصيد الصندوق آخر الفترة (الفعلي)', fmtSyp(s.endBal, 0), `$${fmt(u.endBal, 2)}`, 'row-totals']
      ];

      renderEditorialStatementPdf({
        title: 'تقرير حركة الكاش والسيولة',
        metaLines: [periodLine, `سعر الصرف: ${fmtSyp(d.rate, 0)}`],
        subjectLabel: 'النطاق',
        subjectValue: 'صندوق الليرة السورية وصندوق الدولار الأمريكي (فعلي 100%)',
        stripRight: `الحركات: ${fmt(s.count + u.count, 0)}`,
        kpis: [
          { label: 'الليرة آخر الفترة', value: fmtSyp(s.endBal, 0), isFinal: true },
          { label: 'تغيّر الليرة', value: fmtCfSignedVal(s.netChange, 'SYP') },
          { label: 'الدولار آخر الفترة', value: `$${fmt(u.endBal, 2)}`, isFinal: true },
          { label: 'تغيّر الدولار', value: fmtCfSignedVal(u.netChange, 'USD') }
        ],
        headers: ['البند', 'صندوق الليرة (ل.س)', 'صندوق الدولار ($)'],
        descColIdx: 0,
        rowsHtml: rows.map(([lbl, sv, uv, cls]) => `
          <tr${cls ? ` class="${cls}"` : ''}>
            <td class="col-desc">${cls ? `<strong>${escapeHtml(lbl)}</strong>` : escapeHtml(lbl)}</td>
            <td class="num">${cls ? `<strong>${escapeHtml(sv)}</strong>` : escapeHtml(sv)}</td>
            <td class="num">${cls ? `<strong>${escapeHtml(uv)}</strong>` : escapeHtml(uv)}</td>
          </tr>
        `).join('')
      });
    }


window.__skyReportsBundleReady = true;
