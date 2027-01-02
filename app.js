    window.__skyAppBooted = true;
    const RAW_SB_ENDPOINT = 'https://ygdmcrvtutprzouapvbv.supabase.co';
    // ضع هنا رابط Cloudflare Worker الخاص بـ SMART SHOP POS إذا كنت ستستخدمه بدون VPN، أو اتركه فارغاً للاتصال المباشر بـ Supabase
    const DEFAULT_BRIDGE_URL = 'https://samawi-bridge.ayhamshaban434.workers.dev';
    const DEFAULT_SB_URL = (DEFAULT_BRIDGE_URL || RAW_SB_ENDPOINT).replace(/\/rest\/v1\/?$/i, '').replace(/\/+$/, '');
    const DEFAULT_SB_KEY = 'sb_publishable_wsAtslaDmTF5ij8QlHqMaA_yjFN3Wv5';
    const APP_VERSION_NUM = 81;
    const APP_GUARD_VERSION = 2;

    let sb = null;
    let me = null; // user_profiles row
    let storeCfg = { exchange_rate: 15000, pricing_exchange_rate: null, rounding_step: 100, shop_name: 'SMART SHOP POS', employee_can_edit_price: true };
    let cashboxes = { SYP: 0, USD: 0 };
    let itemsList = [];
    let categoriesList = [];
    let unitsList = [];
    let subPaymentsList = [];
    let storeBusinessType = 'grocery';
    let serverTodayStr = '';
    let partiesList = [];
    let expenseCats = [];
    let invoicesList = [];
    let staffList = [];
    let storesList = [];
    let globalMaintEnabled = false;
    let activeStoreSec = 'home';
    let activeInvoiceMode = 'sales'; // 'sales' | 'purchases'
    let activeInvoicesSub = 'mode_hub'; // 'mode_hub' | 'action_hub' | 'new' | 'log'
    let invPayMode = 'normal'; // 'normal' | 'owner_draw'
    let activeCashboxSub = 'hub';  // 'hub' | 'receipt' | 'payment' | 'exchange' | 'statement'
    let activeItemsSub = 'hub';    // 'hub' | 'stock' | 'cards'
    let activePartiesSub = 'hub';  // 'hub' | 'add' | 'statement'
    let activeAuditSub = 'hub';    // 'hub' | 'opening' | 'reconcile' | 'logs'
    let activeCockpitSub = 'hub';  // 'hub' | 'overview' | 'performance' | 'top_items' | 'income' | 'balance' | 'debts'
    let activeManageSub = 'hub';   // 'hub' | 'branding' | 'staff' | 'rate' | 'fx' | 'closing' | 'backup'
    let lastOverviewData = null;
    let ovDisplayCurr = 'SYP';
    let lastPerfData = null;
    let perfModeVal = 'monthly';
    let perfDisplayCurr = 'SYP';
    let perfShowEmpty = false;
    let lastTopItemsData = null;
    let topItemsSort = 'profit';
    let topDisplayCurr = 'SYP';
    let topExpandedItemId = null;
    let lastIncomeData = null;
    let incDisplayCurr = 'SYP';
    let incExpExpanded = false;
    let incOtherExpanded = false;
    let lastBalanceData = null;
    let bsDisplayCurr = 'SYP';
    let lastDebtsData = null;
    let dbtDisplayCurr = 'SYP';
    let ssumDisplayCurr = 'SYP';
    let velDisplayCurr = 'SYP';
    let activeCockpitHubTab = 'financial'; // 'financial' | 'inventory'
    let lastAppliedPricingModeForCurr = null;
    let pendingFxRevalReqId = null;
    let pendingClosePeriodReqId = null;
    let pendingRcpDiscReqId = null;
    let pendingPayDiscReqId = null;
    let pendingDscReqId = null;
    let pendingBadDebtReqId = null;
    let pendingBadDebtRecReqId = null;
    let activeBadDebtTab = 'writeoff'; // 'writeoff' | 'recover'
    let lastBadDebtRemInfo = null;
    let lastLowStockData = null;
    let lastItemLedgerData = null;
    let rcpDealRateDirty = false;
    let payDealRateDirty = false;
    let exDealRateDirty = false;
    let activeOpeningTab = 'cash'; // 'cash' | 'stock' | 'party'
    let activeReconcileTab = 'cash'; // 'cash' | 'stock' | 'damage'
    let activeAuditLogTab = 'prices'; // 'prices' | 'vouchers' | 'stock'
    let opnStockCart = [];
    let recStockCart = [];
    let dmgStockCart = [];
    let recCashExpectedBook = 0;
    let pendingOpnCashReqId = null;
    let pendingOpnStockReqId = null;
    let pendingOpnPartyReqId = null;
    let pendingRecCashReqId = null;
    let pendingRecStockReqId = null;
    let pendingDmgStockReqId = null;
    let lastAuditPriceRows = [];
    let lastAuditVouchers = [];
    let lastAuditStockAdjs = [];
    let invLogFilter = 'all';
    let partyDirFilter = 'all';
    let lastStatementRows = [];
    let lastStatementParty = null;
    let lastCbStmtRows = [];
    let lastCbStmtCurr = 'SYP';
    let invTriLastSource = 'price';
    let invLineUnitMode = 'base'; // 'base' (الوحدة الأساسية) | 'sub' (وحدة التجزئة بالقطعة)
    let invCart = [];
    let invEditLineIdx = -1;
    let invHeaderExpanded = false;
    let lastInvCurrency = 'SYP';
    let invDiscountMode = 'amount'; // 'amount' | 'pct' (purchase / purchase_return only)
    let invChangeEditedSide = null; // null | 'usd' | 'syp'
    let invPurchExpExpanded = false;
    let invSettleMode = ''; // 'cash' | 'credit' | 'mixed'
    let invOptOpen = { disc: false, notes: false };
    let lastPreviewInvoiceObj = null;
    let invPdfCopyMode = 'client'; // 'client' | 'internal'
    const itemPickerStates = {
      inv: { catId: '', query: '', browseOpen: false },
      ldg: { catId: '', query: '', browseOpen: false },
      opn: { catId: '', query: '', browseOpen: false },
      rec: { catId: '', query: '', browseOpen: false },
      dmg: { catId: '', query: '', browseOpen: false }
    };
    let lastPostedInvoiceId = null;
    let invPostingInProgress = false;
    let invGuardPromptOpen = false;
    let navHistoryReady = false;
    let lastBackExitTs = 0;
    let pendingInvReqId = null;
    let pendingRcpReqId = null;
    let pendingPayReqId = null;
    let pendingExReqId = null;
    let lastCbStmtSummary = { inAmt: 0, outAmt: 0, finalBal: 0 };
    let pricingQuickFilter = 'all'; // 'all' | 'risk' | 'edited'
    let pricingInvFilter = null;    // null | { docNo, itemIds: Set, affectedIds: Set }
    let pricingDraftEdits = {};     // { [itemId]: { retSyp, whSyp } } unsaved edits
    let pricingSessionEdits = {};   // { [itemId]: { item_id, name, cat_name, unit_name, old_ret, new_ret, old_wh, new_wh } }
    let pricingSessionMeta = { savedRate: 0, updatedAt: 0 };
    let pricingRestoredBannerDismissed = false;
    let lastPurchaseCostMap = {};   // { [itemId]: last_cost_usd } persisted per store
    let skyItemSheetKey = null;
    let skyItemSheetHistoryPushed = false;
    let skyItemSheetClosingViaBack = false;
    let ipsFocusTimer = null;
    let lastPartyStmtSummary = { totDebit: 0, totCredit: 0, endingBal: 0, sideLabel: '' };
    let lastPdfExportTitle = 'document';
    let priceListSnapshotsCache = { retail_all: null, wholesale: null, pinned_order: [], custom_templates: [], loadedStoreId: null };
    let cplSelectedItemIds = [];
    let cplSelectedCatId = null;
    let cplBrowseCatFilter = '';
    let partyDirStaleOnly = false;
    let lastCbExpData = null;
    let cbExpInitialized = false;
    let sessionKeepAliveTimer = null;
    let pdfPreRenderToken = 0;
    let pdfPreRenderTimer = null;
    let pdfPreRenderPromise = null;
    let pdfCachedImageResult = null;
    let html2canvasPreloadScheduled = false;

    function genUuid() {
      if (window.crypto && typeof window.crypto.randomUUID === 'function') {
        return window.crypto.randomUUID();
      }
      return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
        const r = Math.random() * 16 | 0;
        return (c === 'x' ? r : (r & 0x3 | 0x8)).toString(16);
      });
    }

    // ---------------- GENERALIZED IDEMPOTENCY & SUBMIT LOCK ENGINE (v147) ----------------
    const submitLocks = {};
    const IDEMP_TTL_MS = 2 * 60 * 60 * 1000;

    function isIdempotentDuplicateError(err) {
      if (!err) return false;
      const code = String(err.code || '').trim();
      const msg = String(err.message || err.details || err || '').toLowerCase();
      if (code === '23505' && /client_request_id|uq_.*_req|idemp/i.test(msg)) return true;
      return /client_request_id|uq_.*_req|تم استلام هذه العملية وترحيلها مسبقاً/i.test(msg);
    }

    function isUncertainNetworkError(err) {
      if (!err) return false;
      const code = String(err.code || '').trim();
      // رموز PostgreSQL/PostgREST القاطعة ليست أخطاء شبكة غير مؤكدة
      if (/^(22|23|42|P0|PGRST)/i.test(code)) return false;
      const status = Number(err.status || err.statusCode || 0);
      if (status === 400 || status === 401 || status === 403 || status === 404 || status === 409 || status === 422) return false;
      if (status === 502 || status === 503 || status === 504 || status === 408) return true;
      return isTransientNetworkError(err);
    }

    function canonicalizeForDigest(val) {
      if (val === null || val === undefined) return null;
      if (Array.isArray(val)) return val.map(canonicalizeForDigest);
      if (typeof val === 'object') {
        const out = {};
        Object.keys(val).sort().forEach(k => {
          if (k === 'p_client_request_id') return;
          out[k] = canonicalizeForDigest(val[k]);
        });
        return out;
      }
      if (typeof val === 'number') return Number.isFinite(val) ? Number(val.toFixed(6)) : 0;
      return val;
    }

    function computeActionDigest(payload) {
      let str = '';
      try { str = JSON.stringify(canonicalizeForDigest(payload)); } catch { str = String(payload || ''); }
      let h = 0x811c9dc5;
      for (let i = 0; i < str.length; i++) {
        h ^= str.charCodeAt(i);
        h = Math.imul(h, 0x01000193);
      }
      return (h >>> 0).toString(16).padStart(8, '0') + '_' + str.length;
    }

    function getActionIdempStorageKey(actionKey) {
      return `sky_idemp_v1:${me?.store_id || '0'}:${me?.id || '0'}:${actionKey}`;
    }

    // ---------------- v75: MEMORY FALLBACK IDEMPOTENCY (Fix M2) + VERSION GUARD ----------------
    const memoryIdemStore = new Map();

    function readActionIdempRecord(actionKey) {
      const storeKey = getActionIdempStorageKey(actionKey);
      let parsed = null;
      try {
        const raw = localStorage.getItem(storeKey);
        if (raw) parsed = JSON.parse(raw);
      } catch {}
      if (!parsed && memoryIdemStore.has(storeKey)) {
        parsed = memoryIdemStore.get(storeKey);
      }
      if (!parsed || !parsed.reqId || !parsed.ts) return null;
      if (!parsed.uncertain && (Date.now() - Number(parsed.ts)) > IDEMP_TTL_MS) {
        memoryIdemStore.delete(storeKey);
        try { localStorage.removeItem(storeKey); } catch {}
        return null;
      }
      return parsed;
    }

    function writeActionIdempRecord(actionKey, rec) {
      const storeKey = getActionIdempStorageKey(actionKey);
      memoryIdemStore.set(storeKey, { ...rec });
      let persisted = false;
      try {
        localStorage.setItem(storeKey, JSON.stringify(rec));
        persisted = true;
      } catch {}
      return persisted;
    }

    function clearActionPost(actionKey) {
      const storeKey = getActionIdempStorageKey(actionKey);
      memoryIdemStore.delete(storeKey);
      try { localStorage.removeItem(storeKey); } catch {}
    }

    function saveAllActiveDraftsSafe() {
      const saved = [];
      const failed = [];
      let hadDrafts = false;
      try {
        if (typeof hasUnsavedInvoiceWork === 'function' && hasUnsavedInvoiceWork()) {
          hadDrafts = true;
          const ok = (typeof saveInvoiceDraft === 'function') ? saveInvoiceDraft() : false;
          if (ok) saved.push('مسودة الفاتورة الحالية');
          else failed.push('مسودة الفاتورة الحالية');
        }
        if (typeof pricingDraftEdits === 'object' && Object.keys(pricingDraftEdits || {}).length > 0) {
          hadDrafts = true;
          try {
            if (typeof savePricingSessionToStorage === 'function') savePricingSessionToStorage();
            saved.push('مسودة تعديل الأسعار');
          } catch {
            failed.push('مسودة تعديل الأسعار');
          }
        }
      } catch {
        failed.push('المسودات المفتوحة');
      }
      return { ok: failed.length === 0, hadDrafts, saved, failed };
    }

    function forceHardAppReload() {
      try {
        const u = new URL(window.location.href);
        u.searchParams.set('_v', String(APP_VERSION_NUM));
        u.searchParams.set('_t', String(Date.now()));
        window.location.replace(u.toString());
      } catch {
        window.location.reload();
      }
    }

    function showVersionMismatchLockModal(detailMsg = '') {
      const dr = saveAllActiveDraftsSafe();
      let draftNote = '';
      if (dr.hadDrafts) {
        if (dr.ok && dr.saved.length) {
          draftNote = `<div style="background:#ecfdf5;border:1px solid #86efac;color:#166534;border-radius:10px;padding:9px 11px;font-size:12.5px;font-weight:700;margin-bottom:12px;">✅ تم حفظ: ${escapeHtml(dr.saved.join(' • '))}.<div style="font-size:11px;font-weight:600;margin-top:3px;">ملاحظة: الحقول المؤقتة في الشاشات الأخرى تُفرَّغ عند التحديث.</div></div>`;
        } else {
          draftNote = `<div style="background:#fff1f2;border:1px solid #fca5a5;color:#991b1b;border-radius:10px;padding:9px 11px;font-size:12.5px;font-weight:800;margin-bottom:12px;">⚠️ تعذّر حفظ (${escapeHtml(dr.failed.join('، '))}) في ذاكرة المتصفح — يُرجى نسخ بياناتك قبل التحديث.</div>`;
        }
      }
      let el = document.getElementById('sky-ver-mismatch-lock');
      if (!el) {
        el = document.createElement('div');
        el.id = 'sky-ver-mismatch-lock';
        el.setAttribute('dir', 'rtl');
        el.style.cssText = 'position:fixed;inset:0;z-index:200000;background:rgba(11,36,54,0.92);display:flex;align-items:center;justify-content:center;padding:18px;font-family:Cairo,system-ui,sans-serif;';
        document.body.appendChild(el);
      }
      el.innerHTML = `
        <div style="background:#ffffff;color:#0b2436;border-radius:18px;max-width:410px;width:100%;padding:22px 18px;text-align:center;box-shadow:0 18px 44px rgba(0,0,0,0.4);border:2px solid #0284c7;">
          <div style="font-size:36px;margin-bottom:8px;">🔄</div>
          <div style="font-size:17px;font-weight:800;color:#0c4a6e;margin-bottom:8px;">تحديث إلزامي لتطابق ملفات التطبيق</div>
          <div style="font-size:13px;color:#47677d;line-height:1.6;margin-bottom:12px;">${escapeHtml(detailMsg || 'تم رصد نسخة مختلطة من الكاش — يجب التحديث قبل متابعة أي عملية مالية.')}</div>
          ${draftNote}
          <button type="button" onclick="forceHardAppReload()" style="width:100%;min-height:46px;border:none;border-radius:11px;background:#0284c7;color:#ffffff;font-size:15px;font-weight:800;cursor:pointer;">🔄 تحديث الواجهة الآن</button>
        </div>`;
    }

    function markActionPostUncertain(actionKey) {
      const rec = readActionIdempRecord(actionKey);
      if (rec) {
        rec.uncertain = true;
        rec.ts = Date.now();
        writeActionIdempRecord(actionKey, rec);
      }
    }

    async function rememberActionPost(actionKey, payload, label = 'هذه العملية') {
      const digest = computeActionDigest(payload);
      const prev = readActionIdempRecord(actionKey);
      if (prev) {
        if (prev.digest === digest) {
          return { reqId: prev.reqId, digest, reused: true };
        }
        if (prev.uncertain) {
          const ok = await skyConfirm(
            `تنبيه حماية من التكرار:
توجد محاولة سابقة غير مؤكدة لـ «${label}» انقطع الاتصال أثناء تنفيذها قبل تعديل البيانات.
يُنصح بمراجعة السجل أو الكشف أولاً قبل إرسال عملية جديدة.
هل تحقّقت وتريد المتابعة بالبيانات الجديدة؟`,
            { title: '⚠️ محاولة سابقة غير مؤكدة', okText: 'نعم، متابعة الإرسال', cancelText: 'تراجع ومراجعة السجل', tone: 'warn' }
          );
          if (!ok) return null;
        }
      }
      const reqId = genUuid();
      writeActionIdempRecord(actionKey, { reqId, digest, ts: Date.now(), uncertain: false });
      return { reqId, digest, reused: false };
    }

    async function runIdempotentRpc(actionKey, rpcName, params, { label = 'العملية', btn = null, btnBusyText = '' } = {}) {
      if (submitLocks[actionKey]) {
        return { ok: false, locked: true, error: null };
      }
      const rec = await rememberActionPost(actionKey, params, label);
      if (!rec) return { ok: false, aborted: true, error: null };

      submitLocks[actionKey] = true;
      const prevBtnText = btn ? btn.textContent : '';
      if (btn) {
        btn.disabled = true;
        if (btnBusyText) btn.textContent = btnBusyText;
      }

      let data = null, error = null;
      try {
        const res = await sb.rpc(rpcName, { ...params, p_client_request_id: rec.reqId });
        data = res.data;
        error = res.error;
      } catch (err) {
        error = { message: err?.message || 'تعذّر الاتصال بالسيرفر', _caught: true };
      } finally {
        submitLocks[actionKey] = false;
        if (btn) {
          btn.disabled = false;
          if (btnBusyText) btn.textContent = prevBtnText;
        }
      }

      if (error) {
        if (isIdempotentDuplicateError(error)) {
          clearActionPost(actionKey);
          return { ok: true, data: { ...(data || {}), idempotent_replay: true }, error: null };
        }
        if (isUncertainNetworkError(error)) {
          markActionPostUncertain(actionKey);
          return { ok: false, uncertain: true, error };
        }
        clearActionPost(actionKey);
        return { ok: false, uncertain: false, error };
      }

      clearActionPost(actionKey);
      return { ok: true, data, error: null };
    }

    async function guardAccountingPost(actionKey, label, executor) {
      if (submitLocks[actionKey]) return { ok: false, locked: true };
      const prev = readActionIdempRecord('guard_' + actionKey);
      if (prev && prev.uncertain) {
        const ok = await skyConfirm(
          `تنبيه: انقطع الاتصال في محاولة سابقة لـ «${label}» ولم يصل تأكيد الخادم.
يرجى التأكد من السجل قبل التكرار. هل تريد المتابعة الآن؟`,
          { title: '⚠️ تأكيد عدم التكرار', okText: 'متابعة', cancelText: 'إلغاء', tone: 'warn' }
        );
        if (!ok) return { ok: false, aborted: true };
      }
      submitLocks[actionKey] = true;
      writeActionIdempRecord('guard_' + actionKey, { reqId: genUuid(), digest: actionKey, ts: Date.now(), uncertain: false });
      try {
        const res = await executor();
        if (res && res.error) {
          if (isUncertainNetworkError(res.error)) {
            markActionPostUncertain('guard_' + actionKey);
          } else {
            clearActionPost('guard_' + actionKey);
          }
          return { ok: false, error: res.error };
        }
        clearActionPost('guard_' + actionKey);
        return { ok: true, data: res?.data ?? res };
      } catch (err) {
        if (isUncertainNetworkError(err)) {
          markActionPostUncertain('guard_' + actionKey);
        } else {
          clearActionPost('guard_' + actionKey);
        }
        return { ok: false, error: { message: err?.message || 'تعذّر الاتصال بالسيرفر' } };
      } finally {
        submitLocks[actionKey] = false;
      }
    }

    // ---------------- MOUSE-WHEEL GUARD ON NUMBER INPUTS (v140) ----------------
    function initNumberWheelGuard() {
      document.addEventListener('wheel', () => {
        const el = document.activeElement;
        if (el && el.tagName === 'INPUT' && el.type === 'number') {
          try { el.blur(); } catch {}
        }
      }, { passive: true });
    }

    async function fetchAllRows(table, storeId, orderCol = 'id', ascending = true) {
      const pageSize = 1000;
      let from = 0;
      let all = [];
      while (true) {
        const { data, error } = await sb
          .from(table)
          .select('*')
          .eq('store_id', storeId)
          .order(orderCol, { ascending })
          .range(from, from + pageSize - 1);
        if (error) return { data: all, error };
        const batch = data || [];
        all = all.concat(batch);
        if (batch.length < pageSize) break;
        from += pageSize;
        if (from >= 20000) break;
      }
      return { data: all, error: null };
    }

    function escapeHtml(str) {
      return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    }

    function applyDatePreset(fromId, toId, preset, onDone) {
      const baseIso = serverTodayStr || todayIso();
      const parts = baseIso.split('-').map(Number);
      const baseDate = new Date(parts[0], (parts[1] || 1) - 1, parts[2] || 1);
      const toIso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      const fEl = document.getElementById(fromId);
      const tEl = document.getElementById(toId);
      if (!fEl || !tEl) return;
      if (preset === 'today') {
        fEl.value = baseIso;
        tEl.value = baseIso;
      } else if (preset === '7d') {
        const d7 = new Date(baseDate);
        d7.setDate(d7.getDate() - 6);
        fEl.value = toIso(d7);
        tEl.value = baseIso;
      } else if (preset === 'month') {
        fEl.value = `${baseIso.slice(0, 7)}-01`;
        tEl.value = baseIso;
      } else if (preset === 'year') {
        fEl.value = `${baseIso.slice(0, 4)}-01-01`;
        tEl.value = baseIso;
      } else {
        fEl.value = '';
        tEl.value = '';
      }
      if (typeof onDone === 'function') onDone();
    }

    // تنسيق رقمي حتمي بفاصل الآلاف دائماً (مستقل عن لغة المتصفح أو إعدادات WebView)
    const fmt = (n, dec = 2) => {
      const num = Number(n || 0);
      if (!Number.isFinite(num)) return '0';
      const maxD = Math.max(0, Math.min(8, Number(dec || 0)));
      const fixed = Math.abs(num).toFixed(maxD);
      const dotIdx = fixed.indexOf('.');
      const iRaw = dotIdx >= 0 ? fixed.slice(0, dotIdx) : fixed;
      const dRaw = dotIdx >= 0 ? fixed.slice(dotIdx + 1).replace(/0+$/, '') : '';
      const iFmt = iRaw.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
      const isNeg = num < 0 && (iRaw !== '0' || dRaw.length > 0);
      return (isNeg ? '-' : '') + iFmt + (dRaw ? '.' + dRaw : '');
    };
    function fmtNumWithSmallDecHtml(n, dec = 2) {
      const s = fmt(n, dec);
      const dotIdx = s.indexOf('.');
      if (dotIdx < 0) return s;
      return `${s.slice(0, dotIdx)}<span class="num-dec-sm">${s.slice(dotIdx)}</span>`;
    }
    // عرض الليرة السورية بـ "ل.س" مع فاصل غير قابل للالتفاف (Word Joiner) لمنع انقسام "ل." عن "س"
    const fmtSyp = (n, dec = 0) => `\u2067\u2066${fmt(n, dec)}\u2069\u00A0ل.\u2060س\u2069`;
    function fmtSypHtml(n, dec = 0) {
      const val = Number(n || 0);
      const sign = val < -0.0005 ? '-' : '';
      return `<span class="amt-nowrap is-syp" dir="rtl"><span class="amt-num">${sign}${fmtNumWithSmallDecHtml(Math.abs(val), dec)}</span><span class="curr-u">ل.\u2060س</span></span>`;
    }
    function fmtUsdHtml(n, dec = 2) {
      const val = Number(n || 0);
      if (Math.abs(val) < 0.0005) {
        return '<span class="amt-nowrap is-usd" dir="ltr"><span class="curr-u-usd">$</span><span class="amt-num">0</span></span>';
      }
      const sign = val < 0 ? '-' : '';
      return `<span class="amt-nowrap is-usd" dir="ltr"><span class="curr-u-usd">${sign}$</span><span class="amt-num">${fmtNumWithSmallDecHtml(Math.abs(val), dec)}</span></span>`;
    }
    function fmtAmtHtml(n, curr, dec = null) {
      if (curr === 'USD') return fmtUsdHtml(n, dec != null ? dec : 2);
      return fmtSypHtml(n, dec != null ? dec : 0);
    }
    function formatShortDateDMY(isoDate) {
      const s = String(isoDate || '').slice(0, 10);
      if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return '';
      return `${s.slice(8, 10)}/${s.slice(5, 7)}/${s.slice(2, 4)}`;
    }
    const todayIso = () => {
      const d = new Date();
      return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
    };

    function isTransientNetworkError(err) {
      const s = String(err?.message || err || '').toLowerCase();
      return !navigator.onLine
        || /failed to fetch|networkerror|network request failed|load failed|err_internet|err_connection|timeout|timed out|abort|502|503|504|gateway/i.test(s);
    }

    function translateSystemErrorToArabic(rawMsg) {
      const orig = String(rawMsg ?? '').trim();
      if (!orig) return 'حدث خطأ غير متوقع — يرجى المحاولة مرة أخرى.';
      const hasArabic = /[\u0600-\u06FF]/.test(orig);
      const hasTechCode = /(23505|23503|23514|23502|42501|40P01|57014|PGRST|JWT|Failed to fetch|NetworkError|Invalid login|duplicate key|violates|row-level security|statement timeout|rate limit|weak_password|same_password)/i.test(orig);
      if (hasArabic && !hasTechCode) return orig;

      const s = orig;
      const rules = [
        [/invalid login credentials/i, 'بيانات الدخول غير صحيحة — تأكد من رقم الموبايل وكلمة المرور.'],
        [/user_banned|user is banned/i, 'تم إيقاف هذا الحساب مؤقتاً — يرجى مراجعة الإدارة.'],
        [/jwt expired|invalid jwt|token has expired|invalid refresh token|refresh token not found/i, 'انتهت صلاحية الجلسة — يرجى تسجيل الدخول من جديد.'],
        [/same_password|new password should be different/i, 'كلمة المرور الجديدة يجب أن تختلف عن كلمة المرور الحالية.'],
        [/weak_password|password should be at least/i, 'كلمة المرور ضعيفة جداً — استخدم 6 أحرف أو أرقام على الأقل.'],
        [/over_request_rate_limit|rate limit|too many requests|429/i, 'تم تجاوز عدد المحاولات المسموح — انتظر دقيقة ثم أعد المحاولة.'],
        [/failed to fetch|networkerror|network request failed|load failed|err_internet|err_connection/i, 'تعذّر الاتصال بالخادم — تحقّق من اتصال الإنترنت ثم أعد المحاولة.'],
        [/statement timeout|57014|aborterror|timed out|timeout/i, 'استغرق الطلب وقتاً أطول من المعتاد — أعد المحاولة بعد قليل.'],
        [/502|503|504|bad gateway|service unavailable/i, 'الخادم مشغول أو قيد التحديث لحظياً — أعد المحاولة بعد ثوانٍ.'],
        [/deadlock detected|40P01/i, 'تزامنت عمليتان على نفس السجل — أعد المحاولة فوراً.'],
        [/items.*name.*key|duplicate key.*items/i, 'يوجد مادة أخرى مسجّلة بنفس الاسم أو الباركود مسبقاً.'],
        [/categories.*name.*key|duplicate key.*categories/i, 'يوجد صنف مسجّل بنفس الاسم مسبقاً.'],
        [/units.*name.*key|duplicate key.*units/i, 'توجد وحدة قياس مسجّلة بنفس الاسم مسبقاً.'],
        [/accounts.*code.*key|duplicate key.*accounts/i, 'رمز الحساب مستخدم مسبقاً في شجرة الحسابات.'],
        [/user_profiles.*username|duplicate key.*username/i, 'اسم المستخدم (رقم الموبايل) مستخدم لحساب آخر مسبقاً.'],
        [/client_request_id|uq_.*_req/i, 'تم استلام هذه العملية وترحيلها مسبقاً — لا حاجة لتكرار الإرسال.'],
        [/23505|duplicate key value violates unique constraint/i, 'هذا السجل موجود مسبقاً ولا يمكن تكراره.'],
        [/23503|violates foreign key constraint/i, 'لا يمكن حذف أو تعديل هذا السجل لارتباطه بفواتير أو حركات مسجّلة.'],
        [/23514|violates check constraint/i, 'إحدى القيم المدخلة خارج النطاق المسموح (تحقّق من الكمية أو السعر أو العملة).'],
        [/23502|null value in column/i, 'يرجى تعبئة كافة الحقول المطلوبة قبل المتابعة.'],
        [/42501|row-level security|permission denied/i, 'ليست لديك صلاحية لتنفيذ هذا الإجراء حالياً.']
      ];
      for (const [rx, ar] of rules) {
        if (rx.test(s)) {
          if (!hasArabic) { try { console.warn('[POS Error]', orig); } catch {} }
          return ar;
        }
      }
      if (!hasArabic) {
        try { console.warn('[POS Error Fallback]', orig); } catch {}
        return 'تعذّر إتمام العملية بسبب خطأ تقني — يرجى المحاولة مرة أخرى.';
      }
      return orig;
    }

    function formatDateTime24Html(dateStr, tsStr) {
      const d = String(dateStr || '').slice(0, 10) || '—';
      let t = '';
      if (tsStr) {
        try {
          const dt = new Date(tsStr);
          if (!Number.isNaN(dt.getTime())) {
            t = dt.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Asia/Damascus' });
          }
        } catch {
          try {
            const dt = new Date(tsStr);
            if (!Number.isNaN(dt.getTime())) {
              t = `${String(dt.getHours()).padStart(2, '0')}:${String(dt.getMinutes()).padStart(2, '0')}`;
            }
          } catch {}
        }
      }
      return t
        ? `<span class="dt-inline"><span class="dt-date">${escapeHtml(d)}</span><span class="dt-time">${escapeHtml(t)}</span></span>`
        : `<span class="dt-inline"><span class="dt-date">${escapeHtml(d)}</span></span>`;
    }

    const TOAST_SVG_ICONS = {
      success: '<svg class="toast-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m8.5 12.5 2.4 2.4 4.8-5.4"/></svg>',
      error: '<svg class="toast-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5"/><circle cx="12" cy="16.5" r="0.9" fill="currentColor" stroke="none"/></svg>',
      warning: '<svg class="toast-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 2.8 19.5h18.4L12 3Z"/><path d="M12 9.5v4.5"/><circle cx="12" cy="16.8" r="0.9" fill="currentColor" stroke="none"/></svg>',
      info: '<svg class="toast-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><circle cx="12" cy="7.8" r="0.9" fill="currentColor" stroke="none"/></svg>'
    };

    function toast(msg, type = 'info') {
      const box = document.getElementById('toast-container');
      if (!box) return;
      const effType = ['success', 'error', 'warning', 'info'].includes(type) ? type : 'info';
      const displayMsg = (effType === 'error' || effType === 'warning') ? translateSystemErrorToArabic(msg) : String(msg ?? '');
      while (box.children.length >= 3) {
        box.firstElementChild?.remove();
      }
      const el = document.createElement('div');
      el.className = `toast ${effType}`;
      el.setAttribute('role', 'status');
      el.title = 'انقر للإغلاق';
      el.innerHTML = `${TOAST_SVG_ICONS[effType] || TOAST_SVG_ICONS.info}<span class="toast-txt">${escapeHtml(displayMsg)}</span>`;
      const dur = (effType === 'error') ? 5200 : 3900;
      const timer = setTimeout(() => el.remove(), dur);
      el.onclick = () => { clearTimeout(timer); el.remove(); };
      box.appendChild(el);
    }

    function openSkyDialog({
      mode = 'confirm', title = 'تأكيد الإجراء', message = '', defaultValue = '', placeholder = 'اكتب السبب هنا...',
      okText = 'حسناً', cancelText = 'إلغاء', tone = 'info',
      showDate = false, defaultDate = '', minDate = '', maxDate = '', origDate = '', origLocked = false, lockDate = '',
      dateLabel = '📅 تاريخ القيد العكسي', requireNonEmpty = false, hideCancel = false
    }) {
      return new Promise((resolve) => {
        const modal = document.getElementById('sky-dialog-modal');
        const icoEl = document.getElementById('sky-dialog-ico');
        const titleEl = document.getElementById('sky-dialog-title');
        const msgEl = document.getElementById('sky-dialog-msg');
        const inpEl = document.getElementById('sky-dialog-input');
        const dateWrap = document.getElementById('sky-dialog-date-wrap');
        const dateLbl = document.getElementById('sky-dialog-date-lbl');
        const dateEl = document.getElementById('sky-dialog-date');
        const dateWarn = document.getElementById('sky-dialog-date-warn');
        const okBtn = document.getElementById('sky-dialog-ok');
        const cancelBtn = document.getElementById('sky-dialog-cancel');
        if (!modal || !okBtn || !cancelBtn) {
          resolve(mode === 'prompt' ? null : false);
          return;
        }

        icoEl.className = 'sky-dialog-ico' + (tone === 'danger' ? ' danger' : (tone === 'warn' ? ' warn' : ''));
        icoEl.textContent = tone === 'danger' ? '⚠️' : (tone === 'warn' ? '🔔' : (mode === 'prompt' ? '✏️' : 'ℹ️'));
        titleEl.textContent = title;
        msgEl.textContent = message;
        okBtn.textContent = okText;
        cancelBtn.textContent = cancelText;
        cancelBtn.classList.toggle('hidden', Boolean(hideCancel));
        okBtn.className = tone === 'danger' ? 'btn-danger' : 'btn-primary';
        okBtn.disabled = false;

        if (mode === 'prompt') {
          inpEl.classList.remove('hidden');
          inpEl.value = defaultValue || '';
          inpEl.placeholder = placeholder || '';
        } else {
          inpEl.classList.add('hidden');
          inpEl.value = '';
        }

        const updateDateWarn = () => {
          if (!dateWarn) return;
          dateWarn.classList.remove('is-locked');
          if (!showDate || !origDate) {
            dateWarn.innerHTML = '';
            dateWarn.classList.add('hidden');
            return;
          }
          if (origLocked && lockDate) {
            dateWarn.classList.add('is-locked');
            dateWarn.innerHTML = `<div>🔒 تاريخ المستند الأصلي (<span class="num font-bold">${escapeHtml(origDate)}</span>) ضمن فترة مالية مقفلة حتى <span class="num font-bold">${escapeHtml(lockDate)}</span> — لا يمكن إلغاؤه قبل إعادة فتح الفترة من «الإدارة ← الإقفال».</div>`;
            dateWarn.classList.remove('hidden');
            okBtn.disabled = true;
            return;
          }
          const picked = String(dateEl?.value || '').slice(0, 10);
          if (picked && picked.slice(0, 7) !== origDate.slice(0, 7)) {
            dateWarn.innerHTML = `
              <div>⚠️ <strong>تنبيه أرباح الفترة:</strong> تاريخ المستند الأصلي (<span class="num font-bold">${escapeHtml(origDate)}</span>) في شهر مختلف عن (<span class="num font-bold">${escapeHtml(picked)}</span>) — الإلغاء في شهر آخر سيؤثّر على صافي ربح الشهرين.</div>
              <div style="margin-top:6px;">
                <button type="button" id="sky-dlg-snap-orig" class="btn-outline btn-sm" style="min-height:28px;padding:2px 10px;font-size:11.5px;border-radius:8px;">↺ إعادة لتاريخ المستند الأصلي (${escapeHtml(origDate)})</button>
              </div>`;
            dateWarn.classList.remove('hidden');
            const snapBtn = document.getElementById('sky-dlg-snap-orig');
            if (snapBtn) {
              snapBtn.onclick = () => {
                if (dateEl) dateEl.value = origDate;
                updateDateWarn();
              };
            }
          } else {
            dateWarn.innerHTML = '';
            dateWarn.classList.add('hidden');
          }
        };

        if (dateWrap && dateEl) {
          dateWrap.classList.toggle('hidden', !showDate);
          if (dateLbl) dateLbl.textContent = dateLabel;
          if (showDate) {
            dateEl.value = defaultDate || serverTodayStr || todayIso();
            if (minDate) dateEl.min = minDate; else dateEl.removeAttribute('min');
            if (maxDate) dateEl.max = maxDate; else dateEl.removeAttribute('max');
            dateEl.disabled = Boolean(origLocked);
            updateDateWarn();
          } else if (dateWarn) {
            dateWarn.innerHTML = '';
            dateWarn.classList.add('hidden');
          }
        }

        const cleanup = (val) => {
          modal.classList.add('hidden');
          cancelBtn.classList.remove('hidden');
          okBtn.disabled = false;
          okBtn.onclick = null;
          cancelBtn.onclick = null;
          modal.onclick = null;
          inpEl.onkeydown = null;
          if (dateEl) { dateEl.onchange = null; dateEl.oninput = null; dateEl.disabled = false; }
          if (dateWarn) { dateWarn.innerHTML = ''; dateWarn.classList.add('hidden'); dateWarn.classList.remove('is-locked'); }
          document.removeEventListener('keydown', onKey);
          resolve(val);
        };

        const submitDialog = () => {
          if (okBtn.disabled) return;
          if (showDate && dateEl) {
            const dv = String(dateEl.value || '').slice(0, 10);
            if (minDate && dv && dv < minDate) {
              toast(`تاريخ الإلغاء لا يمكن أن يسبق تاريخ المستند الأصلي (${minDate})`, 'error');
              dateEl.focus();
              return;
            }
            if (maxDate && dv && dv > maxDate) {
              toast(`لا يمكن الإلغاء بتاريخ مستقبلي بعد اليوم (${maxDate})`, 'error');
              dateEl.focus();
              return;
            }
          }
          if (mode === 'prompt') {
            const v = inpEl.value;
            if (requireNonEmpty && !v.trim()) {
              toast('يرجى كتابة سبب الإلغاء أولاً', 'error');
              inpEl.focus();
              return;
            }
            cleanup(showDate ? { reason: v.trim(), date: (dateEl?.value || '').slice(0, 10) || null } : v);
          } else {
            cleanup(true);
          }
        };

        const onKey = (ev) => {
          if (ev.key === 'Escape') cleanup(mode === 'prompt' ? null : false);
          else if (ev.key === 'Enter' && mode !== 'prompt') { ev.preventDefault(); submitDialog(); }
        };

        okBtn.onclick = submitDialog;
        cancelBtn.onclick = () => cleanup(mode === 'prompt' ? null : false);
        modal.onclick = () => cleanup(mode === 'prompt' ? null : false);
        inpEl.onkeydown = (ev) => {
          if (ev.key === 'Enter') { ev.preventDefault(); submitDialog(); }
        };
        if (showDate && dateEl) {
          dateEl.onchange = updateDateWarn;
          dateEl.oninput = updateDateWarn;
        }
        document.addEventListener('keydown', onKey);

        modal.classList.remove('hidden');
        if (mode === 'prompt') {
          setTimeout(() => { inpEl.focus(); inpEl.select(); }, 30);
        } else {
          setTimeout(() => okBtn.focus(), 30);
        }
      });
    }

    function skyConfirm(message, opts = {}) {
      const autoDanger = /حذف|استبدال|استعادة|إقفال|نهائي/.test(message);
      const autoWarn = /تنبيه|يختلف|فرق|مشابه/.test(message);
      const tone = opts.tone || (autoDanger ? 'danger' : (autoWarn ? 'warn' : 'info'));
      const title = opts.title || (autoDanger ? 'تأكيد الإجراء' : (autoWarn ? 'تنبيه ومراجعة' : 'تأكيد'));
      return openSkyDialog({ mode: 'confirm', title, message, okText: opts.okText || 'حسناً', cancelText: opts.cancelText || 'إلغاء', tone });
    }

    function skyPrompt(message, defaultValue = '', opts = {}) {
      return openSkyDialog({
        mode: 'prompt',
        title: opts.title || 'إدخال السبب',
        message,
        defaultValue,
        placeholder: opts.placeholder || 'اكتب السبب هنا...',
        okText: opts.okText || 'تأكيد',
        cancelText: opts.cancelText || 'إلغاء',
        tone: opts.tone || 'warn'
      });
    }

    // v80: حارس تاريخ الإلغاء العكسي + مواءمة سياسة الفترة المقفلة (lock_date) برسالة واضحة بزر «فهمت»
    async function skyPromptReversal(message, { title = 'تأكيد الإلغاء العكسي', origDate = '', okText = 'تنفيذ الإلغاء العكسي', tone = 'danger' } = {}) {
      const isOwner = me?.role === 'owner';
      const today = serverTodayStr || todayIso();
      const rawOrig = String(origDate || '').trim().slice(0, 10);
      const cleanOrig = /^\d{4}-\d{2}-\d{2}$/.test(rawOrig) ? rawOrig : '';
      const rawLock = String(storeCfg?.lock_date || '').trim().slice(0, 10);
      const lockDate = /^\d{4}-\d{2}-\d{2}$/.test(rawLock) ? rawLock : '';
      const origLocked = Boolean(cleanOrig && lockDate && cleanOrig <= lockDate);

      if (origLocked && lockDate) {
        await openSkyDialog({
          mode: 'confirm',
          title: '🔒 مستند ضمن فترة مالية مقفلة',
          message: `تاريخ هذا المستند (${cleanOrig}) يقع ضمن فترة مالية مقفلة حتى (${lockDate})، ولا يمكن إلغاؤه عكسياً مباشرةً حفاظاً على تطابق أرباح الفترة المقفلة.

للتصحيح: أدرج قيد تسوية أو مرتجع في الفترة المفتوحة، أو افتح قفل الفترة مؤقتاً من «الإدارة ← الإعدادات المالية ← الإقفال».`,
          okText: 'فهمت',
          tone: 'warn',
          hideCancel: true
        });
        return null;
      }

      const defaultDate = cleanOrig || today;
      const dateLabel = cleanOrig
        ? `📅 تاريخ الإلغاء العكسي (افتراضياً تاريخ المستند: ${cleanOrig})`
        : '📅 تاريخ الإلغاء العكسي (افتراضياً اليوم)';

      return openSkyDialog({
        mode: 'prompt',
        title: isOwner ? title : 'تأكيد الإلغاء',
        message,
        defaultValue: '',
        placeholder: 'اكتب سبب الإلغاء (إلزامي)...',
        okText: isOwner ? okText : 'تأكيد الإلغاء',
        cancelText: 'إلغاء',
        tone,
        showDate: isOwner,
        defaultDate,
        minDate: cleanOrig || '',
        maxDate: today,
        origDate: cleanOrig,
        origLocked,
        lockDate,
        dateLabel,
        requireNonEmpty: true
      }).then(res => {
        if (!res) return null;
        if (typeof res === 'string') {
          const r = res.trim();
          return r ? { reason: r, date: null } : null;
        }
        return res.reason ? res : null;
      });
    }

    let skySyncConnState = 'online'; // 'live' | 'online' | 'syncing' | 'stale' | 'offline'
    const skySyncClientId = genUuid();
    let skyRealtimeChannel = null;
    let skyRealtimeConnected = false;
    let skySyncDebounceTimer = null;
    let skySyncPendingDomains = new Set();
    let skySyncHeartbeatTimer = null;
    let skySyncWakeTimer = null;
    let skySyncLastStamps = null;
    let skySyncInFlight = false;
    let skySyncHooksBound = false;

    function setConnIndicatorState(state) {
      skySyncConnState = state || (navigator.onLine ? 'online' : 'offline');
      const on = navigator.onLine;
      const eff = on ? skySyncConnState : 'offline';
      const dot = document.getElementById('conn-dot');
      if (dot) {
        const cls = eff === 'offline' ? 'dot-offline'
          : eff === 'syncing' ? 'dot-syncing'
          : eff === 'stale' ? 'dot-stale'
          : eff === 'live' ? 'dot-online is-live'
          : 'dot-online';
        dot.className = cls + ' conn-cap-dot';
      }
      const badge = document.getElementById('conn-badge');
      if (badge) {
        const labels = {
          live: 'متصل لحظياً ⚡ — تحديث تلقائي فوري',
          online: 'متصل بالإنترنت',
          syncing: 'جارٍ تحديث البيانات...',
          stale: 'توجد تحديثات متأخرة — اضغط للتحديث ↻',
          offline: 'غير متصل بالإنترنت'
        };
        const lbl = labels[eff] || labels.online;
        badge.title = lbl;
        badge.setAttribute('aria-label', lbl);
      }
    }

    function updateConn() {
      if (!navigator.onLine) {
        setConnIndicatorState('offline');
      } else {
        setConnIndicatorState(skyRealtimeConnected ? 'live' : 'online');
        if (typeof scheduleWakeSyncCheck === 'function' && me && me.role !== 'super_admin') {
          scheduleWakeSyncCheck('online');
        }
      }
    }

    function onConnBadgeTap() {
      if (!me) return;
      if (skySyncConnState === 'stale' || !skyRealtimeConnected) {
        refreshCurrentRoleData();
      }
    }

    function toggleHdrMenu(ev) {
      if (ev && typeof ev.stopPropagation === 'function') ev.stopPropagation();
      const menu = document.getElementById('hdr-menu-dropdown');
      const btn = document.getElementById('btn-hdr-menu');
      if (!menu) return;
      const willOpen = menu.classList.contains('hidden');
      menu.classList.toggle('hidden', !willOpen);
      if (btn) btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
    }

    function closeHdrMenu() {
      const menu = document.getElementById('hdr-menu-dropdown');
      const btn = document.getElementById('btn-hdr-menu');
      if (menu && !menu.classList.contains('hidden')) menu.classList.add('hidden');
      if (btn) btn.setAttribute('aria-expanded', 'false');
    }

    document.addEventListener('click', (ev) => {
      const menu = document.getElementById('hdr-menu-dropdown');
      if (!menu || menu.classList.contains('hidden')) return;
      const wrap = menu.closest('.hdr-menu-wrap');
      if (wrap && wrap.contains(ev.target)) return;
      closeHdrMenu();
    });
    document.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape') { closeHdrMenu(); closeSupportContactModal(); }
    });
    window.addEventListener('online', updateConn);
    window.addEventListener('offline', updateConn);
    updateConn();

    // حارس مهلات الشبكة الذكي (v75 — AbortController حسب نوع العملية لمنع تجمّد الواجهة)
    function guardedSupabaseFetch(input, init = {}) {
      const url = typeof input === 'string' ? input : (input?.url || '');
      let timeoutMs = 22000;
      if (/\/auth\/v1\//i.test(url)) timeoutMs = 15000;
      else if (/rpc_sale_cost_check_v1/i.test(url)) timeoutMs = 6000;
      else if (/rpc_(export|restore)_store_backup/i.test(url)) timeoutMs = 90000;
      else if (/rpc_(post|reverse|reconcile|close|revalue)/i.test(url)) timeoutMs = 28000;

      if (typeof AbortController === 'undefined') return fetch(input, init);
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), timeoutMs);
      const origSignal = init?.signal;
      if (origSignal) {
        if (origSignal.aborted) ctrl.abort();
        else origSignal.addEventListener('abort', () => ctrl.abort(), { once: true });
      }
      return fetch(input, { ...init, signal: ctrl.signal }).finally(() => clearTimeout(timer));
    }

    // تحميل احتياطي لمكتبة Supabase (المحلي أولاً ثم jsdelivr ثم unpkg) مع تسجيل المصدر في window.__sbSource
    let __sbSdkLoadPromise = null;
    function ensureSupabaseSdkLoaded() {
      if (window.supabase && typeof window.supabase.createClient === 'function') {
        if (!window.__sbSource) window.__sbSource = 'local';
        return Promise.resolve(true);
      }
      if (__sbSdkLoadPromise) return __sbSdkLoadPromise;

      const sources = [
        { url: 'supabase.js?v=2.49.1', name: 'local' },
        { url: 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.49.1/dist/umd/supabase.min.js', name: 'jsdelivr' },
        { url: 'https://unpkg.com/@supabase/supabase-js@2.49.1/dist/umd/supabase.js', name: 'unpkg' }
      ];

      __sbSdkLoadPromise = new Promise((resolve) => {
        let idx = 0;
        const tryNext = () => {
          if (window.supabase && typeof window.supabase.createClient === 'function') {
            resolve(true);
            return;
          }
          if (idx >= sources.length) {
            __sbSdkLoadPromise = null;
            resolve(false);
            return;
          }
          const srcObj = sources[idx++];
          const sc = document.createElement('script');
          sc.src = srcObj.url;
          if (/^https:\/\//i.test(srcObj.url)) sc.crossOrigin = 'anonymous';
          sc.async = true;
          const timer = setTimeout(() => {
            if (window.supabase && typeof window.supabase.createClient === 'function') {
              if (!window.__sbSource) window.__sbSource = srcObj.name;
              resolve(true);
            } else {
              tryNext();
            }
          }, 9000);
          sc.onload = () => {
            clearTimeout(timer);
            if (window.supabase && typeof window.supabase.createClient === 'function') {
              window.__sbSource = srcObj.name;
              resolve(true);
            } else {
              tryNext();
            }
          };
          sc.onerror = () => {
            clearTimeout(timer);
            tryNext();
          };
          document.head.appendChild(sc);
        };
        tryNext();
      });
      return __sbSdkLoadPromise;
    }

    function initClient() {
      if (!sb && window.supabase && typeof window.supabase.createClient === 'function') {
        sb = window.supabase.createClient(DEFAULT_SB_URL, DEFAULT_SB_KEY, {
          global: { fetch: guardedSupabaseFetch },
          auth: {
            persistSession: true,
            autoRefreshToken: true,
            detectSessionInUrl: false,
            lock: async (_name, _acquireTimeout, fn) => await fn()
          }
        });
      }
      return Boolean(sb);
    }

    function normalizeDigits(str) {
      return String(str || '')
        .replace(/[٠-٩]/g, d => '0123456789'['٠١٢٣٤٥٦٧٨٩'.indexOf(d)])
        .replace(/[۰-۹]/g, d => '0123456789'['۰۱۲۳۴۵۶۷۸۹'.indexOf(d)]);
    }

    function sanitizeMobileInput(el) {
      if (!el) return '';
      const clean = normalizeDigits(el.value).replace(/[^0-9]/g, '').slice(0, 10);
      if (el.value !== clean) el.value = clean;
      return clean;
    }

    function isValidMobile10(val) {
      return /^[0-9]{10}$/.test(normalizeDigits(String(val || '')).trim());
    }

    // ---------------- FORMATTED NUMERIC INPUTS (بدون أصفار + فواصل آلاف حية) ----------------
    function parseNum(val) {
      const s = normalizeDigits(String(val ?? ''))
        .replace(/٫/g, '.')
        .replace(/,/g, '')
        .replace(/\s+/g, '');
      if (!s || s === '.' || s === '-') return 0;
      const n = Number(s);
      return Number.isFinite(n) ? n : 0;
    }

    function formatNumInputStr(raw, allowDecimal = true) {
      let s = normalizeDigits(String(raw ?? '')).replace(/٫/g, '.');
      s = allowDecimal ? s.replace(/[^0-9.]/g, '') : s.replace(/[^0-9]/g, '');
      if (!s) return '';
      if (!allowDecimal) {
        if (s.length > 1) s = s.replace(/^0+(?=\d)/, '');
        return s.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
      }
      const firstDot = s.indexOf('.');
      let intPart = firstDot >= 0 ? s.slice(0, firstDot) : s;
      let decPart = firstDot >= 0 ? s.slice(firstDot + 1).replace(/\./g, '') : null;
      if (intPart.length > 1) intPart = intPart.replace(/^0+(?=\d)/, '');
      if (intPart === '' && decPart !== null) intPart = '0';
      const fmtInt = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
      return decPart !== null ? `${fmtInt}.${decPart}` : fmtInt;
    }

    function setFormattedNumInput(elOrId, val) {
      const el = typeof elOrId === 'string' ? document.getElementById(elOrId) : elOrId;
      if (!el) return;
      if (val === '' || val === null || val === undefined) { el.value = ''; return; }
      const n = parseNum(val);
      if (!n) { el.value = ''; return; }
      const allowDec = el.getAttribute('inputmode') !== 'numeric';
      el.value = formatNumInputStr(String(n), allowDec);
    }

    function handleFormattedNumInput(el) {
      if (!el || el.readOnly || el.disabled) return;
      const orig = el.value;
      const caret = el.selectionStart ?? orig.length;
      const allowDec = el.getAttribute('inputmode') !== 'numeric';
      const normalizedBefore = normalizeDigits(orig.slice(0, caret)).replace(/٫/g, '.');
      const sigBefore = (allowDec ? normalizedBefore.replace(/[^0-9.]/g, '') : normalizedBefore.replace(/[^0-9]/g, '')).length;

      const formatted = formatNumInputStr(orig, allowDec);
      if (formatted === orig) return;
      el.value = formatted;

      // Restore cursor right after the same count of significant numeric characters
      let newPos = 0;
      let seen = 0;
      while (newPos < formatted.length && seen < sigBefore) {
        if (formatted[newPos] !== ',') seen++;
        newPos++;
      }
      try { el.setSelectionRange(newPos, newPos); } catch {}
    }

    function initFormattedNumberInputs() {
      document.addEventListener('input', (ev) => {
        const el = ev.target;
        if (el && el.classList && el.classList.contains('num-fmt')) {
          handleFormattedNumInput(el);
        }
      }, true);
      document.addEventListener('blur', (ev) => {
        const el = ev.target;
        if (el && el.classList && el.classList.contains('num-fmt')) {
          const v = el.value.trim();
          if (!v) {
            el.value = '';
          } else if (parseNum(v) === 0) {
            el.value = el.classList.contains('allow-zero') ? '0' : '';
          } else {
            const allowDec = el.getAttribute('inputmode') !== 'numeric';
            el.value = formatNumInputStr(String(parseNum(v)), allowDec);
          }
        }
      }, true);
    }

    // ---------------- MOBILE RESPONSIVE TABLES OBSERVER (مثل النعناعي) ----------------
    function applyMobileTableLabels(tableEl) {
      if (!tableEl || tableEl.tagName !== 'TABLE') return;
      const headers = Array.from(tableEl.querySelectorAll('thead tr th')).map(th => th.textContent.trim());
      if (!headers.length) return;
      const rows = tableEl.querySelectorAll('tbody tr');
      rows.forEach(tr => {
        const cells = Array.from(tr.children).filter(c => c.tagName === 'TD');
        if (cells.length === 1 && Number(cells[0].getAttribute('colspan') || 1) > 1) {
          cells[0].classList.add('empty-row');
          cells[0].removeAttribute('data-label');
        } else {
          cells.forEach((td, idx) => {
            td.classList.remove('empty-row');
            if (headers[idx]) td.setAttribute('data-label', headers[idx]);
          });
        }
      });
    }

    function refreshAllMobileTables() {
      document.querySelectorAll('table').forEach(applyMobileTableLabels);
    }

    function initMobileTableObserver() {
      refreshAllMobileTables();
      if (typeof MutationObserver === 'undefined') return;
      const obs = new MutationObserver((mutations) => {
        const touched = new Set();
        mutations.forEach(m => {
          const node = m.target.nodeType === 1 ? m.target : m.target.parentElement;
          const tbl = node?.closest?.('table');
          if (tbl) touched.add(tbl);
        });
        touched.forEach(applyMobileTableLabels);
      });
      obs.observe(document.body, { childList: true, subtree: true });
    }

    function togglePwField(inputId, btnEl) {
      const inp = document.getElementById(inputId);
      if (!inp) return;
      const show = inp.type === 'password';
      inp.type = show ? 'text' : 'password';
      if (btnEl) btnEl.textContent = show ? '🙈' : '👁️';
    }

    function toggleLoginPw() {
      togglePwField('login-password', document.getElementById('btn-toggle-pw'));
    }

    // Login & Auto Super-Admin Bootstrap on First Sign-In (Bulletproof direct handler + inline status)
    let loginSubmitInFlight = false;

    function setLoginStatusMsg(msg, tone = 'info') {
      const box = document.getElementById('login-status-msg');
      if (!box) return;
      if (!msg) {
        box.textContent = '';
        box.classList.add('hidden');
        return;
      }
      box.textContent = msg;
      box.classList.remove('hidden');
      if (tone === 'error') {
        box.style.background = 'var(--danger-bg)';
        box.style.color = 'var(--danger)';
        box.style.border = '1px solid var(--tone-red-bd)';
      } else {
        box.style.background = 'var(--info-bg)';
        box.style.color = 'var(--info)';
        box.style.border = '1px solid var(--tone-blue-bd)';
      }
    }

    async function handleLoginSubmit(e) {
      if (e && typeof e.preventDefault === 'function') e.preventDefault();
      if (loginSubmitInFlight) return false;
      const btn = document.getElementById('login-btn');
      const raw = normalizeDigits(document.getElementById('login-email')?.value || '').trim().toLowerCase();
      const password = normalizeDigits(document.getElementById('login-password')?.value || '');
      if (!raw) {
        const m = 'يرجى إدخال رقم الموبايل أو اسم المستخدم أولاً.';
        setLoginStatusMsg(m, 'error');
        toast(m, 'error');
        document.getElementById('login-email')?.focus();
        return false;
      }
      if (!password) {
        const m = 'يرجى إدخال كلمة المرور أولاً.';
        setLoginStatusMsg(m, 'error');
        toast(m, 'error');
        document.getElementById('login-password')?.focus();
        return false;
      }
      if (!initClient()) {
        await ensureSupabaseSdkLoaded();
      }
      if (!initClient()) {
        const m = 'تعذّر تحميل مكتبة الاتصال بالخادم (Supabase) — تحقّق من الإنترنت ثم أعد تحميل الصفحة.';
        setLoginStatusMsg(m, 'error');
        toast(m, 'error');
        return false;
      }

      const email = raw.includes('@') ? raw : `${raw}@shop.pos`;
      loginSubmitInFlight = true;
      if (btn) { btn.disabled = true; btn.textContent = '⏳ جاري الدخول...'; }
      setLoginStatusMsg('⏳ جاري التحقق من الحساب والاتصال بالخادم...', 'info');

      let data = null, error = null;
      try {
        const loginPromise = sb.auth.signInWithPassword({ email, password });
        const timeoutPromise = new Promise((_, rej) =>
          setTimeout(() => rej(new Error('انتهت مهلة الاتصال بالخادم (15 ثانية) — تحقّق من اتصال الإنترنت أو إعداد Cloudflare Worker.')), 15000)
        );
        const __res = await Promise.race([loginPromise, timeoutPromise]);
        data = __res?.data || null;
        error = __res?.error || null;
      } catch (err) {
        error = { message: err?.message || 'تعذّر الاتصال بالسيرفر' };
      } finally {
        loginSubmitInFlight = false;
        if (btn) { btn.disabled = false; btn.textContent = 'تسجيل الدخول'; }
      }

      if (error || !data?.user) {
        const rawErr = error?.message || 'تعذّر تسجيل الدخول';
        const msg = /invalid login credentials/i.test(rawErr)
          ? 'فشل الدخول: رقم الموبايل أو كلمة المرور غير مطابقة.'
          : ('فشل الدخول: ' + translateSystemErrorToArabic(rawErr));
        setLoginStatusMsg(msg, 'error');
        toast(msg, 'error');
        return false;
      }

      setLoginStatusMsg('✅ تم التحقق من الحساب — جاري تحميل بيانات المحل...', 'info');
      try { localStorage.removeItem('sky_pos_pass'); } catch {}
      if (document.getElementById('remember-creds')?.checked) {
        localStorage.setItem('sky_pos_user', raw);
      } else {
        localStorage.removeItem('sky_pos_user');
      }
      try {
        await enterApp(data.user);
      } catch (enterErr) {
        const em = 'تعذّر فتح لوحة النظام: ' + translateSystemErrorToArabic(enterErr?.message || String(enterErr));
        setLoginStatusMsg(em, 'error');
        toast(em, 'error');
      }
      return false;
    }

    document.getElementById('login-form')?.addEventListener('submit', (ev) => {
      handleLoginSubmit(ev);
    });

    async function logoutUser() {
      try { if (typeof stopHybridRealtimeSync === 'function') stopHybridRealtimeSync(); } catch {}
      try { localStorage.removeItem('sky_pos_pass'); } catch {}
      if (sb) await sb.auth.signOut();
      location.reload();
    }

    async function enterApp(user) {
      // فحص صارم لتطابق إصدار HTML مع app.js قبل إظهار أي شاشة
      if (typeof checkStrictHtmlVersionAlignment === 'function' && !checkStrictHtmlVersionAlignment()) {
        return;
      }

      let profRes = { data: null, error: null };
      try {
        profRes = await sb.from('user_profiles').select('*').eq('id', user.id).maybeSingle();
      } catch (err) {
        profRes = { data: null, error: err };
      }

      if (profRes.error) {
        const isNet = isTransientNetworkError(profRes.error);
        const pm = isNet
          ? 'تعذّر الاتصال بالخادم حالياً — تم الحفاظ على جلستك، تحقّق من الإنترنت ثم أعد المحاولة.'
          : ('تعذّر قراءة ملف المستخدم: ' + translateSystemErrorToArabic(profRes.error.message));
        setLoginStatusMsg(pm, 'error');
        toast(pm, 'error');
        if (typeof window.__hideBootSplash === 'function') window.__hideBootSplash();
        return;
      }

      let prof = profRes.data;
      if (!prof) {
        // First-ever user becomes super_admin automatically
        let bootRes = null, bootErr = null;
        try {
          const br = await sb.rpc('rpc_bootstrap_super_admin', { p_full_name: 'مدير النظام' });
          bootRes = br?.data;
          bootErr = br?.error;
        } catch (err) {
          bootErr = err;
        }
        if (bootErr && isTransientNetworkError(bootErr)) {
          const nm = 'تعذّر إكمال التحقق من الحساب بسبب بطء أو انقطاع الاتصال — أعد المحاولة دون فقدان الجلسة.';
          setLoginStatusMsg(nm, 'error');
          toast(nm, 'error');
          if (typeof window.__hideBootSplash === 'function') window.__hideBootSplash();
          return;
        }
        if (!bootErr && bootRes?.ok) {
          let r2 = { data: null, error: null };
          try {
            r2 = await sb.from('user_profiles').select('*').eq('id', user.id).maybeSingle();
          } catch (err) {
            r2 = { data: null, error: err };
          }
          if (r2.error) {
            const nm = isTransientNetworkError(r2.error)
              ? 'تعذّر الاتصال بالخادم حالياً — تم الحفاظ على جلستك، أعد المحاولة بعد قليل.'
              : ('تعذّر قراءة ملف المستخدم: ' + translateSystemErrorToArabic(r2.error.message));
            setLoginStatusMsg(nm, 'error');
            toast(nm, 'error');
            if (typeof window.__hideBootSplash === 'function') window.__hideBootSplash();
            return;
          }
          prof = r2.data;
        }
      }

      // لا نسجّل خروج المستخدم أبداً إلا إذا أكّد السيرفر صراحةً أن الحساب غير موجود أو is_active === false
      if (!prof || prof.is_active === false) {
        const im = 'هذا الحساب غير مفعّل أو موقوف حالياً';
        setLoginStatusMsg(im, 'error');
        toast(im, 'error');
        await sb.auth.signOut();
        if (typeof window.__hideBootSplash === 'function') window.__hideBootSplash();
        return;
      }

      // فحص صارم لحالة النظام والاشتراك والحد الأدنى للإصدار من قاعدة البيانات
      let stRes = { data: null, error: null };
      try {
        stRes = await sb.rpc('rpc_get_system_status');
      } catch (err) {
        stRes = { data: null, error: err };
      }
      if (stRes.error || !stRes.data) {
        if (isTransientNetworkError(stRes.error)) {
          const sm = 'تعذّر الاتصال بالخادم حالياً — تحقّق من الإنترنت ثم أعد المحاولة';
          setLoginStatusMsg(sm, 'error');
          toast(sm, 'error');
        } else {
          const sm = translateSystemErrorToArabic(stRes.error?.message || 'تعذّر التحقق من حالة الاشتراك — يرجى المحاولة لاحقاً');
          setLoginStatusMsg(sm, 'error');
          toast(sm, 'error');
          await sb.auth.signOut();
        }
        if (typeof window.__hideBootSplash === 'function') window.__hideBootSplash();
        return;
      }
      const sysStatus = stRes.data;
      if (typeof sysStatus.support_phone === 'string') {
        globalSupportPhone = sysStatus.support_phone.trim();
        try { localStorage.setItem('sky_pos_support_phone', globalSupportPhone); } catch {}
      }
      if (sysStatus.server_today) serverTodayStr = String(sysStatus.server_today).slice(0, 10);

      if (prof.role !== 'super_admin') {
        const blockReason = evaluateStoreLockReason(sysStatus);
        if (blockReason) {
          await sb.auth.signOut();
          showSubscriptionLockScreen(blockReason, sysStatus);
          return;
        }
        storeBusinessType = sysStatus.business_type || 'grocery';
      }

      me = prof;
      document.body.classList.remove('auth-view');
      setLoginStatusMsg('', 'info');
      document.getElementById('login-screen').classList.add('hidden');
      document.getElementById('sub-lock-screen')?.classList.add('hidden');
      document.getElementById('app-screen').classList.remove('hidden');
      if (typeof window.__hideBootSplash === 'function') window.__hideBootSplash();

      applySystemBanners(sysStatus);
      if (typeof fetchCentralSeasonTheme === 'function') fetchCentralSeasonTheme();

      if (me.role === 'super_admin') {
        document.body.classList.remove('role-employee');
        document.getElementById('super-admin-view').classList.remove('hidden');
        document.getElementById('store-workspace-view').classList.add('hidden');
        document.getElementById('store-bottom-nav')?.classList.add('hidden');
        document.getElementById('sup-bottom-nav')?.classList.remove('hidden');
        document.getElementById('hdr-title').textContent = 'إدارة النظام';
        syncSupAdminAccountBanner();
        document.getElementById('hdr-lbl-1').textContent = '🏪 إجمالي المحلات';
        document.getElementById('hdr-lbl-2').textContent = '✅ المحلات الفعّالة';
        document.getElementById('hdr-lbl-3').textContent = '🌐 وضع النظام';
        initAppHistoryGuard();
        await loadSuperAdmin();
        applySuperRoute({ sec: 'hub', title: 'إدارة المحلات' });
      } else {
        document.getElementById('super-admin-view').classList.add('hidden');
        document.getElementById('store-workspace-view').classList.remove('hidden');
        document.getElementById('sup-bottom-nav')?.classList.add('hidden');
        document.getElementById('store-bottom-nav')?.classList.remove('hidden');
        const isOwner = me.role === 'owner';
        document.body.classList.toggle('role-employee', !isOwner);
        document.querySelectorAll('option.owner-only').forEach(opt => { opt.disabled = !isOwner; opt.hidden = !isOwner; });
        const baseToday = serverTodayStr || todayIso();
        // توحيد جميع التواريخ الافتراضية على اليوم (بتوقيت سوريا) لتخفيف الجلب وضمان السرعة على المدى الطويل
        [
          'ck-from', 'ck-to',
          'top-from', 'top-to',
          'inc-from', 'inc-to',
          'bs-date', 'cls-date',
          'ldg-from', 'ldg-to',
          'stmt-to',
          'cb-stmt-from', 'cb-stmt-to',
          'aud-from', 'aud-to',
          'inv-log-from', 'inv-log-to',
          'dsc-date', 'bd-date', 'bdr-date', 'opn-cash-date', 'opn-st-date', 'opn-pt-date', 'dmg-date'
        ].forEach(id => {
          const el = document.getElementById(id);
          if (el) el.value = baseToday;
        });
        // الفترة الافتراضية لكشف حساب الطرف: «هذا الشهر» لحماية القاعدة من سحب سجل سنة كاملة تلقائياً
        const stmtFromEl = document.getElementById('stmt-from');
        if (stmtFromEl) stmtFromEl.value = `${baseToday.slice(0, 7)}-01`;
        const bnav4 = document.getElementById('bnav-4');
        if (bnav4) {
          if (isOwner) {
            bnav4.setAttribute('onclick', "storeNavTap('manage')");
            bnav4.innerHTML = UI_OUTLINE_ICONS.manage_nav + '<span>الإدارة</span>';
          } else {
            bnav4.setAttribute('onclick', "storeNavTap('parties')");
            bnav4.innerHTML = UI_OUTLINE_ICONS.users_nav + '<span>الزبائن</span>';
          }
        }
        const addHubLbl = document.getElementById('pt-hub-add-title');
        if (addHubLbl) addHubLbl.textContent = isOwner ? 'إضافة ودليل الحسابات' : 'إضافة ودليل الزبائن';
        const subAddLbl = document.getElementById('pt-sub-add-title');
        if (subAddLbl) subAddLbl.textContent = isOwner ? 'إضافة حساب جديد' : 'إضافة زبون جديد';
        const subAddSub = document.getElementById('pt-sub-add-sub');
        if (subAddSub) subAddSub.textContent = isOwner ? 'فتح بطاقة زبون أو مورد جديد' : 'فتح بطاقة زبون جديد';
        const subDirLbl = document.getElementById('pt-sub-dir-title');
        if (subDirLbl) subDirLbl.textContent = isOwner ? 'سجل الزبائن والموردين' : 'سجل الزبائن';
        const subDirSub = document.getElementById('pt-sub-dir-sub');
        if (subDirSub) subDirSub.textContent = isOwner ? 'عرض الأرصدة والبحث وتعديل البطاقة' : 'عرض الأرصدة والبحث وكشف الحساب';
        const dirCardTitle = document.getElementById('pt-dir-card-title');
        if (dirCardTitle) dirCardTitle.textContent = isOwner ? '📋 سجل الزبائن والموردين' : '📋 سجل الزبائن';
        const cbRcpSub = document.getElementById('cb-hub-rcp-sub');
        if (cbRcpSub) cbRcpSub.textContent = isOwner ? 'قبض من زبون • إيرادات • زيادة رأس مال' : 'قبض دفعة نقدية من زبون';
        buildStoreHomeGrid(isOwner);
        activeInvoiceMode = 'sales';
        buildInvoiceTypeOptions(isOwner, 'sales');
        syncAllStmtSortButtons();
        applyStoreRoute({ sec: 'home', sub: 'hub', title: 'الرئيسية' });
        await refreshStoreData();
        clearInvoiceDraft('sales');
        clearInvoiceDraft('purchases');
        initAppHistoryGuard();
        if (typeof startHybridRealtimeSync === 'function') startHybridRealtimeSync();
        if (isOwner) {
          syncManageAccountBanner();
          setTimeout(() => { if (typeof preloadOwnerReportsBundle === 'function') preloadOwnerReportsBundle(false); }, 350);
        }
        if (typeof loadTopSoldItemsCache === 'function') loadTopSoldItemsCache();
      }
    }

    function evaluateStoreLockReason(sysStatus) {
      if (!sysStatus) return null;
      const minVer = Number(sysStatus.min_app_version || 1);
      if (APP_VERSION_NUM < minVer) {
        return {
          ico: '🔄',
          title: 'يرجى تحديث إصدار التطبيق',
          msg: `إصدارك الحالي (v${APP_VERSION_NUM}) قديم — الحد الأدنى المطلوب هو (v${minVer}). حدّث الصفحة أو التطبيق للمتابعة.`
        };
      }
      const subState = sysStatus.subscription_state || (sysStatus.store_expired ? 'expired' : (sysStatus.store_active === false ? 'inactive' : 'active'));
      if (subState === 'expired' || sysStatus.store_expired === true) {
        return {
          ico: '⏳',
          title: 'انتهت مدة اشتراك المحل',
          msg: `انتهى اشتراك هذا المحل بتاريخ ${sysStatus.store_expires_at || '—'}. يرجى التواصل مع مزوّد النظام لتجديد الاشتراك ومتابعة العمل.`
        };
      }
      if (subState === 'inactive' || sysStatus.store_active === false) {
        return {
          ico: '🔒',
          title: 'اشتراك المحل موقوف مؤقتاً',
          msg: 'تم إيقاف هذا المحل مؤقتاً من قِبل الإدارة. يرجى التواصل مع مزوّد النظام لإعادة التفعيل.'
        };
      }
      return null;
    }

    function showSubscriptionLockScreen(reason, sysStatus) {
      document.getElementById('login-screen')?.classList.add('hidden');
      document.getElementById('app-screen')?.classList.add('hidden');
      if (typeof window.__hideBootSplash === 'function') window.__hideBootSplash();
      document.getElementById('sub-lock-ico').textContent = reason.ico || '⏳';
      document.getElementById('sub-lock-title').textContent = reason.title || 'تم إيقاف الدخول';
      document.getElementById('sub-lock-shop').textContent = sysStatus?.store_name ? `المحل: ${sysStatus.store_name}` : '';
      document.getElementById('sub-lock-msg').textContent = reason.msg || '';
      const phone = (sysStatus?.support_phone || globalSupportPhone || '').trim();
      const supWrap = document.getElementById('sub-lock-support-wrap');
      if (phone && supWrap) {
        const cleanDigits = normalizeDigits(phone).replace(/[^0-9+]/g, '');
        const waDigits = formatWhatsAppDigits(phone);
        document.getElementById('sub-lock-call-btn').href = `tel:${cleanDigits}`;
        document.getElementById('sub-lock-wa-btn').href = `https://wa.me/${waDigits}`;
        supWrap.classList.remove('hidden');
      } else {
        supWrap?.classList.add('hidden');
      }
      document.getElementById('sub-lock-screen')?.classList.remove('hidden');
    }

    function applySystemBanners(sysStatus) {
      const mBanner = document.getElementById('maint-banner');
      if (mBanner) {
        if (me && me.role !== 'super_admin' && sysStatus?.maintenance_mode) {
          mBanner.textContent = '🛠️ ' + (sysStatus.maintenance_message || 'النظام في وضع الصيانة حالياً — الترحيل متوقف مؤقتاً.');
          mBanner.classList.remove('hidden');
        } else {
          mBanner.classList.add('hidden');
        }
      }
      const sBanner = document.getElementById('sub-warn-banner');
      if (sBanner) {
        const subState = sysStatus?.subscription_state || 'active';
        const daysRem = sysStatus?.days_remaining;
        const phoneTxt = sysStatus?.support_phone ? ` • للتجديد: ${sysStatus.support_phone}` : '';
        if (me && me.role !== 'super_admin' && subState === 'grace') {
          sBanner.innerHTML = `<span>⚠️ <strong>فترة سماح:</strong> انتهى الاشتراك بتاريخ ${sysStatus.store_expires_at || ''}. يرجى التجديد قبل الإيقاف التلقائي${phoneTxt}.</span>`;
          sBanner.classList.remove('hidden');
        } else if (me && me.role !== 'super_admin' && daysRem != null && Number(daysRem) >= 0 && Number(daysRem) <= 5) {
          const dLbl = Number(daysRem) === 0 ? 'اليوم هو آخر يوم في الاشتراك' : `متبقي ${daysRem} يوم على انتهاء الاشتراك (${sysStatus.store_expires_at})`;
          sBanner.innerHTML = `<span>🔔 <strong>تنبيه اشتراك:</strong> ${dLbl}${phoneTxt}</span>`;
          sBanner.classList.remove('hidden');
        } else {
          sBanner.classList.add('hidden');
        }
      }
    }

    // ---------------- SUPER ADMIN FUNCTIONS ----------------
    let activeSupSec = 'hub';
    let lastCreatedStoreCreds = '';
    let globalSupportPhone = '';
    try { globalSupportPhone = localStorage.getItem('sky_pos_support_phone') || ''; } catch {}

    const BIZ_LABELS = {
      grocery: '🛒 بقالية',
      mobile: '📱 موبايلات',
      clothing: '👕 ألبسة',
      general: '🏪 عام'
    };

    const PLAN_LABELS = {
      trial: 'تجريبي',
      monthly: 'شهري',
      quarterly: 'ربع سنوي',
      yearly: 'سنوي',
      lifetime: 'مفتوح'
    };

    function onSupCreateBizChange() {
      const biz = document.getElementById('sup-store-biz')?.value || 'grocery';
      const pSel = document.getElementById('sup-store-pmode');
      if (!pSel) return;
      if (biz === 'grocery') pSel.value = 'fixed_syp';
      else if (biz === 'mobile') pSel.value = 'linked_usd';
      else pSel.value = 'hybrid';
    }

    let lastCreatedStorePhone = '';
    let activeSupManageTab = 'renew';
    let activeSupSettingsTab = 'core';

    function addCalendarMonthsIso(baseIso, months, anchorDay = null) {
      const parts = String(baseIso || '').slice(0, 10).split('-').map(Number);
      if (parts.length !== 3 || !parts[0] || !parts[1] || !parts[2]) return '';
      const anc = Math.max(1, Math.min(31, Number(anchorDay || parts[2])));
      const totalM = (parts[0] * 12 + (parts[1] - 1)) + Number(months || 0);
      const y = Math.floor(totalM / 12);
      const m = (totalM % 12) + 1;
      const lastDay = new Date(y, m, 0).getDate();
      const d = Math.min(anc, lastDay);
      return `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    }

    function diffIsoDays(startIso, endIso) {
      const a = String(startIso || '').slice(0, 10).split('-').map(Number);
      const b = String(endIso || '').slice(0, 10).split('-').map(Number);
      if (a.length !== 3 || b.length !== 3) return 0;
      const d1 = Date.UTC(a[0], a[1] - 1, a[2]);
      const d2 = Date.UTC(b[0], b[1] - 1, b[2]);
      return Math.round((d2 - d1) / 86400000);
    }

    function formatSubDurationLabel(monthsAdded, daysAdded) {
      const m = Number(monthsAdded || 0);
      const d = Number(daysAdded || 0);
      if (m === 1) return '+1 شهر';
      if (m === 2) return '+شهران';
      if (m >= 3 && m <= 10) return `+${fmt(m, 0)} أشهر`;
      if (m === 12) return '+سنة';
      if (m > 0) return `+${fmt(m, 0)} شهراً`;
      return `+${fmt(d, 0)} يوم`;
    }

    function setCreateExpiryMonths(months) {
      const el = document.getElementById('sup-store-expiry');
      const planSel = document.getElementById('sup-store-plan');
      const m = Number(months || 0);
      if (m <= 0) {
        if (el) el.value = '';
        if (planSel) planSel.value = 'lifetime';
        return;
      }
      const td = serverTodayStr || todayIso();
      if (el) el.value = addCalendarMonthsIso(td, m);
      if (planSel) {
        if (m >= 12) planSel.value = 'yearly';
        else if (m >= 3) planSel.value = 'quarterly';
        else planSel.value = 'monthly';
      }
    }

    function setCreateExpiryDays(days) {
      const el = document.getElementById('sup-store-expiry');
      const planSel = document.getElementById('sup-store-plan');
      if (Number(days) <= 0) {
        if (el) el.value = '';
        if (planSel) planSel.value = 'lifetime';
        return;
      }
      const base = (serverTodayStr || todayIso()).split('-').map(Number);
      const d = new Date(base[0], (base[1] || 1) - 1, base[2] || 1);
      d.setDate(d.getDate() + Number(days || 7));
      const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      if (el) el.value = iso;
      if (planSel) {
        if (days <= 14) planSel.value = 'trial';
        else if (days >= 360) planSel.value = 'yearly';
        else if (days >= 85) planSel.value = 'quarterly';
        else planSel.value = 'monthly';
      }
    }

    function onSupCreatePlanChange() {
      const plan = document.getElementById('sup-store-plan')?.value || 'monthly';
      if (plan === 'lifetime') {
        const el = document.getElementById('sup-store-expiry');
        if (el) el.value = '';
      } else if (plan === 'trial') {
        setCreateExpiryDays(7);
      } else if (plan === 'quarterly') {
        setCreateExpiryMonths(3);
      } else if (plan === 'yearly') {
        setCreateExpiryMonths(12);
      } else if (plan === 'monthly' && !document.getElementById('sup-store-expiry')?.value) {
        setCreateExpiryMonths(1);
      }
    }

    function generateSupOwnerPassword(inputId) {
      const inp = document.getElementById(inputId);
      if (!inp) return;
      const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
      let pw = '';
      for (let i = 0; i < 8; i++) {
        pw += chars[Math.floor(Math.random() * chars.length)];
      }
      inp.value = pw;
      inp.type = 'text';
      toast(`تم توليد كلمة مرور: ${pw} ✓`, 'info');
    }

    function showForgotPasswordHelp() {
      const box = document.getElementById('forgot-pw-box');
      if (!box) return;
      const isHidden = !box.classList.contains('hidden');
      if (isHidden) { box.classList.add('hidden'); return; }
      const phoneTxt = globalSupportPhone ? ` (هاتف الدعم: ${escapeHtml(globalSupportPhone)})` : '';
      box.innerHTML = `
        <div><strong>• حساب موظف:</strong> راجع صاحب المحل لتعيين كلمة مرور جديدة لك من شاشة «إدارة الموظفين».</div>
        <div class="mt-1"><strong>• حساب صاحب محل:</strong> تواصل مع مدير النظام${phoneTxt} لإعادة تعيين كلمة المرور فوراً.</div>
      `;
      box.classList.remove('hidden');
    }

    function formatWhatsAppDigits(rawPhone) {
      const clean = normalizeDigits(String(rawPhone || '')).replace(/[^0-9+]/g, '');
      if (!clean) return '';
      if (clean.startsWith('+')) return clean.slice(1);
      if (clean.startsWith('00')) return clean.slice(2);
      if (/^09[0-9]{8}$/.test(clean)) return '963' + clean.slice(1);
      return clean.replace(/^0+/, '');
    }

    async function fetchPublicSupportPhone() {
      try {
        if (!initClient() || !navigator.onLine) return globalSupportPhone;
        const { data, error } = await sb.rpc('rpc_get_public_support_info');
        if (!error && data && typeof data.support_phone === 'string') {
          const p = data.support_phone.trim();
          globalSupportPhone = p;
          try { localStorage.setItem('sky_pos_support_phone', p); } catch {}
        }
      } catch {}
      return globalSupportPhone;
    }

    function renderSupportContactModalBody() {
      const hasBox = document.getElementById('sup-contact-has-phone');
      const noBox = document.getElementById('sup-contact-no-phone');
      const lbl = document.getElementById('sup-contact-phone-lbl');
      const callBtn = document.getElementById('sup-contact-call-btn');
      const waBtn = document.getElementById('sup-contact-wa-btn');
      const phone = String(globalSupportPhone || '').trim();
      if (phone) {
        const cleanDigits = normalizeDigits(phone).replace(/[^0-9+]/g, '');
        const waDigits = formatWhatsAppDigits(phone);
        if (lbl) lbl.textContent = phone;
        if (callBtn) callBtn.href = `tel:${cleanDigits}`;
        if (waBtn) waBtn.href = `https://wa.me/${waDigits}`;
        hasBox?.classList.remove('hidden');
        noBox?.classList.add('hidden');
      } else {
        hasBox?.classList.add('hidden');
        noBox?.classList.remove('hidden');
      }
    }

    async function openSupportContactModal() {
      const modal = document.getElementById('support-contact-modal');
      if (!modal) return;
      renderSupportContactModalBody();
      modal.classList.remove('hidden');
      if (!String(globalSupportPhone || '').trim()) {
        await fetchPublicSupportPhone();
        if (!modal.classList.contains('hidden')) renderSupportContactModalBody();
      }
    }

    function closeSupportContactModal() {
      document.getElementById('support-contact-modal')?.classList.add('hidden');
    }

    function copySupportPhoneNumber() {
      const phone = String(globalSupportPhone || '').trim();
      if (!phone) return;
      const onCopied = () => toast('تم نسخ رقم الدعم الفني ✓', 'success');
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        navigator.clipboard.writeText(phone).then(onCopied, () => {
          try {
            const ta = document.createElement('textarea');
            ta.value = phone;
            ta.setAttribute('readonly', '');
            ta.style.position = 'fixed';
            ta.style.top = '-9999px';
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            document.body.removeChild(ta);
            onCopied();
          } catch {}
        });
      } else {
        try {
          const ta = document.createElement('textarea');
          ta.value = phone;
          ta.setAttribute('readonly', '');
          ta.style.position = 'fixed';
          ta.style.top = '-9999px';
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          document.body.removeChild(ta);
          onCopied();
        } catch {}
      }
    }

    function syncSupAdminAccountBanner() {
      const nEl = document.getElementById('sup-acc-name');
      if (nEl) nEl.textContent = me?.full_name || 'مدير النظام';
      const isDark = document.body.classList.contains('theme-dark');
      const tBtn = document.getElementById('btn-sup-theme');
      if (tBtn) tBtn.textContent = isDark ? '☀️ نهاري' : '🌙 ليلي';
    }

    function syncSupBottomNavActive(sec) {
      const key = ['hub', 'list', 'payments', 'settings'].includes(sec) ? sec : (sec === 'create' ? 'list' : 'hub');
      ['hub', 'list', 'payments', 'settings'].forEach(k => {
        document.getElementById('sup-bnav-' + k)?.classList.toggle('active', k === key);
      });
    }

    function setSupManageTab(tab) {
      activeSupManageTab = (tab === 'edit') ? 'edit' : 'renew';
      document.getElementById('sup-mng-tab-renew')?.classList.toggle('active', activeSupManageTab === 'renew');
      document.getElementById('sup-mng-tab-edit')?.classList.toggle('active', activeSupManageTab === 'edit');
      document.getElementById('sup-mng-pane-renew')?.classList.toggle('hidden', activeSupManageTab !== 'renew');
      document.getElementById('sup-mng-pane-edit')?.classList.toggle('hidden', activeSupManageTab !== 'edit');
    }

    function setSupSettingsTab(tab) {
      activeSupSettingsTab = (tab === 'theme') ? 'theme' : 'core';
      document.getElementById('sup-set-tab-core')?.classList.toggle('active', activeSupSettingsTab === 'core');
      document.getElementById('sup-set-tab-theme')?.classList.toggle('active', activeSupSettingsTab === 'theme');
      document.getElementById('sup-set-pane-core')?.classList.toggle('hidden', activeSupSettingsTab !== 'core');
      document.getElementById('sup-set-pane-theme')?.classList.toggle('hidden', activeSupSettingsTab !== 'theme');
    }

    function applySuperRoute(st) {
      const sec = st?.sec || 'hub';
      activeSupSec = sec;
      const hubEl = document.getElementById('sup-hub');
      const barEl = document.getElementById('sup-sub-bar');
      const titleEl = document.getElementById('sup-sub-title');
      document.querySelectorAll('.sup-panel').forEach(p => p.classList.add('hidden'));
      syncSupBottomNavActive(sec);

      if (sec === 'hub') {
        hubEl?.classList.remove('hidden');
        barEl?.classList.add('hidden');
        if (titleEl) titleEl.textContent = 'إدارة النظام';
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      hubEl?.classList.add('hidden');
      barEl?.classList.remove('hidden');
      const titles = {
        create: '➕ إضافة محل جديد ومالكه',
        list: '🏪 سجل المحلات وإدارتها',
        payments: '💳 الاشتراكات والتحصيلات',
        settings: '⚙️ إعدادات النظام'
      };
      if (titleEl) titleEl.textContent = st?.title || titles[sec] || 'إدارة النظام';
      document.getElementById('sup-sec-' + sec)?.classList.remove('hidden');
      if (sec === 'list') {
        renderSuperStoresTable();
      } else if (sec === 'payments') {
        loadSuperPayments(false);
      } else if (sec === 'settings') {
        syncSupAdminAccountBanner();
        syncAppVersionUi();
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function resetSuperCreateStoreForm() {
      ['sup-store-name', 'sup-owner-name', 'sup-owner-user', 'sup-owner-pass', 'sup-store-phone', 'sup-store-expiry', 'sup-store-grace', 'sup-store-fee', 'sup-store-notes'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = '';
      });
      const pwEl = document.getElementById('sup-owner-pass');
      if (pwEl) pwEl.type = 'password';
      const biz = document.getElementById('sup-store-biz');
      if (biz) biz.value = 'grocery';
      onSupCreateBizChange();
      const plan = document.getElementById('sup-store-plan');
      if (plan) plan.value = 'monthly';
      document.getElementById('sup-last-created-box')?.classList.add('hidden');
    }

    function openSupSub(sec, fromPop = false) {
      const next = ['hub', 'create', 'list', 'payments', 'settings'].includes(sec) ? sec : 'hub';
      if (next === 'create') resetSuperCreateStoreForm();
      applySuperRoute({ sec: next });
      if (!fromPop && next !== 'hub') pushAppHistoryState({ sec: 'sup_' + next, supSec: next });
    }

    function openSupStoresWithFilter(fltKey) {
      const sel = document.getElementById('sup-list-filter');
      if (sel) sel.value = fltKey || 'all';
      openSupSub('list');
      renderSuperStoresTable();
    }

    function setSupStoresFilter(fltKey) {
      const sel = document.getElementById('sup-list-filter');
      if (sel) sel.value = fltKey || 'all';
      renderSuperStoresTable();
    }

    function supGoBack() {
      if (activeSupSec !== 'hub') {
        if (history.state && history.state.app === 'sky' && String(history.state.sec || '').startsWith('sup_')) {
          history.back();
        } else {
          applySuperRoute({ sec: 'hub' });
        }
      }
    }

    function copyLastCreatedStoreCreds() {
      if (!lastCreatedStoreCreds) return;
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(lastCreatedStoreCreds).then(() => toast('تم نسخ بيانات الدخول ✓', 'success')).catch(() => toast('تعذّر النسخ التلقائي', 'error'));
      } else {
        toast('انسخ البيانات الظاهرة يدوياً', 'info');
      }
    }

    function sendLastCreatedStoreWhatsApp() {
      if (!lastCreatedStoreCreds) return;
      const waDigits = formatWhatsAppDigits(lastCreatedStorePhone);
      const appUrl = (window.location.origin && window.location.origin.startsWith('http'))
        ? (window.location.origin + window.location.pathname)
        : 'https://smartshop-pos.github.io/';
      const msg = `مرحباً بك في نظام إدارة المحلات ✅\n${lastCreatedStoreCreds}\nرابط الدخول: ${appUrl}`;
      const url = waDigits
        ? `https://wa.me/${waDigits}?text=${encodeURIComponent(msg)}`
        : `https://wa.me/?text=${encodeURIComponent(msg)}`;
      window.open(url, '_blank', 'noopener');
    }

    function openStoreOwnerWhatsApp(storeId) {
      const s = storesList.find(x => Number(x.id) === Number(storeId));
      if (!s) return;
      const rawPhone = (s.owner_username && s.owner_username !== '—') ? s.owner_username : (s.phone || '');
      const waDigits = formatWhatsAppDigits(rawPhone);
      if (!waDigits) { toast('لا يوجد رقم هاتف مسجّل لهذا المالك', 'error'); return; }
      const subSt = getStoreSubState(s);
      const expStr = s.expires_at ? String(s.expires_at).slice(0, 10) : '';
      let msg = `مرحباً أستاذ ${s.owner_name || ''} (محل ${s.name})، `;
      if (subSt === 'expired') {
        msg += `نود تذكيركم بأن اشتراك المحل قد انتهى بتاريخ ${expStr}. يرجى التواصل للتجديد ومتابعة العمل.`;
      } else if (subSt === 'grace' || (subSt === 'active' && s.days_remaining != null && Number(s.days_remaining) <= 5)) {
        msg += `نود تذكيركم بقرب انتهاء اشتراك المحل بتاريخ ${expStr}.`;
      } else {
        msg += `نتمنى لكم عملاً موفقاً، نحن جاهزون لأي مساعدة فنية.`;
      }
      window.open(`https://wa.me/${waDigits}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
    }

    function getStoreSubState(s) {
      const todayStr = serverTodayStr || todayIso();
      return s.subscription_state || (!s.is_active ? 'inactive' : (s.expires_at && String(s.expires_at).slice(0, 10) < todayStr ? 'expired' : 'active'));
    }

    function populateSuperPayStoreFilter() {
      const sel = document.getElementById('sup-pay-store-filter');
      if (!sel) return;
      const prev = sel.value;
      sel.innerHTML = '<option value="">-- كل المحلات --</option>' + storesList.map(s =>
        `<option value="${s.id}">${escapeHtml(s.name)} (${escapeHtml(s.code)})</option>`
      ).join('');
      if (prev && storesList.some(s => String(s.id) === String(prev))) sel.value = prev;
    }

    let subPaymentsMeta = { totalCount: 0, totalUsd: 0, totalSyp: 0, hasMore: false, errorMsg: '', loading: false };
    let supPayDatePreset = 'all';
    let supRenewInFlight = false;
    let pendingSupRenewKey = '';
    let pendingSupRenewReqId = '';

    async function fetchSuperPaymentsRpc({ storeId = null, dateFrom = null, dateTo = null, limit = 200, offset = 0 } = {}) {
      let res = await sb.rpc('rpc_super_list_subscription_payments', {
        p_store_id: storeId,
        p_limit: limit,
        p_date_from: dateFrom,
        p_date_to: dateTo,
        p_offset: offset
      });
      if (res.error && /rpc_super_list_subscription_payments|function|schema cache|p_date|p_offset/i.test(res.error.message || '')) {
        res = await sb.rpc('rpc_super_list_subscription_payments', {
          p_store_id: storeId,
          p_limit: Math.min(limit, 200)
        });
      }
      return res;
    }

    async function loadSuperAdmin() {
      const [listRes, payRes, snRes] = await Promise.all([
        sb.rpc('rpc_super_list_stores'),
        fetchSuperPaymentsRpc({ storeId: null, dateFrom: null, dateTo: null, limit: 200, offset: 0 })
          .catch(err => ({ data: null, error: err || { message: 'تعذّر الاتصال بالخادم' } })),
        sb.rpc('rpc_get_season_theme').then(r => r).catch(() => ({ data: null, error: null }))
      ]);
      if (!snRes?.error && snRes?.data?.season_theme != null && typeof applySeasonTheme === 'function') {
        applySeasonTheme(snRes.data.season_theme, { persist: true, notify: false });
      }
      if (listRes.error) { toast(listRes.error.message, 'error'); return; }
      const data = listRes.data || {};
      storesList = data.stores || [];
      if (data.server_today) serverTodayStr = String(data.server_today).slice(0, 10);

      const payOk = Boolean(!payRes?.error && payRes?.data && Array.isArray(payRes.data.rows));
      if (payOk) {
        const pd = payRes.data;
        subPaymentsList = pd.rows;
        const fallbackUsd = subPaymentsList.reduce((acc, r) => acc + Number(r.amount_usd || 0), 0);
        const fallbackSyp = subPaymentsList.reduce((acc, r) => acc + Number(r.amount_syp || 0), 0);
        subPaymentsMeta = {
          totalCount: pd.total_count != null ? Number(pd.total_count) : subPaymentsList.length,
          totalUsd: pd.total_usd != null ? Number(pd.total_usd) : fallbackUsd,
          totalSyp: pd.total_syp != null ? Number(pd.total_syp) : fallbackSyp,
          hasMore: Boolean(pd.has_more),
          errorMsg: '',
          loading: false
        };
      } else {
        subPaymentsList = [];
        subPaymentsMeta = {
          totalCount: 0, totalUsd: 0, totalSyp: 0, hasMore: false,
          errorMsg: translateSystemErrorToArabic(payRes?.error?.message || 'تعذّر تحميل سجل الدفعات من الخادم'),
          loading: false
        };
      }

      const gc = data.global_config || {};
      globalMaintEnabled = Boolean(gc.maintenance_mode);
      globalSupportPhone = gc.support_phone || '';
      try { localStorage.setItem('sky_pos_support_phone', globalSupportPhone); } catch {}
      document.getElementById('sup-maint-msg').value = gc.maintenance_message || '';
      syncAppVersionUi();
      setFormattedNumInput('sup-min-ver', gc.min_app_version || 1);
      const spInp = document.getElementById('sup-support-phone');
      if (spInp) spInp.value = gc.support_phone || '';
      document.getElementById('btn-sup-toggle-maint').textContent = globalMaintEnabled ? '✅ إيقاف وضع الصيانة' : '🔒 تفعيل وضع الصيانة';

      let activeCnt = 0, attentionCnt = 0, mrrUsd = 0;
      storesList.forEach(s => {
        const st = getStoreSubState(s);
        const daysRem = s.days_remaining != null ? Number(s.days_remaining) : null;
        const plan = String(s.subscription_plan || 'monthly').toLowerCase();
        if (st === 'active') {
          activeCnt++;
          // استبعاد التجريبي والمفتوح من الإيراد الشهري المتكرر
          if (plan !== 'trial' && plan !== 'lifetime') {
            mrrUsd += Math.max(0, Number(s.monthly_fee_usd || 0));
          }
          if (daysRem != null && daysRem >= 0 && daysRem <= 7) attentionCnt++;
        } else if (st === 'grace' || st === 'expired') {
          attentionCnt++;
        }
      });

      document.getElementById('super-stores-count').textContent = `${fmt(storesList.length, 0)} محل`;
      const hubBadge = document.getElementById('sup-hub-badge');
      if (hubBadge) hubBadge.textContent = fmt(storesList.length, 0);
      document.getElementById('hdr-val-1').textContent = fmt(storesList.length, 0);
      document.getElementById('hdr-val-2').textContent = fmt(activeCnt, 0);
      document.getElementById('hdr-val-3').textContent = globalMaintEnabled ? 'صيانة' : 'نشط';

      const kAct = document.getElementById('sup-kpi-active');
      const kAtt = document.getElementById('sup-kpi-attention');
      const kMrr = document.getElementById('sup-kpi-mrr');
      const kCol = document.getElementById('sup-kpi-collected');
      if (kAct) kAct.textContent = fmt(activeCnt, 0);
      if (kAtt) kAtt.textContent = fmt(attentionCnt, 0);
      if (kMrr) kMrr.innerHTML = fmtUsdHtml(mrrUsd, 0);
      if (kCol) kCol.innerHTML = payOk ? fmtUsdHtml(subPaymentsMeta.totalUsd, 2) : '—';

      populateSuperPayStoreFilter();
      syncSupAdminAccountBanner();
      renderSuperStoresTable();
      if (activeSupSec === 'payments') {
        await loadSuperPayments(false);
      } else {
        renderSuperPaymentsTable();
      }
    }

    function renderSuperStoresTable() {
      const tb = document.getElementById('sup-stores-tbody');
      const feed = document.getElementById('sup-stores-feed');
      if (!tb) return;
      const q = normalizeSearchArabic(document.getElementById('sup-list-search')?.value || '');
      const flt = document.getElementById('sup-list-filter')?.value || 'all';

      const counts = { all: 0, active: 0, soon: 0, grace: 0, expired: 0, inactive: 0 };
      const matchedQuery = storesList.filter(s => {
        if (q) {
          const hay = normalizeSearchArabic(`${s.code || ''} ${s.name || ''} ${s.owner_name || ''} ${s.owner_username || ''}`);
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      matchedQuery.forEach(s => {
        const st = getStoreSubState(s);
        const daysRem = s.days_remaining != null ? Number(s.days_remaining) : null;
        counts.all++;
        if (st === 'active') {
          counts.active++;
          if (daysRem != null && daysRem >= 0 && daysRem <= 7) counts.soon++;
        } else if (st === 'grace') counts.grace++;
        else if (st === 'expired') counts.expired++;
        else if (st === 'inactive') counts.inactive++;
      });

      const chipMap = {
        all: `الكل (${fmt(counts.all, 0)})`,
        active: `✅ فعّال (${fmt(counts.active, 0)})`,
        soon: `⏳ قارب الانتهاء (${fmt(counts.soon, 0)})`,
        grace: `🟡 سماح (${fmt(counts.grace, 0)})`,
        expired: `🔴 منتهي (${fmt(counts.expired, 0)})`,
        inactive: `⏸ موقوف (${fmt(counts.inactive, 0)})`
      };
      Object.keys(chipMap).forEach(k => {
        const el = document.getElementById('sup-chip-' + k);
        if (el) {
          el.textContent = chipMap[k];
          el.classList.toggle('active', flt === k);
        }
      });

      const filtered = matchedQuery.filter(s => {
        const subSt = getStoreSubState(s);
        const daysRem = s.days_remaining != null ? Number(s.days_remaining) : null;
        if (flt === 'active') return subSt === 'active';
        if (flt === 'grace') return subSt === 'grace';
        if (flt === 'soon') return subSt === 'active' && daysRem != null && daysRem >= 0 && daysRem <= 7;
        if (flt === 'expired') return subSt === 'expired';
        if (flt === 'inactive') return subSt === 'inactive';
        if (flt === 'attention') return subSt === 'grace' || subSt === 'expired' || (subSt === 'active' && daysRem != null && daysRem >= 0 && daysRem <= 7);
        return true;
      });

      const cntBdg = document.getElementById('super-stores-count');
      if (cntBdg) cntBdg.textContent = `${fmt(filtered.length, 0)} محل`;

      if (!filtered.length) {
        tb.innerHTML = '<tr><td colspan="8" class="text-muted" style="text-align:center;">لا توجد محلات مطابقة للبحث أو التصفية</td></tr>';
        if (feed) feed.innerHTML = '<div class="text-muted text-sm" style="text-align:center;padding:18px;">لا توجد محلات مطابقة للبحث أو التصفية</div>';
        return;
      }

      const cardsHtml = [];
      const rowsHtml = [];

      filtered.forEach(s => {
        const subSt = getStoreSubState(s);
        const daysRem = s.days_remaining != null ? Number(s.days_remaining) : null;
        const isSoon = (subSt === 'active' && daysRem != null && daysRem >= 0 && daysRem <= 7);
        let expLabel = s.expires_at ? String(s.expires_at).slice(0, 10) : 'مفتوح';
        if (s.expires_at && daysRem != null) {
          expLabel += daysRem >= 0 ? ` (${fmt(daysRem, 0)} ي)` : ` (متأخر ${fmt(Math.abs(daysRem), 0)} ي)`;
        }
        if (Number(s.monthly_fee_usd || 0) > 0) expLabel += ` • $${fmt(s.monthly_fee_usd, 0)}`;

        const stTxt = subSt === 'inactive' ? 'موقوف'
          : subSt === 'expired' ? 'منتهي'
          : subSt === 'grace' ? 'فترة سماح'
          : isSoon ? 'قارب الانتهاء' : 'فعّال';
        const stBadgeCls = (subSt === 'inactive' || subSt === 'expired') ? 'badge-danger'
          : (subSt === 'grace' || isSoon) ? 'badge-warning' : 'badge-info';
        const toneCls = (subSt === 'inactive' || subSt === 'expired') ? 'tone-out'
          : (subSt === 'grace' || isSoon) ? 'tone-low' : 'tone-ok';
        const pillCls = (subSt === 'inactive' || subSt === 'expired') ? 'is-out'
          : (subSt === 'grace' || isSoon) ? 'is-low' : 'is-ok';

        const bizTxt = BIZ_LABELS[s.business_type] || '🛒 بقالية';
        const rawPhone = (s.owner_username && s.owner_username !== '—') ? s.owner_username : (s.phone || '');
        const cleanTel = normalizeDigits(rawPhone).replace(/[^0-9+]/g, '');

        cardsHtml.push(`
          <div class="itm-row-card ${toneCls}">
            <div class="itm-row-l1">
              <div class="itm-row-title-wrap">
                <div class="itm-row-name">${escapeHtml(s.name)} <span class="badge badge-gray num" style="font-size:10.5px;">${escapeHtml(s.code)}</span></div>
                <div class="itm-row-sub">${escapeHtml(bizTxt)} • 👤 ${escapeHtml(s.owner_name || '—')}${rawPhone ? ` <span class="num" dir="ltr">(${escapeHtml(rawPhone)})</span>` : ''}</div>
              </div>
              <span class="itm-stock-pill ${pillCls}">${stTxt}</span>
            </div>
            <div class="itm-row-l2">
              <div class="itm-pills-grp">
                <span class="itm-price-pill"><span class="pl-k">الاشتراك</span><span class="num">${escapeHtml(expLabel)}</span></span>
                <span class="itm-price-pill is-wh"><span class="pl-k">المواد/الفواتير</span><span class="num">${fmt(s.items_count, 0)} / ${fmt(s.invoices_count, 0)}</span></span>
              </div>
            </div>
            <div class="sup-store-acts">
              <button type="button" class="sup-act-btn is-primary" style="flex:1;" onclick="openSupManageStore(${s.id})">⚙️ إدارة وتجديد</button>
              ${cleanTel ? `<button type="button" class="sup-act-btn is-wa" onclick="openStoreOwnerWhatsApp(${s.id})" title="مراسلة المالك واتساب">💬 واتساب</button>` : ''}
              ${cleanTel ? `<a href="tel:${escapeHtml(cleanTel)}" class="sup-act-btn" title="اتصال هاتفي">📞</a>` : ''}
              <button type="button" class="sup-act-btn ${s.is_active ? 'is-danger' : 'is-ok'}" onclick="superToggleStore(${s.id}, ${(!s.is_active).toString()})">${s.is_active ? '⏸ إيقاف' : '▶ تفعيل'}</button>
            </div>
          </div>
        `);

        rowsHtml.push(`
          <tr>
            <td class="num font-bold">${escapeHtml(s.code)}</td>
            <td class="font-bold">${escapeHtml(s.name)}</td>
            <td class="text-xs">${escapeHtml(bizTxt)}</td>
            <td>${escapeHtml(s.owner_name)} <span class="text-xs text-muted num" dir="ltr">(${escapeHtml(s.owner_username)})</span></td>
            <td class="num text-xs">${escapeHtml(expLabel)}</td>
            <td class="num text-xs">${fmt(s.items_count, 0)} / ${fmt(s.invoices_count, 0)}</td>
            <td><span class="badge ${stBadgeCls}">${stTxt}</span></td>
            <td>
              <div class="flex gap-1">
                <button type="button" class="btn-primary btn-sm" onclick="openSupManageStore(${s.id})">⚙️ إدارة وتجديد</button>
                ${cleanTel ? `<button type="button" class="btn-outline btn-sm" onclick="openStoreOwnerWhatsApp(${s.id})" title="واتساب">💬</button>` : ''}
                <button type="button" class="btn-outline btn-sm" onclick="superToggleStore(${s.id}, ${(!s.is_active).toString()})">${s.is_active ? 'إيقاف' : 'تفعيل'}</button>
              </div>
            </td>
          </tr>
        `);
      });

      tb.innerHTML = rowsHtml.join('');
      if (feed) feed.innerHTML = cardsHtml.join('');
    }

    function setSupPayDatePreset(preset) {
      supPayDatePreset = preset || 'all';
      ['all', 'month', '90d', 'year'].forEach(k => {
        document.getElementById('sup-pay-pre-' + k)?.classList.toggle('active', k === supPayDatePreset);
      });
      const fEl = document.getElementById('sup-pay-from');
      const tEl = document.getElementById('sup-pay-to');
      const td = serverTodayStr || todayIso();
      if (fEl && tEl) {
        if (supPayDatePreset === 'all') {
          fEl.value = '';
          tEl.value = '';
        } else if (supPayDatePreset === 'month') {
          fEl.value = td.slice(0, 7) + '-01';
          tEl.value = td;
        } else if (supPayDatePreset === 'year') {
          fEl.value = td.slice(0, 4) + '-01-01';
          tEl.value = td;
        } else if (supPayDatePreset === '90d') {
          const p = td.split('-').map(Number);
          const dt = new Date(p[0], (p[1] || 1) - 1, p[2] || 1);
          dt.setDate(dt.getDate() - 89);
          fEl.value = `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
          tEl.value = td;
        }
      }
      loadSuperPayments(false);
    }

    async function loadSuperPayments(append = false) {
      const storeVal = document.getElementById('sup-pay-store-filter')?.value || '';
      const dFrom = document.getElementById('sup-pay-from')?.value || null;
      const dTo = document.getElementById('sup-pay-to')?.value || null;
      if (dFrom && dTo && dFrom > dTo) {
        toast('تاريخ البداية لا يمكن أن يكون بعد تاريخ النهاية', 'error');
        return;
      }
      const offset = append ? subPaymentsList.length : 0;
      const moreBtn = document.getElementById('btn-sup-pay-more');
      subPaymentsMeta.loading = true;
      if (moreBtn) { moreBtn.disabled = true; moreBtn.textContent = '⏳ جاري التحميل...'; }
      if (!append) {
        const feed = document.getElementById('sup-payments-feed');
        if (feed) feed.innerHTML = '<div class="text-muted text-sm" style="text-align:center;padding:16px;">⏳ جاري تحميل سجل الدفعات...</div>';
      }

      try {
        const res = await fetchSuperPaymentsRpc({
          storeId: storeVal ? Number(storeVal) : null,
          dateFrom: dFrom,
          dateTo: dTo,
          limit: 200,
          offset
        });
        if (res.error || !res.data || !Array.isArray(res.data.rows)) {
          throw new Error(res.error?.message || 'تعذّر تحميل سجل الدفعات من الخادم');
        }
        const pd = res.data;
        let rows = pd.rows;
        // توافق احتياطي لو لم يُنفّذ SQL v81 بعد (فلترة محلية للتاريخ فقط)
        if (pd.total_count == null) {
          rows = rows.filter(r => {
            const dt = String(r.paid_date || '').slice(0, 10);
            if (dFrom && dt < dFrom) return false;
            if (dTo && dt > dTo) return false;
            return true;
          });
        }
        subPaymentsList = append ? subPaymentsList.concat(rows) : rows;
        const fallbackUsd = subPaymentsList.reduce((acc, r) => acc + Number(r.amount_usd || 0), 0);
        const fallbackSyp = subPaymentsList.reduce((acc, r) => acc + Number(r.amount_syp || 0), 0);
        subPaymentsMeta = {
          totalCount: pd.total_count != null ? Number(pd.total_count) : subPaymentsList.length,
          totalUsd: pd.total_usd != null ? Number(pd.total_usd) : fallbackUsd,
          totalSyp: pd.total_syp != null ? Number(pd.total_syp) : fallbackSyp,
          hasMore: Boolean(pd.has_more),
          errorMsg: '',
          loading: false
        };
      } catch (err) {
        if (!append) subPaymentsList = [];
        subPaymentsMeta = {
          totalCount: 0, totalUsd: 0, totalSyp: 0, hasMore: false,
          errorMsg: translateSystemErrorToArabic(err?.message || 'تعذّر تحميل الدفعات'),
          loading: false
        };
      } finally {
        if (moreBtn) { moreBtn.disabled = false; moreBtn.textContent = '⬇️ عرض المزيد من الدفعات'; }
      }
      renderSuperPaymentsTable();
    }

    function renderSuperPaymentsTable() {
      const tb = document.getElementById('sup-payments-tbody');
      const feed = document.getElementById('sup-payments-feed');
      const errBox = document.getElementById('sup-pay-error-banner');
      const errTxt = document.getElementById('sup-pay-error-txt');
      const pdfBtn = document.getElementById('btn-sup-pay-pdf');
      const moreWrap = document.getElementById('sup-pay-more-wrap');
      const moreLbl = document.getElementById('sup-pay-more-lbl');
      if (!tb) return;

      const hasErr = Boolean(subPaymentsMeta.errorMsg);
      if (errBox) errBox.classList.toggle('hidden', !hasErr);
      if (errTxt && hasErr) errTxt.textContent = `⚠️ تعذّر تحميل الدفعات: ${subPaymentsMeta.errorMsg}`;
      if (pdfBtn) pdfBtn.disabled = hasErr;

      const badge = document.getElementById('sup-pay-total-badge');
      const sypBadge = document.getElementById('sup-pay-syp-badge');
      const sumUsd = document.getElementById('sup-pay-sum-usd');
      const sumSyp = document.getElementById('sup-pay-sum-syp');
      const sumCnt = document.getElementById('sup-pay-sum-cnt');

      if (hasErr) {
        if (badge) badge.textContent = '—';
        if (sypBadge) sypBadge.classList.add('hidden');
        if (sumUsd) sumUsd.textContent = '—';
        if (sumSyp) sumSyp.textContent = '—';
        if (sumCnt) sumCnt.textContent = '—';
        if (moreWrap) moreWrap.classList.add('hidden');
        tb.innerHTML = '<tr><td colspan="6" style="text-align:center;color:var(--danger);font-weight:700;">تعذّر تحميل سجل الدفعات — أعد المحاولة</td></tr>';
        if (feed) feed.innerHTML = '<div class="text-sm" style="text-align:center;padding:18px;color:var(--danger);font-weight:700;">تعذّر تحميل سجل الدفعات — اضغط إعادة المحاولة أعلاه</div>';
        return;
      }

      const list = subPaymentsList;
      const totUsd = Number(subPaymentsMeta.totalUsd || 0);
      const totSyp = Number(subPaymentsMeta.totalSyp || 0);
      const totCnt = Number(subPaymentsMeta.totalCount || list.length);

      if (badge) badge.textContent = `$${fmt(totUsd, 2)}`;
      if (sypBadge) {
        if (totSyp > 0.5) {
          sypBadge.textContent = fmtSyp(totSyp, 0);
          sypBadge.classList.remove('hidden');
        } else {
          sypBadge.classList.add('hidden');
        }
      }
      if (sumUsd) sumUsd.innerHTML = fmtUsdHtml(totUsd, 2);
      if (sumSyp) sumSyp.innerHTML = fmtSypHtml(totSyp, 0);
      if (sumCnt) sumCnt.textContent = fmt(totCnt, 0);

      if (moreWrap) {
        moreWrap.classList.toggle('hidden', !subPaymentsMeta.hasMore);
        if (moreLbl && subPaymentsMeta.hasMore) {
          moreLbl.textContent = `معروض ${fmt(list.length, 0)} من أصل ${fmt(totCnt, 0)} دفعة (الإجماليات أعلاه تشمل كامل الفترة)`;
        }
      }

      if (!list.length) {
        tb.innerHTML = '<tr><td colspan="6" class="text-muted" style="text-align:center;">لا توجد دفعات تجديد ضمن هذا النطاق</td></tr>';
        if (feed) feed.innerHTML = '<div class="text-muted text-sm" style="text-align:center;padding:18px;">لا توجد دفعات تجديد ضمن هذا النطاق</div>';
        return;
      }

      const cardsHtml = [];
      const rowsHtml = [];
      list.forEach(p => {
        const amtParts = [];
        if (Number(p.amount_usd || 0) > 0) amtParts.push(`$${fmt(p.amount_usd, 2)}`);
        if (Number(p.amount_syp || 0) > 0) amtParts.push(fmtSyp(p.amount_syp, 0));
        const amtStr = amtParts.join(' + ') || 'تمديد مجاني';
        const paidDt = String(p.paid_date || '').slice(0, 10);
        const expDt = String(p.new_expires_at || '').slice(0, 10);
        const noteTxt = p.notes || PLAN_LABELS[p.plan] || '—';

        cardsHtml.push(`
          <div class="itm-row-card ${amtParts.length ? 'tone-ok' : 'tone-low'}">
            <div class="itm-row-l1">
              <div class="itm-row-title-wrap">
                <div class="itm-row-name">${escapeHtml(p.store_name)} <span class="badge badge-gray num" style="font-size:10.5px;">${escapeHtml(p.store_code)}</span></div>
                <div class="itm-row-sub num">📅 ${escapeHtml(paidDt)} • ينتهي: ${escapeHtml(expDt)}</div>
              </div>
              <span class="itm-stock-pill ${amtParts.length ? 'is-ok' : 'is-low'} num">${escapeHtml(amtStr)}</span>
            </div>
            <div class="itm-row-l2">
              <span class="badge badge-info num">${escapeHtml(formatSubDurationLabel(p.months_added, p.days_added))}</span>
              <span class="text-xs text-muted">${escapeHtml(noteTxt)}</span>
            </div>
          </div>
        `);

        rowsHtml.push(`
          <tr>
            <td class="num text-xs">${escapeHtml(paidDt)}</td>
            <td class="font-bold">${escapeHtml(p.store_name)} <span class="text-xs text-muted">(${escapeHtml(p.store_code)})</span></td>
            <td class="num">${escapeHtml(formatSubDurationLabel(p.months_added, p.days_added))}</td>
            <td class="num font-bold">${escapeHtml(amtStr)}</td>
            <td class="num text-xs">${escapeHtml(expDt)}</td>
            <td class="text-xs text-muted">${escapeHtml(noteTxt)}</td>
          </tr>
        `);
      });

      tb.innerHTML = rowsHtml.join('');
      if (feed) feed.innerHTML = cardsHtml.join('');
    }

    function exportSuperStoresPdf() {
      if (!storesList.length) { toast('لا توجد محلات للتصدير', 'error'); return; }
      let actCnt = 0, mrr = 0;
      const rowsHtml = storesList.map((s, idx) => {
        const subSt = getStoreSubState(s);
        if (subSt === 'active') { actCnt++; const pl = String(s.subscription_plan || 'monthly').toLowerCase(); if (pl !== 'trial' && pl !== 'lifetime') mrr += Math.max(0, Number(s.monthly_fee_usd || 0)); }
        const stTxt = subSt === 'inactive' ? 'موقوف' : subSt === 'expired' ? 'منتهي' : subSt === 'grace' ? 'فترة سماح' : 'فعّال';
        const expStr = s.expires_at ? String(s.expires_at).slice(0, 10) : 'مفتوح';
        return `
          <tr>
            <td class="num" style="width:30px;">${idx + 1}</td>
            <td class="num">${escapeHtml(s.code)}</td>
            <td class="col-desc"><strong>${escapeHtml(s.name)}</strong></td>
            <td>${escapeHtml(s.owner_name || '—')}</td>
            <td class="num">${escapeHtml(s.owner_username || '—')}</td>
            <td class="num">${escapeHtml(expStr)}</td>
            <td class="num">${Number(s.monthly_fee_usd || 0) > 0 ? '$' + fmt(s.monthly_fee_usd, 0) : '—'}</td>
            <td class="num">${fmt(s.items_count, 0)} / ${fmt(s.invoices_count, 0)}</td>
            <td>${stTxt}</td>
          </tr>
        `;
      }).join('');

      renderEditorialStatementPdf({
        title: 'دليل المحلات وحالة الاشتراكات',
        metaLines: [`التاريخ: ${serverTodayStr || todayIso()}`, `إصدار النظام: v${APP_VERSION_NUM}`],
        subjectLabel: 'النطاق',
        subjectValue: `كامل المحلات المسجّلة (${fmt(storesList.length, 0)} محل)`,
        stripRight: `الفعّالة: ${fmt(actCnt, 0)}`,
        kpis: [
          { label: 'إجمالي المحلات', value: `${fmt(storesList.length, 0)} محل` },
          { label: 'المحلات الفعّالة', value: `${fmt(actCnt, 0)} محل`, isFinal: true },
          { label: 'الدخل الشهري المتوقّع', value: `$${fmt(mrr, 0)}` }
        ],
        headers: ['#', 'الرمز', 'المحل', 'المالك', 'الموبايل', 'الانتهاء', 'الاشتراك', 'مواد/فواتير', 'الحالة'],
        descColIdx: 2,
        rowsHtml
      });
    }

    async function exportSuperPaymentsPdf() {
      if (subPaymentsMeta.errorMsg) {
        toast('تعذّر التصدير قبل نجاح تحميل سجل الدفعات', 'error');
        return;
      }
      const storeFlt = document.getElementById('sup-pay-store-filter')?.value || '';
      const dFrom = document.getElementById('sup-pay-from')?.value || null;
      const dTo = document.getElementById('sup-pay-to')?.value || null;
      let list = subPaymentsList;
      let totUsd = Number(subPaymentsMeta.totalUsd || 0);
      let totSyp = Number(subPaymentsMeta.totalSyp || 0);
      let totCnt = Number(subPaymentsMeta.totalCount || list.length);

      if (subPaymentsMeta.hasMore) {
        const pdfBtn = document.getElementById('btn-sup-pay-pdf');
        if (pdfBtn) pdfBtn.disabled = true;
        try {
          const fullRes = await fetchSuperPaymentsRpc({
            storeId: storeFlt ? Number(storeFlt) : null,
            dateFrom: dFrom,
            dateTo: dTo,
            limit: 5000,
            offset: 0
          });
          if (fullRes.error || !fullRes.data || !Array.isArray(fullRes.data.rows)) {
            toast('تعذّر جلب كامل دفعات الفترة للتصدير', 'error');
            return;
          }
          list = fullRes.data.rows;
          totCnt = fullRes.data.total_count != null ? Number(fullRes.data.total_count) : list.length;
          totUsd = fullRes.data.total_usd != null ? Number(fullRes.data.total_usd) : list.reduce((a, r) => a + Number(r.amount_usd || 0), 0);
          totSyp = fullRes.data.total_syp != null ? Number(fullRes.data.total_syp) : list.reduce((a, r) => a + Number(r.amount_syp || 0), 0);
        } finally {
          if (pdfBtn) pdfBtn.disabled = false;
        }
      }

      if (!list.length) { toast('لا توجد دفعات للتصدير ضمن هذه الفترة', 'error'); return; }
      const stObj = storeFlt ? storesList.find(s => String(s.id) === String(storeFlt)) : null;
      const periodLbl = (dFrom || dTo)
        ? `الفترة: ${dFrom || 'البداية'} إلى ${dTo || 'اليوم'}`
        : 'الفترة: كامل السجل';

      const rowsHtml = list.map((p, idx) => {
        const amtParts = [];
        if (Number(p.amount_usd || 0) > 0) amtParts.push(`$${fmt(p.amount_usd, 2)}`);
        if (Number(p.amount_syp || 0) > 0) amtParts.push(fmtSyp(p.amount_syp, 0));
        return `
          <tr>
            <td class="num" style="width:30px;">${idx + 1}</td>
            <td class="num">${escapeHtml(String(p.paid_date || '').slice(0, 10))}</td>
            <td class="col-desc"><strong>${escapeHtml(p.store_name)}</strong> (${escapeHtml(p.store_code)})</td>
            <td class="num">${escapeHtml(formatSubDurationLabel(p.months_added, p.days_added))}</td>
            <td class="num"><strong>${escapeHtml(amtParts.join(' + ') || 'تمديد مجاني')}</strong></td>
            <td class="num">${escapeHtml(String(p.new_expires_at || '').slice(0, 10))}</td>
            <td class="col-desc">${escapeHtml(p.notes || PLAN_LABELS[p.plan] || '—')}</td>
          </tr>
        `;
      }).join('');

      renderEditorialStatementPdf({
        title: 'سجل دفعات وتجديدات الاشتراكات',
        metaLines: [periodLbl, `تاريخ التصدير: ${serverTodayStr || todayIso()}`, `السجلات: ${fmt(list.length, 0)} من ${fmt(totCnt, 0)}`],
        subjectLabel: 'النطاق',
        subjectValue: stObj ? `${stObj.name} (${stObj.code})` : 'كامل المحلات',
        stripRight: `الدفعات: ${fmt(totCnt, 0)}`,
        kpis: [
          { label: 'إجمالي الدولار', value: `$${fmt(totUsd, 2)}`, isFinal: true },
          { label: 'إجمالي الليرة', value: fmtSyp(totSyp, 0) },
          { label: 'عدد الدفعات', value: `${fmt(totCnt, 0)} دفعة` }
        ],
        headers: ['#', 'التاريخ', 'المحل', 'المدة', 'المبلغ', 'الانتهاء الجديد', 'ملاحظات'],
        descColIdx: 2,
        rowsHtml
      });
    }

    function openSupManageStore(storeId) {
      const s = storesList.find(x => Number(x.id) === Number(storeId));
      if (!s) return;
      document.getElementById('sup-edit-store-id').value = String(s.id);
      document.getElementById('sup-edit-store-title').textContent = `⚙️ ${s.name} (${s.code})`;
      document.getElementById('sup-edit-store-name').value = s.name || '';
      document.getElementById('sup-edit-store-biz').value = s.business_type || 'grocery';
      document.getElementById('sup-edit-store-pmode').value = s.pricing_mode || 'fixed_syp';
      document.getElementById('sup-edit-store-plan').value = s.subscription_plan || 'monthly';
      document.getElementById('sup-edit-store-phone').value = s.phone || '';
      document.getElementById('sup-edit-store-expiry').value = s.expires_at ? String(s.expires_at).slice(0, 10) : '';
      setFormattedNumInput('sup-edit-store-grace', s.grace_days || 0);
      setFormattedNumInput('sup-edit-store-fee', s.monthly_fee_usd || '');
      setFormattedNumInput('sup-renew-usd', s.monthly_fee_usd || '');
      document.getElementById('sup-renew-syp').value = '';
      document.getElementById('sup-renew-notes').value = '';
      document.getElementById('sup-edit-owner-name').value = s.owner_name === '—' ? '' : (s.owner_name || '');
      document.getElementById('sup-edit-owner-user').value = s.owner_username === '—' ? '' : (s.owner_username || '');
      const pwEl = document.getElementById('sup-edit-owner-pass');
      if (pwEl) { pwEl.value = ''; pwEl.type = 'password'; }
      document.getElementById('sup-edit-store-notes').value = s.notes || '';
      document.getElementById('sup-edit-store-active').value = s.is_active ? 'true' : 'false';

      const strip = document.getElementById('sup-renew-status-strip');
      if (strip) {
        const expStr = s.expires_at ? String(s.expires_at).slice(0, 10) : 'مفتوح';
        const feeStr = Number(s.monthly_fee_usd || 0) > 0 ? ` • الشهري: $${fmt(s.monthly_fee_usd, 0)}` : '';
        strip.innerHTML = `👤 المالك: <strong>${escapeHtml(s.owner_name || '—')}</strong> • الانتهاء الحالي: <strong class="num">${escapeHtml(expStr)}</strong>${feeStr}`;
      }

      setSupManageTab('renew');
      document.getElementById('sup-manage-store-card')?.classList.remove('hidden');
      document.getElementById('sup-manage-store-card')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    function closeSupManageStore() {
      document.getElementById('sup-manage-store-card')?.classList.add('hidden');
      document.getElementById('sup-edit-store-id').value = '';
      document.getElementById('sup-edit-owner-pass').value = '';
    }

    function calcRenewPreviewCalendar(storeObj, months) {
      const td = serverTodayStr || todayIso();
      const prevExp = storeObj?.expires_at ? String(storeObj.expires_at).slice(0, 10) : '';
      const grace = Math.max(0, Number(storeObj?.grace_days || 0));
      let inCycle = false;
      if (prevExp) {
        const diffFromPrev = diffIsoDays(prevExp, td);
        inCycle = (diffFromPrev <= grace);
      }
      let baseIso = inCycle ? prevExp : td;
      let anchorDay = inCycle
        ? (Number(storeObj?.billing_anchor_day || 0) || Number(prevExp.slice(8, 10)) || Number(td.slice(8, 10)))
        : Number(td.slice(8, 10));
      let newIso = addCalendarMonthsIso(baseIso, months, anchorDay);
      if (!newIso || newIso <= td) {
        baseIso = td;
        anchorDay = Number(td.slice(8, 10));
        newIso = addCalendarMonthsIso(baseIso, months, anchorDay);
      }
      const actualDays = Math.max(1, diffIsoDays(baseIso, newIso));
      return { baseIso, newIso, actualDays, anchorDay };
    }

    async function superQuickRenewStore(months, plan) {
      if (supRenewInFlight) return;
      const storeId = Number(document.getElementById('sup-edit-store-id')?.value || 0);
      if (!storeId) return;
      const s = storesList.find(x => Number(x.id) === Number(storeId));
      const usd = Math.max(0, parseNum(document.getElementById('sup-renew-usd')?.value));
      const syp = Math.max(0, parseNum(document.getElementById('sup-renew-syp')?.value));
      const notes = (document.getElementById('sup-renew-notes')?.value || '').trim();

      if (usd <= 0 && syp <= 0 && !notes) {
        toast('عند التمديد المجاني (المبلغ 0) يرجى كتابة السبب في خانة الملاحظة أولاً', 'error');
        document.getElementById('sup-renew-notes')?.focus();
        return;
      }

      const mCnt = Math.max(1, Math.round(Number(months || 1)));
      const prevExp = s?.expires_at ? String(s.expires_at).slice(0, 10) : '';
      const { baseIso, newIso, actualDays } = calcRenewPreviewCalendar(s, mCnt);
      const durLbl = formatSubDurationLabel(mCnt, actualDays);
      const amtParts = [];
      if (usd > 0) amtParts.push(`$${fmt(usd, 2)}`);
      if (syp > 0) amtParts.push(fmtSyp(syp, 0));
      const amtSummary = amtParts.length ? amtParts.join(' + ') : `تمديد مجاني (${notes})`;

      const confirmMsg =
        `المحل: ${s?.name || '#' + storeId} (${s?.code || ''})\n` +
        `المبلغ المقبوض: ${amtSummary}\n` +
        `المدة: ${durLbl} تقويمي (${fmt(actualDays, 0)} يوماً)\n` +
        `الانتهاء السابق: ${prevExp || 'مفتوح'}\n` +
        `الانتهاء الجديد: حتى نهاية ${newIso} (بدءاً من ${baseIso})`;

      const ok = await skyConfirm(confirmMsg, {
        title: 'تأكيد تجديد الاشتراك',
        okText: 'اعتماد التجديد',
        cancelText: 'تراجع',
        tone: amtParts.length ? 'info' : 'warn'
      });
      if (!ok) return;

      // تثبيت معرّف العملية لنفس المحاولة لإعادة استعماله عند ضياع الرد ومنع التمديد المزدوج
      const attemptKey = `${storeId}|m${mCnt}|${plan}|${usd}|${syp}|${notes}|${prevExp}`;
      if (pendingSupRenewKey !== attemptKey || !pendingSupRenewReqId) {
        pendingSupRenewKey = attemptKey;
        pendingSupRenewReqId = genUuid();
      }
      const reqId = pendingSupRenewReqId;

      const btnIds = ['btn-sup-renew-30', 'btn-sup-renew-90', 'btn-sup-renew-365'];
      supRenewInFlight = true;
      btnIds.forEach(id => { const b = document.getElementById(id); if (b) b.disabled = true; });

      let data = null, error = null;
      try {
        let res = await sb.rpc('rpc_super_renew_store_subscription', {
          p_store_id: storeId,
          p_days: actualDays,
          p_months: mCnt,
          p_amount_usd: usd,
          p_amount_syp: syp,
          p_plan: plan,
          p_notes: notes,
          p_client_request_id: reqId
        });
        if (res.error && /rpc_super_renew_store_subscription|p_months|p_client_request_id|function|schema cache/i.test(res.error.message || '')) {
          res = await sb.rpc('rpc_super_renew_store_subscription', {
            p_store_id: storeId,
            p_days: actualDays,
            p_amount_usd: usd,
            p_amount_syp: syp,
            p_plan: plan,
            p_notes: notes
          });
        }
        data = res.data;
        error = res.error;
      } catch (err) {
        error = { message: err?.message || 'تعذّر الاتصال بالسيرفر — أعد المحاولة بأمان دون تكرار' };
      } finally {
        supRenewInFlight = false;
        btnIds.forEach(id => { const b = document.getElementById(id); if (b) b.disabled = false; });
      }

      if (error) {
        toast(translateSystemErrorToArabic(error.message), 'error');
        return;
      }

      // نجاح مؤكّد: تصفير معرّف المحاولة للسماح بأي تجديد إضافي مقصود لاحقاً
      pendingSupRenewKey = '';
      pendingSupRenewReqId = '';
      const doneLbl = formatSubDurationLabel(data?.months_added ?? mCnt, data?.days_added ?? actualDays);
      const msg = data?.idempotent_replay
        ? `تم تأكيد التجديد مسبقاً (إيصال #${data.payment_id || ''}) حتى ${data.new_expires_at} — لم يُكرّر التمديد ✓`
        : `تم تجديد الاشتراك (${doneLbl}) حتى ${data.new_expires_at} ✓`;
      toast(msg, 'success');
      document.getElementById('sup-edit-store-expiry').value = String(data.new_expires_at || '').slice(0, 10);
      document.getElementById('sup-edit-store-active').value = 'true';
      document.getElementById('sup-renew-syp').value = '';
      document.getElementById('sup-renew-notes').value = '';
      await loadSuperAdmin();
    }

    async function superSaveStoreChanges() {
      const storeId = Number(document.getElementById('sup-edit-store-id')?.value || 0);
      if (!storeId) return;
      const expVal = document.getElementById('sup-edit-store-expiry').value || null;
      const curStoreObj = storesList.find(x => Number(x.id) === Number(storeId));
      const oldOwnerUn = (curStoreObj?.owner_username && curStoreObj.owner_username !== '—') ? String(curStoreObj.owner_username).trim().toLowerCase() : '';
      const editOwnerUnRaw = normalizeDigits(document.getElementById('sup-edit-owner-user').value).trim().toLowerCase();
      if (editOwnerUnRaw && editOwnerUnRaw !== oldOwnerUn && !isValidMobile10(editOwnerUnRaw)) {
        toast('رقم موبايل المالك الجديد يجب أن يكون 10 خانات بأرقام إنكليزية فقط (مثال: 0912345678)', 'error');
        return;
      }
      const newPass = document.getElementById('sup-edit-owner-pass').value.trim();
      if (newPass && newPass.length < 6) {
        toast('كلمة مرور المالك الجديدة يجب أن تكون 6 أحرف على الأقل', 'error');
        return;
      }
      const oldExpVal = curStoreObj?.expires_at ? String(curStoreObj.expires_at).slice(0, 10) : null;
      const editNotesVal = document.getElementById('sup-edit-store-notes').value.trim();
      if (expVal !== oldExpVal && !editNotesVal) {
        toast('عند تعديل أو إلغاء تاريخ الانتهاء يدوياً يرجى كتابة السبب في خانة الملاحظات', 'error');
        document.getElementById('sup-edit-store-notes')?.focus();
        return;
      }
      const btn = document.getElementById('btn-sup-save-store');
      btn.disabled = true;
      let error = null;
      try {
        const __res = await sb.rpc('rpc_super_update_store', {
          p_store_id: storeId,
          p_store_name: document.getElementById('sup-edit-store-name').value.trim() || null,
          p_phone: document.getElementById('sup-edit-store-phone').value.trim(),
          p_notes: document.getElementById('sup-edit-store-notes').value.trim(),
          p_is_active: document.getElementById('sup-edit-store-active').value === 'true',
          p_expires_at: expVal,
          p_clear_expiry: !expVal,
          p_owner_name: document.getElementById('sup-edit-owner-name').value.trim() || null,
          p_owner_username: document.getElementById('sup-edit-owner-user').value.trim() || null,
          p_owner_password: newPass || null,
          p_business_type: document.getElementById('sup-edit-store-biz').value,
          p_pricing_mode: document.getElementById('sup-edit-store-pmode').value,
          p_subscription_plan: document.getElementById('sup-edit-store-plan').value,
          p_grace_days: Math.max(0, Math.round(parseNum(document.getElementById('sup-edit-store-grace').value))),
          p_monthly_fee_usd: Math.max(0, parseNum(document.getElementById('sup-edit-store-fee').value))
        });
        error = __res.error;
      } catch (err) {
        error = { message: err?.message || 'تعذّر الاتصال بالسيرفر' };
      } finally {
        btn.disabled = false;
      }
      if (error) { toast(error.message, 'error'); return; }
      toast(newPass ? 'تم حفظ التعديلات وتحديث كلمة مرور المالك ✓' : 'تم حفظ تعديلات المحل ✓', 'success');
      closeSupManageStore();
      await loadSuperAdmin();
    }

    async function superCreateStore() {
      const storeName = document.getElementById('sup-store-name').value.trim();
      const ownerName = document.getElementById('sup-owner-name').value.trim();
      const ownerUser = normalizeDigits(document.getElementById('sup-owner-user').value).replace(/[^0-9]/g, '');
      if (!isValidMobile10(ownerUser)) {
        toast('رقم موبايل المالك يجب أن يتكون من 10 خانات بأرقام إنكليزية فقط (مثال: 0912345678)', 'error');
        return;
      }
      const ownerPass = document.getElementById('sup-owner-pass').value.trim();
      const phone = document.getElementById('sup-store-phone').value.trim();
      const exp = document.getElementById('sup-store-expiry').value || null;
      const notes = document.getElementById('sup-store-notes').value.trim();
      const biz = document.getElementById('sup-store-biz').value || 'grocery';
      const pmode = document.getElementById('sup-store-pmode').value || null;
      const plan = document.getElementById('sup-store-plan').value || 'monthly';
      const grace = Math.max(0, Math.round(parseNum(document.getElementById('sup-store-grace').value)));
      const fee = Math.max(0, parseNum(document.getElementById('sup-store-fee').value));
      const btn = document.getElementById('btn-sup-create-store');
      btn.disabled = true;
      let data = null, error = null;
      try {
        const __res = await sb.rpc('rpc_super_create_store', {
          p_store_name: storeName, p_owner_name: ownerName, p_owner_username: ownerUser,
          p_owner_password: ownerPass, p_phone: phone, p_expires_at: exp, p_notes: notes,
          p_business_type: biz, p_pricing_mode: pmode, p_subscription_plan: plan,
          p_grace_days: grace, p_monthly_fee_usd: fee
        });
        data = __res.data; error = __res.error;
      } catch (err) {
        error = { message: err?.message || 'تعذّر الاتصال بالسيرفر' };
      } finally {
        btn.disabled = false;
      }
      if (error) { toast(error.message, 'error'); return; }
      toast(`تم إنشاء المحل "${data.store_name}" مع افتراضيات (${BIZ_LABELS[biz] || biz}) ✓`, 'success');
      lastCreatedStorePhone = data.owner_username || ownerUser;
      lastCreatedStoreCreds = `المحل: ${data.store_name} (${data.store_code})
اسم المستخدم: ${data.owner_username}
كلمة المرور: ${ownerPass}`;
      const box = document.getElementById('sup-last-created-box');
      const txt = document.getElementById('sup-last-created-txt');
      if (box && txt) { txt.textContent = lastCreatedStoreCreds; box.classList.remove('hidden'); }
      ['sup-store-name','sup-owner-name','sup-owner-user','sup-owner-pass','sup-store-phone','sup-store-notes','sup-store-grace','sup-store-fee'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = '';
      });
      await loadSuperAdmin();
    }

    async function superToggleStore(storeId, nextActive) {
      const s = storesList.find(x => Number(x.id) === Number(storeId));
      if (!nextActive && s) {
        const ok = await skyConfirm(`هل أنت متأكد من إيقاف المحل «${s.name}» مؤقتاً؟`, { title: 'تأكيد الإيقاف', okText: 'إيقاف المحل', cancelText: 'تراجع', tone: 'danger' });
        if (!ok) return;
      }
      const { error } = await sb.rpc('rpc_super_update_store', { p_store_id: storeId, p_is_active: nextActive });
      if (error) { toast(error.message, 'error'); return; }
      toast(nextActive ? 'تم تفعيل المحل ✓' : 'تم إيقاف المحل', 'success');
      await loadSuperAdmin();
    }

    async function superToggleMaintenance() {
      if (!globalMaintEnabled) {
        const ok = await skyConfirm('سيتم تفعيل وضع الصيانة العام ومنع دخول المحلات مؤقتاً حتى إيقافه. هل تريد المتابعة؟', { title: 'تأكيد تفعيل الصيانة', okText: 'تفعيل الآن', cancelText: 'إلغاء', tone: 'warn' });
        if (!ok) return;
      }
      const { error } = await sb.rpc('rpc_super_set_global_status', { p_maintenance_mode: !globalMaintEnabled });
      if (error) { toast(error.message, 'error'); return; }
      toast(globalMaintEnabled ? 'تم إيقاف وضع الصيانة العام ✓' : 'تم تفعيل وضع الصيانة العام', 'success');
      await loadSuperAdmin();
    }

    function syncAppVersionUi() {
      const lbl = document.getElementById('sup-min-ver-lbl');
      if (lbl) lbl.textContent = `أدنى إصدار مسموح (v${APP_VERSION_NUM})`;
      const btn = document.getElementById('btn-sup-set-cur-ver');
      if (btn) btn.textContent = `⬆️ v${APP_VERSION_NUM}`;
    }

    async function superSetCurrentAppVersion() {
      const btn = document.getElementById('btn-sup-set-cur-ver');
      if (btn) btn.disabled = true;
      try {
        setFormattedNumInput('sup-min-ver', APP_VERSION_NUM);
        await superSaveGlobalConfig();
      } finally {
        if (btn) btn.disabled = false;
      }
    }

    async function superSaveGlobalConfig() {
      const msg = document.getElementById('sup-maint-msg').value.trim();
      const ver = Math.max(1, Math.round(parseNum(document.getElementById('sup-min-ver').value) || 1));
      const phone = (document.getElementById('sup-support-phone')?.value || '').trim();
      if (ver > APP_VERSION_NUM) {
        const ok = await skyConfirm(
          `أدنى إصدار أدخلته (v${ver}) أحدث من الإصدار المفتوح لديك الآن (v${APP_VERSION_NUM}). تأكد من أنك رفعت v${ver} فعلياً على GitHub قبل الحفظ!`,
          { title: 'تحذير: إصدار أعلى من الحالي', okText: 'تأكيد الحفظ', cancelText: 'تراجع', tone: 'warn' }
        );
        if (!ok) return;
      }
      const { error } = await sb.rpc('rpc_super_set_global_status', { p_maintenance_message: msg, p_min_app_version: ver, p_support_phone: phone });
      if (error) { toast(error.message, 'error'); return; }
      globalSupportPhone = phone;
      try { localStorage.setItem('sky_pos_support_phone', phone); } catch {}
      toast('تم حفظ الإعدادات العامة ✓', 'success');
      await loadSuperAdmin();
    }

    // ---------------- STORE WORKSPACE FUNCTIONS ----------------
    const UI_DUO_ICONS = {
      invoices: '<svg class="svg-ico" viewBox="0 0 48 48" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 7H37V41L32.5 38L28 41L24 38L20 41L15.5 38L11 41V7Z" fill="var(--ico-main)" fill-opacity="0.18" stroke="var(--ico-dark)" stroke-width="2.8"/><path d="M17 16H31M17 23H31M17 30H24" stroke="var(--ico-main)" stroke-width="2.8"/><circle cx="30" cy="30" r="2.2" fill="var(--ico-accent)"/></svg>',
      cashbox: '<svg class="svg-ico" viewBox="0 0 48 48" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="12" width="36" height="26" rx="5" fill="var(--ico-main)" fill-opacity="0.18" stroke="var(--ico-dark)" stroke-width="2.8"/><path d="M10 12V9.5C10 7.6 11.6 6 13.5 6H31.5C33.4 6 35 7.6 35 9.5V12" stroke="var(--ico-accent)" stroke-width="2.6"/><path d="M31 21H42V29H31C28.8 29 27 27.2 27 25C27 22.8 28.8 21 31 21Z" fill="var(--ico-accent)" fill-opacity="0.24" stroke="var(--ico-main)" stroke-width="2.6"/><circle cx="31.5" cy="25" r="1.7" fill="var(--ico-dark)"/></svg>',
      items: '<svg class="svg-ico" viewBox="0 0 48 48" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M24 6L40 14.5V33.5L24 42L8 33.5V14.5L24 6Z" fill="var(--ico-main)" fill-opacity="0.17" stroke="var(--ico-dark)" stroke-width="2.8"/><path d="M24 23.5L40 14.5M24 23.5L8 14.5M24 23.5V42" stroke="var(--ico-dark)" stroke-width="2.6"/><path d="M16 10.2L32 18.8" stroke="var(--ico-accent)" stroke-width="2.8"/></svg>',
      parties: '<svg class="svg-ico" viewBox="0 0 48 48" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="19" cy="17" r="6.5" fill="var(--ico-main)" fill-opacity="0.2" stroke="var(--ico-dark)" stroke-width="2.8"/><path d="M7.5 39C7.5 32.5 12.6 28 19 28C25.4 28 30.5 32.5 30.5 39" fill="var(--ico-main)" fill-opacity="0.15" stroke="var(--ico-dark)" stroke-width="2.8"/><circle cx="33" cy="19" r="4.8" fill="var(--ico-accent)" fill-opacity="0.22" stroke="var(--ico-main)" stroke-width="2.6"/><path d="M32.5 29C37.2 29.4 40.8 33 41 38.5" stroke="var(--ico-main)" stroke-width="2.6"/></svg>',
      audit: '<svg class="svg-ico" viewBox="0 0 48 48" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M24 6L38 11.5V22.5C38 31.8 31.8 38.6 24 42C16.2 38.6 10 31.8 10 22.5V11.5L24 6Z" fill="var(--ico-main)" fill-opacity="0.18" stroke="var(--ico-dark)" stroke-width="2.8"/><path d="M17.5 24L22 28.5L31 19.5" stroke="var(--ico-accent)" stroke-width="3"/></svg>',
      cockpit: '<svg class="svg-ico" viewBox="0 0 48 48" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="7" y="25" width="8" height="15" rx="2.5" fill="var(--ico-main)" fill-opacity="0.22" stroke="var(--ico-main)" stroke-width="2.6"/><rect x="20" y="18" width="8" height="22" rx="2.5" fill="var(--ico-accent)" fill-opacity="0.22" stroke="var(--ico-dark)" stroke-width="2.6"/><rect x="33" y="10" width="8" height="30" rx="2.5" fill="var(--ico-main)" fill-opacity="0.22" stroke="var(--ico-dark)" stroke-width="2.8"/><path d="M8 16L19 10L28 13L39 6" stroke="var(--ico-main)" stroke-width="2.6"/></svg>',
      inv_new_sale: '<svg class="svg-ico" viewBox="0 0 48 48" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 7H34V39L29.5 36.5L25 39L20.5 36.5L16 39L10 36.5V7Z" fill="var(--ico-main)" fill-opacity="0.17" stroke="var(--ico-dark)" stroke-width="2.8"/><path d="M16 15H28M16 22H23" stroke="var(--ico-main)" stroke-width="2.6"/><circle cx="34" cy="32" r="8" fill="var(--ico-accent)" fill-opacity="0.24" stroke="var(--ico-main)" stroke-width="2.6"/><path d="M34 28.5V35.5M30.5 32H37.5" stroke="var(--ico-dark)" stroke-width="2.6"/></svg>',
      inv_new_purch: '<svg class="svg-ico" viewBox="0 0 48 48" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="8" width="26" height="32" rx="4" fill="var(--ico-main)" fill-opacity="0.17" stroke="var(--ico-dark)" stroke-width="2.8"/><path d="M15 16H29M15 23H23" stroke="var(--ico-main)" stroke-width="2.6"/><circle cx="34" cy="33" r="8" fill="var(--ico-accent)" fill-opacity="0.24" stroke="var(--ico-accent)" stroke-width="2.6"/><path d="M34 29V36.5M30.8 33.5L34 36.8L37.2 33.5" stroke="var(--ico-dark)" stroke-width="2.6"/></svg>'
    };
    const UI_OUTLINE_ICONS = {
      moon: '<svg class="act-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>',
      sun: '<svg class="act-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>',
      edit: '<svg class="act-ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',
      trash: '<svg class="act-ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>',
      x: '<svg class="act-ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6L6 18M6 6l12 12"/></svg>',
      eye: '<svg class="act-ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',
      pdf: '<svg class="act-ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h5"/></svg>',
      users_nav: '<svg class="bnav-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
      manage_nav: '<svg class="bnav-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09c-.66 0-1.25.4-1.51 1Z"/></svg>'
    };

    function buildStoreHomeGrid(isOwner) {
      const g = document.getElementById('store-home-grid');
      const ownerTiles = [
        ['invoices', UI_DUO_ICONS.invoices, 'sb-sky', 'الفواتير', 'المبيعات • المشتريات • مسحوبات شخصية'],
        ['cashbox', UI_DUO_ICONS.cashbox, 'sb-emerald', 'الصندوق', 'قبض • دفع • تصريف عملة • كشف'],
        ['items', UI_DUO_ICONS.items, 'sb-teal', 'المخزن والمواد', 'الموجودات • حركة مادة • البطاقات • التسعير'],
        ['parties', UI_DUO_ICONS.parties, 'sb-indigo', 'الزبائن والموردون', 'إضافة حساب • دليل • كشف حساب'],
        ['audit', UI_DUO_ICONS.audit, 'sb-violet', 'الرقابة والتسويات', 'الأرصدة الافتتاحية • الجرد • التدقيق'],
        ['cockpit', UI_DUO_ICONS.cockpit, 'sb-amber', 'التقارير', 'مالية • مخزنية • المبيعات والراكد']
      ];
      const empTiles = [
        ['invoices', UI_DUO_ICONS.invoices, 'sb-sky', 'المبيعات', 'فاتورة بيع جديدة • سجل المبيعات'],
        ['cashbox', UI_DUO_ICONS.cashbox, 'sb-emerald', 'الصندوق', 'قبض • دفع • تصريف • كشف'],
        ['items', UI_DUO_ICONS.items, 'sb-teal', 'المخزن', 'موجودات المخزن • بطاقات المواد'],
        ['parties', UI_DUO_ICONS.parties, 'sb-indigo', 'الزبائن', 'إضافة زبون • كشف حساب']
      ];
      const list = isOwner ? ownerTiles : empTiles;
      g.innerHTML = list.map(([sec, ico, toneCls, title, sub]) => `
        <button type="button" class="tile-btn" onclick="openStoreSection('${sec}', '${title}')">
          <div class="tile-icon ${toneCls}">${ico}</div>
          <div class="tile-title">${title}</div>
          <div class="tile-sub">${sub}</div>
          ${sec === 'cockpit' ? '<span class="tile-alert-badge num hidden" id="home-items-low-badge">0</span>' : ''}
        </button>
      `).join('');
    }

    function buildInvoiceTypeOptions(isOwner, mode = activeInvoiceMode) {
      const sel = document.getElementById('inv-type');
      if (!sel) return;
      const effMode = (isOwner && mode === 'purchases') ? 'purchases' : 'sales';
      if (effMode === 'purchases') {
        sel.innerHTML = '<option value="purchase">فاتورة شراء</option><option value="purchase_return">مرتجع شراء</option>';
        sel.value = 'purchase';
      } else {
        sel.innerHTML = '<option value="sale">فاتورة بيع</option><option value="sale_return">مرتجع بيع</option>';
        sel.value = 'sale';
      }
      onInvTypeSwitch();
    }

    function getPartyBalanceVal(p) {
      if (!p) return 0;
      const v = p.balance ?? p.current_balance ?? (p.currency === 'USD' ? p.balance_usd : p.balance_syp) ?? 0;
      return Number(v || 0);
    }

    function fmtCurrVal(val, curr) {
      return curr === 'USD' ? `$${fmt(val, 2)}` : fmtSyp(val, 0);
    }

    const INV_TYPE_LABELS = {
      sale: 'فاتورة بيع',
      sale_return: 'مرتجع بيع',
      purchase: 'فاتورة شراء',
      purchase_return: 'مرتجع شراء',
      owner_draw: 'مسحوبات شخصية'
    };

    function setInvHeaderExpanded(expanded) {
      invHeaderExpanded = Boolean(expanded);
      document.getElementById('inv-hdr-body')?.classList.toggle('hidden', !invHeaderExpanded);
      const btn = document.getElementById('btn-toggle-inv-hdr');
      if (btn) btn.textContent = invHeaderExpanded ? 'طيّ ▲' : 'تعديل ▾';
    }

    async function quickAddPartyFromInvoice() {
      const t = document.getElementById('inv-type')?.value || 'sale';
      const isSaleSide = (t === 'sale' || t === 'sale_return');
      const pType = isSaleSide ? 'customer' : 'supplier';
      const kindLbl = isSaleSide ? 'زبون' : 'مورد';
      if (pType === 'supplier' && me?.role !== 'owner') {
        toast('إضافة الموردين متاحة لصاحب المحل فقط', 'error');
        return;
      }
      const rawName = await skyPrompt(`أدخل اسم ال${kindLbl} الجديد:`, '', {
        title: `➕ إضافة ${kindLbl} سريع`,
        placeholder: `اسم ال${kindLbl}...`,
        okText: 'حفظ واختيار',
        tone: 'info'
      });
      if (rawName === null) return;
      const name = rawName.trim();
      if (!name) { toast('يرجى إدخال الاسم', 'error'); return; }
      const curr = document.getElementById('inv-curr')?.value === 'USD' ? 'USD' : 'SYP';
      const { data, error } = await sb.from('parties').insert({
        store_id: me.store_id,
        party_type: pType,
        name,
        phone: '',
        currency: curr,
        created_by: me.id
      }).select('*').single();
      if (error || !data) { toast(error?.message || 'تعذّر إضافة الحساب', 'error'); return; }
      partiesList.push({ ...data, balance: 0, balance_usd: 0, last_invoice_date: null });
      partiesList.sort((a, b) => compareArabicNames(a.name, b.name));
      if (typeof broadcastStoreSync === 'function') broadcastStoreSync(['parties']);
      onInvTypeSwitch();
      const sel = document.getElementById('inv-party-sel');
      if (sel) { sel.value = String(data.id); onInvPartyChosen(false); }
      toast(`تم فتح حساب ال${kindLbl} «${name}» واختياره ✓`, 'success');
    }

    function toggleInvHeaderCard() {
      setInvHeaderExpanded(!invHeaderExpanded);
    }

    function canUseOwnerDrawMode() {
      const t = document.getElementById('inv-type')?.value || 'sale';
      return me?.role === 'owner' && activeInvoiceMode === 'sales' && t === 'sale';
    }

    function setInvPayMode(mode, skipSave = false) {
      const allowed = canUseOwnerDrawMode();
      invPayMode = (mode === 'owner_draw' && allowed) ? 'owner_draw' : 'normal';
      const isDraw = (invPayMode === 'owner_draw');

      const pmBar = document.getElementById('inv-paymode-bar');
      pmBar?.classList.toggle('hidden', !allowed);
      const btnNorm = document.getElementById('btn-pm-normal');
      const btnDraw = document.getElementById('btn-pm-draw');
      btnNorm?.classList.toggle('active', !isDraw);
      if (btnDraw) {
        btnDraw.classList.toggle('active', isDraw);
        btnDraw.classList.toggle('draw-active', isDraw);
      }

      document.getElementById('inv-draw-info-box')?.classList.toggle('hidden', !isDraw);
      document.getElementById('inv-normal-fin-wrap')?.classList.toggle('hidden', isDraw);
      if (isDraw) {
        document.getElementById('inv-party-bal-hint')?.classList.add('hidden');
      } else {
        onInvPartyChosen(false);
      }

      updateInvHeaderSummary();
      recalcInv();
      if (!skipSave) {
        pendingInvReqId = null;
        saveInvoiceDraft();
      }
    }

    function getSelectedOwnerInvoiceDate() {
      if (me?.role !== 'owner') return null;
      const v = String(document.getElementById('inv-date')?.value || '').trim().slice(0, 10);
      return /^\d{4}-\d{2}-\d{2}$/.test(v) ? v : null;
    }

    function onInvDateChange() {
      const td = serverTodayStr || todayIso();
      const el = document.getElementById('inv-date');
      if (el && el.value && el.value > td) {
        toast(`لا يمكن اختيار تاريخ مستقبلي بعد اليوم (${td})`, 'error');
        el.value = td;
      }
      pendingInvReqId = null;
      updateInvHeaderSummary();
      saveInvoiceDraft();
    }

    function resetInvDateToToday() {
      const el = document.getElementById('inv-date');
      if (el) el.value = serverTodayStr || todayIso();
      pendingInvReqId = null;
      updateInvHeaderSummary();
      saveInvoiceDraft();
    }

    function updateInvHeaderSummary() {
      const t = document.getElementById('inv-type')?.value || 'sale';
      const isDraw = (invPayMode === 'owner_draw' && canUseOwnerDrawMode());
      const pid = Number(document.getElementById('inv-party-sel')?.value || 0);
      const p = partiesList.find(x => x.id === pid);
      const curr = document.getElementById('inv-curr')?.value || 'SYP';
      const tier = document.getElementById('inv-tier')?.value || 'retail';

      const card = document.getElementById('inv-hdr-card');
      const typeChip = document.getElementById('inv-hdr-chip-type');
      const partyChip = document.getElementById('inv-hdr-chip-party');
      const currChip = document.getElementById('inv-hdr-chip-curr');
      const tierChip = document.getElementById('inv-hdr-chip-tier');

      const isReturn = (t === 'sale_return' || t === 'purchase_return');
      const isPurchase = (t === 'purchase' || t === 'purchase_return');
      if (card) {
        card.classList.remove('type-sale', 'type-return', 'type-purchase', 'type-draw');
        card.classList.add(isDraw ? 'type-draw' : (isReturn ? 'type-return' : (isPurchase ? 'type-purchase' : 'type-sale')));
      }
      if (typeChip) {
        typeChip.classList.remove('chip-sale', 'chip-return', 'chip-purchase', 'chip-draw');
        typeChip.classList.add(isDraw ? 'chip-draw' : (isReturn ? 'chip-return' : (isPurchase ? 'chip-purchase' : 'chip-sale')));
        typeChip.textContent = isDraw ? '👤 مسحوبات شخصية' : `🧾 ${INV_TYPE_LABELS[t] || 'فاتورة'}`;
      }
      if (partyChip) {
        partyChip.textContent = isDraw ? '🏠 للمالك (بالتكلفة)' : (p ? `👤 ${p.name}` : '👤 زبون نقدي');
      }
      const balChip = document.getElementById('inv-hdr-chip-bal');
      if (balChip) {
        if (!isDraw && p) {
          const bal = getPartyBalanceVal(p);
          if (Math.abs(bal) > 0.005) {
            const sideShort = p.party_type === 'customer' ? (bal > 0 ? 'عليه' : 'له') : (bal > 0 ? 'له' : 'سلفة');
            balChip.textContent = `رصيده: ${fmtCurrVal(Math.abs(bal), p.currency)} (${sideShort})`;
            balChip.classList.remove('hidden');
          } else {
            balChip.textContent = 'رصيده: 0';
            balChip.classList.remove('hidden');
          }
        } else {
          balChip.textContent = '';
          balChip.classList.add('hidden');
        }
      }
      const dateChip = document.getElementById('inv-hdr-chip-date');
      const todayBtn = document.getElementById('btn-inv-date-today');
      const td = serverTodayStr || todayIso();
      const invDt = (me?.role === 'owner') ? String(document.getElementById('inv-date')?.value || '').slice(0, 10) : '';
      const isCustomDt = Boolean(invDt && invDt !== td);
      if (dateChip) {
        if (isCustomDt) {
          dateChip.textContent = `📅 ${invDt}`;
          dateChip.classList.remove('hidden');
        } else {
          dateChip.classList.add('hidden');
        }
      }
      if (todayBtn) todayBtn.classList.toggle('hidden', !isCustomDt);
      if (currChip) {
        currChip.textContent = curr === 'USD' ? '💲 دولار' : '💵 ل.س';
      }
      if (tierChip) {
        tierChip.textContent = tier === 'wholesale' ? '📦 جملة' : '🛒 مفرق';
        tierChip.classList.toggle('hidden', isPurchase || isDraw);
      }
    }

    function populateOriginalReturnInvoiceSelect() {
      const sel = document.getElementById('inv-orig-inv-sel');
      if (!sel) return;
      const t = document.getElementById('inv-type')?.value || 'sale';
      const targetType = t === 'sale_return' ? 'sale' : (t === 'purchase_return' ? 'purchase' : '');
      const prev = sel.value;
      if (!targetType) {
        sel.innerHTML = '<option value="">-- مرتجع عام --</option>';
        return;
      }
      const list = invoicesList.filter(inv => inv.status === 'posted' && inv.invoice_type === targetType).slice(0, 80);
      sel.innerHTML = '<option value="">-- مرتجع عام --</option>' + list.map(inv => {
        const pName = partiesList.find(p => p.id === inv.party_id)?.name || 'نقدي';
        const amtTxt = inv.currency === 'SYP' ? fmtSyp(inv.net_total, 0) : '$' + fmt(inv.net_total, 2);
        return `<option value="${inv.id}">${escapeHtml(inv.doc_no)} — ${escapeHtml(pName)} (${amtTxt} • ${escapeHtml(inv.invoice_date)})</option>`;
      }).join('');
      if (prev && list.some(x => String(x.id) === String(prev))) sel.value = prev;
    }

    function onInvTypeSwitch() {
      const t = document.getElementById('inv-type').value;
      document.getElementById('inv-ret-reason-wrap').classList.toggle('hidden', t !== 'sale_return' && t !== 'purchase_return');
      populateOriginalReturnInvoiceSelect();
      const isSaleSide = (t === 'sale' || t === 'sale_return');
      const lbl = document.getElementById('inv-party-lbl');
      if (lbl) lbl.textContent = isSaleSide ? 'الزبون (اختياري للنقدي)' : 'المورد (اختياري للنقدي)';
      const pSel = document.getElementById('inv-party-sel');
      const prevVal = pSel.value;
      const filteredP = partiesList.filter(p => p.party_type === (isSaleSide ? 'customer' : 'supplier'));
      pSel.innerHTML = '<option value="">-- نقدي / بدون حساب --</option>' + filteredP.map(p => `<option value="${p.id}">${escapeHtml(p.name)} (${escapeHtml(p.currency)})</option>`).join('');
      if (filteredP.some(p => String(p.id) === String(prevVal))) pSel.value = prevVal;
      if (t !== 'purchase' && t !== 'purchase_return' && invDiscountMode !== 'amount') {
        invDiscountMode = 'amount';
        const dEl = document.getElementById('inv-discount');
        if (dEl) { dEl.value = ''; dEl.classList.remove('disc-pct-mode'); }
      }
      if (t !== 'purchase') {
        ['inv-pexp-syp', 'inv-pexp-usd'].forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
        toggleInvPurchExpPanel(false);
      }
      invChangeEditedSide = null;
      setInvPayMode(canUseOwnerDrawMode() ? invPayMode : 'normal', true);
      renderItemPicker('inv');
      onInvPartyChosen(false);
      onInvItemChosen();
      updateInvHeaderSummary();
    }

    function onInvPartyChosen(syncCurrency = true) {
      const pid = Number(document.getElementById('inv-party-sel')?.value || 0);
      const hint = document.getElementById('inv-party-bal-hint');
      const p = partiesList.find(x => x.id === pid);
      if (!p) {
        hint?.classList.add('hidden');
        updateInvHeaderSummary();
        return;
      }
      if (syncCurrency && (p.currency === 'SYP' || p.currency === 'USD')) {
        const cSel = document.getElementById('inv-curr');
        if (cSel && cSel.value !== p.currency) {
          cSel.value = p.currency;
          onInvCurrencySwitch();
        }
      }
      if (hint) {
        const bal = getPartyBalanceVal(p);
        const sideTxt = p.party_type === 'customer'
          ? (bal >= 0 ? 'لنا عنده' : 'له عندنا')
          : (bal >= 0 ? 'علينا له' : 'لنا عنده');
        hint.textContent = `الرصيد المسجّل: ${fmtCurrVal(Math.abs(bal), p.currency)} (${sideTxt})`;
        hint.classList.remove('hidden');
      }
      updateInvHeaderSummary();
    }

    function onInvCurrencySwitch() {
      const nextCurr = document.getElementById('inv-curr')?.value || 'SYP';
      const rate = Math.max(1, Number(storeCfg.exchange_rate || 15000));
      if (lastInvCurrency && lastInvCurrency !== nextCurr && invCart.length > 0) {
        invCart = invCart.map(line => {
          if (line.sold_in_sub_unit) {
            const newDispPr = nextCurr === 'USD'
              ? roundClean(Number(line.display_unit_price || 0) / rate, 3)
              : roundSypByStep(Number(line.display_unit_price || 0) * rate);
            const newTot = roundClean(Number(line.display_qty || 0) * newDispPr, nextCurr === 'SYP' ? 0 : 3);
            const newBasePr = Number(line.qty || 0) > 0 ? roundClean(newTot / Number(line.qty), 4) : 0;
            return {
              ...line,
              display_unit_price: newDispPr,
              unit_price: newBasePr,
              line_total: newTot
            };
          }
          const newPrice = nextCurr === 'USD'
            ? roundClean(line.unit_price / rate, 3)
            : roundSypByStep(line.unit_price * rate);
          return {
            ...line,
            unit_price: newPrice,
            display_unit_price: newPrice,
            line_total: roundClean(line.qty * newPrice, nextCurr === 'SYP' ? 0 : 3)
          };
        });
        const discEl = document.getElementById('inv-discount');
        const oldDisc = parseNum(discEl?.value);
        if (oldDisc > 0) {
          const newDisc = nextCurr === 'USD' ? roundClean(oldDisc / rate, 3) : Math.round(oldDisc * rate);
          setFormattedNumInput(discEl, newDisc);
        }
        renderInvCart();
      }
      lastInvCurrency = nextCurr;
      invChangeEditedSide = null;
      renderItemPicker('inv');
      onInvItemChosen();
      updateInvHeaderSummary();
      saveInvoiceDraft();
    }

    function onInvTierSwitch() {
      renderItemPicker('inv');
      onInvItemChosen();
      updateInvHeaderSummary();
      saveInvoiceDraft();
    }

    function itemAllowsDecimals(it) {
      if (!it) return true;
      if (it.allow_decimals === false || it.allow_fractions === false) return false;
      return true;
    }

    function getCategoryNameById(catId) {
      if (!catId) return '—';
      const c = categoriesList.find(x => String(x.id) === String(catId));
      return c ? c.name : '—';
    }

    function getUnitNameById(unitId) {
      if (!unitId) return '';
      const u = unitsList.find(x => String(x.id) === String(unitId));
      return u ? u.name : '';
    }

    function roundSypByTier(amt, tier = 'retail') {
      const val = Number(amt || 0);
      if (!Number.isFinite(val)) return 0;
      const step = tier === 'wholesale'
        ? Math.max(1, Number(storeCfg.wholesale_rounding_step || storeCfg.rounding_step || 100))
        : Math.max(1, Number(storeCfg.rounding_step || 100));
      const mode = storeCfg.rounding_mode || 'nearest';
      const applyFn = mode === 'up' ? Math.ceil : (mode === 'down' ? Math.floor : Math.round);
      if (step <= 1) return applyFn(val);
      return applyFn(val / step) * step;
    }

    function roundSypByStep(amt) {
      return roundSypByTier(amt, 'retail');
    }

    function getEffectiveItemPricingCurrency(it) {
      if (!it) return 'SYP';
      return (it.pricing_currency === 'USD') ? 'USD' : 'SYP';
    }

    function getPricingRate() {
      const pr = Number(storeCfg?.pricing_exchange_rate || 0);
      if (Number.isFinite(pr) && pr > 0) return pr;
      return Math.max(1, Number(storeCfg?.exchange_rate || 15000));
    }

    function hasSeparatePricingRate() {
      const pr = Number(storeCfg?.pricing_exchange_rate || 0);
      const off = Math.max(1, Number(storeCfg?.exchange_rate || 15000));
      return Number.isFinite(pr) && pr > 0 && Math.abs(pr - off) > 0.001;
    }

    function clearPricingRateInput() {
      const inp = document.getElementById('st-pricing-rate-inp');
      if (inp) inp.value = '';
    }

    function renderHeaderRateCard() {
      const valEl = document.getElementById('hdr-val-3');
      if (valEl) valEl.textContent = fmt(storeCfg.exchange_rate, 0);
      const pill = document.getElementById('hdr-pricing-rate-pill');
      const card = document.getElementById('hdr-rate-card');
      if (pill) {
        if (hasSeparatePricingRate()) {
          pill.textContent = `تسعير ${fmt(getPricingRate(), 0)}`;
          pill.classList.remove('hidden');
          if (card) card.title = `المحاسبي: ${fmt(storeCfg.exchange_rate, 0)} ل.س • التسعير: ${fmt(getPricingRate(), 0)} ل.س`;
        } else {
          pill.textContent = '';
          pill.classList.add('hidden');
          if (card) card.title = 'فتح إعدادات سعر الصرف';
        }
      }
    }

    function getItemEffectivePrices(it, customRate = null) {
      const rate = Math.max(1, Number(customRate || getPricingRate()));
      if (!it) {
        return {
          pricingCurr: 'SYP', isWholesaleUsd: false, isSypLocked: true,
          retailSyp: 0, wholesaleSyp: 0, retailUsd: 0, wholesaleUsd: 0
        };
      }
      // Split Pricing: المفرق ثابت دائماً بالليرة السورية (مع توافق خلفي للبطاقات القديمة)
      let retailSyp = Math.max(0, Number(it.sale_price_syp || 0));
      if (retailSyp <= 0 && Number(it.sale_price_usd || 0) > 0) {
        retailSyp = roundSypByTier(Number(it.sale_price_usd) * rate, 'retail');
      }
      const retailUsd = retailSyp > 0 ? roundClean(retailSyp / rate, 3) : 0;

      // الجملة: إما مرتبطة بالدولار ($ مصدر الحقيقة) أو ثابتة بالليرة السورية
      const isWholesaleUsd = (it.pricing_currency === 'USD');
      let wholesaleUsd = 0;
      let wholesaleSyp = 0;
      if (isWholesaleUsd) {
        wholesaleUsd = Math.max(0, Number(it.wholesale_price_usd || 0));
        if (wholesaleUsd > 0) {
          wholesaleSyp = roundSypByTier(wholesaleUsd * rate, 'wholesale');
        } else if (Number(it.wholesale_price_syp || 0) > 0) {
          wholesaleSyp = Math.max(0, Number(it.wholesale_price_syp || 0));
          wholesaleUsd = roundClean(wholesaleSyp / rate, 3);
        }
      } else {
        wholesaleSyp = Math.max(0, Number(it.wholesale_price_syp || 0));
        wholesaleUsd = wholesaleSyp > 0 ? roundClean(wholesaleSyp / rate, 3) : 0;
      }

      return {
        pricingCurr: isWholesaleUsd ? 'USD' : 'SYP',
        isWholesaleUsd,
        isSypLocked: !isWholesaleUsd,
        retailSyp,
        wholesaleSyp,
        retailUsd,
        wholesaleUsd
      };
    }

    function getItemUnitPriceForInvoice(it, tier = 'retail', invCurr = 'SYP', customRate = null) {
      const ep = getItemEffectivePrices(it, customRate);
      const useWh = (tier === 'wholesale');
      if (useWh) {
        if (ep.isWholesaleUsd && ep.wholesaleUsd > 0) {
          return invCurr === 'USD' ? ep.wholesaleUsd : ep.wholesaleSyp;
        }
        if (ep.wholesaleSyp > 0) {
          return invCurr === 'USD' ? ep.wholesaleUsd : ep.wholesaleSyp;
        }
      }
      return invCurr === 'USD' ? ep.retailUsd : ep.retailSyp;
    }

    function getItemSubUnitMeta(it) {
      const factor = Number(it?.pieces_per_unit || 0);
      if (!it || !(factor > 1)) {
        return { enabled: false, name: '', factor: 0, customRetailSyp: 0 };
      }
      return {
        enabled: true,
        name: String(it.sub_unit_name || 'قطعة').trim() || 'قطعة',
        factor,
        customRetailSyp: Math.max(0, Number(it.sub_unit_retail_syp || 0))
      };
    }

    function getItemSubUnitPriceForInvoice(it, tier = 'retail', invCurr = 'SYP', customRate = null) {
      const sm = getItemSubUnitMeta(it);
      if (!sm.enabled) return getItemUnitPriceForInvoice(it, tier, invCurr, customRate);
      const rate = Math.max(1, Number(customRate || getPricingRate()));
      if (tier === 'retail' && sm.customRetailSyp > 0) {
        return invCurr === 'USD' ? roundClean(sm.customRetailSyp / rate, 3) : Math.round(sm.customRetailSyp);
      }
      const basePrice = getItemUnitPriceForInvoice(it, tier, invCurr, rate);
      if (basePrice <= 0) return 0;
      const rawPerPiece = basePrice / sm.factor;
      return invCurr === 'USD' ? roundClean(rawPerPiece, 3) : roundSypByTier(rawPerPiece, tier);
    }

    function refreshInvUnitModeBarUI(it) {
      const bar = document.getElementById('inv-unit-mode-bar');
      const lbl = document.getElementById('inv-unit-bar-lbl');
      const btnSub = document.getElementById('btn-inv-um-sub');
      const btnBase = document.getElementById('btn-inv-um-base');
      const hint = document.getElementById('inv-unit-mode-hint');
      const qtyLbl = document.getElementById('inv-qty-lbl');
      const prLbl = document.getElementById('inv-price-lbl');
      const sm = getItemSubUnitMeta(it);
      const baseName = it ? (getUnitNameById(it.unit_id) || 'الوحدة') : 'الوحدة';

      if (!it || !sm.enabled) {
        invLineUnitMode = 'base';
        bar?.classList.add('hidden');
        if (qtyLbl) qtyLbl.textContent = 'الكمية';
        if (prLbl) prLbl.textContent = 'سعر الوحدة';
        return;
      }

      bar?.classList.remove('hidden');
      if (lbl) lbl.textContent = `🧩 وحدة السطر (${fmt(sm.factor, 0)} ${sm.name} / ${baseName}):`;
      if (btnSub) {
        btnSub.textContent = `🧩 ${sm.name}`;
        btnSub.classList.toggle('active', invLineUnitMode === 'sub');
      }
      if (btnBase) {
        btnBase.textContent = `⚖️ ${baseName}`;
        btnBase.classList.toggle('active', invLineUnitMode === 'base');
      }
      if (qtyLbl) qtyLbl.textContent = invLineUnitMode === 'sub' ? `الكمية (${sm.name})` : `الكمية (${baseName})`;
      if (prLbl) prLbl.textContent = invLineUnitMode === 'sub' ? `سعر الـ ${sm.name}` : `سعر الـ ${baseName}`;

      if (hint) {
        const curQty = Math.max(0, parseNum(document.getElementById('inv-qty')?.value));
        const stkBase = Number(it.stock_qty || 0);
        const stkPieces = Math.floor(Math.max(0, stkBase) * sm.factor);
        if (invLineUnitMode === 'sub') {
          const deductBase = curQty > 0 ? roundClean(curQty / sm.factor, 4) : 0;
          hint.textContent = deductBase > 0
            ? `يُخصم من المخزن: ${fmt(deductBase, 3)} ${baseName} • المتوفر: ${fmt(stkBase, 2)} ${baseName} (≈ ${fmt(stkPieces, 0)} ${sm.name})`
            : `البيع بالـ ${sm.name} والخصم التلقائي بالـ ${baseName} • المتوفر: ${fmt(stkBase, 2)} ${baseName} (≈ ${fmt(stkPieces, 0)} ${sm.name})`;
        } else {
          hint.textContent = `البيع والخصم بالـ ${baseName} مباشرةً • المتوفر: ${fmt(stkBase, 2)} ${baseName} (≈ ${fmt(stkPieces, 0)} ${sm.name})`;
        }
      }
    }

    function setInvLineUnitMode(mode) {
      const id = Number(document.getElementById('inv-item-sel')?.value || 0);
      const it = itemsList.find(x => x.id === id);
      const sm = getItemSubUnitMeta(it);
      if (!it || !sm.enabled) {
        invLineUnitMode = 'base';
        refreshInvUnitModeBarUI(it);
        return;
      }
      invLineUnitMode = (mode === 'sub') ? 'sub' : 'base';
      applyInvLinePriceForCurrentMode(it, true);
    }

    function syncInvEntryFieldLocks(it) {
      const qtyInp = document.getElementById('inv-qty');
      const totInp = document.getElementById('inv-total');
      const totLbl = document.getElementById('inv-total-lbl');
      const sm = getItemSubUnitMeta(it);
      const isSub = Boolean(it && sm.enabled && invLineUnitMode === 'sub');
      const allowDec = !it ? true : (isSub ? false : itemAllowsDecimals(it));

      if (qtyInp) {
        qtyInp.setAttribute('inputmode', allowDec ? 'decimal' : 'numeric');
        if (!allowDec && qtyInp.value) {
          const curQ = parseNum(qtyInp.value);
          if (curQ <= 0) {
            qtyInp.value = '';
          } else if (!Number.isInteger(curQ)) {
            setFormattedNumInput(qtyInp, Math.max(1, Math.round(curQ)));
          }
        }
      }
      if (totInp) {
        totInp.readOnly = !allowDec;
        totInp.setAttribute('aria-readonly', String(!allowDec));
        totInp.tabIndex = allowDec ? 0 : -1;
        totInp.title = allowDec ? '' : 'محسوب تلقائياً (هذه المادة لا تقبل الكسور)';
      }
      if (totLbl) {
        totLbl.textContent = allowDec ? 'الإجمالي' : 'الإجمالي 🔒';
      }
      return allowDec;
    }

    function applyInvLinePriceForCurrentMode(it, keepQty = true) {
      if (!it) {
        syncInvEntryFieldLocks(null);
        return;
      }
      const sm = getItemSubUnitMeta(it);
      const isSub = (sm.enabled && invLineUnitMode === 'sub');
      const allowDec = syncInvEntryFieldLocks(it);

      const t = document.getElementById('inv-type').value;
      const curr = document.getElementById('inv-curr').value;
      const tier = document.getElementById('inv-tier').value;
      const rate = Number(storeCfg.exchange_rate || 15000);
      let price = 0;
      if (t === 'purchase' || t === 'purchase_return') {
        const baseCost = curr === 'USD' ? Number(it.avg_cost_usd || 0) : roundSypByStep(Number(it.avg_cost_usd || 0) * rate);
        price = isSub ? (curr === 'USD' ? roundClean(baseCost / sm.factor, 3) : roundSypByStep(baseCost / sm.factor)) : baseCost;
      } else {
        const pRate = getPricingRate();
        price = isSub
          ? getItemSubUnitPriceForInvoice(it, tier, curr, pRate)
          : getItemUnitPriceForInvoice(it, tier, curr, pRate);
      }
      setFormattedNumInput('inv-price', price > 0 ? price : '');

      const curQty = keepQty ? parseNum(document.getElementById('inv-qty')?.value) : 0;
      const curTot = parseNum(document.getElementById('inv-total')?.value);
      if (curQty > 0 && price > 0) {
        const dec = curr === 'SYP' ? 0 : 3;
        setFormattedNumInput('inv-total', roundClean(curQty * price, dec));
      } else if (curQty === 0 && curTot > 0 && price > 0 && allowDec) {
        setFormattedNumInput('inv-qty', roundClean(curTot / price, 4));
      } else if (curQty === 0) {
        const totEl = document.getElementById('inv-total');
        if (totEl) totEl.value = '';
      }
      refreshInvUnitModeBarUI(it);
      recalcInv();
    }

    function getLastPurchaseCostsKey() {
      return `sky_pos_last_purch_cost_${me?.store_id || '0'}`;
    }

    function loadLastPurchaseCosts() {
      try {
        const raw = localStorage.getItem(getLastPurchaseCostsKey());
        const parsed = raw ? JSON.parse(raw) : {};
        lastPurchaseCostMap = (parsed && typeof parsed === 'object') ? parsed : {};
      } catch {
        lastPurchaseCostMap = {};
      }
    }

    function saveLastPurchaseCosts() {
      try {
        localStorage.setItem(getLastPurchaseCostsKey(), JSON.stringify(lastPurchaseCostMap || {}));
      } catch {}
    }

    function getPricingSessionKey() {
      return `sky_pos_pricing_session_v1:${me?.store_id || '0'}:${me?.id || '0'}`;
    }

    function getLegacyPricingSessionKey() {
      return `sky_pos_pricing_sess_${me?.store_id || '0'}`;
    }

    function savePricingSessionToStorage() {
      try {
        const key = getPricingSessionKey();
        const hasDrafts = Object.keys(pricingDraftEdits || {}).length > 0;
        const hasSaved = Object.keys(pricingSessionEdits || {}).length > 0;
        if (!hasDrafts && !hasSaved) {
          localStorage.removeItem(key);
          localStorage.removeItem(getLegacyPricingSessionKey());
          pricingSessionMeta = { savedRate: 0, updatedAt: 0 };
          return;
        }
        const curRate = Math.max(1, Number(storeCfg.exchange_rate || 15000));
        if (hasDrafts) {
          if (!pricingSessionMeta.savedRate) pricingSessionMeta.savedRate = curRate;
          pricingSessionMeta.updatedAt = Date.now();
        } else {
          pricingSessionMeta = { savedRate: curRate, updatedAt: 0 };
        }
        const payload = {
          version: 1,
          drafts: pricingDraftEdits || {},
          saved: pricingSessionEdits || {},
          savedRate: pricingSessionMeta.savedRate || curRate,
          updatedAt: pricingSessionMeta.updatedAt || 0
        };
        localStorage.setItem(key, JSON.stringify(payload));
      } catch {}
    }

    function savePricingSessionEdits() {
      savePricingSessionToStorage();
    }

    function markStalePricingDrafts() {
      const rate = Math.max(1, Number(storeCfg.exchange_rate || 15000));
      const savedRate = Number(pricingSessionMeta?.savedRate || 0);
      const rateDrifted = savedRate > 0 && (Math.abs(rate - savedRate) / savedRate) > 0.005;
      const validIds = new Set(itemsList.filter(x => x && x.is_active !== false).map(x => String(x.id)));
      let mutated = false;

      Object.keys(pricingDraftEdits || {}).forEach(idStr => {
        if (!validIds.has(String(idStr))) {
          delete pricingDraftEdits[idStr];
          mutated = true;
          return;
        }
        const it = itemsList.find(x => String(x.id) === String(idStr));
        const d = pricingDraftEdits[idStr];
        if (!it || !d || typeof d !== 'object') {
          delete pricingDraftEdits[idStr];
          mutated = true;
          return;
        }
        const ep = getItemEffectivePrices(it, rate);
        const curOrigMode = ep.isWholesaleUsd ? 'USD' : 'SYP';
        const curOrigWhVal = curOrigMode === 'USD' ? ep.wholesaleUsd : Math.round(ep.wholesaleSyp);
        const curOrigRet = Math.round(ep.retailSyp);
        const origChanged = (
          (d.origRetSyp !== undefined && Math.abs(Number(d.origRetSyp) - curOrigRet) > 0.5) ||
          (d.origWhMode !== undefined && d.origWhMode !== curOrigMode) ||
          (d.origWhVal !== undefined && Math.abs(Number(d.origWhVal) - curOrigWhVal) > (curOrigMode === 'USD' ? 0.0009 : 0.5))
        );
        d._stale = Boolean(rateDrifted || origChanged);
      });

      Object.keys(pricingSessionEdits || {}).forEach(idStr => {
        if (!validIds.has(String(idStr))) {
          delete pricingSessionEdits[idStr];
          mutated = true;
        }
      });

      if (mutated) savePricingSessionToStorage();
    }

    function restorePricingSessionFromStorage() {
      try {
        const key = getPricingSessionKey();
        let raw = localStorage.getItem(key);
        if (!raw) {
          const legacyRaw = localStorage.getItem(getLegacyPricingSessionKey());
          if (legacyRaw) {
            const leg = JSON.parse(legacyRaw);
            pricingDraftEdits = {};
            pricingSessionEdits = (leg && typeof leg === 'object' && !Array.isArray(leg)) ? leg : {};
            pricingSessionMeta = { savedRate: Number(storeCfg.exchange_rate || 15000), updatedAt: 0 };
            savePricingSessionToStorage();
            markStalePricingDrafts();
            return;
          }
          pricingDraftEdits = {};
          pricingSessionEdits = {};
          pricingSessionMeta = { savedRate: 0, updatedAt: 0 };
          return;
        }
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object' && parsed.version === 1) {
          pricingDraftEdits = (parsed.drafts && typeof parsed.drafts === 'object') ? parsed.drafts : {};
          pricingSessionEdits = (parsed.saved && typeof parsed.saved === 'object') ? parsed.saved : {};
          pricingSessionMeta = {
            savedRate: Number(parsed.savedRate || 0),
            updatedAt: Number(parsed.updatedAt || 0)
          };
        } else {
          pricingDraftEdits = {};
          pricingSessionEdits = (parsed && typeof parsed === 'object') ? parsed : {};
          pricingSessionMeta = { savedRate: 0, updatedAt: 0 };
        }
      } catch {
        pricingDraftEdits = {};
        pricingSessionEdits = {};
        pricingSessionMeta = { savedRate: 0, updatedAt: 0 };
      }
      markStalePricingDrafts();
    }

    function loadPricingSessionEdits() {
      restorePricingSessionFromStorage();
    }

    function roundClean(num, maxDec = 4) {
      if (!Number.isFinite(num)) return 0;
      return Number(num.toFixed(maxDec));
    }

    // ---------------- HYBRID SMART ITEM PICKER ENGINE (القالب الثالث الهجين — كافة شاشات المواد) ----------------
    const ITEM_PICKER_CFG = {
      inv: { containerId: 'picker-inv', inputId: 'inv-item-sel', focusNextId: 'inv-qty', mode: 'invoice', onSelect: () => onInvItemChosen() },
      ldg: { containerId: 'picker-ldg', inputId: 'ldg-item-sel', focusNextId: '', mode: 'cost', onSelect: () => loadItemLedger() },
      opn: { containerId: 'picker-opn', inputId: 'opn-st-item', focusNextId: 'opn-st-qty', mode: 'cost', onSelect: () => onOpeningStockItemChosen() },
      rec: { containerId: 'picker-rec', inputId: 'rec-st-item', focusNextId: 'rec-st-actual', mode: 'cost', onSelect: () => onRecStockItemChosen() },
      dmg: { containerId: 'picker-dmg', inputId: 'dmg-item', focusNextId: 'dmg-qty', mode: 'cost', onSelect: () => onDamageItemChosen() }
    };

    function normalizeSearchArabic(str) {
      return normalizeDigits(String(str || ''))
        .toLowerCase()
        .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
        .replace(/[أإآٱ]/g, 'ا')
        .replace(/ة/g, 'ه')
        .replace(/ى/g, 'ي')
        .replace(/\s+/g, ' ')
        .trim();
    }

    function getItemPickerDisplayPrice(key, it) {
      if (!it) return '';
      const rate = Math.max(1, Number(storeCfg.exchange_rate || 15000));
      if (key === 'inv') {
        const t = document.getElementById('inv-type')?.value || 'sale';
        const curr = document.getElementById('inv-curr')?.value || 'SYP';
        const tier = document.getElementById('inv-tier')?.value || 'retail';
        const isDraw = (invPayMode === 'owner_draw' && canUseOwnerDrawMode());
        if (t === 'purchase' || t === 'purchase_return' || isDraw) {
          const cUsd = Number(it.avg_cost_usd || 0);
          return curr === 'USD' ? `تكلفة: $${fmt(cUsd, 3)}` : `تكلفة: ${fmtSyp(roundSypByStep(cUsd * rate), 0)}`;
        }
        const sm = getItemSubUnitMeta(it);
        if (sm.enabled && tier === 'retail') {
          const sp = getItemSubUnitPriceForInvoice(it, 'retail', curr, rate);
          const pTxt = curr === 'USD' ? `$${fmt(sp, 3)}` : fmtSyp(sp, 0);
          return `${pTxt}/${sm.name}`;
        }
        const p = getItemUnitPriceForInvoice(it, tier, curr, rate);
        return curr === 'USD' ? `$${fmt(p, 3)}` : fmtSyp(p, 0);
      }
      if (me?.role !== 'owner') {
        const ep = getItemEffectivePrices(it, rate);
        return fmtSyp(ep.retailSyp, 0);
      }
      return `تكلفة: ${fmtReportMoney(it.avg_cost_usd, getSmartReportCurrency(), rate)}`;
    }

    function getFilteredPickerItems(key) {
      const st = itemPickerStates[key];
      const normQ = normalizeSearchArabic(st?.query || '');
      const tokens = normQ ? normQ.split(' ').filter(Boolean) : [];
      return itemsList.filter(it => {
        if (st?.catId && String(it.category_id || '') !== String(st.catId)) return false;
        if (!tokens.length) return true;
        const hay = normalizeSearchArabic([
          it.name,
          it.barcode,
          it.specs,
          getCategoryNameById(it.category_id),
          getUnitNameById(it.unit_id)
        ].join(' '));
        return tokens.every(tk => hay.includes(tk));
      });
    }

    const ITEM_PICKER_TITLES = {
      inv: 'اختر مادة للفاتورة',
      ldg: 'اختر مادة لكشف الحركة',
      opn: 'اختر مادة للرصيد الافتتاحي',
      rec: 'اختر مادة لجرد المخزن',
      dmg: 'اختر مادة لإخراج التالف'
    };

    function buildPickerResultsHtml(key) {
      const list = getFilteredPickerItems(key);
      if (!list.length) {
        return '<div class="ipk-empty">لا توجد مواد مطابقة للبحث أو الصنف المختار</div>';
      }
      const cap = list.slice(0, 120);
      const rows = cap.map(it => {
        const dec = itemAllowsDecimals(it) ? 2 : 0;
        const qty = Number(it.stock_qty || 0);
        const uTxt = getUnitNameById(it.unit_id);
        const cTxt = it.category_id ? getCategoryNameById(it.category_id) : '';
        const metaParts = [cTxt, uTxt, it.barcode ? `[${it.barcode}]` : '', it.specs || ''].filter(Boolean).join(' • ');
        const priceTxt = getItemPickerDisplayPrice(key, it);
        const stkCls = qty > 0.0001 ? 'ok' : 'out';
        const sm = getItemSubUnitMeta(it);
        const pcsSuffix = (sm.enabled && qty > 0.0001) ? ` ≈ ${fmt(Math.floor(qty * sm.factor), 0)} ${sm.name}` : '';
        const stkLbl = qty > 0.0001 ? `متوفر: ${fmt(qty, dec)}${uTxt ? ' ' + uTxt : ''}${pcsSuffix}` : `نافد (${fmt(qty, dec)})`;
        return `
          <button type="button" class="ipk-row" data-item-id="${it.id}" onclick="selectItemPickerItem('${key}', ${it.id})">
            <div class="ipk-row-main">
              <div class="ipk-row-name">${escapeHtml(it.name)}</div>
              ${metaParts ? `<div class="ipk-row-sub">${escapeHtml(metaParts)}</div>` : ''}
            </div>
            <div class="ipk-row-right">
              <span class="ipk-row-price num">${escapeHtml(priceTxt)}</span>
              <span class="ipk-stock-badge ${stkCls} num">${escapeHtml(stkLbl)}</span>
            </div>
          </button>
        `;
      }).join('');
      const moreHtml = list.length > cap.length
        ? `<div class="ipk-empty" style="padding:8px;font-size:11.5px;">عرض أول ${fmt(cap.length, 0)} من ${fmt(list.length, 0)} مادة — استخدم شرائح الأصناف أو البحث للتصفية</div>`
        : '';
      return `${rows}${moreHtml}`;
    }

    function renderItemPicker(key) {
      const cfg = ITEM_PICKER_CFG[key];
      const st = itemPickerStates[key];
      if (!cfg || !st) return;
      const wrap = document.getElementById(cfg.containerId);
      const inp = document.getElementById(cfg.inputId);
      if (!wrap || !inp) return;

      const selId = Number(inp.value || 0);
      const selItem = selId ? itemsList.find(x => Number(x.id) === selId) : null;

      if (selItem) {
        const dec = itemAllowsDecimals(selItem) ? 2 : 0;
        const qty = Number(selItem.stock_qty || 0);
        const uTxt = getUnitNameById(selItem.unit_id);
        const cTxt = selItem.category_id ? getCategoryNameById(selItem.category_id) : '';
        const priceTxt = getItemPickerDisplayPrice(key, selItem);
        const stkCls = qty > 0.0001 ? 'ok' : 'out';
        const sm = getItemSubUnitMeta(selItem);
        const pcsSuffix = (sm.enabled && qty > 0.0001) ? ` ≈ ${fmt(Math.floor(qty * sm.factor), 0)} ${sm.name}` : '';
        const stkLbl = qty > 0.0001 ? `الرصيد: ${fmt(qty, dec)}${uTxt ? ' ' + uTxt : ''}${pcsSuffix}` : `نافد (${fmt(qty, dec)})`;
        wrap.innerHTML = `
          <div class="ipk-selected-card">
            <div class="ipk-sel-main">
              <div class="ipk-sel-name">✓ ${escapeHtml(selItem.name)}</div>
              <div class="ipk-sel-meta">
                ${cTxt ? `<span>${escapeHtml(cTxt)}</span>` : ''}
                <span class="num">${escapeHtml(priceTxt)}</span>
                <span class="ipk-stock-badge ${stkCls} num">${escapeHtml(stkLbl)}</span>
              </div>
            </div>
            <button type="button" class="ipk-change-btn" onclick="changeItemPickerSelection('${key}')">تغيير</button>
          </div>
        `;
        return;
      }

      wrap.innerHTML = `
        <button type="button" class="ipk-trigger-btn" onclick="openSkyItemSheet('${key}')">
          <span>🔍 اختر مادة أو ابحث...</span>
          <span class="ipk-trigger-ico">▾</span>
        </button>
      `;
    }

    function isSkyItemSheetOpen() {
      const el = document.getElementById('sky-item-sheet');
      return Boolean(el && !el.classList.contains('hidden'));
    }

    function renderSkyItemSheetBody() {
      const key = skyItemSheetKey;
      if (!key) return;
      const st = itemPickerStates[key];
      const catsEl = document.getElementById('sky-ipk-cats');
      const listEl = document.getElementById('sky-ipk-list');
      const clrEl = document.getElementById('sky-ipk-clr');
      if (clrEl) clrEl.classList.toggle('hidden', !(st?.query || ''));
      if (catsEl) {
        if (categoriesList.length) {
          catsEl.classList.remove('hidden');
          catsEl.innerHTML = `
            <button type="button" class="ipk-cat-chip ${!st.catId ? 'active' : ''}" onclick="setSkyItemSheetCategory('')">الكل</button>
            ${categoriesList.map(c => `
              <button type="button" class="ipk-cat-chip ${String(st.catId) === String(c.id) ? 'active' : ''}" onclick="setSkyItemSheetCategory('${c.id}')">${escapeHtml(c.name)}</button>
            `).join('')}
          `;
        } else {
          catsEl.classList.add('hidden');
          catsEl.innerHTML = '';
        }
      }
      if (listEl) {
        listEl.innerHTML = buildPickerResultsHtml(key);
      }
    }

    function clearSkyItemFocusTimer() {
      if (ipsFocusTimer !== null) {
        clearTimeout(ipsFocusTimer);
        ipsFocusTimer = null;
      }
    }

    function openSkyItemSheet(key) {
      const cfg = ITEM_PICKER_CFG[key];
      const st = itemPickerStates[key];
      const sheet = document.getElementById('sky-item-sheet');
      const titleEl = document.getElementById('sky-ipk-title');
      const searchInp = document.getElementById('sky-ipk-search');
      if (!cfg || !st || !sheet) return;

      clearSkyItemFocusTimer();
      skyItemSheetKey = key;
      st.query = '';
      if (titleEl) titleEl.textContent = ITEM_PICKER_TITLES[key] || 'اختر المادة';
      if (searchInp) searchInp.value = '';
      renderSkyItemSheetBody();
      sheet.classList.remove('hidden');

      const listEl = document.getElementById('sky-ipk-list');
      if (listEl) listEl.scrollTop = 0;

      requestAnimationFrame(() => {
        if (!isSkyItemSheetOpen() || skyItemSheetKey !== key) return;
        const curListEl = document.getElementById('sky-ipk-list');
        if (!curListEl) return;
        const selId = Number(document.getElementById(cfg.inputId)?.value || 0);
        const selRow = selId ? curListEl.querySelector(`.ipk-row[data-item-id="${selId}"]`) : null;
        if (selRow) {
          const listRect = curListEl.getBoundingClientRect();
          const rowRect = selRow.getBoundingClientRect();
          const targetTop = curListEl.scrollTop + (rowRect.top - listRect.top) - (curListEl.clientHeight / 2) + (rowRect.height / 2);
          curListEl.scrollTop = Math.max(0, targetTop);
        } else {
          curListEl.scrollTop = 0;
        }
      });

      if (!skyItemSheetHistoryPushed) {
        try {
          history.pushState({ app: 'sky', itemSheet: true }, '');
          skyItemSheetHistoryPushed = true;
        } catch {}
      }
    }

    function closeSkyItemSheet(fromPopstate = false) {
      clearSkyItemFocusTimer();
      const sheet = document.getElementById('sky-item-sheet');
      if (!sheet) return;
      const wasOpen = !sheet.classList.contains('hidden');
      sheet.classList.add('hidden');
      const searchInp = document.getElementById('sky-ipk-search');
      if (searchInp) { searchInp.blur(); searchInp.value = ''; }
      skyItemSheetKey = null;

      if (fromPopstate) {
        skyItemSheetHistoryPushed = false;
      } else if (wasOpen && skyItemSheetHistoryPushed) {
        skyItemSheetHistoryPushed = false;
        skyItemSheetClosingViaBack = true;
        try { history.back(); } catch { skyItemSheetClosingViaBack = false; }
      }
    }

    function onSkyItemSheetSearchInput(val) {
      if (!skyItemSheetKey) return;
      const st = itemPickerStates[skyItemSheetKey];
      if (!st) return;
      st.query = val || '';
      const clrEl = document.getElementById('sky-ipk-clr');
      if (clrEl) clrEl.classList.toggle('hidden', !st.query);
      const listEl = document.getElementById('sky-ipk-list');
      if (listEl) {
        listEl.innerHTML = buildPickerResultsHtml(skyItemSheetKey);
        listEl.scrollTop = 0;
      }
    }

    function clearSkyItemSheetSearch() {
      if (!skyItemSheetKey) return;
      const st = itemPickerStates[skyItemSheetKey];
      if (st) st.query = '';
      const searchInp = document.getElementById('sky-ipk-search');
      if (searchInp) searchInp.value = '';
      renderSkyItemSheetBody();
      const listEl = document.getElementById('sky-ipk-list');
      if (listEl) listEl.scrollTop = 0;
    }

    function setSkyItemSheetCategory(catId) {
      if (!skyItemSheetKey) return;
      const st = itemPickerStates[skyItemSheetKey];
      if (!st) return;
      st.catId = catId ? String(catId) : '';
      document.getElementById('sky-ipk-search')?.blur();
      renderSkyItemSheetBody();
      const listEl = document.getElementById('sky-ipk-list');
      if (listEl) listEl.scrollTop = 0;
    }

    function onSkyItemSheetSearchKeydown(ev) {
      if (ev.key !== 'Enter' || !skyItemSheetKey) return;
      ev.preventDefault();
      const key = skyItemSheetKey;
      const st = itemPickerStates[key];
      const rawQ = normalizeDigits((st?.query || '')).trim().toLowerCase();
      if (!rawQ) return;
      const exactBar = itemsList.find(it => normalizeDigits(it.barcode || '').trim().toLowerCase() === rawQ);
      if (exactBar) {
        selectItemPickerItem(key, exactBar.id);
        return;
      }
      const matches = getFilteredPickerItems(key);
      if (matches.length >= 1) {
        selectItemPickerItem(key, matches[0].id);
      }
    }

    function initSkyItemSheetUX() {
      const listEl = document.getElementById('sky-ipk-list');
      if (!listEl) return;
      let touchStartY = null;
      listEl.addEventListener('touchstart', (ev) => {
        if (ev.touches && ev.touches.length === 1) {
          touchStartY = ev.touches[0].clientY;
        } else {
          touchStartY = null;
        }
      }, { passive: true });
      listEl.addEventListener('touchmove', (ev) => {
        if (touchStartY === null || !ev.touches || ev.touches.length !== 1) return;
        const currentY = ev.touches[0].clientY;
        if (Math.abs(currentY - touchStartY) > 12) {
          const s = document.getElementById('sky-ipk-search');
          if (s && document.activeElement === s) s.blur();
          touchStartY = null;
        }
      }, { passive: true });
      const resetTouch = () => { touchStartY = null; };
      listEl.addEventListener('touchend', resetTouch, { passive: true });
      listEl.addEventListener('touchcancel', resetTouch, { passive: true });
    }

    function selectItemPickerItem(key, itemId, opts = {}) {
      const cfg = ITEM_PICKER_CFG[key];
      const st = itemPickerStates[key];
      if (!cfg || !st) return;
      const inp = document.getElementById(cfg.inputId);
      if (inp) inp.value = itemId ? String(itemId) : '';
      st.query = '';
      if (isSkyItemSheetOpen()) closeSkyItemSheet(false);
      renderItemPicker(key);
      if (!opts.silent && typeof cfg.onSelect === 'function') cfg.onSelect();
      clearSkyItemFocusTimer();
      if (!opts.noFocus && itemId && cfg.focusNextId) {
        const nextId = cfg.focusNextId;
        ipsFocusTimer = setTimeout(() => {
          ipsFocusTimer = null;
          if (isSkyItemSheetOpen()) return;
          document.getElementById(nextId)?.focus();
        }, 40);
      }
    }

    function changeItemPickerSelection(key) {
      const cfg = ITEM_PICKER_CFG[key];
      if (!cfg) return;
      openSkyItemSheet(key);
    }

    function setItemPickerValue(key, itemId, triggerCallback = false) {
      const cfg = ITEM_PICKER_CFG[key];
      const st = itemPickerStates[key];
      if (!cfg || !st) return;
      const inp = document.getElementById(cfg.inputId);
      if (inp) inp.value = itemId ? String(itemId) : '';
      st.query = '';
      renderItemPicker(key);
      if (triggerCallback && typeof cfg.onSelect === 'function') cfg.onSelect();
    }

    function refreshAllItemPickers() {
      Object.keys(ITEM_PICKER_CFG).forEach(renderItemPicker);
      if (isSkyItemSheetOpen()) renderSkyItemSheetBody();
    }

    function filterInvItemSelect() {
      renderItemPicker('inv');
      onInvItemChosen();
    }

    function stepInvEntryQty(delta) {
      const id = Number(document.getElementById('inv-item-sel')?.value || 0);
      const it = itemsList.find(x => x.id === id);
      if (!it) { openSkyItemSheet('inv'); return; }
      const qtyEl = document.getElementById('inv-qty');
      if (!qtyEl) return;
      const sm = getItemSubUnitMeta(it);
      const isSub = (sm.enabled && invLineUnitMode === 'sub');
      const allowDec = isSub ? false : itemAllowsDecimals(it);
      const cur = Math.max(0, parseNum(qtyEl.value));
      const step = (allowDec && cur > 0 && !Number.isInteger(cur)) ? 0.5 : 1;
      let next = roundClean(cur + (delta * step), 3);
      if (delta > 0 && cur === 0) next = 1;
      if (next <= 0) {
        qtyEl.value = '';
        onInvTriFieldInput('qty');
        return;
      }
      if (!allowDec) next = Math.max(1, Math.round(next));
      setFormattedNumInput(qtyEl, next);
      onInvTriFieldInput('qty');
    }

    function onInvEntryKeydown(ev) {
      if (ev.key === 'Enter') {
        ev.preventDefault();
        const tid = ev.target?.id || '';
        const prEl = document.getElementById('inv-price');
        if (tid === 'inv-qty' && prEl && !prEl.readOnly && !prEl.disabled) {
          prEl.focus();
          prEl.select?.();
          return;
        }
        const ok = addOrUpdateInvCartLine();
        if (ok && window.innerWidth >= 960) {
          setTimeout(() => {
            document.querySelector('#picker-inv .ipk-trigger-btn')?.focus();
          }, 30);
        }
        return;
      }
      if (ev.target?.id === 'inv-qty' && (ev.key === '.' || ev.key === ',' || ev.key === '٫')) {
        const id = Number(document.getElementById('inv-item-sel')?.value || 0);
        const it = itemsList.find(x => x.id === id);
        const sm = getItemSubUnitMeta(it);
        const allowDec = !it ? true : ((sm.enabled && invLineUnitMode === 'sub') ? false : itemAllowsDecimals(it));
        if (!allowDec) {
          ev.preventDefault();
          toast('هذه المادة لا تقبل الكسور — الكمية أعداد صحيحة فقط', 'error');
        }
      }
    }

    function onInvItemChosen(preserveUnitMode = false) {
      const id = Number(document.getElementById('inv-item-sel')?.value || 0);
      const it = itemsList.find(x => x.id === id);
      if (!it) {
        invLineUnitMode = 'base';
        refreshInvUnitModeBarUI(null);
        syncInvEntryFieldLocks(null);
        recalcInv();
        return;
      }
      const sm = getItemSubUnitMeta(it);
      if (!preserveUnitMode) {
        const t = document.getElementById('inv-type')?.value || 'sale';
        const tier = document.getElementById('inv-tier')?.value || 'retail';
        const isPurch = (t === 'purchase' || t === 'purchase_return');
        // التحويل التلقائي الذكي: في المفرق -> وحدة التجزئة، وفي الجملة أو الشراء -> الوحدة الأساسية
        invLineUnitMode = (sm.enabled && !isPurch && tier === 'retail') ? 'sub' : 'base';
      } else if (!sm.enabled) {
        invLineUnitMode = 'base';
      }
      applyInvLinePriceForCurrentMode(it, true);
      if (typeof renderInvTopItemsStrip === 'function') renderInvTopItemsStrip();
      if (!preserveUnitMode) {
        const qEl = document.getElementById('inv-qty');
        if (qEl && !qEl.disabled) {
          qEl.focus();
          qEl.select?.();
        }
      }
    }

    // ---------------- الترابط التلقائي بين الحقول الثلاثة (الكمية، السعر، الإجمالي) ----------------
    function onInvTriFieldInput(source) {
      invTriLastSource = source;
      const id = Number(document.getElementById('inv-item-sel')?.value || 0);
      const it = itemsList.find(x => x.id === id);
      const sm = getItemSubUnitMeta(it);
      const isSubMode = Boolean(it && sm.enabled && invLineUnitMode === 'sub');
      const allowDec = !it ? true : (isSubMode ? false : itemAllowsDecimals(it));
      const curr = document.getElementById('inv-curr').value;
      const moneyDec = curr === 'SYP' ? 2 : 3;

      const qtyEl = document.getElementById('inv-qty');
      const prEl = document.getElementById('inv-price');
      const totEl = document.getElementById('inv-total');

      if (source === 'qty' && !allowDec && qtyEl && (qtyEl.value.includes('.') || qtyEl.value.includes('٫'))) {
        qtyEl.value = formatNumInputStr(qtyEl.value.split(/[.٫]/)[0], false);
        toast('هذه المادة لا تقبل الكسور — الكمية أعداد صحيحة فقط', 'error');
      }

      const qty = Math.max(0, parseNum(qtyEl?.value));
      const pr = Math.max(0, parseNum(prEl?.value));
      const tot = Math.max(0, parseNum(totEl?.value));

      if (source === 'qty') {
        if (qty === 0) {
          if (totEl) totEl.value = '';
        } else if (pr > 0) {
          setFormattedNumInput(totEl, roundClean(qty * pr, moneyDec));
        } else if (allowDec && tot > 0 && !prEl?.readOnly) {
          setFormattedNumInput(prEl, roundClean(tot / qty, moneyDec));
        }
      } else if (source === 'price') {
        if (pr === 0) {
          if (qty > 0 && totEl) totEl.value = '';
        } else if (qty > 0) {
          setFormattedNumInput(totEl, roundClean(qty * pr, moneyDec));
        } else if (allowDec && tot > 0) {
          setFormattedNumInput(qtyEl, roundClean(tot / pr, 4));
        } else if (!allowDec && totEl) {
          totEl.value = '';
        }
      } else if (source === 'total') {
        // عند عدم قبول الكسور: الإجمالي للقراءة فقط ويُحسب حصراً من الكمية × السعر دون تعديل السعر أو الكمية
        if (!allowDec) {
          if (totEl) {
            if (qty > 0 && pr > 0) setFormattedNumInput(totEl, roundClean(qty * pr, moneyDec));
            else totEl.value = '';
          }
          if (sm.enabled) refreshInvUnitModeBarUI(it);
          recalcInv();
          return;
        }
        if (tot === 0) {
          if (pr > 0 && qtyEl) qtyEl.value = '';
        } else if (pr > 0) {
          setFormattedNumInput(qtyEl, roundClean(tot / pr, 4));
        } else if (qty > 0 && !prEl?.readOnly) {
          setFormattedNumInput(prEl, roundClean(tot / qty, moneyDec));
        }
      }

      if (sm.enabled) refreshInvUnitModeBarUI(it);
      invChangeEditedSide = null;
      recalcInv();
    }

    // ---------------- سلة المواد المتعددة داخل الفاتورة ----------------
    function buildInvCartLineObject(it, rawQty, rawPrice, curr, mode) {
      const sm = getItemSubUnitMeta(it);
      const isSub = (sm.enabled && mode === 'sub');
      const dec = curr === 'SYP' ? 2 : 3;
      const baseUnitName = getUnitNameById(it.unit_id);
      if (isSub) {
        const dispQty = Math.max(1, Math.round(rawQty));
        const dispPrice = Math.max(0, rawPrice);
        const lineTotal = roundClean(dispQty * dispPrice, dec);
        const baseQty = Math.max(0.000001, roundClean(dispQty / sm.factor, 6));
        const basePrice = roundClean(lineTotal / baseQty, 4);
        return {
          item_id: it.id,
          name: it.name,
          unit_name: baseUnitName,
          allow_decimals: true,
          qty: baseQty,
          unit_price: basePrice,
          line_total: lineTotal,
          sold_in_sub_unit: true,
          display_unit_name: sm.name,
          display_qty: dispQty,
          display_unit_price: dispPrice,
          sub_unit_factor: sm.factor
        };
      }
      return {
        item_id: it.id,
        name: it.name,
        unit_name: baseUnitName,
        allow_decimals: itemAllowsDecimals(it),
        qty: rawQty,
        unit_price: rawPrice,
        line_total: roundClean(rawQty * rawPrice, dec),
        sold_in_sub_unit: false,
        display_unit_name: baseUnitName,
        display_qty: rawQty,
        display_unit_price: rawPrice,
        sub_unit_factor: sm.enabled ? sm.factor : 0
      };
    }

    function readCurrentEntryLine() {
      const itemId = Number(document.getElementById('inv-item-sel')?.value || 0);
      const it = itemsList.find(x => x.id === itemId);
      const qty = Math.max(0, parseNum(document.getElementById('inv-qty')?.value));
      const unit_price = Math.max(0, parseNum(document.getElementById('inv-price')?.value));
      const curr = document.getElementById('inv-curr')?.value || 'SYP';
      if (!itemId || !it || qty <= 0) return null;
      return buildInvCartLineObject(it, qty, unit_price, curr, invLineUnitMode);
    }

    function clearInvEntryFields() {
      invEditLineIdx = -1;
      invLineUnitMode = 'base';
      refreshInvUnitModeBarUI(null);
      syncInvEntryFieldLocks(null);
      document.getElementById('btn-add-inv-line').textContent = '➕ إضافة';
      document.getElementById('btn-cancel-edit-line')?.classList.add('hidden');
      ['inv-qty', 'inv-price', 'inv-total'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = '';
      });
      setItemPickerValue('inv', '', false);
    }

    // جلب بنود فاتورة مرتّبة حرفياً حسب تسلسل الإدخال الأصلي (ii.id ASC) بدون أي دمج
    async function fetchOrderedInvoiceItems(invId) {
      const [detRes, subRes] = await Promise.all([
        sb.rpc('rpc_get_invoice_items_detail', { p_invoice_id: invId }),
        Promise.resolve(sb.rpc('rpc_get_invoice_sub_units', { p_invoice_id: invId })).catch(() => ({ data: null, error: null }))
      ]);
      if (detRes.error) return { lines: [], error: detRes.error };
      const rawRows = Array.isArray(detRes.data) ? detRes.data.slice() : [];
      if (rawRows.length > 1 && rawRows.every(r => r && r.id != null && Number.isFinite(Number(r.id)))) {
        rawRows.sort((a, b) => Number(a.id) - Number(b.id));
      }
      const subRows = (!subRes?.error && Array.isArray(subRes?.data)) ? subRes.data.slice() : [];
      if (subRows.length > 1 && subRows.every(r => r && r.id != null && Number.isFinite(Number(r.id)))) {
        subRows.sort((a, b) => Number(a.id) - Number(b.id));
      }
      const subUsed = new Set();
      const lines = rawRows.map(r => {
        const it = itemsList.find(x => Number(x.id) === Number(r.item_id));
        let subTag = null;
        if (r.sold_in_sub_unit) {
          subTag = r;
        } else if (subRows.length) {
          let mIdx = -1;
          if (r.id != null) {
            mIdx = subRows.findIndex((sr, si) => !subUsed.has(si) && sr.sold_in_sub_unit && sr.id != null && Number(sr.id) === Number(r.id));
          }
          if (mIdx < 0) {
            mIdx = subRows.findIndex((sr, si) => !subUsed.has(si) && sr.sold_in_sub_unit && Number(sr.item_id) === Number(r.item_id) && Math.abs(Number(sr.qty || 0) - Number(r.qty || 0)) < 0.001);
          }
          if (mIdx >= 0) { subUsed.add(mIdx); subTag = subRows[mIdx]; }
        }
        return {
          id: r.id != null ? Number(r.id) : null,
          item_id: Number(r.item_id),
          name: r.item_name || (it ? it.name : `مادة #${r.item_id}`),
          unit_name: r.unit_name || (it ? getUnitNameById(it.unit_id) : ''),
          allow_decimals: it ? itemAllowsDecimals(it) : true,
          qty: Number(r.qty || 0),
          unit_price: Number(r.unit_price || 0),
          line_total: Number(r.line_total || (Number(r.qty || 0) * Number(r.unit_price || 0))),
          sold_in_sub_unit: Boolean(subTag?.sold_in_sub_unit),
          display_unit_name: subTag?.display_unit_name || '',
          display_qty: Number(subTag?.display_qty || 0),
          display_unit_price: Number(subTag?.display_unit_price || 0),
          sub_unit_factor: Number(it?.pieces_per_unit || 0)
        };
      });
      return { lines, error: null };
    }

    function isStockOutflowInvoiceType(invType = null) {
      const t = invType || (
        (invPayMode === 'owner_draw' && canUseOwnerDrawMode())
          ? 'owner_draw'
          : (document.getElementById('inv-type')?.value || 'sale')
      );
      return t === 'sale' || t === 'owner_draw' || t === 'purchase_return';
    }

    function fmtStockQtyUnit(val, it) {
      const n = roundClean(Number(val || 0), 3);
      const dec = Number.isInteger(n) ? 0 : (Math.abs(n * 100 - Math.round(n * 100)) < 0.001 ? 2 : 3);
      const u = it ? (getUnitNameById(it.unit_id) || '') : '';
      return fmt(n, dec) + (u ? ` ${u}` : '');
    }

    function checkCumulativeInvoiceStockGuard(linesToCheck, invType = null) {
      if (!isStockOutflowInvoiceType(invType) || storeCfg?.allow_negative_stock) {
        return { ok: true };
      }
      const totalsMap = new Map();
      (Array.isArray(linesToCheck) ? linesToCheck : []).forEach(ln => {
        const iid = Number(ln?.item_id || 0);
        if (!iid) return;
        totalsMap.set(iid, (totalsMap.get(iid) || 0) + Number(ln.qty || 0));
      });
      for (const [iid, reqTotal] of totalsMap.entries()) {
        const it = itemsList.find(x => Number(x.id) === iid);
        if (!it) continue;
        const avail = Number(it.stock_qty || 0);
        if (reqTotal > avail + 0.0005) {
          const msg = `لا يمكن المتابعة: مجموع «${it.name}» في الفاتورة (${fmtStockQtyUnit(reqTotal, it)}) يتجاوز رصيد المخزن المتاح (${fmtStockQtyUnit(Math.max(0, avail), it)}).`;
          return { ok: false, item: it, avail, reqTotal, message: msg };
        }
      }
      return { ok: true };
    }

    function addOrUpdateInvCartLine() {
      const itemId = Number(document.getElementById('inv-item-sel')?.value || 0);
      const it = itemsList.find(x => x.id === itemId);
      const qty = Math.max(0, parseNum(document.getElementById('inv-qty')?.value));
      const pr = Math.max(0, parseNum(document.getElementById('inv-price')?.value));
      const curr = document.getElementById('inv-curr')?.value || 'SYP';

      if (!itemId || !it) { toast('اختر المادة أولاً', 'error'); return false; }
      if (qty <= 0) { toast('أدخل الكمية (أو الإجمالي مع السعر)', 'error'); return false; }
      const sm = getItemSubUnitMeta(it);
      const isSub = (sm.enabled && invLineUnitMode === 'sub');
      if (isSub && !Number.isInteger(qty)) {
        toast(`البيع بالـ ${sm.name} يتطلب عدداً صحيحاً`, 'error');
        return false;
      }
      if (!isSub && !itemAllowsDecimals(it) && !Number.isInteger(qty)) {
        toast(`المادة "${it.name}" لا تقبل الكسور — يرجى إدخال كمية صحيحة`, 'error');
        return false;
      }

      const lineObj = buildInvCartLineObject(it, qty, pr, curr, invLineUnitMode);

      // حارس المخزون التراكمي الفوري: يمنع إضافة السطر فوراً إذا تجاوز مجموع كمية المادة في السلة رصيد المخزن
      if (isStockOutflowInvoiceType() && !storeCfg?.allow_negative_stock) {
        const inCartOtherQty = invCart.reduce((acc, ln, idx) => {
          if (idx === invEditLineIdx) return acc;
          return Number(ln.item_id) === Number(it.id) ? acc + Number(ln.qty || 0) : acc;
        }, 0);
        const totalReqQty = inCartOtherQty + Number(lineObj.qty || 0);
        const availQty = Number(it.stock_qty || 0);
        if (totalReqQty > availQty + 0.0005) {
          const safeAvail = Math.max(0, availQty);
          const remBase = Math.max(0, roundClean(safeAvail - inCartOtherQty, 4));
          let remTxt = fmtStockQtyUnit(remBase, it);
          if (isSub && sm.factor > 0) {
            const remPcs = Math.max(0, Math.floor((remBase + 1e-6) * sm.factor));
            remTxt = `${fmt(remPcs, 0)} ${sm.name} (${remTxt})`;
          }
          const msg = inCartOtherQty > 0.0001
            ? `ممنوع الإضافة: رصيد «${it.name}» في المخزن (${fmtStockQtyUnit(safeAvail, it)}) لا يكفي — يوجد بالسلة (${fmtStockQtyUnit(inCartOtherQty, it)}) والمتبقي المتاح (${remTxt}) فقط.`
            : `ممنوع الإضافة: الكمية المطلوبة (${isSub ? `${fmt(qty, 0)} ${sm.name}` : fmtStockQtyUnit(lineObj.qty, it)}) تتجاوز رصيد «${it.name}» المتاح في المخزن (${fmtStockQtyUnit(safeAvail, it)}).`;
          toast(msg, 'error');
          const qtyEl = document.getElementById('inv-qty');
          if (qtyEl) { qtyEl.focus(); qtyEl.select?.(); }
          return false;
        }
      }

      if (invEditLineIdx >= 0 && invEditLineIdx < invCart.length) {
        invCart[invEditLineIdx] = lineObj;
        toast(`تم تحديث "${it.name}" في الفاتورة ✓`, 'success');
      } else {
        // v131: حفظ تسلسل بنود الفاتورة حرفياً دون دمج السطور المتشابهة
        invCart.push(lineObj);
      }

      pendingInvReqId = null;
      invChangeEditedSide = null;
      if (invHeaderExpanded) setInvHeaderExpanded(false);
      clearInvEntryFields();
      renderInvCart();
      recalcInv();
      saveInvoiceDraft();
      scheduleServerSaleCostCheck(true, true);
      if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
      if (window.innerWidth < 960) {
        const entryCard = document.querySelector('#invoices-sub-new .inv-entry-card');
        if (entryCard) entryCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      return true;
    }

    function editInvCartLine(idx) {
      const line = invCart[idx];
      if (!line) return;
      invEditLineIdx = idx;
      invLineUnitMode = line.sold_in_sub_unit ? 'sub' : 'base';
      setItemPickerValue('inv', line.item_id, false);
      onInvItemChosen(true);
      setFormattedNumInput('inv-qty', line.sold_in_sub_unit ? line.display_qty : line.qty);
      setFormattedNumInput('inv-price', line.sold_in_sub_unit ? line.display_unit_price : line.unit_price);
      setFormattedNumInput('inv-total', line.line_total);
      const itObj = itemsList.find(x => Number(x.id) === Number(line.item_id));
      refreshInvUnitModeBarUI(itObj);
      document.getElementById('btn-add-inv-line').textContent = '💾 تحديث السطر';
      document.getElementById('btn-cancel-edit-line')?.classList.remove('hidden');
      renderInvCart();
      document.getElementById('inv-qty')?.focus();
    }

    function cancelEditInvCartLine() {
      clearInvEntryFields();
      renderInvCart();
      recalcInv();
    }

    function resetEmptyInvoiceOptionals() {
      invServerCostStatusMap.clear();
      ['inv-discount', 'inv-paid-syp', 'inv-paid-usd', 'inv-paid-usd-rate', 'inv-change-syp', 'inv-change-usd', 'inv-pexp-syp', 'inv-pexp-usd'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = '';
      });
      invOptOpen.disc = false;
      invPurchExpExpanded = false;
      document.getElementById('inv-drawer-disc')?.classList.add('hidden');
      document.getElementById('inv-pexp-box')?.classList.add('hidden');
    }

    function removeInvCartLine(idx) {
      if (idx < 0 || idx >= invCart.length) return;
      invCart.splice(idx, 1);
      if (invEditLineIdx === idx) clearInvEntryFields();
      else if (invEditLineIdx > idx) invEditLineIdx--;
      pendingInvReqId = null;
      invChangeEditedSide = null;
      if (!invCart.length) resetEmptyInvoiceOptionals();
      renderInvCart();
      recalcInv();
      saveInvoiceDraft();
      if (invCart.length) scheduleServerSaleCostCheck(false, false);
    }

    function clearInvCart() {
      invCart = [];
      clearInvEntryFields();
      resetEmptyInvoiceOptionals();
      pendingInvReqId = null;
      invChangeEditedSide = null;
      renderInvCart();
      recalcInv();
      saveInvoiceDraft();
    }

    function fmtSmartMoneyHtml(val, curr) {
      const n = Number(val || 0);
      if (curr === 'USD') {
        const s = Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 3 });
        const [intP, decP] = s.split('.');
        const sign = n < -0.0005 ? '-' : '';
        return `<span class="amt-nowrap is-usd" dir="ltr"><span class="curr-u-usd">${sign}$</span><span class="amt-num">${intP}${decP ? `<span class="num-dec-sm">.${decP}</span>` : ''}</span></span>`;
      }
      const r = Math.round(n);
      const sign = r < 0 ? '-' : '';
      return `<span class="amt-nowrap is-syp" dir="rtl"><span class="amt-num">${sign}${fmt(Math.abs(r), 0)}</span><span class="curr-u">ل.س</span></span>`;
    }

    // ---------------- v75: TOP ITEMS STRIP + SERVER BELOW-COST CHECK (NO COST LEAK) ----------------
    let invServerCostStatusMap = new Map(); // idx -> 'ok' | 'below' | 'unknown'
    let invCostCheckTimer = null;
    let invCostCheckSeq = 0;
    let invTopItemsCache = { ts: 0, storeId: null, counts: {} };

    function getInvTopItemsCacheKey() {
      return `sky_pos_top_items_v1:${me?.store_id || '0'}`;
    }

    async function loadTopSoldItemsCache(force = false) {
      if (!sb || !me?.store_id || me.role === 'super_admin') return;
      const key = getInvTopItemsCacheKey();
      if (!force && invTopItemsCache.storeId === me.store_id && (Date.now() - invTopItemsCache.ts) < 600000 && Object.keys(invTopItemsCache.counts).length) {
        renderInvTopItemsStrip();
        return;
      }
      try {
        const raw = localStorage.getItem(key);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && parsed.counts && typeof parsed.counts === 'object') {
            invTopItemsCache = { ts: Number(parsed.ts || 0), storeId: me.store_id, counts: parsed.counts };
            renderInvTopItemsStrip();
            if (!force && (Date.now() - invTopItemsCache.ts) < 600000) return;
          }
        }
      } catch {}

      try {
        const invRes = await sb.from('invoices')
          .select('id')
          .eq('store_id', me.store_id)
          .eq('invoice_type', 'sale')
          .eq('status', 'posted')
          .order('id', { ascending: false })
          .limit(80);
        if (invRes.error || !Array.isArray(invRes.data) || !invRes.data.length) return;
        const ids = invRes.data.map(r => r.id);
        const lineRes = await sb.from('invoice_items')
          .select('item_id')
          .in('invoice_id', ids)
          .limit(600);
        if (lineRes.error || !Array.isArray(lineRes.data)) return;
        const nextCounts = {};
        lineRes.data.forEach(ln => {
          const iid = Number(ln.item_id || 0);
          if (iid) nextCounts[iid] = (nextCounts[iid] || 0) + 1;
        });
        if (Object.keys(nextCounts).length) {
          invTopItemsCache = { ts: Date.now(), storeId: me.store_id, counts: nextCounts };
          try { localStorage.setItem(key, JSON.stringify({ ts: invTopItemsCache.ts, counts: nextCounts })); } catch {}
          renderInvTopItemsStrip();
        }
      } catch {}
    }

    function bumpLocalTopSoldItems(lines = []) {
      if (!Array.isArray(lines) || !lines.length || !me?.store_id) return;
      const counts = { ...(invTopItemsCache.counts || {}) };
      lines.forEach(ln => {
        const iid = Number(ln.item_id || 0);
        if (iid) counts[iid] = (counts[iid] || 0) + 1;
      });
      invTopItemsCache = { ts: Date.now(), storeId: me.store_id, counts };
      try { localStorage.setItem(getInvTopItemsCacheKey(), JSON.stringify({ ts: invTopItemsCache.ts, counts })); } catch {}
      renderInvTopItemsStrip();
    }

    function renderInvTopItemsStrip() {
      const wrap = document.getElementById('inv-top-items-strip');
      if (!wrap) return;
      const hasSelected = Boolean(Number(document.getElementById('inv-item-sel')?.value || 0));
      const invT = document.getElementById('inv-type')?.value || 'sale';
      if (hasSelected || invT !== 'sale' || !itemsList.length) {
        wrap.classList.add('hidden');
        return;
      }
      const counts = invTopItemsCache.counts || {};
      const ranked = Object.entries(counts)
        .map(([id, cnt]) => ({ it: itemsList.find(x => Number(x.id) === Number(id)), cnt: Number(cnt || 0) }))
        .filter(x => x.it && x.it.is_active !== false && x.cnt > 0)
        .sort((a, b) => b.cnt - a.cnt)
        .slice(0, 7);
      if (!ranked.length) {
        wrap.classList.add('hidden');
        wrap.innerHTML = '';
        return;
      }
      wrap.classList.remove('hidden');
      wrap.innerHTML = '<span class="inv-top-strip-lbl">★ الأكثر:</span>' + ranked.map(x =>
        `<button type="button" class="inv-top-chip" onclick="pickTopInvItem(${x.it.id})">${escapeHtml(x.it.name)}</button>`
      ).join('');
    }

    function pickTopInvItem(itemId) {
      selectItemPickerItem('inv', itemId, { noFocus: true });
      const qEl = document.getElementById('inv-qty');
      if (qEl && !qEl.disabled) {
        qEl.focus();
        qEl.select?.();
      }
    }

    function scrollToInvCheckout() {
      const el = document.getElementById('inv-quick-settle-tabs') || document.querySelector('.inv-checkout-card');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    function onInvDiscountKeydown(ev) {
      if (ev.key === 'Enter') {
        ev.preventDefault();
        ev.target?.blur();
        invOptOpen.disc = false;
        document.getElementById('inv-drawer-disc')?.classList.add('hidden');
        syncInvOptChipsUI();
      }
    }

    function scheduleServerSaleCostCheck(immediate = false, notifyToast = false) {
      if (invCostCheckTimer) { clearTimeout(invCostCheckTimer); invCostCheckTimer = null; }
      const t = document.getElementById('inv-type')?.value || 'sale';
      if (t !== 'sale' || (invPayMode === 'owner_draw' && canUseOwnerDrawMode()) || !invCart.length) {
        invServerCostStatusMap.clear();
        return;
      }
      const run = () => runServerSaleCostCheck(notifyToast);
      if (immediate) run();
      else invCostCheckTimer = setTimeout(run, 550);
    }

    async function runServerSaleCostCheck(notifyToast = false) {
      const calc = computeInvoiceTotals();
      if (!calc.isSale || calc.isDraw || !invCart.length || !sb || !navigator.onLine) return null;
      const mySeq = ++invCostCheckSeq;
      try {
        const payload = invCart.map((ln, idx) => ({
          idx,
          item_id: ln.item_id,
          qty: ln.qty,
          unit_price: ln.unit_price
        }));
        const { data, error } = await sb.rpc('rpc_sale_cost_check_v1', {
          p_items: payload,
          p_currency: calc.curr,
          p_discount: calc.effDiscMode === 'pct' ? 0 : calc.discount,
          p_discount_pct: calc.effDiscMode === 'pct' ? calc.discountPct : 0
        });
        if (mySeq !== invCostCheckSeq || error || !data || !Array.isArray(data.lines)) return null;
        const nextMap = new Map();
        data.lines.forEach(r => nextMap.set(Number(r.idx), String(r.status || 'ok')));
        invServerCostStatusMap = nextMap;
        renderInvCart();
        if (notifyToast && Number(data.below_count || 0) > 0) {
          toast(`⚠️ تنبيه: يوجد ${fmt(data.below_count, 0)} بند بسعر أقل من التكلفة بعد الحسم (يمكنك المتابعة أو تعديل السعر)`, 'warning');
        }
        return data;
      } catch {
        return null;
      }
    }

    function isInvLineBelowCost(ln, curr, lineIdx = -1) {
      const t = document.getElementById('inv-type')?.value || 'sale';
      if (t !== 'sale' || (invPayMode === 'owner_draw' && canUseOwnerDrawMode())) return false;
      if (lineIdx >= 0 && invServerCostStatusMap.has(lineIdx)) {
        return invServerCostStatusMap.get(lineIdx) === 'below';
      }
      const it = itemsList.find(x => Number(x.id) === Number(ln.item_id));
      if (!it) return false;
      const costUsd = Math.max(Number(it.avg_cost_usd || 0), Number(it.last_purchase_cost_usd || 0));
      if (costUsd <= 0.0001) return false;
      const rate = Math.max(1, Number(storeCfg.exchange_rate || 15000));
      const calc = computeInvoiceTotals();
      const discFactor = (calc.subtotal > 0.0001 && calc.discount > 0) ? Math.max(0, (calc.subtotal - calc.discount) / calc.subtotal) : 1;
      const unitUsd = (curr === 'USD' ? Number(ln.unit_price || 0) : (Number(ln.unit_price || 0) / rate)) * discFactor;
      return unitUsd > 0 && unitUsd < (costUsd - 0.001);
    }

    function stepInvCartLineQty(idx, delta) {
      const ln = invCart[idx];
      if (!ln) return;
      const it = itemsList.find(x => Number(x.id) === Number(ln.item_id));
      const curr = document.getElementById('inv-curr')?.value || 'SYP';
      const dec = curr === 'SYP' ? 2 : 3;
      const isSub = Boolean(ln.sold_in_sub_unit);
      const curDisp = isSub ? Number(ln.display_qty || 0) : Number(ln.qty || 0);
      const allowDec = isSub ? false : Boolean(ln.allow_decimals);
      const step = (allowDec && !Number.isInteger(curDisp)) ? 0.5 : 1;
      let nextDisp = roundClean(curDisp + (delta * step), 3);
      if (nextDisp <= 0) {
        removeInvCartLine(idx);
        return;
      }
      if (!allowDec) nextDisp = Math.max(1, Math.round(nextDisp));

      let nextBaseQty = nextDisp;
      if (isSub) {
        const factor = Math.max(1, Number(ln.sub_unit_factor || it?.pieces_per_unit || 1));
        nextBaseQty = Math.max(0.000001, roundClean(nextDisp / factor, 6));
      }

      if (delta > 0 && it && isStockOutflowInvoiceType() && !storeCfg?.allow_negative_stock) {
        const otherQty = invCart.reduce((acc, x, i) => (i === idx ? acc : (Number(x.item_id) === Number(it.id) ? acc + Number(x.qty || 0) : acc)), 0);
        const avail = Number(it.stock_qty || 0);
        if (otherQty + nextBaseQty > avail + 0.0005) {
          toast(`ممنوع الزيادة: مجموع «${it.name}» يتجاوز رصيد المخزن المتاح (${fmtStockQtyUnit(Math.max(0, avail), it)}).`, 'error');
          return;
        }
      }

      if (isSub) {
        ln.display_qty = nextDisp;
        ln.qty = nextBaseQty;
        ln.line_total = roundClean(nextDisp * Number(ln.display_unit_price || 0), dec);
        ln.unit_price = roundClean(ln.line_total / nextBaseQty, 4);
      } else {
        ln.qty = nextBaseQty;
        ln.display_qty = nextBaseQty;
        ln.line_total = roundClean(nextBaseQty * Number(ln.unit_price || 0), dec);
      }
      pendingInvReqId = null;
      invChangeEditedSide = null;
      renderInvCart();
      recalcInv();
      saveInvoiceDraft();
    }

    function renderInvCart() {
      const wrap = document.getElementById('inv-cart-wrap');
      const listEl = document.getElementById('inv-cart-list');
      const tblBody = document.getElementById('inv-cart-table-body');
      const badge = document.getElementById('inv-cart-count-badge');
      const clearBtn = document.getElementById('btn-clear-inv-cart');
      const curr = document.getElementById('inv-curr')?.value || 'SYP';
      if (badge) badge.textContent = `${fmt(invCart.length, 0)} مادة`;
      clearBtn?.classList.toggle('hidden', invCart.length === 0);
      document.getElementById('btn-inv-jump-settle')?.classList.toggle('hidden', invCart.length === 0);
      if (typeof renderInvTopItemsStrip === 'function') renderInvTopItemsStrip();
      if (!wrap || !listEl) return;

      if (!invCart.length) {
        wrap.classList.add('hidden');
        listEl.innerHTML = '';
        if (tblBody) tblBody.innerHTML = '';
        return;
      }

      wrap.classList.remove('hidden');
      const cardsHtml = [];
      const rowsHtml = [];

      invCart.forEach((ln, idx) => {
        const isSub = Boolean(ln.sold_in_sub_unit);
        const dQty = isSub ? Number(ln.display_qty || 0) : Number(ln.qty || 0);
        const dUnit = isSub ? (ln.display_unit_name || 'قطعة') : (ln.unit_name || '');
        const dPrice = isSub ? Number(ln.display_unit_price || 0) : Number(ln.unit_price || 0);
        const qtyNumStr = fmt(dQty, isSub ? 0 : (ln.allow_decimals ? 2 : 0));
        const prStr = curr === 'USD' ? `$${fmt(dPrice, 3)}` : fmtSyp(dPrice, 0);
        const totHtml = fmtSmartMoneyHtml(ln.line_total, curr);
        const belowCost = isInvLineBelowCost(ln, curr, idx);
        const costTag = belowCost ? '<span class="inv-cost-warn-pill">⚠️ أقل من التكلفة بعد الحسم</span>' : '';
        const unitPill = dUnit ? `<span class="sub-unit-pill">${escapeHtml(dUnit)}</span>` : '';
        const baseNote = isSub ? ` <span class="sub-unit-pill num">يُخصم ${fmt(ln.qty, 3)} ${escapeHtml(ln.unit_name || '')}</span>` : '';
        const rowCls = `${invEditLineIdx === idx ? 'editing' : ''} ${belowCost ? 'is-below-cost' : ''}`.trim();

        cardsHtml.push(`
          <div class="inv-cart-row ${rowCls}">
            <div class="inv-cart-row-top">
              <div class="inv-cart-main">
                <div class="inv-cart-name">${idx + 1}. ${escapeHtml(ln.name)} ${costTag}</div>
                <div class="inv-cart-meta">${unitPill} <span class="num">${prStr}</span>${baseNote}</div>
              </div>
              <span class="inv-cart-total">${totHtml}</span>
            </div>
            <div class="inv-cart-row-bot">
              <div class="inv-cart-inline-stepper">
                <button type="button" class="inv-row-step-btn" onclick="stepInvCartLineQty(${idx}, -1)" aria-label="إنقاص">−</button>
                <span class="inv-row-step-val num">${qtyNumStr}</span>
                <button type="button" class="inv-row-step-btn" onclick="stepInvCartLineQty(${idx}, 1)" aria-label="زيادة">+</button>
              </div>
              <div class="inv-cart-right">
                <button type="button" class="inv-cart-ico-btn" onclick="editInvCartLine(${idx})" title="تعديل السطر">${UI_OUTLINE_ICONS.edit}</button>
                <button type="button" class="inv-cart-ico-btn del" onclick="removeInvCartLine(${idx})" title="حذف السطر">${UI_OUTLINE_ICONS.trash}</button>
              </div>
            </div>
          </div>
        `);

        rowsHtml.push(`
          <tr class="${rowCls}">
            <td class="num font-bold">${idx + 1}</td>
            <td>
              <div class="font-bold" style="color:var(--secondary);">${escapeHtml(ln.name)} ${costTag}</div>
              <div class="text-xs text-muted">${unitPill}${baseNote}</div>
            </td>
            <td>
              <div class="inv-cart-inline-stepper">
                <button type="button" class="inv-row-step-btn" onclick="stepInvCartLineQty(${idx}, -1)" aria-label="إنقاص">−</button>
                <span class="inv-row-step-val num">${qtyNumStr}</span>
                <button type="button" class="inv-row-step-btn" onclick="stepInvCartLineQty(${idx}, 1)" aria-label="زيادة">+</button>
              </div>
            </td>
            <td class="num">${prStr}</td>
            <td class="font-bold">${totHtml}</td>
            <td>
              <div class="flex gap-1">
                <button type="button" class="inv-cart-ico-btn" onclick="editInvCartLine(${idx})" title="تعديل السطر">${UI_OUTLINE_ICONS.edit}</button>
                <button type="button" class="inv-cart-ico-btn del" onclick="removeInvCartLine(${idx})" title="حذف السطر">${UI_OUTLINE_ICONS.trash}</button>
              </div>
            </td>
          </tr>
        `);
      });

      listEl.innerHTML = cardsHtml.join('');
      if (tblBody) tblBody.innerHTML = rowsHtml.join('');
    }

    // ---------------- حسم المبلغ / النسبة المئوية (الشراء ومرتجع الشراء فقط) ----------------
    function setInvDiscountMode(mode, keepValue = false) {
      const t = document.getElementById('inv-type')?.value || 'sale';
      const allowPct = (t === 'purchase' || t === 'purchase_return');
      invDiscountMode = (allowPct && mode === 'pct') ? 'pct' : 'amount';

      const btnAmt = document.getElementById('btn-disc-mode-amt');
      const btnPct = document.getElementById('btn-disc-mode-pct');
      const inp = document.getElementById('inv-discount');
      btnAmt?.classList.toggle('active-amt', invDiscountMode === 'amount');
      btnPct?.classList.toggle('active-pct', invDiscountMode === 'pct');
      if (inp) {
        inp.classList.toggle('disc-pct-mode', invDiscountMode === 'pct');
        inp.placeholder = invDiscountMode === 'pct' ? 'النسبة % (مثال: 5)' : '';
        if (!keepValue) inp.value = '';
      }
      pendingInvReqId = null;
      invChangeEditedSide = null;
      recalcInv();
      saveInvoiceDraft();
    }

    function onInvDiscountInput() {
      pendingInvReqId = null;
      invChangeEditedSide = null;
      recalcInv();
      saveInvoiceDraft();
      scheduleServerSaleCostCheck(false, false);
    }

    function onInvPaidInput() {
      pendingInvReqId = null;
      invChangeEditedSide = null;
      recalcInv();
      saveInvoiceDraft();
    }

    function onInvPayRateInput() {
      pendingInvReqId = null;
      recalcInv();
      saveInvoiceDraft();
    }

    function onInvChangeInput(side) {
      invChangeEditedSide = side;
      pendingInvReqId = null;
      const calc = computeInvoiceTotals();
      if (calc.isSale && calc.hasOverpaid) {
        const payRate = calc.payRate;
        const overpaidUsd = calc.curr === 'USD' ? calc.overpaidInvCurr : (calc.overpaidInvCurr / payRate);
        const overpaidSyp = calc.curr === 'SYP' ? calc.overpaidInvCurr : (calc.overpaidInvCurr * payRate);
        if (side === 'usd') {
          const cUsd = Math.max(0, parseNum(document.getElementById('inv-change-usd')?.value));
          const remSyp = Math.max(0, Math.round((overpaidUsd - cUsd) * payRate));
          const sypEl = document.getElementById('inv-change-syp');
          if (sypEl) {
            if (remSyp > 0) setFormattedNumInput(sypEl, remSyp);
            else sypEl.value = '';
          }
        } else if (side === 'syp') {
          const cSyp = Math.max(0, parseNum(document.getElementById('inv-change-syp')?.value));
          const remUsd = Math.max(0, roundClean((overpaidSyp - cSyp) / payRate, 2));
          const usdEl = document.getElementById('inv-change-usd');
          if (usdEl) {
            if (remUsd > 0.004) setFormattedNumInput(usdEl, remUsd);
            else usdEl.value = '';
          }
        }
      }
      recalcInv();
      saveInvoiceDraft();
    }

    // ---------------- الشرائح الاختيارية الذكية (Progressive Disclosure) + التسديد بلمسة واحدة (Square) ----------------
    function toggleInvOptDrawer(key, forceOpen = null) {
      if (key === 'pexp') {
        toggleInvPurchExpPanel(forceOpen);
        return;
      }
      const next = (forceOpen === null) ? !invOptOpen[key] : Boolean(forceOpen);
      invOptOpen[key] = next;
      const drawer = document.getElementById(key === 'disc' ? 'inv-drawer-disc' : 'inv-drawer-notes');
      drawer?.classList.toggle('hidden', !next);
      syncInvOptChipsUI();
      if (next) {
        setTimeout(() => {
          document.getElementById(key === 'disc' ? 'inv-discount' : 'inv-notes')?.focus();
        }, 30);
      }
    }

    function clearAndCloseInvDisc() {
      const el = document.getElementById('inv-discount');
      if (el) el.value = '';
      invOptOpen.disc = false;
      document.getElementById('inv-drawer-disc')?.classList.add('hidden');
      onInvDiscountInput();
    }

    function syncInvOptChipsUI(calc = null) {
      const c = calc || computeInvoiceTotals();
      const chipsRow = document.getElementById('inv-opt-chips-row');
      chipsRow?.classList.toggle('hidden', c.isDraw);
      if (c.isDraw) {
        document.getElementById('inv-drawer-disc')?.classList.add('hidden');
        document.getElementById('inv-pexp-box')?.classList.add('hidden');
        document.getElementById('inv-drawer-notes')?.classList.add('hidden');
        return;
      }

      const discBtn = document.getElementById('inv-chip-disc');
      if (discBtn) {
        const hasDisc = c.discount > 0.0005 || parseNum(document.getElementById('inv-discount')?.value) > 0;
        discBtn.classList.toggle('is-open', Boolean(invOptOpen.disc));
        discBtn.classList.toggle('is-active', hasDisc);
        const fmtInv = v => c.curr === 'SYP' ? fmtSyp(v, 0) : `$${fmt(v, 2)}`;
        discBtn.textContent = hasDisc
          ? `🏷️ حسم: ${c.effDiscMode === 'pct' ? fmt(c.discountPct, 1) + '%' : fmtInv(c.discount)}`
          : '+ حسم';
      }

      const pexpBtn = document.getElementById('inv-chip-pexp');
      if (pexpBtn) {
        pexpBtn.classList.toggle('hidden', !c.isPurchase);
        const hasPexp = c.isPurchase && (c.pExpSyp > 0.5 || c.pExpUsd > 0.004);
        pexpBtn.classList.toggle('is-open', Boolean(invPurchExpExpanded));
        pexpBtn.classList.toggle('is-active', hasPexp);
        if (hasPexp) {
          const pts = [];
          if (c.pExpSyp > 0.5) pts.push(fmtSyp(c.pExpSyp, 0));
          if (c.pExpUsd > 0.004) pts.push(`$${fmt(c.pExpUsd, 2)}`);
          pexpBtn.textContent = `🚚 مصاريف: +${pts.join(' + ')}`;
        } else {
          pexpBtn.textContent = '+ مصاريف شراء';
        }
      }

      const notesBtn = document.getElementById('inv-chip-notes');
      if (notesBtn) {
        const hasNote = Boolean((document.getElementById('inv-notes')?.value || '').trim());
        notesBtn.classList.toggle('is-open', Boolean(invOptOpen.notes));
        notesBtn.classList.toggle('is-active', hasNote);
        notesBtn.textContent = hasNote ? '📝 ملاحظة ✓' : '+ ملاحظة';
      }
    }

    function applyInvSettleValuesForCurrentMode(netVal, curr) {
      const sypEl = document.getElementById('inv-paid-syp');
      const usdEl = document.getElementById('inv-paid-usd');
      if (invSettleMode === 'cash') {
        if (netVal > 0.0001) {
          if (curr === 'SYP') {
            setFormattedNumInput(sypEl, roundClean(netVal, 0));
            if (usdEl) usdEl.value = '';
          } else {
            setFormattedNumInput(usdEl, roundClean(netVal, 3));
            if (sypEl) sypEl.value = '';
          }
        } else {
          if (sypEl) sypEl.value = '';
          if (usdEl) usdEl.value = '';
        }
        ['inv-paid-usd-rate', 'inv-change-usd', 'inv-change-syp'].forEach(id => {
          const el = document.getElementById(id);
          if (el) el.value = '';
        });
        invChangeEditedSide = null;
      } else if (invSettleMode === 'credit') {
        ['inv-paid-syp', 'inv-paid-usd', 'inv-paid-usd-rate', 'inv-change-usd', 'inv-change-syp'].forEach(id => {
          const el = document.getElementById(id);
          if (el) el.value = '';
        });
        invChangeEditedSide = null;
      }
    }

    function setInvSettleMode(mode, { silent = false, skipSave = false } = {}) {
      const next = ['cash', 'credit', 'mixed'].includes(mode) ? mode : '';
      document.getElementById('inv-quick-settle-tabs')?.classList.remove('needs-choice');
      if (next === 'credit' && !silent) {
        const pid = Number(document.getElementById('inv-party-sel')?.value || 0);
        if (!pid) {
          const t = document.getElementById('inv-type')?.value || 'sale';
          const lbl = (t === 'purchase' || t === 'purchase_return') ? 'المورد' : 'الزبون';
          toast(`الفاتورة الآجلة تتطلب اختيار ${lbl} أولاً — تم فتح الترويسة للاختيار`, 'warning');
          setInvHeaderExpanded(true);
          setTimeout(() => document.getElementById('inv-party-sel')?.focus(), 60);
        }
      }
      invSettleMode = next;
      const pre = computeInvoiceTotals();
      applyInvSettleValuesForCurrentMode(pre.net, pre.curr);
      pendingInvReqId = null;
      recalcInv();
      if (!skipSave) saveInvoiceDraft();
      if (next === 'mixed' && !silent) {
        setTimeout(() => {
          const f = document.getElementById(pre.curr === 'USD' ? 'inv-paid-usd' : 'inv-paid-syp');
          if (f && !f.disabled) f.focus();
        }, 40);
      }
    }

    // ---------------- مصاريف الشراء المرسملة (مطوية افتراضياً في فاتورة الشراء فقط) ----------------
    function toggleInvPurchExpPanel(forceOpen = null) {
      invPurchExpExpanded = (forceOpen === null) ? !invPurchExpExpanded : Boolean(forceOpen);
      const box = document.getElementById('inv-pexp-box');
      const isPurch = (document.getElementById('inv-type')?.value === 'purchase') && !(invPayMode === 'owner_draw' && canUseOwnerDrawMode());
      if (box) box.classList.toggle('hidden', !isPurch || !invPurchExpExpanded);
      const arr = document.getElementById('inv-pexp-arrow');
      if (arr) arr.textContent = invPurchExpExpanded ? '▾' : '◂';
      syncInvOptChipsUI();
    }

    function onInvPurchExpInput() {
      pendingInvReqId = null;
      recalcInv();
      saveInvoiceDraft();
    }

    function computeInvoiceTotals() {
      const curr = document.getElementById('inv-curr')?.value || 'SYP';
      const rate = Math.max(1, Number(storeCfg.exchange_rate || 15000));
      const baseType = document.getElementById('inv-type')?.value || 'sale';
      const isDraw = (invPayMode === 'owner_draw' && canUseOwnerDrawMode());
      const invType = isDraw ? 'owner_draw' : baseType;
      const isSale = (invType === 'sale');
      const isPurchase = (invType === 'purchase');
      const allowPctDisc = (invType === 'purchase' || invType === 'purchase_return');

      let effectiveLines = invCart.slice();
      if (!effectiveLines.length) {
        const pendingLine = readCurrentEntryLine();
        if (pendingLine) effectiveLines = [pendingLine];
      }

      let drawCostUsd = 0;
      const zeroCostNames = [];
      effectiveLines.forEach(ln => {
        const it = itemsList.find(x => x.id === ln.item_id);
        const cUsd = Number(it?.avg_cost_usd || 0);
        if (cUsd <= 0) zeroCostNames.push(ln.name);
        drawCostUsd += Number(ln.qty || 0) * cUsd;
      });
      const drawCostSyp = Math.round(drawCostUsd * rate);

      const hasLines = effectiveLines.length > 0;
      const subtotal = isDraw
        ? (curr === 'USD' ? roundClean(drawCostUsd, 3) : drawCostSyp)
        : effectiveLines.reduce((acc, ln) => acc + Number(ln.qty * ln.unit_price), 0);
      const hasSubtotal = hasLines && subtotal > 0.0001;

      const effDiscMode = (allowPctDisc && invDiscountMode === 'pct') ? 'pct' : 'amount';
      const rawDiscInp = (isDraw || !hasSubtotal) ? 0 : Math.max(0, parseNum(document.getElementById('inv-discount')?.value));
      let discountPct = 0;
      let rawDiscAmt = 0;
      let discExceeds = false;
      if (!isDraw && hasSubtotal) {
        if (effDiscMode === 'pct') {
          discountPct = rawDiscInp;
          discExceeds = discountPct > 100.0001;
          rawDiscAmt = roundClean(subtotal * (Math.min(discountPct, 100) / 100), curr === 'SYP' ? 2 : 4);
        } else {
          rawDiscAmt = rawDiscInp;
          discExceeds = rawDiscAmt > subtotal + 0.001;
        }
      }
      const discount = (isDraw || !hasSubtotal) ? 0 : Math.min(rawDiscAmt, subtotal);
      const net = hasSubtotal ? Math.max(0, roundClean(subtotal - discount, curr === 'SYP' ? 2 : 4)) : 0;

      const allowPay = !isDraw && hasSubtotal && !discExceeds && net > 0.0001;
      const pSyp = allowPay ? Math.max(0, parseNum(document.getElementById('inv-paid-syp')?.value)) : 0;
      const pUsd = allowPay ? Math.max(0, parseNum(document.getElementById('inv-paid-usd')?.value)) : 0;
      const rawPayRate = Math.max(0, parseNum(document.getElementById('inv-paid-usd-rate')?.value));
      const payRate = rawPayRate > 0 ? rawPayRate : rate;
      const paidEq = allowPay ? (curr === 'SYP' ? (pSyp + pUsd * payRate) : (pUsd + pSyp / payRate)) : 0;

      const tol = curr === 'SYP' ? 0.99 : 0.0049;
      let rem = 0;
      let hasOverpaid = false;
      let overpaidInvCurr = 0;
      let changeSyp = 0;
      let changeUsd = 0;
      let changeInvalidMsg = '';
      let overpaidAmt = 0;

      if (allowPay) {
        if (paidEq > net + tol) {
          hasOverpaid = true;
          overpaidInvCurr = paidEq - net;
          if (isSale) {
            if (invChangeEditedSide === null) {
              if (curr === 'SYP') {
                changeSyp = Math.round(overpaidInvCurr);
                changeUsd = 0;
              } else {
                changeUsd = roundClean(overpaidInvCurr, 2);
                changeSyp = 0;
              }
            } else {
              const rawCSyp = Math.max(0, parseNum(document.getElementById('inv-change-syp')?.value));
              const rawCUsd = Math.max(0, parseNum(document.getElementById('inv-change-usd')?.value));
              const overpaidUsd = curr === 'USD' ? overpaidInvCurr : (overpaidInvCurr / payRate);
              const overpaidSyp = curr === 'SYP' ? overpaidInvCurr : (overpaidInvCurr * payRate);
              if (invChangeEditedSide === 'usd') {
                changeUsd = rawCUsd;
                changeSyp = Math.max(0, Math.round((overpaidUsd - changeUsd) * payRate));
                if (changeUsd > overpaidUsd + 0.005) {
                  changeInvalidMsg = `🚫 الباقي المرجع بالدولار ($${fmt(changeUsd, 2)}) يتجاوز إجمالي الباقي المستحق ($${fmt(overpaidUsd, 2)})`;
                }
              } else {
                changeSyp = rawCSyp;
                changeUsd = Math.max(0, roundClean((overpaidSyp - changeSyp) / payRate, 2));
                if (changeSyp > overpaidSyp + 1) {
                  changeInvalidMsg = `🚫 الباقي المرجع بالليرة (${fmtSyp(changeSyp, 0)}) يتجاوز إجمالي الباقي المستحق (${fmtSyp(Math.round(overpaidSyp), 0)})`;
                }
              }
            }
            const netPaidAfterChange = curr === 'SYP'
              ? ((pSyp - changeSyp) + (pUsd - changeUsd) * payRate)
              : ((pUsd - changeUsd) + (pSyp - changeSyp) / payRate);
            const diffCheck = netPaidAfterChange - net;
            if (!changeInvalidMsg && Math.abs(diffCheck) > (curr === 'SYP' ? 2 : 0.01)) {
              if (diffCheck < 0) changeInvalidMsg = '🚫 مجموع الباقي المرجع يتجاوز الزيادة المقبوضة من الزبون';
              else changeInvalidMsg = '🚫 مجموع الباقي المرجع أقل من الزيادة المقبوضة — راجع الحقلين';
            }
            rem = 0;
          } else {
            overpaidAmt = overpaidInvCurr;
            rem = 0;
          }
        } else {
          rem = Math.max(0, net - paidEq);
          if (rem < tol) rem = 0;
        }
      }

      const crossCurrPaid = allowPay && (
        (curr === 'SYP' && (pUsd > 0 || changeUsd > 0))
        || (curr === 'USD' && (pSyp > 0 || changeSyp > 0))
      );

      const pExpSyp = isPurchase ? Math.max(0, parseNum(document.getElementById('inv-pexp-syp')?.value)) : 0;
      const pExpUsd = isPurchase ? Math.max(0, parseNum(document.getElementById('inv-pexp-usd')?.value)) : 0;
      const pExpMethod = isPurchase ? (document.getElementById('inv-pexp-method')?.value || 'value') : 'value';
      const pExpTotalUsd = roundClean((pExpSyp / rate) + pExpUsd, 4);

      return {
        invType, isSale, isPurchase, isDraw, allowPctDisc, effDiscMode,
        curr, rate, payRate, crossCurrPaid, effectiveLines,
        hasLines, hasSubtotal, subtotal, discount, discountPct, rawDiscAmt, discExceeds, net,
        drawCostUsd, drawCostSyp, zeroCostNames,
        pSyp, pUsd, paidEq, rem, hasOverpaid, overpaidInvCurr,
        changeSyp, changeUsd, changeInvalidMsg, overpaidAmt,
        pExpSyp, pExpUsd, pExpMethod, pExpTotalUsd
      };
    }

    function resetInvPaidRateToOfficial() {
      const official = Math.max(1, Number(storeCfg.exchange_rate || 15000));
      setFormattedNumInput('inv-paid-usd-rate', official);
      pendingInvReqId = null;
      recalcInv();
      saveInvoiceDraft();
    }

    function syncInvPayRateBox(calc) {
      const wrap = document.getElementById('inv-pay-rate-wrap');
      const inp = document.getElementById('inv-paid-usd-rate');
      const lbl = document.getElementById('inv-pay-rate-lbl');
      const hint = document.getElementById('inv-pay-rate-hint');
      if (!wrap || !inp) return;

      if (!calc.crossCurrPaid) {
        wrap.classList.add('hidden');
        wrap.classList.remove('warn');
        return;
      }

      const wasHidden = wrap.classList.contains('hidden');
      wrap.classList.remove('hidden');
      if ((wasHidden || !inp.value.trim()) && document.activeElement !== inp) {
        setFormattedNumInput(inp, calc.rate);
        calc.payRate = calc.rate;
      }

      if (lbl) {
        lbl.textContent = '💱 سعر الصرف الفعلي (ل.س / $)';
      }

      const devPct = Math.abs(calc.payRate - calc.rate) / calc.rate;
      const isHighDev = devPct > 0.05;
      wrap.classList.toggle('warn', isHighDev);

      if (hint) {
        const netUsd = roundClean(calc.pUsd - calc.changeUsd, 3);
        const netSyp = Math.round(calc.pSyp - calc.changeSyp);
        const eqTxt = calc.curr === 'SYP'
          ? `صافي الدولار بالصندوق: ${netUsd < 0 ? '-' : ''}$${fmt(Math.abs(netUsd), 2)} = ${netUsd < 0 ? '-' : ''}${fmtSyp(Math.round(Math.abs(netUsd) * calc.payRate), 0)}`
          : `صافي الليرة بالصندوق: ${netSyp < 0 ? '-' : ''}${fmtSyp(Math.abs(netSyp), 0)} = ${netSyp < 0 ? '-' : ''}$${fmt(Math.abs(netSyp) / calc.payRate, 2)}`;
        const warnTxt = isHighDev ? ` • ⚠️ يختلف بنسبة ${fmt(devPct * 100, 1)}% عن الرسمي` : '';
        hint.textContent = `${eqTxt} (الرسمي: ${fmtSyp(calc.rate, 0)})${warnTxt}`;
      }
    }

    function recalcInv() {
      let calc = computeInvoiceTotals();
      // في وضع «نقدي كامل» نُبقي حقل المدفوع مطابقاً تلقائياً لصافي الفاتورة لتسريع الترحيل بضغطة واحدة
      if (!calc.isDraw && invSettleMode === 'cash') {
        applyInvSettleValuesForCurrentMode(calc.net, calc.curr);
        calc = computeInvoiceTotals();
      } else if (!calc.isDraw && invSettleMode === 'credit') {
        applyInvSettleValuesForCurrentMode(0, calc.curr);
        calc = computeInvoiceTotals();
      }
      const fmtInv = v => calc.curr === 'SYP' ? fmtSyp(v, 0) : `$${fmt(v, 3)}`;

      const plainDiscLbl = document.getElementById('inv-disc-plain-lbl');
      if (plainDiscLbl) {
        plainDiscLbl.textContent = calc.curr === 'USD' ? '🏷️ الحسم ($)' : '🏷️ الحسم (ل.س)';
        plainDiscLbl.classList.toggle('hidden', calc.allowPctDisc);
      }
      document.getElementById('inv-disc-toggle-wrap')?.classList.toggle('hidden', !calc.allowPctDisc);
      document.getElementById('btn-disc-mode-amt')?.classList.toggle('active-amt', calc.effDiscMode === 'amount');
      document.getElementById('btn-disc-mode-pct')?.classList.toggle('active-pct', calc.effDiscMode === 'pct');

      const lockDiscount = calc.isDraw || !calc.hasSubtotal;
      const lockPayment = lockDiscount || calc.discExceeds || calc.net <= 0.0001;

      const discEl = document.getElementById('inv-discount');
      const discHintEl = document.getElementById('inv-disc-pct-hint');
      const discErrEl = document.getElementById('inv-disc-err');
      const paidSypEl = document.getElementById('inv-paid-syp');
      const paidUsdEl = document.getElementById('inv-paid-usd');
      const payRateEl = document.getElementById('inv-paid-usd-rate');
      const payFullBtn = document.getElementById('btn-inv-pay-full');

      if (discEl) {
        discEl.disabled = lockDiscount;
        discEl.classList.toggle('disc-pct-mode', calc.effDiscMode === 'pct');
        if (!calc.hasLines && discEl.value) discEl.value = '';
      }
      if (discHintEl) {
        if (calc.effDiscMode === 'pct' && calc.discountPct > 0 && !calc.discExceeds && calc.hasSubtotal) {
          discHintEl.textContent = `قيمة الحسم (${fmt(calc.discountPct, 2)}%): ${fmtInv(calc.discount)}`;
          discHintEl.classList.remove('hidden');
        } else {
          discHintEl.classList.add('hidden');
        }
      }
      if (discErrEl) {
        discErrEl.textContent = calc.effDiscMode === 'pct'
          ? '🚫 نسبة الحسم يجب أن تكون بين 0% و 100%'
          : '🚫 قيمة الحسم لا يمكن أن تتجاوز المجموع الفرعي للفاتورة';
        discErrEl.classList.toggle('hidden', !calc.discExceeds);
        if (calc.discExceeds && !invOptOpen.disc) {
          invOptOpen.disc = true;
          document.getElementById('inv-drawer-disc')?.classList.remove('hidden');
        }
      }

      if (paidSypEl) {
        paidSypEl.disabled = lockPayment;
        if (lockPayment && !calc.discExceeds && paidSypEl.value) paidSypEl.value = '';
      }
      if (paidUsdEl) {
        paidUsdEl.disabled = lockPayment;
        if (lockPayment && !calc.discExceeds && paidUsdEl.value) paidUsdEl.value = '';
      }
      if (payRateEl) {
        payRateEl.disabled = lockPayment;
        if (lockPayment && payRateEl.value) payRateEl.value = '';
      }
      if (payFullBtn) payFullBtn.disabled = lockPayment;

      const psLbl = document.getElementById('inv-paid-syp-lbl');
      const puLbl = document.getElementById('inv-paid-usd-lbl');
      if (psLbl) psLbl.textContent = calc.isSale ? 'المقبوض بالليرة (ل.س)' : 'المدفوع بالليرة (ل.س)';
      if (puLbl) puLbl.textContent = calc.isSale ? 'المقبوض بالدولار ($)' : 'المدفوع بالدولار ($)';

      syncInvPayRateBox(calc);

      const subEl = document.getElementById('inv-sub-lbl');
      if (subEl) subEl.textContent = fmtInv(calc.subtotal);
      document.getElementById('inv-net-lbl').textContent = fmtInv(calc.net);
      document.getElementById('inv-rem-lbl').textContent = fmtInv(calc.rem);

      const isUsdInv = (calc.curr === 'USD' && !calc.isDraw);
      const effDispRate = calc.payRate || calc.rate;
      const netSypEqEl = document.getElementById('inv-net-syp-eq');
      if (netSypEqEl) {
        if (isUsdInv && calc.net > 0.0001) {
          netSypEqEl.textContent = `≈ ${fmtSyp(roundSypByStep(calc.net * effDispRate), 0)}`;
          netSypEqEl.classList.remove('hidden');
        } else {
          netSypEqEl.classList.add('hidden');
        }
      }
      const remSypEqEl = document.getElementById('inv-rem-syp-eq');
      if (remSypEqEl) {
        if (isUsdInv && calc.rem > 0.0001) {
          remSypEqEl.textContent = `(≈ ${fmtSyp(roundSypByStep(calc.rem * effDispRate), 0)})`;
          remSypEqEl.classList.remove('hidden');
        } else {
          remSypEqEl.classList.add('hidden');
        }
      }
      const paySypBtn = document.getElementById('btn-inv-pay-syp');
      if (paySypBtn) {
        paySypBtn.classList.toggle('hidden', !(isUsdInv && calc.net > 0.0001));
        paySypBtn.disabled = lockPayment;
      }

      const remTitleEl = document.getElementById('inv-rem-title');
      if (remTitleEl) {
        remTitleEl.textContent = calc.invType === 'purchase'
          ? 'المتبقي ذمة للمورد:'
          : calc.invType === 'sale_return'
            ? 'المتبقي ذمة للزبون:'
            : calc.invType === 'purchase_return'
              ? 'المتبقي ذمة على المورد:'
              : 'المتبقي ذمة (آجل):';
      }
      if (payFullBtn) {
        payFullBtn.textContent = calc.invType === 'sale_return'
          ? 'رد كامل نقداً'
          : calc.invType === 'purchase_return'
            ? 'استرداد كامل نقداً'
            : 'تسديد كامل نقداً';
      }

      const drawCostEl = document.getElementById('inv-draw-cost-lbl');
      if (drawCostEl) {
        drawCostEl.textContent = `${fmtSyp(calc.drawCostSyp, 0)} ($${fmt(calc.drawCostUsd, 2)})`;
      }
      const zeroWarn = document.getElementById('inv-draw-zero-warn');
      if (zeroWarn) {
        if (calc.isDraw && calc.zeroCostNames.length > 0) {
          zeroWarn.textContent = `⚠️ تنبيه: تكلفة (${calc.zeroCostNames.slice(0, 3).join('، ')}) تساوي 0 حالياً — ستنقص الكمية من المخزن بقيمة صفر حتى تُسجّل لها فاتورة شراء.`;
          zeroWarn.classList.remove('hidden');
        } else {
          zeroWarn.classList.add('hidden');
        }
      }

      const remBar = document.getElementById('inv-rem-bar');
      const chgBar = document.getElementById('inv-change-bar');
      const chgLbl = document.getElementById('inv-change-lbl');
      const chgUsdEl = document.getElementById('inv-change-usd');
      const chgSypEl = document.getElementById('inv-change-syp');
      const chgErrEl = document.getElementById('inv-change-err');
      const overBar = document.getElementById('inv-overpay-bar');
      const overTxt = document.getElementById('inv-overpay-txt');

      if (calc.isSale && calc.net > 0.0001 && calc.hasOverpaid) {
        remBar?.classList.add('hidden');
        overBar?.classList.add('hidden');
        chgBar?.classList.remove('hidden');
        if (chgLbl) chgLbl.textContent = fmtInv(calc.overpaidInvCurr);
        if (chgUsdEl && document.activeElement !== chgUsdEl) {
          if (calc.changeUsd > 0.004) setFormattedNumInput(chgUsdEl, calc.changeUsd);
          else chgUsdEl.value = '';
        }
        if (chgSypEl && document.activeElement !== chgSypEl) {
          if (calc.changeSyp > 0.5) setFormattedNumInput(chgSypEl, calc.changeSyp);
          else chgSypEl.value = '';
        }
        if (chgErrEl) {
          chgErrEl.textContent = calc.changeInvalidMsg || '';
          chgErrEl.classList.toggle('hidden', !calc.changeInvalidMsg);
        }
      } else if (!calc.isSale && !calc.isDraw && calc.overpaidAmt > 0) {
        remBar?.classList.add('hidden');
        chgBar?.classList.add('hidden');
        overBar?.classList.remove('hidden');
        if (overTxt) overTxt.textContent = `🚫 المدفوع يتجاوز صافي الفاتورة بـ ${fmtInv(calc.overpaidAmt)}`;
        if (chgUsdEl) chgUsdEl.value = '';
        if (chgSypEl) chgSypEl.value = '';
      } else {
        remBar?.classList.remove('hidden');
        chgBar?.classList.add('hidden');
        overBar?.classList.add('hidden');
        if (chgUsdEl && chgUsdEl.value) chgUsdEl.value = '';
        if (chgSypEl && chgSypEl.value) chgSypEl.value = '';
        invChangeEditedSide = null;
      }

      // إظهار المجموع الفرعي والحسم في بطاقة الملخص فقط عند وجود حسم فعلي
      const hasDiscVal = !calc.isDraw && calc.discount > 0.0005;
      document.getElementById('inv-sum-sub-row')?.classList.toggle('hidden', !hasDiscVal);
      document.getElementById('inv-sum-disc-row')?.classList.toggle('hidden', !hasDiscVal);
      const sdValEl = document.getElementById('inv-sum-disc-val');
      if (sdValEl) sdValEl.textContent = `−${fmtInv(calc.discount)}`;
      const sdLblEl = document.getElementById('inv-sum-disc-lbl');
      if (sdLblEl) sdLblEl.textContent = calc.effDiscMode === 'pct' && calc.discountPct > 0 ? `الحسم (${fmt(calc.discountPct, 1)}%)` : 'الحسم';

      // مزامنة أزرار التسديد السريعة الثلاثة (Square Signature)
      document.getElementById('btn-settle-cash')?.classList.toggle('active', invSettleMode === 'cash');
      const credTab = document.getElementById('btn-settle-credit');
      if (credTab) {
        credTab.classList.toggle('active', invSettleMode === 'credit');
        credTab.classList.toggle('is-credit', invSettleMode === 'credit');
      }
      document.getElementById('btn-settle-mixed')?.classList.toggle('active', invSettleMode === 'mixed');

      const mixedWrap = document.getElementById('inv-mixed-pay-wrap');
      if (mixedWrap) mixedWrap.classList.toggle('hidden', invSettleMode !== 'mixed');
      const cashPill = document.getElementById('inv-cash-full-pill');
      if (cashPill) cashPill.classList.toggle('hidden', invSettleMode !== 'cash' || !calc.hasLines);
      const paySypCashBtn = document.getElementById('btn-inv-pay-syp-cash');
      if (paySypCashBtn) {
        paySypCashBtn.classList.toggle('hidden', !(isUsdInv && calc.net > 0.0001 && invSettleMode === 'cash'));
        paySypCashBtn.disabled = lockPayment;
      }

      const settlePrompt = document.getElementById('inv-settle-prompt');
      if (settlePrompt) settlePrompt.classList.toggle('hidden', !calc.hasLines || calc.isDraw || Boolean(invSettleMode));

      if (remBar && ((invSettleMode === 'cash' && calc.rem <= 0.005) || !invSettleMode)) {
        remBar.classList.add('hidden');
      }

      const pexpBox = document.getElementById('inv-pexp-box');
      if (pexpBox) {
        pexpBox.classList.toggle('hidden', !calc.isPurchase || !invPurchExpExpanded);
        if (calc.isPurchase) {
          const bdg = document.getElementById('inv-pexp-badge');
          const prev = document.getElementById('inv-pexp-preview');
          const parts = [];
          if (calc.pExpSyp > 0.5) parts.push(fmtSyp(calc.pExpSyp, 0));
          if (calc.pExpUsd > 0.005) parts.push(`$${fmt(calc.pExpUsd, 2)}`);
          if (bdg) bdg.textContent = parts.length ? parts.join(' + ') : '0';
          if (prev) {
            if (calc.pExpTotalUsd > 0.0005) {
              const methodLbl = calc.pExpMethod === 'qty' ? 'حسب الكمية' : 'حسب القيمة';
              prev.textContent = `إجمالي المرسمل على المخزون: ${fmtReportMoney(calc.pExpTotalUsd, getSmartReportCurrency(), calc.rate)} (${methodLbl}) — يُخصم من الصندوق ولا يدخل على المورد`;
              prev.classList.remove('hidden');
            } else {
              prev.classList.add('hidden');
            }
          }
        }
      }

      syncInvOptChipsUI(calc);

      const previewBtn = document.getElementById('btn-preview-inv');
      const mobPreviewBtn = document.getElementById('btn-mob-preview-inv');
      if (previewBtn) previewBtn.disabled = !calc.hasLines;
      if (mobPreviewBtn) mobPreviewBtn.disabled = !calc.hasLines;

      const blocked = !calc.hasLines || calc.discExceeds || Boolean(calc.changeInvalidMsg) || (!calc.isDraw && !calc.isSale && calc.overpaidAmt > 0);
      const cnt = calc.effectiveLines.length;
      const postBtn = document.getElementById('btn-post-inv');
      const mobPostBtn = document.getElementById('btn-mob-post-inv');
      if (!invPostingInProgress) {
        if (postBtn) {
          postBtn.disabled = blocked;
          postBtn.textContent = calc.isDraw
            ? (cnt > 0 ? `👤 ترحيل مسحوبات (${fmt(cnt, 0)})` : '👤 ترحيل مسحوبات شخصية')
            : (cnt > 0 ? `✅ ترحيل الفاتورة (${fmt(cnt, 0)})` : '✅ ترحيل الفاتورة');
        }
        if (mobPostBtn) {
          mobPostBtn.disabled = blocked;
          mobPostBtn.textContent = calc.isDraw ? '👤 ترحيل سحب' : '✅ ترحيل الفاتورة';
        }
      }

      // تحديث الشريط السفلي الملتصق على الموبايل
      const mobNetEl = document.getElementById('inv-mob-net');
      if (mobNetEl) mobNetEl.innerHTML = fmtSmartMoneyHtml(calc.net, calc.curr);
      const mobCntEl = document.getElementById('inv-mob-cnt');
      if (mobCntEl) {
        const settleLbl = calc.isDraw ? 'مسحوبات بالتكلفة' : (invSettleMode === 'cash' ? 'نقدي كامل' : (invSettleMode === 'credit' ? 'آجل' : (invSettleMode === 'mixed' ? 'دفع مختلط' : 'اختر طريقة التسديد')));
        mobCntEl.textContent = `${fmt(cnt, 0)} ${cnt === 1 ? 'مادة' : 'مواد'} • ${settleLbl}`;
      }
    }

    function payFullInvoiceCash() {
      const calc = computeInvoiceTotals();
      if (calc.net <= 0) {
        toast('أضف مادة واحدة على الأقل أولاً', 'error');
        return;
      }
      invSettleMode = 'cash';
      if (calc.curr === 'SYP') {
        setFormattedNumInput('inv-paid-syp', roundClean(calc.net, 0));
        const usdEl = document.getElementById('inv-paid-usd');
        if (usdEl) usdEl.value = '';
      } else {
        setFormattedNumInput('inv-paid-usd', roundClean(calc.net, 3));
        const sypEl = document.getElementById('inv-paid-syp');
        if (sypEl) sypEl.value = '';
      }
      ['inv-paid-usd-rate', 'inv-change-usd', 'inv-change-syp'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = '';
      });
      invChangeEditedSide = null;
      pendingInvReqId = null;
      recalcInv();
      saveInvoiceDraft();
    }

    function payFullInvoiceSyp() {
      const calc = computeInvoiceTotals();
      if (calc.net <= 0) {
        toast('أضف مادة واحدة على الأقل أولاً', 'error');
        return;
      }
      invSettleMode = 'mixed';
      const rate = Math.max(1, calc.payRate || calc.rate || getOfficialRate());
      const sypNeeded = Math.round(calc.curr === 'USD' ? (calc.net * rate) : calc.net);
      setFormattedNumInput('inv-paid-syp', sypNeeded);
      const usdEl = document.getElementById('inv-paid-usd');
      if (usdEl) usdEl.value = '';
      if (calc.curr === 'USD') {
        const rateEl = document.getElementById('inv-paid-usd-rate');
        if (rateEl && !rateEl.value.trim()) setFormattedNumInput(rateEl, rate);
      }
      ['inv-change-usd', 'inv-change-syp'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = '';
      });
      invChangeEditedSide = null;
      pendingInvReqId = null;
      recalcInv();
      saveInvoiceDraft();
    }

    function getInvDraftKey(mode = activeInvoiceMode) {
      if (!me?.store_id || !me?.id) return '';
      return `sky_draft_inv_${me.store_id}_${me.id}_${mode || 'sales'}`;
    }

    function saveInvoiceDraft() {
      const key = getInvDraftKey();
      if (!key) return;
      try {
        const draft = {
          invType: document.getElementById('inv-type')?.value || (activeInvoiceMode === 'purchases' ? 'purchase' : 'sale'),
          payMode: invPayMode,
          settleMode: invSettleMode,
          partyId: document.getElementById('inv-party-sel')?.value || '',
          curr: document.getElementById('inv-curr')?.value || 'SYP',
          tier: document.getElementById('inv-tier')?.value || 'retail',
          notes: document.getElementById('inv-notes')?.value || '',
          discountMode: invDiscountMode,
          discount: document.getElementById('inv-discount')?.value || '',
          cart: invCart,
          lineUnitMode: invLineUnitMode,
          itemId: document.getElementById('inv-item-sel')?.value || '',
          qty: document.getElementById('inv-qty')?.value || '',
          price: document.getElementById('inv-price')?.value || '',
          total: document.getElementById('inv-total')?.value || '',
          paidSyp: document.getElementById('inv-paid-syp')?.value || '',
          paidUsd: document.getElementById('inv-paid-usd')?.value || '',
          paidUsdRate: document.getElementById('inv-paid-usd-rate')?.value || '',
          changeSyp: document.getElementById('inv-change-syp')?.value || '',
          changeUsd: document.getElementById('inv-change-usd')?.value || '',
          changeEditedSide: invChangeEditedSide,
          pExpSyp: document.getElementById('inv-pexp-syp')?.value || '',
          pExpUsd: document.getElementById('inv-pexp-usd')?.value || '',
          pExpMethod: document.getElementById('inv-pexp-method')?.value || 'value',
          retReason: document.getElementById('inv-ret-reason')?.value || '',
          invDate: (me?.role === 'owner') ? (document.getElementById('inv-date')?.value || '') : ''
        };
        const hasAny = Boolean(invCart.length || draft.payMode === 'owner_draw' || draft.qty || draft.total || draft.discount || draft.paidSyp || draft.paidUsd || draft.pExpSyp || draft.pExpUsd || draft.partyId || draft.retReason || draft.notes);
        if (hasAny) localStorage.setItem(key, JSON.stringify(draft));
        else localStorage.removeItem(key);
        return true;
      } catch {
        return false;
      }
    }

    function clearInvoiceDraft(mode = activeInvoiceMode) {
      const key = getInvDraftKey(mode);
      if (!key) return;
      try { localStorage.removeItem(key); } catch {}
    }

    function restoreInvoiceDraft(mode = activeInvoiceMode) {
      const key = getInvDraftKey(mode);
      if (!key) return;
      try {
        const raw = localStorage.getItem(key);
        if (!raw) return;
        const d = JSON.parse(raw);
        if (!d) return;
        const typeSel = document.getElementById('inv-type');
        if (typeSel && Array.from(typeSel.options).some(o => o.value === d.invType)) {
          typeSel.value = d.invType;
          onInvTypeSwitch();
        }
        const partySel = document.getElementById('inv-party-sel');
        if (partySel && d.partyId && Array.from(partySel.options).some(o => o.value === String(d.partyId))) {
          partySel.value = String(d.partyId);
          onInvPartyChosen(false);
        }
        const currSel = document.getElementById('inv-curr');
        if (currSel && d.curr) { currSel.value = d.curr; lastInvCurrency = d.curr; }
        const tierSel = document.getElementById('inv-tier');
        if (tierSel && d.tier) tierSel.value = d.tier;
        if (d.notes && document.getElementById('inv-notes')) document.getElementById('inv-notes').value = d.notes;
        if (d.discountMode) setInvDiscountMode(d.discountMode, true);
        if (d.discount && document.getElementById('inv-discount')) document.getElementById('inv-discount').value = d.discount;
        if (Array.isArray(d.cart)) invCart = d.cart;

        const restoredIt = d.itemId ? itemsList.find(it => String(it.id) === String(d.itemId)) : null;
        if (restoredIt) {
          invLineUnitMode = (d.lineUnitMode === 'sub' && getItemSubUnitMeta(restoredIt).enabled) ? 'sub' : 'base';
          setItemPickerValue('inv', d.itemId, false);
          refreshInvUnitModeBarUI(restoredIt);
          syncInvEntryFieldLocks(restoredIt);
        } else {
          invLineUnitMode = 'base';
          refreshInvUnitModeBarUI(null);
          syncInvEntryFieldLocks(null);
        }
        if (d.qty) document.getElementById('inv-qty').value = d.qty;
        if (d.price) document.getElementById('inv-price').value = d.price;
        if (d.total) document.getElementById('inv-total').value = d.total;
        if (restoredIt) syncInvEntryFieldLocks(restoredIt);
        if (d.paidSyp) document.getElementById('inv-paid-syp').value = d.paidSyp;
        if (d.paidUsd) document.getElementById('inv-paid-usd').value = d.paidUsd;
        if (d.paidUsdRate && document.getElementById('inv-paid-usd-rate')) document.getElementById('inv-paid-usd-rate').value = d.paidUsdRate;
        invChangeEditedSide = d.changeEditedSide || null;
        if (d.changeSyp && document.getElementById('inv-change-syp')) document.getElementById('inv-change-syp').value = d.changeSyp;
        if (d.changeUsd && document.getElementById('inv-change-usd')) document.getElementById('inv-change-usd').value = d.changeUsd;
        if (d.pExpSyp && document.getElementById('inv-pexp-syp')) document.getElementById('inv-pexp-syp').value = d.pExpSyp;
        if (d.pExpUsd && document.getElementById('inv-pexp-usd')) document.getElementById('inv-pexp-usd').value = d.pExpUsd;
        if (d.pExpMethod && document.getElementById('inv-pexp-method')) document.getElementById('inv-pexp-method').value = d.pExpMethod;
        if (d.pExpSyp || d.pExpUsd) toggleInvPurchExpPanel(true);
        if (d.retReason) document.getElementById('inv-ret-reason').value = d.retReason;
        const dtEl = document.getElementById('inv-date');
        if (dtEl) { const td = serverTodayStr || todayIso(); dtEl.max = td; dtEl.value = (me?.role === 'owner' && d.invDate && d.invDate <= td) ? d.invDate : td; }
        invSettleMode = ['cash', 'credit', 'mixed'].includes(d.settleMode) ? d.settleMode : '';
        invOptOpen = {
          disc: Boolean(d.discount && parseNum(d.discount) > 0),
          notes: Boolean(d.notes && String(d.notes).trim())
        };
        document.getElementById('inv-drawer-disc')?.classList.toggle('hidden', !invOptOpen.disc);
        document.getElementById('inv-drawer-notes')?.classList.toggle('hidden', !invOptOpen.notes);
        setInvPayMode(d.payMode === 'owner_draw' ? 'owner_draw' : 'normal', true);
        updateInvHeaderSummary();
        renderInvCart();
        recalcInv();
      } catch {}
    }

    function resetInvoiceFormToModeDefault(clearSavedDraft = true) {
      pendingInvReqId = null;
      invCart = [];
      invEditLineIdx = -1;
      invLineUnitMode = 'base';
      refreshInvUnitModeBarUI(null);
      syncInvEntryFieldLocks(null);
      invPayMode = 'normal';
      invSettleMode = '';
      invServerCostStatusMap.clear();
      document.getElementById('inv-quick-settle-tabs')?.classList.remove('needs-choice');
      invOptOpen = { disc: false, notes: false };
      document.getElementById('inv-drawer-disc')?.classList.add('hidden');
      document.getElementById('inv-drawer-notes')?.classList.add('hidden');
      invDiscountMode = 'amount';
      invChangeEditedSide = null;
      lastInvCurrency = 'SYP';
      if (clearSavedDraft) clearInvoiceDraft();
      setInvHeaderExpanded(false);
      toggleInvPurchExpPanel(false);
      buildInvoiceTypeOptions(me?.role === 'owner', activeInvoiceMode);
      const partySel = document.getElementById('inv-party-sel');
      if (partySel) partySel.value = '';
      const currSel = document.getElementById('inv-curr');
      if (currSel) currSel.value = 'SYP';
      const tierSel = document.getElementById('inv-tier');
      if (tierSel) tierSel.value = 'retail';
      const pexpM = document.getElementById('inv-pexp-method');
      if (pexpM) pexpM.value = 'value';
      const invDtEl = document.getElementById('inv-date');
      if (invDtEl) { const td = serverTodayStr || todayIso(); invDtEl.max = td; invDtEl.value = td; }
      ['inv-qty', 'inv-price', 'inv-total', 'inv-discount', 'inv-paid-syp', 'inv-paid-usd', 'inv-paid-usd-rate', 'inv-change-syp', 'inv-change-usd', 'inv-pexp-syp', 'inv-pexp-usd', 'inv-ret-reason', 'inv-notes', 'inv-orig-inv-sel'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = '';
      });
      document.getElementById('btn-add-inv-line').textContent = '➕ إضافة';
      document.getElementById('btn-cancel-edit-line')?.classList.add('hidden');
      document.getElementById('inv-party-bal-hint')?.classList.add('hidden');
      setInvDiscountMode('amount', true);
      setInvPayMode('normal', true);
      setItemPickerValue('inv', '', false);
      renderInvCart();
      recalcInv();
    }

    function resetInvoiceFormToSaleDefault() {
      resetInvoiceFormToModeDefault(true);
    }

    async function postStoreInvoice() {
      if (invEditLineIdx >= 0) {
        if (!addOrUpdateInvCartLine()) return;
      }
      let linesToPost = invCart.slice();
      if (!linesToPost.length) {
        const single = readCurrentEntryLine();
        if (single) linesToPost = [single];
      }

      if (!linesToPost.length) {
        toast('أضف مادة واحدة على الأقل إلى الفاتورة', 'error');
        return;
      }
      // v131: الإبقاء على تسلسل البنود كما أدخلها المستخدم تماماً دون دمج تلقائي عند الترحيل

      for (const ln of linesToPost) {
        if (!ln.allow_decimals && !Number.isInteger(ln.qty)) {
          toast(`المادة "${ln.name}" لا تقبل الكسور — يرجى تعديل الكمية لعدد صحيح`, 'error');
          return;
        }
      }

      const calc = computeInvoiceTotals();
      const stockGuard = checkCumulativeInvoiceStockGuard(linesToPost, calc.invType);
      if (!stockGuard.ok) {
        toast(stockGuard.message, 'error');
        return;
      }
      if (!calc.isDraw && calc.discExceeds) {
        toast(calc.effDiscMode === 'pct' ? 'نسبة الحسم يجب أن تكون بين 0% و 100%' : 'قيمة الحسم لا يمكن أن تتجاوز المجموع الفرعي للفاتورة', 'error');
        return;
      }
      if (calc.changeInvalidMsg) {
        toast(calc.changeInvalidMsg.replace(/^🚫\s*/, ''), 'error');
        return;
      }
      if (!calc.isDraw && !calc.isSale && calc.overpaidAmt > 0) {
        toast('المبلغ المدفوع أكبر من صافي الفاتورة — الباقي المرجع متاح في فواتير البيع فقط', 'error');
        return;
      }
      if (calc.isDraw && calc.zeroCostNames.length > 0) {
        const ok = await skyConfirm(
          `تنبيه: المواد التالية تكلفتها المسجّلة 0 حالياً:\n${calc.zeroCostNames.join('، ')}\nستخرج من المخزن دون قيمة مالية في المسحوبات حتى تُسجّل لها فاتورة شراء. هل تريد المتابعة؟`
        );
        if (!ok) return;
      }

      const partyId = calc.isDraw ? null : (Number(document.getElementById('inv-party-sel').value || 0) || null);
      const tier = document.getElementById('inv-tier').value;
      const retReason = (document.getElementById('inv-ret-reason')?.value || '').trim();
      const notes = (document.getElementById('inv-notes')?.value || '').trim();

      if ((calc.invType === 'sale_return' || calc.invType === 'purchase_return') && !retReason) {
        toast('يرجى كتابة سبب المرتجع أولاً', 'error');
        document.getElementById('inv-ret-reason')?.focus();
        return;
      }

      // خيار 2-ب: إلزام الاختيار الواعي لطريقة التسديد قبل الترحيل
      if (!calc.isDraw && !invSettleMode) {
        const tabsEl = document.getElementById('inv-quick-settle-tabs');
        tabsEl?.classList.remove('needs-choice');
        void tabsEl?.offsetWidth;
        tabsEl?.classList.add('needs-choice');
        tabsEl?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        toast('اختر طريقة التسديد أولاً (نقدي كامل / آجل / دفع مختلط)', 'warning');
        return;
      }

      // طبقة أمان ثانية: فحص البيع بأقل من التكلفة بعد الحسم قبل الترحيل (دون كشف رقم التكلفة للموظف)
      if (calc.isSale && !calc.isDraw) {
        let belowCount = 0;
        const srvChk = await runServerSaleCostCheck(false);
        if (srvChk && srvChk.ok) {
          belowCount = Number(srvChk.below_count || 0);
        } else {
          linesToPost.forEach((ln, idx) => { if (isInvLineBelowCost(ln, calc.curr, idx)) belowCount++; });
        }
        if (belowCount > 0) {
          const okCost = await skyConfirm(
            `تنبيه: يوجد (${fmt(belowCount, 0)}) مادة في هذه الفاتورة سعر بيعها بعد الحسم أقل من التكلفة المسجّلة.\nهل تريد المتابعة وترحيل الفاتورة رغم ذلك؟`,
            { title: '⚠️ تنبيه: بيع بأقل من التكلفة', okText: 'نعم، متابعة الترحيل', cancelText: 'تراجع للتعديل', tone: 'warn' }
          );
          if (!okCost) return;
        }
      }

      // حارس الدفع الذكي المختصر عند الترحيل (بدون أي صندوق تنبيه دائم في الشاشة)
      if (!calc.isDraw) {
        const payTol = calc.curr === 'SYP' ? 0.99 : 0.0049;
        const fmtInvMsg = v => calc.curr === 'SYP' ? fmtSyp(v, 0) : `$${fmt(v, 2)}`;
        if (!partyId && calc.rem > payTol) {
          toast(`الفاتورة النقدية المباشرة تتطلب تسديد كامل المبلغ (${fmtInvMsg(calc.net)}) أو اختيار زبون/مورد للحساب الآجل.`, 'error');
          const focusEl = document.getElementById(calc.curr === 'USD' ? 'inv-paid-usd' : 'inv-paid-syp');
          focusEl?.focus();
          return;
        }
        if (partyId && calc.rem > payTol) {
          const pObj = partiesList.find(x => Number(x.id) === Number(partyId));
          const partyKind = (pObj?.party_type === 'supplier') ? 'المورد' : 'الزبون';
          const partyName = pObj?.name || 'الحساب';
          const isRet = (calc.invType === 'sale_return' || calc.invType === 'purchase_return');
          const isPartial = (calc.paidEq > payTol);
          const remTxt = fmtInvMsg(calc.rem);
          const guardMsg = isRet
            ? (isPartial
                ? `هل أنت متأكد من قيد المبلغ المتبقي (${remTxt}) على حساب ${partyKind} «${partyName}»؟`
                : `هل أنت متأكد من قيد المبلغ (${remTxt}) على حساب ${partyKind} «${partyName}»؟`)
            : (isPartial
                ? `هل أنت متأكد من إضافة المبلغ المتبقي (${remTxt}) على حساب ${partyKind} «${partyName}»؟`
                : `هل أنت متأكد من إضافة المبلغ (${remTxt}) على حساب ${partyKind} «${partyName}»؟`);
          const okGuard = await skyConfirm(guardMsg, { title: 'تأكيد الترحيل', okText: 'نعم، تأكيد', cancelText: 'تراجع', tone: 'warn' });
          if (!okGuard) return;
        }
        if (calc.isSale && (calc.changeSyp > 0.5 || calc.changeUsd > 0.004)) {
          const chgParts = [];
          if (calc.changeUsd > 0.004) chgParts.push(`$${fmt(calc.changeUsd, 2)}`);
          if (calc.changeSyp > 0.5) chgParts.push(fmtSyp(calc.changeSyp, 0));
          const okChg = await skyConfirm(
            `هل أنت متأكد من الترحيل وإرجاع الباقي (${chgParts.join(' + ')}) للزبون؟`,
            { title: 'تأكيد الترحيل', okText: 'نعم، تأكيد', cancelText: 'تراجع', tone: 'warn' }
          );
          if (!okChg) return;
        }
      }

      if (calc.crossCurrPaid) {
        const rawRateInp = parseNum(document.getElementById('inv-paid-usd-rate')?.value);
        if (rawRateInp <= 0) {
          toast('أدخل سعر الصرف الفعلي للدفع بشكل صحيح', 'error');
          document.getElementById('inv-paid-usd-rate')?.focus();
          return;
        }
        const devPct = Math.abs(calc.payRate - calc.rate) / calc.rate;
        if (devPct > 0.05) {
          const pctStr = fmt(devPct * 100, 1);
          const ok = await skyConfirm(
            `تنبيه فرق سعر صرف الدفع (${pctStr}%):\nالسعر الرسمي المعتمد: ${fmtSyp(calc.rate, 0)}\nسعر الدفع المدخل: ${fmtSyp(calc.payRate, 0)}\nسيُرحّل الفارق تلقائياً إلى حساب فروقات الصرف. هل تريد المتابعة؟`
          );
          if (!ok) return;
        }
      }

      // حفظ متوسط التكلفة السابق قبل الشراء لمقارنة أثر الفاتورة بعد الترحيل
      const prePurchAvgMap = {};
      if (calc.isPurchase) {
        linesToPost.forEach(ln => {
          const itObj = itemsList.find(x => Number(x.id) === Number(ln.item_id));
          prePurchAvgMap[ln.item_id] = Number(itObj?.avg_cost_usd || 0);
        });
      }

      if (submitLocks.inv || invPostingInProgress) return;
      const invRpcParams = {
        p_invoice_type: calc.invType,
        p_currency: calc.curr,
        p_party_id: partyId,
        p_price_tier: tier,
        p_discount: calc.discount,
        p_discount_pct: calc.effDiscMode === 'pct' ? calc.discountPct : 0,
        p_paid_syp: calc.pSyp,
        p_paid_usd: calc.pUsd,
        p_paid_usd_rate: calc.crossCurrPaid ? calc.payRate : null,
        p_change_syp: calc.isSale ? calc.changeSyp : 0,
        p_change_usd: calc.isSale ? calc.changeUsd : 0,
        p_purchase_expense_syp: calc.isPurchase ? calc.pExpSyp : 0,
        p_purchase_expense_usd: calc.isPurchase ? calc.pExpUsd : 0,
        p_expense_alloc_method: calc.isPurchase ? calc.pExpMethod : 'value',
        p_return_reason: retReason,
        p_notes: notes,
        p_items: linesToPost.map(ln => ({ item_id: ln.item_id, qty: ln.qty, unit_price: ln.unit_price })),
        p_original_invoice_id: (calc.invType === 'sale_return' || calc.invType === 'purchase_return')
          ? (Number(document.getElementById('inv-orig-inv-sel')?.value || 0) || null)
          : null,
        p_invoice_date: getSelectedOwnerInvoiceDate()
      };
      const btn = document.getElementById('btn-post-inv');
      const mobBtn = document.getElementById('btn-mob-post-inv');
      if (mobBtn) { mobBtn.disabled = true; mobBtn.textContent = 'جاري الترحيل...'; }
      invPostingInProgress = true;
      let runRes = null;
      try {
        runRes = await runIdempotentRpc('inv', 'rpc_post_invoice', invRpcParams, {
          label: INV_TYPE_LABELS[calc.invType] || 'الفاتورة',
          btn,
          btnBusyText: 'جاري الترحيل...'
        });
      } finally {
        invPostingInProgress = false;
        if (mobBtn) { mobBtn.disabled = false; mobBtn.textContent = '✅ ترحيل الفاتورة'; }
      }
      if (!runRes || runRes.locked || runRes.aborted) { recalcInv(); return; }
      const data = runRes.data;
      const error = runRes.error;
      if (!runRes.ok || error) {
        recalcInv();
        toast(error?.message || 'تعذّر ترحيل الفاتورة', 'error');
        return;
      }

      lastPostedInvoiceId = data?.id || null;
      const subTags = linesToPost
        .filter(ln => ln.sold_in_sub_unit)
        .map(ln => ({
          item_id: ln.item_id,
          qty: ln.qty,
          display_unit_name: ln.display_unit_name || 'قطعة',
          display_qty: ln.display_qty,
          display_unit_price: ln.display_unit_price
        }));
      if (lastPostedInvoiceId && subTags.length) {
        try {
          await sb.rpc('rpc_tag_invoice_sub_units', { p_invoice_id: lastPostedInvoiceId, p_tags: subTags });
        } catch {}
      }
      const lpBar = document.getElementById('inv-last-posted-bar');
      const lpTxt = document.getElementById('inv-last-posted-txt');
      if (lpBar && lpTxt && lastPostedInvoiceId) {
        lpTxt.textContent = `✅ تم ترحيل ${INV_TYPE_LABELS[calc.invType] || 'الفاتورة'} (${data.doc_no}) • ${fmtCurrVal(calc.net, calc.curr)}`;
        lpBar.classList.remove('hidden');
      }

      toast(data?.idempotent_replay ? `تم تأكيد ترحيل الفاتورة مسبقاً (${data.doc_no}) ✓` : `تم ترحيل الفاتورة (${data.doc_no}) بنجاح ✓`, 'success');
      if (calc.isSale && !data?.idempotent_replay) bumpLocalTopSoldItems(linesToPost);
      pendingInvReqId = null;
      clearInvoiceDraft();
      await refreshAfterTransaction({ items: true, invoices: true });
      resetInvoiceFormToSaleDefault();

      // الربط الذكي بعد ترحيل فاتورة الشراء: تحديث آخر سعر شراء وفحص أثر التكلفة على أسعار البيع
      if (calc.isPurchase && me?.role === 'owner' && !data?.idempotent_replay) {
        await handlePostPurchasePricingCheck(data?.doc_no || '', calc, linesToPost, prePurchAvgMap);
      }
    }

    function previewDraftInvoicePdf() {
      const calc = computeInvoiceTotals();
      if (!calc.effectiveLines.length) {
        toast('أضف مادة واحدة على الأقل لمعاينة الفاتورة', 'error');
        return;
      }
      const pid = Number(document.getElementById('inv-party-sel')?.value || 0);
      const p = partiesList.find(x => x.id === pid);
      const notes = (document.getElementById('inv-notes')?.value || '').trim();
      const retReason = (document.getElementById('inv-ret-reason')?.value || '').trim();

      const previewLines = calc.effectiveLines.map(ln => {
        const it = itemsList.find(x => Number(x.id) === Number(ln.item_id));
        const unitName = ln.unit_name || (it ? getUnitNameById(it.unit_id) : '');
        if (calc.isDraw) {
          const cUsd = Number(it?.avg_cost_usd || 0);
          const up = calc.curr === 'USD' ? roundClean(cUsd, 3) : Math.round(cUsd * calc.rate);
          return { ...ln, unit_name: unitName, unit_price: up, line_total: roundClean(ln.qty * up, calc.curr === 'SYP' ? 0 : 3) };
        }
        return { ...ln, unit_name: unitName };
      });

      renderInvoicePdfSheet({
        doc_no: 'مسودة (قبل الترحيل)',
        invoice_type: calc.invType,
        invoice_date: getSelectedOwnerInvoiceDate() || serverTodayStr || todayIso(),
        party_id: p ? p.id : null,
        party_currency: p ? p.currency : '',
        party_balance: p ? getPartyBalanceVal(p) : null,
        party_type: p ? p.party_type : '',
        party_name: calc.isDraw ? 'مسحوبات المالك (بالتكلفة)' : (p ? p.name : 'زبون نقدي'),
        currency: calc.curr,
        subtotal: calc.subtotal,
        discount: calc.discount,
        discount_pct: calc.effDiscMode === 'pct' ? calc.discountPct : 0,
        net_total: calc.net,
        paid_syp: calc.pSyp,
        paid_usd: calc.pUsd,
        paid_usd_rate: calc.crossCurrPaid ? calc.payRate : null,
        change_syp: calc.changeSyp,
        change_usd: calc.changeUsd,
        purchase_expense_syp: calc.pExpSyp,
        purchase_expense_usd: calc.pExpUsd,
        expense_alloc_method: calc.pExpMethod,
        credit_amount: calc.rem,
        notes,
        return_reason: retReason,
        status: 'draft',
        lines: previewLines
      });
    }

    function previewLastPostedInvoicePdf() {
      if (!lastPostedInvoiceId) return;
      previewPostedInvoicePdf(lastPostedInvoiceId);
    }

    async function previewPostedInvoicePdf(invId) {
      let inv = invoicesList.find(x => Number(x.id) === Number(invId));
      if (!inv) {
        const invRes = await sb.from('invoices').select('*').eq('store_id', me.store_id).eq('id', invId).maybeSingle();
        if (invRes.error || !invRes.data) { toast('تعذّر العثور على الفاتورة', 'error'); return; }
        inv = invRes.data;
      }
      const { lines: mappedLines, error } = await fetchOrderedInvoiceItems(inv.id);
      if (error) { toast('تعذّر تحميل بنود الفاتورة: ' + error.message, 'error'); return; }
      const partyName = inv.invoice_type === 'owner_draw' ? 'مسحوبات المالك (بالتكلفة)' : (partiesList.find(p => p.id === inv.party_id)?.name || 'نقدي');

      renderInvoicePdfSheet({
        doc_no: inv.doc_no,
        invoice_type: inv.invoice_type,
        invoice_date: inv.invoice_date,
        created_at: inv.created_at || null,
        party_id: inv.party_id || null,
        party_currency: (partiesList.find(p => p.id === inv.party_id)?.currency) || '',
        party_balance: inv.party_id ? getPartyBalanceVal(partiesList.find(p => p.id === inv.party_id)) : null,
        party_type: (partiesList.find(p => p.id === inv.party_id)?.party_type) || '',
        party_name: partyName,
        currency: inv.currency,
        subtotal: Number(inv.subtotal || inv.net_total || 0),
        discount: Number(inv.discount || 0),
        discount_pct: Number(inv.discount_pct || 0),
        net_total: Number(inv.net_total || 0),
        paid_syp: Number(inv.paid_syp || 0),
        paid_usd: Number(inv.paid_usd || 0),
        paid_usd_rate: Number(inv.paid_usd_rate || inv.exchange_rate || 0),
        change_syp: Number(inv.change_syp || 0),
        change_usd: Number(inv.change_usd || 0),
        purchase_expense_syp: Number(inv.purchase_expense_syp || 0),
        purchase_expense_usd: Number(inv.purchase_expense_usd || 0),
        expense_alloc_method: inv.expense_alloc_method || 'value',
        credit_amount: Number(inv.credit_amount || 0),
        notes: inv.notes || '',
        return_reason: inv.return_reason || '',
        status: inv.status,
        lines: mappedLines
      });
    }

    function syncInvoicePdfModeBtn() {
      const btn = document.getElementById('btn-pdf-inv-mode');
      if (!btn) return;
      const isInv = Boolean(lastPreviewInvoiceObj);
      btn.classList.toggle('hidden', !isInv);
      if (isInv) {
        btn.textContent = invPdfCopyMode === 'internal' ? '🗂️ نسخة داخلية' : '📄 نسخة العميل';
      }
    }

    function toggleInvoicePdfCopyMode() {
      if (!lastPreviewInvoiceObj) return;
      invPdfCopyMode = (invPdfCopyMode === 'client') ? 'internal' : 'client';
      renderInvoicePdfSheet(lastPreviewInvoiceObj, true);
    }

    function renderInvoicePdfSheet(inv, keepMode = false) {
      if (!keepMode) invPdfCopyMode = 'client';
      lastPreviewInvoiceObj = inv;

      const sheet = document.getElementById('pdf-print-sheet');
      const modal = document.getElementById('pdf-preview-modal');
      const stage = document.getElementById('pdf-stage');
      if (!sheet || !modal) return;

      const curr = inv.currency || 'SYP';
      const fmtVal = v => curr === 'USD' ? `$${fmt(v, 2)}` : fmtSyp(v, 0);
      const isInternal = (invPdfCopyMode === 'internal');
      const typeTitle = INV_TYPE_LABELS[inv.invoice_type] || 'فاتورة';
      const invStatus = String(inv.status || 'posted').toLowerCase();
      const isDraftInv = invStatus === 'draft';
      const isReversedInv = invStatus !== 'posted' && !isDraftInv;
      const statusSuffix = isDraftInv ? ' [مسودة]' : (isReversedInv ? ' [ملغاة]' : '');
      const copyBadge = isInternal ? ' — نسخة داخلية' : '';

      lastPdfExportTitle = `${typeTitle}_${inv.doc_no || 'invoice'}`;

      const rawShop = String(storeCfg.shop_name || 'المتجر').trim();
      const shopName = escapeHtml(rawShop.replace(/السماوي/g, '').trim() || 'المتجر');
      const shopPhone = escapeHtml(storeCfg.shop_phone || '');
      const shopAddress = escapeHtml(storeCfg.shop_address || '');
      const shopFooter = escapeHtml(storeCfg.shop_footer || 'شكراً لتعاملكم معنا • يرجى مراجعة البضاعة والكميات عند الاستلام');
      const shopMeta = [shopAddress, shopPhone ? `هاتف: ${shopPhone}` : ''].filter(Boolean).join(' • ');

      const nowDt = new Date();
      const printedAt = `${nowDt.getFullYear()}-${String(nowDt.getMonth() + 1).padStart(2, '0')}-${String(nowDt.getDate()).padStart(2, '0')} ${String(nowDt.getHours()).padStart(2, '0')}:${String(nowDt.getMinutes()).padStart(2, '0')}`;
      const invTimeHtml = inv.created_at ? formatDateTime24Html(inv.invoice_date, inv.created_at) : `<span class="num">${escapeHtml(inv.invoice_date || '—')}</span>`;

      const rowsHtml = (inv.lines || []).map((ln, idx) => {
        const itObj = ln.item_id ? itemsList.find(x => Number(x.id) === Number(ln.item_id)) : null;
        const isSub = Boolean(ln.sold_in_sub_unit && Number(ln.display_qty || 0) > 0);
        const unitTxt = isSub
          ? (String(ln.display_unit_name || 'قطعة').trim() || 'قطعة')
          : (String(ln.unit_name || (itObj ? getUnitNameById(itObj.unit_id) : '') || '').trim());
        const qtyStr = isSub ? fmt(ln.display_qty, 0) : fmt(ln.qty, ln.allow_decimals ? 2 : 0);
        const qtyFull = unitTxt ? `${qtyStr} ${unitTxt}` : qtyStr;
        const dispPr = isSub ? Number(ln.display_unit_price || 0) : Number(ln.unit_price || 0);
        const prStr = curr === 'USD' ? `$${fmt(dispPr, 3)}` : fmtSyp(dispPr, 0);
        return `
          <tr>
            <td class="num" style="width:36px;">${idx + 1}</td>
            <td class="col-desc"><strong>${escapeHtml(ln.name)}</strong></td>
            <td class="num">${escapeHtml(qtyFull)}</td>
            <td class="num">${escapeHtml(prStr)}</td>
            <td class="num"><strong>${escapeHtml(fmtVal(ln.line_total))}</strong></td>
          </tr>
        `;
      }).join('') || '<tr><td colspan="5" style="text-align:center;">لا توجد بنود</td></tr>';

      const paidParts = [];
      if (Number(inv.paid_syp || 0) > 0.005) paidParts.push(fmtSyp(inv.paid_syp, 0));
      if (Number(inv.paid_usd || 0) > 0.0005) paidParts.push(`$${fmt(inv.paid_usd, 2)}`);
      const paidTxt = paidParts.length ? paidParts.join(' + ') : fmtVal(0);

      const chgParts = [];
      if (Number(inv.change_usd || 0) > 0.004) chgParts.push(`$${fmt(inv.change_usd, 2)}`);
      if (Number(inv.change_syp || 0) > 0.5) chgParts.push(fmtSyp(inv.change_syp, 0));

      const pexpParts = [];
      if (Number(inv.purchase_expense_syp || 0) > 0.5) pexpParts.push(fmtSyp(inv.purchase_expense_syp, 0));
      if (Number(inv.purchase_expense_usd || 0) > 0.004) pexpParts.push(`$${fmt(inv.purchase_expense_usd, 2)}`);

      const totRows = [];
      if (inv.invoice_type === 'owner_draw') {
        totRows.push(`<div class="ed-tot-row is-net"><span>إجمالي التكلفة (مسحوبات)</span><span class="num">${escapeHtml(fmtVal(inv.net_total))}</span></div>`);
      } else {
        const hasDisc = Number(inv.discount || 0) > 0.0005;
        if (hasDisc) {
          totRows.push(`<div class="ed-tot-row"><span>المجموع الفرعي</span><span class="num">${escapeHtml(fmtVal(inv.subtotal))}</span></div>`);
          const dLbl = Number(inv.discount_pct || 0) > 0 ? `الحسم (${fmt(inv.discount_pct, 1)}%)` : 'الحسم';
          totRows.push(`<div class="ed-tot-row"><span>${escapeHtml(dLbl)}</span><span class="num">−${escapeHtml(fmtVal(inv.discount))}</span></div>`);
        }
        totRows.push(`<div class="ed-tot-row is-net"><span>الصافي المطلوب</span><span class="num">${escapeHtml(fmtVal(inv.net_total))}</span></div>`);
        totRows.push(`<div class="ed-tot-row"><span>${inv.invoice_type === 'sale' ? 'المقبوض' : 'المدفوع'}</span><span class="num"><strong>${escapeHtml(paidTxt)}</strong></span></div>`);
        if (inv.invoice_type === 'sale' && chgParts.length > 0) {
          totRows.push(`<div class="ed-tot-row"><span>الباقي المرجع</span><span class="num">${escapeHtml(chgParts.join(' + '))}</span></div>`);
        }
        if (Number(inv.credit_amount || 0) > 0.005) {
          totRows.push(`<div class="ed-tot-row is-rem"><span>المتبقي على الحساب</span><span class="num">${escapeHtml(fmtVal(inv.credit_amount))}</span></div>`);
        }
        if (inv.party_id && inv.party_balance != null && Math.abs(Number(inv.party_balance)) > 0.005 && !isDraftInv) {
          const pBal = Number(inv.party_balance);
          const pCurr = inv.party_currency || curr;
          const pSide = inv.party_type === 'supplier' ? (pBal > 0 ? 'له علينا' : 'سلفة لدينا') : (pBal > 0 ? 'لنا عليه' : 'له عندنا');
          totRows.push(`<div class="ed-tot-row"><span>الرصيد الحالي (${pSide})</span><span class="num"><strong>${escapeHtml(fmtCurrVal(Math.abs(pBal), pCurr))}</strong></span></div>`);
        }
      }

      const internalLines = [];
      if (isInternal) {
        internalLines.push(`<div><strong>الحالة:</strong> ${isDraftInv ? 'مسودة قبل الترحيل' : (isReversedInv ? 'ملغاة عكسياً' : 'مُرحّلة')}</div>`);
        const hasCrossCurr = (curr === 'SYP' && (Number(inv.paid_usd || 0) > 0.0005 || Number(inv.change_usd || 0) > 0.004))
          || (curr === 'USD' && (Number(inv.paid_syp || 0) > 0.5 || Number(inv.change_syp || 0) > 0.5));
        if (hasCrossCurr && Number(inv.paid_usd_rate || 0) > 0) {
          internalLines.push(`<div><strong>سعر صرف التسوية:</strong> <span class="num">${escapeHtml(fmtSyp(inv.paid_usd_rate, 0))}</span></div>`);
        }
        if (inv.invoice_type === 'purchase' && pexpParts.length > 0) {
          const mTxt = inv.expense_alloc_method === 'qty' ? 'حسب الكمية' : 'حسب القيمة';
          internalLines.push(`<div><strong>مصاريف شراء مرسملة (${mTxt}):</strong> <span class="num">${escapeHtml(pexpParts.join(' + '))}</span></div>`);
        }
        if (inv.return_reason) {
          internalLines.push(`<div><strong>سبب المرتجع:</strong> ${escapeHtml(inv.return_reason)}</div>`);
        }
        if (inv.notes) {
          internalLines.push(`<div><strong>ملاحظة داخلية:</strong> ${escapeHtml(inv.notes)}</div>`);
        }
      }

      const clientNoteHtml = (!isInternal && (inv.notes || inv.return_reason))
        ? `<div>${inv.return_reason ? `<div><strong>السبب:</strong> ${escapeHtml(inv.return_reason)}</div>` : ''}${inv.notes ? `<div><strong>ملاحظة:</strong> ${escapeHtml(inv.notes)}</div>` : ''}</div>`
        : '';

      const partyAccTag = inv.party_currency ? ` (حساب ${escapeHtml(inv.party_currency)})` : '';

      sheet.innerHTML = `
        <div class="ed-inv-hdr">
          <div>
            <div class="ed-inv-shop">${shopName}</div>
            ${shopMeta ? `<div class="ed-inv-shop-sub">${shopMeta}</div>` : ''}
          </div>
          <div class="ed-inv-meta">
            <div class="ed-inv-title">${escapeHtml(typeTitle + statusSuffix + copyBadge)}</div>
            <div>الرقم: <strong class="num">${escapeHtml(inv.doc_no || '—')}</strong></div>
            <div>التاريخ: ${invTimeHtml}</div>
          </div>
        </div>

        <div class="ed-inv-party-strip">
          <span><strong>الطرف:</strong> ${escapeHtml(inv.party_name || 'زبون نقدي')}${partyAccTag}</span>
          <span><strong>العملة:</strong> ${curr === 'USD' ? 'دولار ($)' : 'ليرة سورية (ل.س)'} • <strong>عدد المواد:</strong> <span class="num">${fmt((inv.lines || []).length, 0)}</span></span>
        </div>

        <table class="ed-inv-table">
          <thead>
            <tr>
              <th style="width:36px;">#</th>
              <th class="col-desc">المادة / البيان</th>
              <th>الكمية</th>
              <th>السعر</th>
              <th>الإجمالي</th>
            </tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>

        <div class="ed-inv-bottom">
          <div class="ed-inv-notes-col">
            ${clientNoteHtml}
            ${isInternal && internalLines.length ? `<div class="ed-inv-internal-box">${internalLines.join('')}</div>` : ''}
          </div>
          <div class="ed-inv-totals-card">
            ${totRows.join('')}
          </div>
        </div>

        <div class="ed-inv-footer">
          <span>${shopFooter}</span>
          <span>طُبع بتاريخ: <span class="num">${escapeHtml(printedAt)}</span></span>
        </div>
      `;

      syncInvoicePdfModeBtn();
      pdfZoomMode = 'fit';
      document.body.style.overflow = 'hidden';
      modal.classList.remove('hidden');
      if (stage) { stage.scrollTop = 0; stage.scrollLeft = 0; }
      if (typeof invalidatePdfImagePreRender === 'function') invalidatePdfImagePreRender();
      applyEditorialTablePolish(sheet);
      applyPdfPreviewScale();
      requestAnimationFrame(() => applyPdfPreviewScale());
      if (typeof schedulePdfImagePreRender === 'function') schedulePdfImagePreRender();
    }

    function canReverseInvoice(inv) {
      if (!inv || inv.status !== 'posted') return false;
      if (me?.role === 'owner') return true;
      const todayStr = serverTodayStr || todayIso();
      return Boolean(storeCfg.employee_can_cancel)
        && String(inv.invoice_date || '').slice(0, 10) === todayStr
        && (inv.invoice_type === 'sale' || inv.invoice_type === 'sale_return');
    }

    async function loadReversedInvoiceToDraft(inv, mappedLines) {
      if (!inv || !Array.isArray(mappedLines)) return;
      const isPurchInv = (inv.invoice_type === 'purchase' || inv.invoice_type === 'purchase_return');
      const targetMode = (isPurchInv && me?.role === 'owner') ? 'purchases' : 'sales';

      // حماية أي مسودة مفتوحة مسبقاً لنفس القسم قبل الاستبدال
      let hasExistingDraft = false;
      try {
        const existingKey = getInvDraftKey(targetMode);
        const existingRaw = existingKey ? localStorage.getItem(existingKey) : null;
        if (existingRaw) {
          const parsed = JSON.parse(existingRaw);
          if (parsed && (Array.isArray(parsed.cart) && parsed.cart.length > 0 || parsed.qty || parsed.total)) {
            hasExistingDraft = true;
          }
        }
      } catch {}
      if (hasExistingDraft) {
        const okRep = await skyConfirm(
          `توجد مسودة فاتورة غير مُرحّلة مفتوحة مسبقاً.
هل تريد استبدالها ببيانات الفاتورة الملغاة (${inv.doc_no || ''}) للتعديل؟`,
          { title: 'استبدال المسودة الحالية', okText: 'نعم، استبدال', cancelText: 'إبقاء الحالية', tone: 'warn' }
        );
        if (!okRep) return;
      }

      // فتح شاشة الفاتورة الجديدة بالوضع المناسب ثم تعبئة كامل البيانات
      openInvoicesSub('new', false, targetMode);
      resetInvoiceFormToModeDefault(true);

      const isDraw = (inv.invoice_type === 'owner_draw' && me?.role === 'owner');
      const typeSel = document.getElementById('inv-type');
      const formType = isDraw ? 'sale' : inv.invoice_type;
      if (typeSel && Array.from(typeSel.options).some(o => o.value === formType)) {
        typeSel.value = formType;
        onInvTypeSwitch();
      }
      if (isDraw) {
        setInvPayMode('owner_draw', true);
      } else {
        setInvPayMode('normal', true);
      }

      const curr = (inv.currency === 'USD') ? 'USD' : 'SYP';
      const currSel = document.getElementById('inv-curr');
      if (currSel) { currSel.value = curr; lastInvCurrency = curr; }

      const tierSel = document.getElementById('inv-tier');
      if (tierSel && inv.price_tier) tierSel.value = inv.price_tier;

      const partySel = document.getElementById('inv-party-sel');
      if (!isDraw && partySel && inv.party_id && Array.from(partySel.options).some(o => o.value === String(inv.party_id))) {
        partySel.value = String(inv.party_id);
        onInvPartyChosen(false);
      }

      const notesEl = document.getElementById('inv-notes');
      if (notesEl) notesEl.value = inv.notes || '';
      const retEl = document.getElementById('inv-ret-reason');
      if (retEl && inv.return_reason) retEl.value = inv.return_reason;

      // استعادة كافة البنود بدقتها الخام (شاملةً حقول القطعة/الكيلو)
      invCart = mappedLines.map(ln => ({
        item_id: Number(ln.item_id),
        name: ln.name,
        unit_name: ln.unit_name || '',
        allow_decimals: Boolean(ln.allow_decimals),
        qty: Number(ln.qty || 0),
        unit_price: Number(ln.unit_price || 0),
        line_total: Number(ln.line_total || 0),
        sold_in_sub_unit: Boolean(ln.sold_in_sub_unit),
        display_unit_name: ln.display_unit_name || (ln.sold_in_sub_unit ? 'قطعة' : (ln.unit_name || '')),
        display_qty: Number(ln.sold_in_sub_unit ? (ln.display_qty || 0) : (ln.qty || 0)),
        display_unit_price: Number(ln.sold_in_sub_unit ? (ln.display_unit_price || 0) : (ln.unit_price || 0)),
        sub_unit_factor: Number(ln.sub_unit_factor || 0)
      })).filter(ln => ln.item_id > 0 && ln.qty > 0);

      if (!isDraw) {
        if (isPurchInv && Number(inv.discount_pct || 0) > 0) {
          setInvDiscountMode('pct', true);
          setFormattedNumInput('inv-discount', Number(inv.discount_pct));
        } else {
          setInvDiscountMode('amount', true);
          if (Number(inv.discount || 0) > 0) setFormattedNumInput('inv-discount', Number(inv.discount));
        }
        if (Number(inv.paid_syp || 0) > 0) setFormattedNumInput('inv-paid-syp', Number(inv.paid_syp));
        if (Number(inv.paid_usd || 0) > 0) setFormattedNumInput('inv-paid-usd', Number(inv.paid_usd));
        if (Number(inv.paid_usd_rate || 0) > 0) setFormattedNumInput('inv-paid-usd-rate', Number(inv.paid_usd_rate));
        if (Number(inv.change_syp || 0) > 0 || Number(inv.change_usd || 0) > 0) {
          if (Number(inv.change_usd || 0) > 0) {
            setFormattedNumInput('inv-change-usd', Number(inv.change_usd));
            invChangeEditedSide = 'usd';
          }
          if (Number(inv.change_syp || 0) > 0) {
            setFormattedNumInput('inv-change-syp', Number(inv.change_syp));
            if (!invChangeEditedSide) invChangeEditedSide = 'syp';
          }
        }
        if (inv.invoice_type === 'purchase' && (Number(inv.purchase_expense_syp || 0) > 0 || Number(inv.purchase_expense_usd || 0) > 0)) {
          if (Number(inv.purchase_expense_syp || 0) > 0) setFormattedNumInput('inv-pexp-syp', Number(inv.purchase_expense_syp));
          if (Number(inv.purchase_expense_usd || 0) > 0) setFormattedNumInput('inv-pexp-usd', Number(inv.purchase_expense_usd));
          const pmEl = document.getElementById('inv-pexp-method');
          if (pmEl && inv.expense_alloc_method) pmEl.value = inv.expense_alloc_method;
          toggleInvPurchExpPanel(true);
        }
      }

      if (!isDraw) {
        const pSypN = Number(inv.paid_syp || 0);
        const pUsdN = Number(inv.paid_usd || 0);
        const credN = Number(inv.credit_amount || 0);
        const chgN = Number(inv.change_syp || 0) + Number(inv.change_usd || 0);
        const crossC = (curr === 'SYP' && pUsdN > 0.001) || (curr === 'USD' && pSypN > 0.5);
        if (pSypN <= 0.5 && pUsdN <= 0.001 && credN > 0.005) {
          invSettleMode = 'credit';
        } else if (credN <= 0.005 && !crossC && chgN <= 0.005) {
          invSettleMode = 'cash';
        } else {
          invSettleMode = 'mixed';
        }
        invOptOpen = {
          disc: Number(inv.discount || 0) > 0.0005 || Number(inv.discount_pct || 0) > 0,
          notes: Boolean((inv.notes || '').trim())
        };
        document.getElementById('inv-drawer-disc')?.classList.toggle('hidden', !invOptOpen.disc);
        document.getElementById('inv-drawer-notes')?.classList.toggle('hidden', !invOptOpen.notes);
      }
      pendingInvReqId = null;
      renderItemPicker('inv');
      renderInvCart();
      updateInvHeaderSummary();
      recalcInv();
      saveInvoiceDraft();
      toast(`تم فتح الفاتورة الملغاة (${inv.doc_no || ''}) كمسودة جاهزة للتعديل وإعادة الترحيل ✓`, 'info');
    }

    async function reverseStoreInv(invId) {
      let inv = invoicesList.find(x => Number(x.id) === Number(invId));
      if (!inv) {
        const r = await sb.from('invoices').select('*').eq('store_id', me.store_id).eq('id', invId).maybeSingle();
        if (!r.error && r.data) inv = r.data;
      }
      if (!canReverseInvoice(inv)) {
        toast('لا تملك صلاحية إلغاء هذه الفاتورة (للموظف: فواتير البيع لليوم الحالي فقط).', 'error');
        return;
      }
      const revInput = await skyPromptReversal(
        `إلغاء عكسي للفاتورة (${inv?.doc_no || invId}) — أدخل السبب (إلزامي):`,
        { title: '↩️ إلغاء فاتورة', origDate: inv?.invoice_date || '', okText: 'تنفيذ الإلغاء', tone: 'danger' }
      );
      if (!revInput || !revInput.reason) return;

      // قراءة بنود الفاتورة مرتّبة بتسلسل الإدخال الأصلي قبل الإلغاء لاستعادتها حرفياً كمسودة
      let draftLines = [];
      try {
        const ordRes = await fetchOrderedInvoiceItems(invId);
        if (!ordRes.error && Array.isArray(ordRes.lines)) {
          draftLines = ordRes.lines;
        }
      } catch {}

      try {
        const revParams = { p_invoice_id: invId, p_reason: revInput.reason };
        if (me?.role === 'owner' && revInput.date) revParams.p_reversal_date = revInput.date;
        const revRes = await guardAccountingPost('rev_inv_' + invId, 'إلغاء الفاتورة ' + (inv?.doc_no || invId), () =>
          sb.rpc('rpc_reverse_invoice', revParams)
        );
        if (revRes.locked || revRes.aborted) return;
        if (!revRes.ok) { toast(revRes.error?.message || 'تعذّر إلغاء الفاتورة', 'error'); return; }
        toast('تم إلغاء الفاتورة واسترجاع الأرصدة ✓', 'success');
        await refreshAfterTransaction({ items: true, invoices: true });

        if (inv && draftLines.length) {
          if (me?.role !== 'owner') {
            await loadReversedInvoiceToDraft(inv, draftLines);
          } else {
            const openDraft = await skyConfirm(
              `تم إلغاء الفاتورة (${inv.doc_no || ''}) واسترجاع الأرصدة بنجاح.
هل تريد فتحها كمسودة جاهزة للتعديل وإعادة الترحيل؟`,
              { title: 'إعادة فتح كمسودة', okText: 'فتح كمسودة', cancelText: 'إغلاق', tone: 'info' }
            );
            if (openDraft) {
              await loadReversedInvoiceToDraft(inv, draftLines);
            }
          }
        }
      } catch (err) {
        toast('تعذّر إلغاء الفاتورة: ' + (err?.message || err), 'error');
      }
    }

    // ---------------- v65: SMART FILTER BARS, MOVEMENT CHIPS & TAP-TO-OPEN SOURCE DOC ----------------
    let invLogStatusFilter = 'all'; // 'all' | 'paid' | 'credit' | 'partial' | 'reversed'
    let cbStmtTypeFilter = 'all';   // 'all' | 'sales' | 'receipts' | 'expenses' | 'suppliers' | 'exchange'
    let ptStmtTypeFilter = 'all';   // 'all' | 'invoices' | 'vouchers' | 'returns'
    let ldgTypeFilter = 'all';      // 'all' | 'in' | 'out' | 'adj'
    const smartFilterOpenState = { invlog: false, cbstmt: false, cbexp: false, ldg: false, ptstmt: false, ov: false, audlog: false, perf: false, top: false, inc: false, bs: false, cf: false, ssum: false, vel: false };

    function toggleSmartFilterBar(key, forceOpen = null) {
      if (!(key in smartFilterOpenState)) return;
      const next = (forceOpen === null) ? !smartFilterOpenState[key] : Boolean(forceOpen);
      smartFilterOpenState[key] = next;
      document.getElementById('flt-body-' + key)?.classList.toggle('hidden', !next);
      const btn = document.getElementById('flt-btn-' + key);
      if (btn) btn.textContent = next ? 'طيّ ▲' : 'تصفية ▾';
    }

    function formatCompactPeriodLabel(fromId, toId) {
      const df = document.getElementById(fromId)?.value || '';
      const dt = document.getElementById(toId)?.value || '';
      const td = serverTodayStr || todayIso();
      if (!df && !dt) return '📅 كل الفترات';
      if (df === td && dt === td) return '📅 اليوم';
      if (df && dt && df === dt) return `📅 ${df}`;
      if (df && dt && df === `${td.slice(0, 7)}-01` && dt === td) return '📅 هذا الشهر';
      return `📅 ${df || 'البداية'} ← ${dt || 'اليوم'}`;
    }

    function syncSmartFilterPills(key) {
      if (key === 'invlog') {
        const el = document.getElementById('flt-pill-invlog-period');
        if (el) el.textContent = formatCompactPeriodLabel('inv-log-from', 'inv-log-to');
      } else if (key === 'cbstmt') {
        const curr = document.getElementById('cb-stmt-curr')?.value || 'SYP';
        const cEl = document.getElementById('flt-pill-cbstmt-curr');
        if (cEl) cEl.textContent = curr === 'USD' ? '💲 الدولار ⇄' : '💵 الليرة ⇄';
        const pEl = document.getElementById('flt-pill-cbstmt-period');
        if (pEl) pEl.textContent = formatCompactPeriodLabel('cb-stmt-from', 'cb-stmt-to');
      } else if (key === 'cbexp') {
        const pEl = document.getElementById('flt-pill-cbexp-period');
        if (pEl) pEl.textContent = formatCompactPeriodLabel('cb-exp-from', 'cb-exp-to');
        const accSel = document.getElementById('cb-exp-acc');
        const aEl = document.getElementById('flt-pill-cbexp-acc');
        if (aEl && accSel) aEl.textContent = accSel.value ? (accSel.options[accSel.selectedIndex]?.textContent || 'بند') : 'كل البنود';
        const curSel = document.getElementById('cb-exp-curr');
        const curEl = document.getElementById('flt-pill-cbexp-curr');
        if (curEl && curSel) curEl.textContent = curSel.value === 'SYP' ? 'ل.س فقط' : (curSel.value === 'USD' ? '$ فقط' : 'ل.س + $');
      } else if (key === 'ldg') {
        const pEl = document.getElementById('flt-pill-ldg-period');
        if (pEl) pEl.textContent = formatCompactPeriodLabel('ldg-from', 'ldg-to');
      } else if (key === 'ptstmt') {
        const pEl = document.getElementById('flt-pill-ptstmt-period');
        if (pEl) pEl.textContent = formatCompactPeriodLabel('stmt-from', 'stmt-to');
        const mEl = document.getElementById('flt-pill-ptstmt-mode');
        if (mEl) mEl.textContent = (partyStmtDetailed ? '🧾 تفصيلي' : '📋 ملخص') + (partyStmtShowCash ? ' + النقدية' : '');
      } else if (key === 'ov') {
        const pEl = document.getElementById('flt-pill-ov-period');
        if (pEl) pEl.textContent = formatCompactPeriodLabel('ck-from', 'ck-to');
      } else if (key === 'audlog') {
        const pEl = document.getElementById('flt-pill-audlog-period');
        if (pEl) pEl.textContent = formatCompactPeriodLabel('aud-from', 'aud-to');
      } else if (key === 'perf') {
        const pEl = document.getElementById('flt-pill-perf-mode');
        if (pEl) {
          const ySel = document.getElementById('perf-year');
          const yTxt = (perfModeVal === 'yearly') ? 'مقارنة السنوات' : (ySel?.value ? `سنة ${ySel.value}` : 'آخر 12 شهراً');
          pEl.textContent = `${perfModeVal === 'yearly' ? '📆 سنوي' : '📅 شهري'} • ${yTxt}`;
        }
      } else if (key === 'top') {
        const pEl = document.getElementById('flt-pill-top-period');
        if (pEl) pEl.textContent = formatCompactPeriodLabel('top-from', 'top-to');
      } else if (key === 'inc') {
        const pEl = document.getElementById('flt-pill-inc-period');
        if (pEl) pEl.textContent = formatCompactPeriodLabel('inc-from', 'inc-to');
      } else if (key === 'bs') {
        const pEl = document.getElementById('flt-pill-bs-date');
        const dt = document.getElementById('bs-date')?.value || '';
        const td = serverTodayStr || todayIso();
        if (pEl) pEl.textContent = (!dt || dt === td) ? `📅 اليوم (${td})` : `📅 ${dt}`;
      } else if (key === 'cf') {
        const pEl = document.getElementById('flt-pill-cf-period');
        if (pEl) pEl.textContent = formatCompactPeriodLabel('cf-from', 'cf-to');
      } else if (key === 'ssum') {
        const pEl = document.getElementById('flt-pill-ssum-period');
        if (pEl) pEl.textContent = formatCompactPeriodLabel('ssum-from', 'ssum-to');
      } else if (key === 'vel') {
        const pEl = document.getElementById('flt-pill-vel-days');
        const days = (typeof window.stockVelocityDays === 'number' && window.stockVelocityDays) ? window.stockVelocityDays : 30;
        if (pEl) pEl.textContent = `📅 آخر ${fmt(days, 0)} يوماً`;
      }
    }

    function quickToggleCbStmtCurrency() {
      const sel = document.getElementById('cb-stmt-curr');
      if (!sel) return;
      sel.value = sel.value === 'USD' ? 'SYP' : 'USD';
      loadCashboxStatement();
    }

    function setInvLogStatusFilter(st) {
      invLogStatusFilter = ['all', 'paid', 'credit', 'partial', 'reversed'].includes(st) ? st : 'all';
      document.querySelectorAll('#inv-log-status-chips .mov-chip').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.st === invLogStatusFilter);
      });
      renderInvoicesLog();
    }

    function classifyInvoicePayStatus(inv) {
      if (!inv) return { key: 'paid', label: 'مسدّدة', cls: 'st-paid', tone: 'tone-green' };
      if (inv.status !== 'posted') return { key: 'reversed', label: '🚫 ملغاة', cls: 'st-rev', tone: 'tone-amber' };
      if (inv.invoice_type === 'owner_draw') return { key: 'paid', label: '👤 مسحوبات', cls: 'st-draw', tone: 'tone-sky' };
      const net = Number(inv.net_total || 0);
      const cred = Number(inv.credit_amount || 0);
      const tol = inv.currency === 'USD' ? 0.01 : 1;
      if (cred <= tol) return { key: 'paid', label: '✅ مسدّدة', cls: 'st-paid', tone: 'tone-green' };
      if (cred >= net - tol) return { key: 'credit', label: '📋 آجل', cls: 'st-credit', tone: 'tone-amber' };
      return { key: 'partial', label: '🌓 جزئي', cls: 'st-partial', tone: 'tone-sky' };
    }

    function classifyCbStmtRowKind(r) {
      if (!r || r.isOpening) return 'opening';
      const st = String(r.source_type || '').toLowerCase();
      const sub = String(r.sub_type || '').toLowerCase();
      const d = String(r.desc || '');
      if (sub === 'exchange' || /تصريف/.test(d)) return 'exchange';
      if (sub === 'expense' || /مصروف/.test(d)) return 'expenses';
      if (sub === 'payment_supplier' || sub === 'purchase' || sub === 'purchase_return' || /مورد|شراء/.test(d)) return 'suppliers';
      if (sub === 'receipt_customer' || sub === 'other_income' || sub === 'owner_inject' || /قبض|إيراد|رأس مال/.test(d)) return 'receipts';
      if (st === 'invoice' || sub === 'sale' || sub === 'sale_return' || /فاتورة|بيع/.test(d)) return 'sales';
      return r.inAmt > 0.0005 ? 'receipts' : 'expenses';
    }

    function setCbStmtTypeFilter(kind) {
      cbStmtTypeFilter = kind || 'all';
      document.querySelectorAll('#cb-stmt-type-chips .mov-chip').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.kind === cbStmtTypeFilter);
      });
      if (lastCbStmtRows.length) {
        renderCashboxStatementRows(
          lastCbStmtRows,
          lastCbStmtSummary.openBal || 0,
          lastCbStmtSummary.inAmt || 0,
          lastCbStmtSummary.outAmt || 0,
          lastCbStmtSummary.finalBal || 0,
          lastCbStmtCurr
        );
      }
    }

    function classifyPtStmtRowKind(r) {
      if (!r || r.isOpening) return 'opening';
      const sub = String(r.sub_type || '').toLowerCase();
      const st = String(r.source_type || '').toLowerCase();
      if (['sale_return', 'purchase_return', 'payment_discount', 'bad_debt', 'bad_debt_recovery'].includes(sub) || st === 'reversal') return 'returns';
      if (r.invoice_id || st === 'invoice' || ['sale', 'purchase'].includes(sub)) return 'invoices';
      return 'vouchers';
    }

    function setPtStmtTypeFilter(kind) {
      ptStmtTypeFilter = kind || 'all';
      document.querySelectorAll('#pt-stmt-type-chips .mov-chip').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.kind === ptStmtTypeFilter);
      });
      if (lastStatementParty) renderPartyStatementView();
    }

    function setLdgTypeFilter(kind) {
      ldgTypeFilter = kind || 'all';
      document.querySelectorAll('#ldg-type-chips .mov-chip').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.kind === ldgTypeFilter);
      });
      if (lastItemLedgerData) renderItemLedgerView();
    }

    function isInvoiceDocRef(refNo, sourceType = '', subType = '') {
      const st = String(sourceType || '').toLowerCase();
      const sub = String(subType || '').toLowerCase();
      const ref = String(refNo || '').trim().toUpperCase();
      if (st === 'invoice') return true;
      if (['sale', 'sale_return', 'purchase', 'purchase_return', 'owner_draw'].includes(sub)) return true;
      return /^(INV|SAL|PUR|SR|PR|RET|DRW)-/.test(ref);
    }

    async function openStatementSourceDocument(refNo, sourceType = '', subType = '', directInvId = null, fallbackMeta = null) {
      if (directInvId && Number(directInvId) > 0) {
        await previewPostedInvoicePdf(Number(directInvId));
        return;
      }
      const ref = String(refNo || '').trim();
      if (!ref || ref === '—' || ref === 'رصيد') return;

      // 1) محاولة فتحه كفاتورة أولاً إن كان مرجع فاتورة
      if (isInvoiceDocRef(ref, sourceType, subType)) {
        let localInv = invoicesList.find(x => String(x.doc_no || '').trim() === ref);
        if (localInv) {
          await previewPostedInvoicePdf(localInv.id);
          return;
        }
        try {
          const rInv = await sb.from('invoices').select('id').eq('store_id', me.store_id).eq('doc_no', ref).maybeSingle();
          if (!rInv.error && rInv.data?.id) {
            await previewPostedInvoicePdf(rInv.data.id);
            return;
          }
        } catch {}
      }

      // 2) محاولة فتحه كسند من جدول vouchers
      try {
        const rVch = await sb.from('vouchers').select('*').eq('store_id', me.store_id).eq('doc_no', ref).maybeSingle();
        if (!rVch.error && rVch.data) {
          const v = rVch.data;
          const vLabels = {
            receipt_customer: 'سند قبض من زبون',
            other_income: 'سند إيرادات متنوعة',
            owner_inject: 'سند زيادة رأس المال',
            expense: 'سند مصروف',
            payment_supplier: 'سند دفع لمورد',
            owner_draw: 'سند سحب شخصي للمالك',
            exchange: 'سند تصريف عملة',
            payment_discount: 'سند حسم سداد',
            opening_cash: 'سند رصيد افتتاحي للصندوق',
            opening_party: 'سند رصيد افتتاحي لحساب',
            cash_overage: 'سند زيادة جرد صندوق',
            cash_shortage: 'سند عجز جرد صندوق',
            bad_debt: 'سند شطب دين',
            bad_debt_recovery: 'سند تحصيل دين مشطوب'
          };
          const pName = v.party_id ? (partiesList.find(p => Number(p.id) === Number(v.party_id))?.name || '') : '';
          const vStatus = String(v.status || 'posted').toLowerCase();
          const stNorm = vStatus === 'draft' ? 'draft' : (vStatus !== 'posted' ? 'reversed' : 'posted');
          const lines = [];
          const totals = [];
          if (v.voucher_type === 'exchange' && v.target_currency && Number(v.target_amount || 0) > 0) {
            lines.push({ desc: 'المبلغ الخارج من الصندوق', currency: v.currency, amountTxt: fmtCurrVal(v.amount, v.currency) });
            lines.push({ desc: 'المبلغ الداخل إلى الصندوق', currency: v.target_currency, amountTxt: fmtCurrVal(v.target_amount, v.target_currency) });
            totals.push({ label: 'الخارج', value: fmtCurrVal(v.amount, v.currency) });
            totals.push({ label: 'الداخل', value: fmtCurrVal(v.target_amount, v.target_currency), cls: 'is-net' });
          } else {
            const pSyp = Number(v.paid_syp || 0);
            const pUsd = Number(v.paid_usd || 0);
            if (pSyp > 0.5 || pUsd > 0.0005) {
              if (pSyp > 0.5) { lines.push({ desc: 'نقداً بالليرة السورية', currency: 'SYP', amountTxt: fmtSyp(pSyp, 0) }); totals.push({ label: 'الليرة (ل.س)', value: fmtSyp(pSyp, 0), cls: 'is-net' }); }
              if (pUsd > 0.0005) { lines.push({ desc: 'نقداً بالدولار الأمريكي', currency: 'USD', amountTxt: `$${fmt(pUsd, 2)}` }); totals.push({ label: 'الدولار ($)', value: `$${fmt(pUsd, 2)}`, cls: 'is-net' }); }
            } else {
              lines.push({ desc: v.notes || vLabels[v.voucher_type] || 'سند مالي', currency: v.currency || 'SYP', amountTxt: fmtCurrVal(v.amount, v.currency || 'SYP') });
              totals.push({ label: 'قيمة السند', value: fmtCurrVal(v.amount, v.currency || 'SYP'), cls: 'is-net' });
            }
          }
          renderEditorialVoucherPdf({
            title: vLabels[v.voucher_type] || 'سند صندوق',
            doc_no: v.doc_no || ref,
            date: String(v.voucher_date || '').slice(0, 10) || (fallbackMeta?.date || '—'),
            status: stNorm,
            subjectLabel: pName ? 'الحساب' : 'النوع',
            subjectValue: pName || (vLabels[v.voucher_type] || fallbackMeta?.desc || 'حركة صندوق'),
            metaRight: v.exchange_rate ? `سعر الصرف: ${fmtSyp(v.exchange_rate, 0)}` : '',
            notes: v.notes || '',
            lines,
            totals
          });
          return;
        }
      } catch {}

      // 3) محاولة احتياطية: إذا لم نكتشف أنها فاتورة من البادئة، نبحث بجدول الفواتير مباشرةً
      try {
        const rInv2 = await sb.from('invoices').select('id').eq('store_id', me.store_id).eq('doc_no', ref).maybeSingle();
        if (!rInv2.error && rInv2.data?.id) {
          await previewPostedInvoicePdf(rInv2.data.id);
          return;
        }
      } catch {}

      // 4) عرض ملخص الحركة كإيصال تحريري إن توفّرت بياناتها
      if (fallbackMeta) {
        const amtTxt = fallbackMeta.amountTxt || '—';
        renderEditorialVoucherPdf({
          title: 'إيصال حركة مالية',
          doc_no: ref,
          date: fallbackMeta.date || '—',
          status: 'posted',
          subjectLabel: 'البيان',
          subjectValue: fallbackMeta.desc || 'حركة حساب',
          metaRight: '',
          notes: fallbackMeta.note || '',
          lines: [{ desc: fallbackMeta.desc || 'حركة مالية', currency: fallbackMeta.curr || '—', amountTxt: amtTxt }],
          totals: [{ label: 'المبلغ', value: amtTxt, cls: 'is-net' }]
        });
        return;
      }
      toast('تعذّر العثور على تفاصيل هذا المستند', 'info');
    }

    function openCbStmtRowDoc(idx) {
      const r = window.__cbStmtVisibleRows?.[idx];
      if (!r || r.isOpening) return;
      const amtTxt = r.inAmt > 0.0005 ? `+${fmtCurrVal(r.inAmt, lastCbStmtCurr)}` : `-${fmtCurrVal(r.outAmt, lastCbStmtCurr)}`;
      openStatementSourceDocument(r.ref, r.source_type, r.sub_type, r.invoice_id || null, {
        date: r.date, desc: r.desc, curr: lastCbStmtCurr, amountTxt: amtTxt
      });
    }

    function isPartyStmtReversalRow(r) {
      if (!r || r.isOpening) return false;
      const st = String(r.source_type || '').toLowerCase();
      const sub = String(r.sub_type || '').toLowerCase();
      const ref = String(r.ref || '').trim();
      const desc = String(r.desc || '').trim();
      return Boolean(
        r.is_reversal
        || st === 'reversal'
        || sub === 'reversal'
        || /^(?:عكس|إلغاء)/.test(ref)
        || /إلغاء عكسي|قيد عكسي/.test(desc)
      );
    }

    function openPtStmtRowDoc(idx) {
      const r = window.__ptStmtVisibleRows?.[idx];
      if (!r || r.isOpening || isPartyStmtReversalRow(r)) return;
      const pCurr = lastPartyStmtSummary?.pCurr || 'SYP';
      const amtTxt = r.is_cash_invoice ? fmtCurrVal(r.cash_total, r.invoice_currency || pCurr) : (r.debit > 0.0005 ? fmtCurrVal(r.debit, pCurr) : fmtCurrVal(r.credit, pCurr));
      openStatementSourceDocument(r.ref, r.source_type, r.sub_type, r.invoice_id || null, {
        date: r.date, desc: r.desc, note: r.note || '', curr: pCurr, amountTxt: amtTxt
      });
    }

    function openLdgRowDoc(idx) {
      const r = window.__ldgVisibleRows?.[idx];
      if (!r || r.isOpening) return;
      openStatementSourceDocument(r.doc_no, r.source_type, '', r.invoice_id || null, null);
    }

    function syncInvLogModeTabs() {
      const isPurch = (activeInvoiceMode === 'purchases' && me?.role === 'owner');
      const isOwner = me?.role === 'owner';
      const titleEl = document.getElementById('inv-log-card-title');
      if (titleEl) titleEl.textContent = isPurch ? '📜 سجل فواتير المشتريات' : '📜 سجل فواتير المبيعات';
      document.getElementById('inv-flt-sale')?.classList.toggle('hidden', isPurch);
      document.getElementById('inv-flt-sale_return')?.classList.toggle('hidden', isPurch);
      document.getElementById('inv-flt-owner_draw')?.classList.toggle('hidden', isPurch || !isOwner);
      document.getElementById('inv-flt-purchase')?.classList.toggle('hidden', !isPurch);
      document.getElementById('inv-flt-purchase_return')?.classList.toggle('hidden', !isPurch);
    }

    function setInvLogFilter(flt) {
      invLogFilter = flt;
      ['all', 'sale', 'sale_return', 'owner_draw', 'purchase', 'purchase_return'].forEach(k => {
        document.getElementById('inv-flt-' + k)?.classList.toggle('active', k === flt);
      });
      renderInvoicesLog();
    }

    async function loadInvoicesLog() {
      const tb = document.getElementById('inv-hist-tbody');
      if (tb) tb.innerHTML = '<tr><td colspan="6" class="text-muted" style="text-align:center;">جاري تحميل سجل الفواتير...</td></tr>';
      const dFrom = document.getElementById('inv-log-from')?.value || '';
      const dTo = document.getElementById('inv-log-to')?.value || '';
      let q = sb.from('invoices').select('*').eq('store_id', me.store_id);
      if (dFrom) q = q.gte('invoice_date', dFrom);
      if (dTo) q = q.lte('invoice_date', dTo);
      const { data, error } = await q.order('invoice_date', { ascending: false }).order('id', { ascending: false }).limit(250);
      if (error) {
        toast('تعذّر تحميل سجل الفواتير: ' + error.message, 'error');
        if (tb) tb.innerHTML = '<tr><td colspan="6" class="text-muted" style="text-align:center;">تعذّر تحميل السجل</td></tr>';
        return;
      }
      invoicesList = data || [];
      renderInvoicesLog();
    }

    function renderInvoicesLog() {
      const tb = document.getElementById('inv-hist-tbody');
      const feed = document.getElementById('inv-log-feed');
      if (!tb) return;
      syncInvLogModeTabs();
      syncSmartFilterPills('invlog');
      const q = (document.getElementById('inv-log-search')?.value || '').trim().toLowerCase();
      const isPurch = (activeInvoiceMode === 'purchases' && me?.role === 'owner');
      const allowedTypes = isPurch ? ['purchase', 'purchase_return'] : ['sale', 'sale_return', 'owner_draw'];

      const baseList = invoicesList.filter(inv => {
        if (!allowedTypes.includes(inv.invoice_type)) return false;
        if (invLogFilter !== 'all' && inv.invoice_type !== invLogFilter) return false;
        if (q) {
          const pName = (inv.invoice_type === 'owner_draw' ? 'مسحوبات شخصية' : (partiesList.find(p => p.id === inv.party_id)?.name || 'نقدي')).toLowerCase();
          const doc = String(inv.doc_no || '').toLowerCase();
          if (!doc.includes(q) && !pName.includes(q)) return false;
        }
        return true;
      });

      // تحديث عدّادات شرائح حالة التسديد + شريط الإجماليات الحيّ (KPIs)
      const stCounts = { all: baseList.length, paid: 0, credit: 0, partial: 0, reversed: 0 };
      let postedCnt = 0, revCnt = 0;
      let totSyp = 0, totUsd = 0, paidSyp = 0, paidUsd = 0, credSyp = 0, credUsd = 0;

      baseList.forEach(inv => {
        const st = classifyInvoicePayStatus(inv);
        stCounts[st.key] = (stCounts[st.key] || 0) + 1;
        if (inv.status !== 'posted') { revCnt++; return; }
        postedCnt++;
        const sign = (inv.invoice_type === 'sale_return' || inv.invoice_type === 'purchase_return') ? -1 : 1;
        const net = Number(inv.net_total || 0);
        const cred = Number(inv.credit_amount || 0);
        const paidNetSyp = Math.max(0, Number(inv.paid_syp || 0) - Number(inv.change_syp || 0));
        const paidNetUsd = Math.max(0, Number(inv.paid_usd || 0) - Number(inv.change_usd || 0));
        if (inv.currency === 'USD') { totUsd += sign * net; credUsd += sign * cred; }
        else { totSyp += sign * net; credSyp += sign * cred; }
        paidSyp += sign * paidNetSyp;
        paidUsd += sign * paidNetUsd;
      });

      const statusLabels = { all: 'الكل', paid: '✅ مسدّدة', credit: '📋 آجل', partial: '🌓 جزئي', reversed: '🚫 ملغاة' };
      document.querySelectorAll('#inv-log-status-chips .mov-chip').forEach(btn => {
        const k = btn.dataset.st;
        const c = stCounts[k] || 0;
        btn.textContent = k === 'all' ? `${statusLabels[k]} (${fmt(c, 0)})` : (c > 0 ? `${statusLabels[k]} (${fmt(c, 0)})` : statusLabels[k]);
        btn.classList.toggle('active', k === invLogStatusFilter);
      });

      const filtered = baseList.filter(inv => {
        if (invLogStatusFilter === 'all') return true;
        return classifyInvoicePayStatus(inv).key === invLogStatusFilter;
      });

      filtered.sort((a, b) => {
        const dA = String(a.invoice_date || '');
        const dB = String(b.invoice_date || '');
        if (dA !== dB) return stmtSortOrder === 'asc' ? dA.localeCompare(dB) : dB.localeCompare(dA);
        return stmtSortOrder === 'asc' ? (Number(a.id) - Number(b.id)) : (Number(b.id) - Number(a.id));
      });

      const pillCnt = document.getElementById('flt-pill-invlog-count');
      if (pillCnt) pillCnt.textContent = `${fmt(filtered.length, 0)} فاتورة`;

      // تعبئة شريط الـ KPIs
      const setKpiPair = (mainId, subId, sypV, usdV) => {
        const mEl = document.getElementById(mainId);
        const sEl = document.getElementById(subId);
        if (!mEl) return;
        const hasSyp = Math.abs(sypV) > 0.5;
        const hasUsd = Math.abs(usdV) > 0.005;
        if (hasSyp && hasUsd) {
          mEl.textContent = fmtSyp(sypV, 0);
          if (sEl) { sEl.textContent = `+ $${fmt(usdV, 2)}`; sEl.classList.remove('hidden'); }
        } else if (hasUsd) {
          mEl.textContent = `$${fmt(usdV, 2)}`;
          sEl?.classList.add('hidden');
        } else {
          mEl.textContent = fmtSyp(sypV, 0);
          sEl?.classList.add('hidden');
        }
      };
      const kCnt = document.getElementById('inv-kpi-cnt');
      const kCntSub = document.getElementById('inv-kpi-cnt-sub');
      if (kCnt) kCnt.textContent = fmt(baseList.length, 0);
      if (kCntSub) kCntSub.textContent = revCnt > 0 ? `مرحّلة: ${fmt(postedCnt, 0)} • ملغاة: ${fmt(revCnt, 0)}` : `مرحّلة: ${fmt(postedCnt, 0)}`;
      const totLbl = document.getElementById('inv-kpi-tot-lbl');
      const paidLbl = document.getElementById('inv-kpi-paid-lbl');
      if (totLbl) totLbl.textContent = isPurch ? 'إجمالي المشتريات' : 'إجمالي المبيعات';
      if (paidLbl) paidLbl.textContent = isPurch ? 'المدفوع نقداً' : 'المقبوض نقداً';
      setKpiPair('inv-kpi-tot', 'inv-kpi-tot-usd', totSyp, totUsd);
      setKpiPair('inv-kpi-paid', 'inv-kpi-paid-usd', paidSyp, paidUsd);
      setKpiPair('inv-kpi-cred', 'inv-kpi-cred-usd', credSyp, credUsd);

      const typeMap = {
        sale: 'بيع',
        sale_return: 'مرتجع بيع',
        owner_draw: 'مسحوبات',
        purchase: 'شراء',
        purchase_return: 'مرتجع شراء'
      };

      if (!filtered.length) {
        tb.innerHTML = '<tr><td colspan="7" class="text-muted" style="text-align:center;">لا توجد فواتير مطابقة</td></tr>';
        if (feed) feed.innerHTML = '<div class="card text-muted text-sm" style="text-align:center;padding:16px;">لا توجد فواتير مطابقة للفلاتر الحالية</div>';
        return;
      }

      tb.innerHTML = filtered.map(inv => {
        const canCancel = canReverseInvoice(inv);
        const st = classifyInvoicePayStatus(inv);
        const cancelHtml = inv.status !== 'posted'
          ? ''
          : (canCancel ? `<button type="button" class="btn-outline btn-sm" onclick="event.stopPropagation(); reverseStoreInv(${inv.id})">إلغاء</button>` : '');
        const partyTxt = inv.invoice_type === 'owner_draw'
          ? 'مسحوبات المالك'
          : (partiesList.find(p => p.id === inv.party_id)?.name || 'زبون نقدي');
        const netTxt = inv.currency === 'SYP' ? fmtSyp(inv.net_total, 0) : '$' + fmt(inv.net_total, 2);
        return `
        <tr class="stmt-doc-row" onclick="previewPostedInvoicePdf(${inv.id})">
          <td class="num font-bold">${escapeHtml(inv.doc_no)}</td>
          <td>${escapeHtml(typeMap[inv.invoice_type] || inv.invoice_type)}</td>
          <td>${escapeHtml(partyTxt)}</td>
          <td><span class="inv-st-badge ${st.cls}">${st.label}</span></td>
          <td class="num font-bold">${escapeHtml(netTxt)}</td>
          <td class="num text-xs">${formatDateTime24Html(inv.invoice_date, inv.created_at)}</td>
          <td class="flex gap-1" onclick="event.stopPropagation()">
            <button type="button" class="btn-pdf btn-sm" onclick="previewPostedInvoicePdf(${inv.id})">${UI_OUTLINE_ICONS.eye}<span>PDF</span></button>
            ${cancelHtml}
          </td>
        </tr>
      `;
      }).join('');

      if (feed) {
        feed.innerHTML = filtered.map(inv => {
          const canCancel = canReverseInvoice(inv);
          const st = classifyInvoicePayStatus(inv);
          const partyTxt = inv.invoice_type === 'owner_draw'
            ? 'مسحوبات المالك'
            : (partiesList.find(p => p.id === inv.party_id)?.name || 'زبون نقدي');
          const netTxt = inv.currency === 'SYP' ? fmtSyp(inv.net_total, 0) : '$' + fmt(inv.net_total, 2);
          const credVal = Number(inv.credit_amount || 0);
          const credHint = (inv.status === 'posted' && credVal > (inv.currency === 'USD' ? 0.01 : 1))
            ? `<span class="text-xs font-bold" style="color:var(--warn-ink);">متبقي: ${escapeHtml(fmtCurrVal(credVal, inv.currency))}</span>`
            : '';
          const cancelBtn = (inv.status === 'posted' && canCancel)
            ? `<button type="button" class="btn-outline btn-sm" style="min-height:28px;padding:2px 9px;font-size:11.5px;color:var(--danger);border-color:var(--tone-red-bd);" onclick="event.stopPropagation(); reverseStoreInv(${inv.id})">إلغاء</button>`
            : '';
          return `
            <div class="bank-card is-clickable ${st.tone}" onclick="previewPostedInvoicePdf(${inv.id})">
              <div class="bank-card-top">
                <div class="bank-card-desc">
                  <span>${escapeHtml(partyTxt)}</span>
                  <div class="flex items-center gap-1 flex-wrap" style="margin-top:3px;">
                    <span class="badge badge-gray num">${escapeHtml(inv.doc_no)}</span>
                    <span class="badge badge-info">${escapeHtml(typeMap[inv.invoice_type] || inv.invoice_type)}</span>
                    <span class="inv-st-badge ${st.cls}">${st.label}</span>
                  </div>
                </div>
                <div class="bank-card-amt num">${escapeHtml(netTxt)}</div>
              </div>
              <div class="bank-card-mid">
                <div class="flex items-center gap-1 flex-wrap">
                  ${formatDateTime24Html(inv.invoice_date, inv.created_at)}
                  ${credHint}
                </div>
                <div class="flex items-center gap-1" onclick="event.stopPropagation()">
                  <button type="button" class="doc-open-chip" onclick="previewPostedInvoicePdf(${inv.id})">📄 PDF</button>
                  ${cancelBtn}
                </div>
              </div>
            </div>
          `;
        }).join('');
      }
    }

    // ---------------- CASHBOX SUB-SCREENS (قبض / دفع / تصريف / كشف — ترقية v20) ----------------
    function getOfficialRate() {
      return Math.max(1, Number(storeCfg.exchange_rate || 15000));
    }

    function checkDealRateSanity(rateVal, officialRate) {
      if (!rateVal || rateVal <= 0) {
        return { ok: false, hardMsg: 'أدخل سعر صرف فعلياً أكبر من صفر.' };
      }
      const minR = Math.round(officialRate * 0.60);
      const maxR = Math.round(officialRate * 1.40);
      if (rateVal < officialRate * 0.60 || rateVal > officialRate * 1.40) {
        return {
          ok: false,
          hardMsg: `سعر الصرف الفعلي (${fmt(rateVal, 0)}) بعيد جداً عن الرسمي (${fmt(officialRate, 0)}). النطاق المنطقي المسموح: ${fmt(minR, 0)} إلى ${fmt(maxR, 0)}.`
        };
      }
      const devPct = Math.abs(rateVal - officialRate) / officialRate;
      return { ok: true, devPct, highDev: devPct > 0.05 };
    }

    function syncCashboxDefaultRates() {
      const off = getOfficialRate();
      if (!rcpDealRateDirty) {
        const el = document.getElementById('rcp-deal-rate');
        if (el && document.activeElement !== el) setFormattedNumInput(el, off);
      }
      if (!payDealRateDirty) {
        const el = document.getElementById('pay-deal-rate');
        if (el && document.activeElement !== el) setFormattedNumInput(el, off);
      }
      if (!exDealRateDirty) {
        const el = document.getElementById('ex-deal-rate');
        if (el && document.activeElement !== el) setFormattedNumInput(el, off);
      }
    }

    function populateCashboxSelectors() {
      const custs = partiesList.filter(p => p.party_type === 'customer');
      const supps = partiesList.filter(p => p.party_type === 'supplier');
      const rcpSel = document.getElementById('rcp-party-sel');
      if (rcpSel) {
        const prev = rcpSel.value;
        rcpSel.innerHTML = '<option value="">-- اختر الزبون --</option>' + custs.map(p => `<option value="${p.id}">${escapeHtml(p.name)} (${p.currency})</option>`).join('');
        if (prev && custs.some(p => String(p.id) === prev)) rcpSel.value = prev;
        onCashboxPartyHint('rcp-party-sel', 'rcp-party-hint');
      }
      const suppSel = document.getElementById('pay-supp-sel');
      if (suppSel) {
        const prev = suppSel.value;
        suppSel.innerHTML = '<option value="">-- اختر المورد --</option>' + supps.map(p => `<option value="${p.id}">${escapeHtml(p.name)} (${p.currency})</option>`).join('');
        if (prev && supps.some(p => String(p.id) === prev)) suppSel.value = prev;
        onCashboxPartyHint('pay-supp-sel', 'pay-supp-hint');
      }
      const expSel = document.getElementById('pay-exp-sel');
      if (expSel) {
        const prev = expSel.value;
        expSel.innerHTML = expenseCats.map(a => `<option value="${a.id}">${escapeHtml(a.name)}</option>`).join('');
        if (prev && expenseCats.some(a => String(a.id) === prev)) expSel.value = prev;
      }
      const expFltSel = document.getElementById('cb-exp-acc');
      if (expFltSel) {
        const prevF = expFltSel.value;
        expFltSel.innerHTML = '<option value="">-- كل بنود المصاريف --</option>' + expenseCats.map(a => `<option value="${a.id}">${escapeHtml(a.name)}</option>`).join('');
        if (prevF && expenseCats.some(a => String(a.id) === prevF)) expFltSel.value = prevF;
      }
      syncCashboxDefaultRates();
      onRcpKindSwitch();
      onPayKindSwitch();
      onExDirSwitch();
    }

    // ---------------- v64: SQUARE POS + ODOO CASHBOX WORKSPACE ENGINE ----------------
    let cbOptOpen = {
      rcp: { disc: false, notes: false },
      pay: { disc: false, notes: false },
      ex: { notes: false }
    };
    let lastPostedCbVoucher = { receipt: null, payment: null, exchange: null };

    function selectRcpKindTab(kind) {
      const sel = document.getElementById('rcp-kind');
      if (!sel) return;
      if ((kind === 'other_income' || kind === 'owner_inject') && me?.role !== 'owner') {
        kind = 'receipt_customer';
      }
      sel.value = kind;
      onRcpKindSwitch();
    }

    function selectRcpInjectCurr(curr) {
      const sel = document.getElementById('rcp-inject-curr');
      if (!sel) return;
      sel.value = curr === 'USD' ? 'USD' : 'SYP';
      sel.dataset.touched = '1';
      syncRcpInjectCurrPills();
      recalcCashboxReceipt();
    }

    function syncRcpInjectCurrPills() {
      const cur = document.getElementById('rcp-inject-curr')?.value || 'SYP';
      document.getElementById('btn-rcp-inj-syp')?.classList.toggle('active', cur === 'SYP');
      document.getElementById('btn-rcp-inj-usd')?.classList.toggle('active', cur === 'USD');
    }

    function selectPayKindTab(kind) {
      const sel = document.getElementById('pay-kind');
      if (!sel) return;
      if ((kind === 'payment_supplier' || kind === 'owner_draw') && me?.role !== 'owner') {
        kind = 'expense';
      }
      sel.value = kind;
      onPayKindSwitch();
    }

    function selectExDirTab(dir) {
      const sel = document.getElementById('ex-dir');
      if (!sel) return;
      sel.value = dir === 'USD_TO_SYP' ? 'USD_TO_SYP' : 'SYP_TO_USD';
      onExDirSwitch();
    }

    function swapExDirection() {
      const cur = document.getElementById('ex-dir')?.value || 'SYP_TO_USD';
      selectExDirTab(cur === 'USD_TO_SYP' ? 'SYP_TO_USD' : 'USD_TO_SYP');
    }

    function toggleCbOptDrawer(sec, key, forceOpen = null) {
      if (!cbOptOpen[sec]) return;
      const next = (forceOpen === null) ? !cbOptOpen[sec][key] : Boolean(forceOpen);
      cbOptOpen[sec][key] = next;
      const map = {
        rcp: { disc: 'rcp-disc-wrap', notes: 'cb-rcp-drawer-notes', discInp: 'rcp-disc', notesInp: 'rcp-notes' },
        pay: { disc: 'pay-supp-disc-wrap', notes: 'cb-pay-drawer-notes', discInp: 'pay-disc', notesInp: 'pay-notes' },
        ex: { notes: 'cb-ex-drawer-notes', notesInp: 'ex-notes' }
      };
      const elId = map[sec]?.[key];
      if (elId) document.getElementById(elId)?.classList.toggle('hidden', !next);
      syncCbOptChipsUI(sec);
      if (next) {
        const inpId = map[sec]?.[key + 'Inp'];
        if (inpId) setTimeout(() => document.getElementById(inpId)?.focus(), 30);
      }
    }

    function clearAndCloseCbDisc(sec) {
      const inpId = sec === 'rcp' ? 'rcp-disc' : 'pay-disc';
      const el = document.getElementById(inpId);
      if (el) el.value = '';
      toggleCbOptDrawer(sec, 'disc', false);
      if (sec === 'rcp') recalcCashboxReceipt();
      else recalcCashboxPayment();
    }

    function syncCbOptChipsUI(sec) {
      if (sec === 'rcp') {
        const k = document.getElementById('rcp-kind')?.value || 'receipt_customer';
        const allowDisc = (k === 'receipt_customer' && me?.role === 'owner');
        const discChip = document.getElementById('cb-rcp-chip-disc');
        const discWrap = document.getElementById('rcp-disc-wrap');
        const pid = Number(document.getElementById('rcp-party-sel')?.value || 0);
        const p = partiesList.find(x => x.id === pid);
        const discVal = Math.max(0, parseNum(document.getElementById('rcp-disc')?.value));
        if (discChip) {
          discChip.classList.toggle('hidden', !allowDisc);
          discChip.classList.toggle('is-open', allowDisc && Boolean(cbOptOpen.rcp.disc));
          discChip.classList.toggle('is-active', allowDisc && discVal > 0.0005);
          discChip.textContent = (allowDisc && discVal > 0.0005)
            ? `🏷️ حسم: ${fmtCurrVal(discVal, p?.currency || 'SYP')}`
            : '+ حسم سداد';
        }
        if (discWrap) discWrap.classList.toggle('hidden', !(allowDisc && (cbOptOpen.rcp.disc || discVal > 0.0005)));
        const notesVal = (document.getElementById('rcp-notes')?.value || '').trim();
        const notesChip = document.getElementById('cb-rcp-chip-notes');
        if (notesChip) {
          notesChip.classList.toggle('is-open', Boolean(cbOptOpen.rcp.notes));
          notesChip.classList.toggle('is-active', Boolean(notesVal));
          notesChip.textContent = notesVal ? '📝 ملاحظة ✓' : '+ ملاحظة / بيان';
        }
      } else if (sec === 'pay') {
        const k = document.getElementById('pay-kind')?.value || 'expense';
        const allowDisc = (k === 'payment_supplier' && me?.role === 'owner');
        const discChip = document.getElementById('cb-pay-chip-disc');
        const discWrap = document.getElementById('pay-supp-disc-wrap');
        const pid = Number(document.getElementById('pay-supp-sel')?.value || 0);
        const p = partiesList.find(x => x.id === pid);
        const discVal = Math.max(0, parseNum(document.getElementById('pay-disc')?.value));
        if (discChip) {
          discChip.classList.toggle('hidden', !allowDisc);
          discChip.classList.toggle('is-open', allowDisc && Boolean(cbOptOpen.pay.disc));
          discChip.classList.toggle('is-active', allowDisc && discVal > 0.0005);
          discChip.textContent = (allowDisc && discVal > 0.0005)
            ? `🏷️ حسم: ${fmtCurrVal(discVal, p?.currency || 'SYP')}`
            : '+ حسم من المورد';
        }
        if (discWrap) discWrap.classList.toggle('hidden', !(allowDisc && (cbOptOpen.pay.disc || discVal > 0.0005)));
        const notesVal = (document.getElementById('pay-notes')?.value || '').trim();
        const notesChip = document.getElementById('cb-pay-chip-notes');
        if (notesChip) {
          notesChip.classList.toggle('is-open', Boolean(cbOptOpen.pay.notes));
          notesChip.classList.toggle('is-active', Boolean(notesVal));
          notesChip.textContent = notesVal ? '📝 ملاحظة ✓' : '+ ملاحظة / بيان';
        }
      } else if (sec === 'ex') {
        const notesVal = (document.getElementById('ex-notes')?.value || '').trim();
        const notesChip = document.getElementById('cb-ex-chip-notes');
        if (notesChip) {
          notesChip.classList.toggle('is-open', Boolean(cbOptOpen.ex.notes));
          notesChip.classList.toggle('is-active', Boolean(notesVal));
          notesChip.textContent = notesVal ? '📝 ملاحظة ✓' : '+ ملاحظة / بيان';
        }
      }
    }

    function buildCbImpactRowHtml(title, beforeTxt, afterTxt, tone = '') {
      return `
        <div class="cb-imp-row ${tone}">
          <span class="cb-imp-title">${escapeHtml(title)}</span>
          <span class="cb-imp-delta num">
            <span class="cb-imp-before">${escapeHtml(beforeTxt)}</span>
            <span class="cb-imp-arrow">⬅️</span>
            <span class="cb-imp-after">${escapeHtml(afterTxt)}</span>
          </span>
        </div>
      `;
    }

    function updateCashboxAvailHints() {
      const sypBal = Number(cashboxes.SYP || 0);
      const usdBal = Number(cashboxes.USD || 0);
      const sypStr = `الرصيد: ${fmtSyp(sypBal, 0)}`;
      const usdStr = `الرصيد: $${fmt(usdBal, 2)}`;
      const setT = (id, t) => { const el = document.getElementById(id); if (el) el.textContent = t; };
      setT('rcp-avail-syp', sypStr);
      setT('rcp-avail-usd', usdStr);
      setT('pay-avail-syp', sypStr);
      setT('pay-avail-usd', usdStr);
      const dir = document.getElementById('ex-dir')?.value || 'SYP_TO_USD';
      setT('ex-avail-from', dir === 'USD_TO_SYP' ? usdStr : sypStr);
      setT('ex-avail-to', dir === 'USD_TO_SYP' ? sypStr : usdStr);
    }

    function renderReceiptImpactCard() {
      updateCashboxAvailHints();
      const k = document.getElementById('rcp-kind')?.value || 'receipt_customer';
      const off = getOfficialRate();
      const heroLbl = document.getElementById('cb-rcp-hero-lbl');
      const heroVal = document.getElementById('cb-rcp-hero-val');
      const heroSub = document.getElementById('cb-rcp-hero-sub');
      const rowsEl = document.getElementById('cb-rcp-impact-rows');
      const mobVal = document.getElementById('cb-rcp-mob-val');
      const mobSub = document.getElementById('cb-rcp-mob-sub');
      const postBtn = document.getElementById('btn-post-rcp');
      const mobPostBtn = document.getElementById('btn-mob-post-rcp');
      const prevBtn = document.getElementById('btn-prev-rcp');
      const mobPrevBtn = document.getElementById('btn-mob-prev-rcp');
      if (!heroVal || !rowsEl) return;

      const curSyp = Number(cashboxes.SYP || 0);
      const curUsd = Number(cashboxes.USD || 0);
      let rows = [];
      let mainTxt = fmtSyp(0, 0);
      let subTxt = '';
      let hasAmt = false;
      let blocked = false;

      if (k === 'owner_inject') {
        const curr = document.getElementById('rcp-inject-curr')?.value || 'SYP';
        const amt = Math.max(0, parseNum(document.getElementById('rcp-inject-amt')?.value));
        hasAmt = amt > 0.0001;
        mainTxt = fmtCurrVal(amt, curr);
        subTxt = curr === 'USD' ? `≈ ${fmtSyp(roundSypByStep(amt * off), 0)}` : '';
        if (heroLbl) heroLbl.textContent = 'مبلغ زيادة رأس المال';
        if (curr === 'SYP') {
          rows.push(buildCbImpactRowHtml('💵 صندوق الليرة', fmtSyp(curSyp, 0), fmtSyp(curSyp + amt, 0), hasAmt ? 'is-good' : ''));
        } else {
          rows.push(buildCbImpactRowHtml('💲 صندوق الدولار', `$${fmt(curUsd, 2)}`, `$${fmt(curUsd + amt, 2)}`, hasAmt ? 'is-good' : ''));
        }
        if (mobSub) mobSub.textContent = 'زيادة رأس المال';
      } else {
        const syp = Math.max(0, parseNum(document.getElementById('rcp-syp')?.value));
        const usd = Math.max(0, parseNum(document.getElementById('rcp-usd')?.value));
        const disc = (k === 'receipt_customer' && me?.role === 'owner') ? Math.max(0, parseNum(document.getElementById('rcp-disc')?.value)) : 0;
        const pid = Number(document.getElementById('rcp-party-sel')?.value || 0);
        const p = k === 'receipt_customer' ? partiesList.find(x => x.id === pid) : null;
        const rawRate = parseNum(document.getElementById('rcp-deal-rate')?.value);
        const dealRate = rawRate > 0 ? rawRate : off;
        hasAmt = (syp > 0 || usd > 0 || disc > 0);
        if (heroLbl) heroLbl.textContent = k === 'other_income' ? 'إجمالي الإيراد المتنوع' : 'إجمالي سند القبض';

        const parts = [];
        if (syp > 0) parts.push(fmtSyp(syp, 0));
        if (usd > 0) parts.push(`$${fmt(usd, 2)}`);
        if (!parts.length && disc > 0 && p) parts.push(`حسم ${fmtCurrVal(disc, p.currency)}`);
        mainTxt = parts.length ? parts.join(' + ') : fmtSyp(0, 0);

        if (syp > 0) rows.push(buildCbImpactRowHtml('💵 صندوق الليرة', fmtSyp(curSyp, 0), fmtSyp(curSyp + syp, 0), 'is-good'));
        if (usd > 0) rows.push(buildCbImpactRowHtml('💲 صندوق الدولار', `$${fmt(curUsd, 2)}`, `$${fmt(curUsd + usd, 2)}`, 'is-good'));
        if (!syp && !usd) {
          rows.push(buildCbImpactRowHtml('💵 صندوق الليرة', fmtSyp(curSyp, 0), fmtSyp(curSyp, 0)));
        }

        if (k === 'receipt_customer' && p) {
          const bal = getPartyBalanceVal(p);
          const tol = p.currency === 'SYP' ? 0.5 : 0.01;
          const appliedCash = p.currency === 'SYP' ? (syp + usd * dealRate) : (usd + syp / dealRate);
          const totalApplied = appliedCash + disc;
          const overDebt = totalApplied > bal + tol && totalApplied > 0;
          if (overDebt) blocked = true;
          const remAfter = Math.max(0, bal - totalApplied);
          if (totalApplied > 0) subTxt = `المُحتسب لحساب الزبون: ${fmtCurrVal(totalApplied, p.currency)}`;
          rows.push(buildCbImpactRowHtml(
            `👤 ${p.name}`,
            fmtCurrVal(Math.max(0, bal), p.currency),
            overDebt ? 'يتجاوز الدين!' : fmtCurrVal(remAfter, p.currency),
            overDebt ? 'is-warn' : (totalApplied > 0 ? 'is-good' : '')
          ));
          if (mobSub) mobSub.textContent = `قبض من: ${p.name}`;
        } else {
          if (mobSub) mobSub.textContent = k === 'other_income' ? 'إيرادات متنوعة' : 'اختر الزبون أولاً';
        }
      }

      heroVal.textContent = mainTxt;
      if (heroSub) {
        heroSub.textContent = subTxt;
        heroSub.classList.toggle('hidden', !subTxt);
      }
      rowsEl.innerHTML = rows.join('');
      if (mobVal) mobVal.textContent = mainTxt;
      if (prevBtn) prevBtn.disabled = !hasAmt;
      if (mobPrevBtn) mobPrevBtn.disabled = !hasAmt;
      const disPost = !hasAmt || blocked;
      if (postBtn && !submitLocks.rcp_cust && !submitLocks.rcp_other && !submitLocks.rcp_inject) postBtn.disabled = disPost;
      if (mobPostBtn && !submitLocks.rcp_cust && !submitLocks.rcp_other && !submitLocks.rcp_inject) mobPostBtn.disabled = disPost;
      syncCbOptChipsUI('rcp');
    }

    function renderPaymentImpactCard() {
      updateCashboxAvailHints();
      const k = document.getElementById('pay-kind')?.value || 'expense';
      const off = getOfficialRate();
      const syp = Math.max(0, parseNum(document.getElementById('pay-syp')?.value));
      const usd = Math.max(0, parseNum(document.getElementById('pay-usd')?.value));
      const disc = (k === 'payment_supplier' && me?.role === 'owner') ? Math.max(0, parseNum(document.getElementById('pay-disc')?.value)) : 0;
      const pid = Number(document.getElementById('pay-supp-sel')?.value || 0);
      const p = k === 'payment_supplier' ? partiesList.find(x => x.id === pid) : null;
      const rawRate = parseNum(document.getElementById('pay-deal-rate')?.value);
      const effRate = rawRate > 0 ? rawRate : off;

      const heroLbl = document.getElementById('cb-pay-hero-lbl');
      const heroVal = document.getElementById('cb-pay-hero-val');
      const heroSub = document.getElementById('cb-pay-hero-sub');
      const rowsEl = document.getElementById('cb-pay-impact-rows');
      const mobVal = document.getElementById('cb-pay-mob-val');
      const mobSub = document.getElementById('cb-pay-mob-sub');
      const postBtn = document.getElementById('btn-post-pay');
      const mobPostBtn = document.getElementById('btn-mob-post-pay');
      const prevBtn = document.getElementById('btn-prev-pay');
      const mobPrevBtn = document.getElementById('btn-mob-prev-pay');
      if (!heroVal || !rowsEl) return;

      const curSyp = Number(cashboxes.SYP || 0);
      const curUsd = Number(cashboxes.USD || 0);
      const allowNegCash = Boolean(storeCfg?.allow_negative_cash);
      const hasAmt = (syp > 0 || usd > 0 || disc > 0);

      if (heroLbl) {
        heroLbl.textContent = k === 'payment_supplier' ? 'إجمالي الدفع للمورد' : (k === 'owner_draw' ? 'إجمالي السحب الشخصي' : 'إجمالي المصروف');
      }
      const parts = [];
      if (syp > 0) parts.push(fmtSyp(syp, 0));
      if (usd > 0) parts.push(`$${fmt(usd, 2)}`);
      if (!parts.length && disc > 0 && p) parts.push(`حسم ${fmtCurrVal(disc, p.currency)}`);
      const mainTxt = parts.length ? parts.join(' + ') : fmtSyp(0, 0);

      const rows = [];
      let subTxt = '';
      const negSyp = syp > 0 && !allowNegCash && (curSyp - syp < -0.5);
      const negUsd = usd > 0 && !allowNegCash && (curUsd - usd < -0.005);

      if (syp > 0) rows.push(buildCbImpactRowHtml('💵 صندوق الليرة', fmtSyp(curSyp, 0), fmtSyp(curSyp - syp, 0), negSyp ? 'is-warn' : ''));
      if (usd > 0) rows.push(buildCbImpactRowHtml('💲 صندوق الدولار', `$${fmt(curUsd, 2)}`, `$${fmt(curUsd - usd, 2)}`, negUsd ? 'is-warn' : ''));
      if (!syp && !usd) {
        rows.push(buildCbImpactRowHtml('💵 صندوق الليرة', fmtSyp(curSyp, 0), fmtSyp(curSyp, 0)));
      }

      if (k === 'payment_supplier' && p) {
        const curBal = getPartyBalanceVal(p);
        const appliedCash = p.currency === 'SYP' ? (syp + usd * effRate) : (usd + syp / effRate);
        const totalApplied = appliedCash + disc;
        const afterBal = curBal - totalApplied;
        if (totalApplied > 0) subTxt = `المُحتسب لحساب المورد: ${fmtCurrVal(totalApplied, p.currency)}`;
        const afterTxt = afterBal < -(p.currency === 'SYP' ? 0.5 : 0.01)
          ? `سلفة ${fmtCurrVal(Math.abs(afterBal), p.currency)}`
          : fmtCurrVal(Math.max(0, afterBal), p.currency);
        rows.push(buildCbImpactRowHtml(`🚚 ${p.name}`, fmtCurrVal(Math.abs(curBal), p.currency), afterTxt, totalApplied > 0 ? 'is-good' : ''));
        if (mobSub) mobSub.textContent = `دفع للمورد: ${p.name}`;
      } else if (k === 'owner_draw') {
        if (mobSub) mobSub.textContent = 'سحب شخصي للمالك';
      } else {
        const expSel = document.getElementById('pay-exp-sel');
        const expName = expSel?.options?.[expSel.selectedIndex]?.textContent || 'مصروف للمحل';
        if (mobSub) mobSub.textContent = expName;
      }

      heroVal.textContent = mainTxt;
      if (heroSub) {
        heroSub.textContent = subTxt;
        heroSub.classList.toggle('hidden', !subTxt);
      }
      rowsEl.innerHTML = rows.join('');
      if (mobVal) mobVal.textContent = mainTxt;
      if (prevBtn) prevBtn.disabled = !hasAmt;
      if (mobPrevBtn) mobPrevBtn.disabled = !hasAmt;
      if (postBtn && !submitLocks.pay_supp && !submitLocks.pay_vch) postBtn.disabled = !hasAmt;
      if (mobPostBtn && !submitLocks.pay_supp && !submitLocks.pay_vch) mobPostBtn.disabled = !hasAmt;
      syncCbOptChipsUI('pay');
    }

    function renderExchangeImpactCard() {
      updateCashboxAvailHints();
      const dir = document.getElementById('ex-dir')?.value || 'SYP_TO_USD';
      const fromAmt = Math.max(0, parseNum(document.getElementById('ex-from-amt')?.value));
      const toAmt = Math.max(0, parseNum(document.getElementById('ex-to-amt')?.value));
      const dealRate = Math.max(0, parseNum(document.getElementById('ex-deal-rate')?.value)) || getOfficialRate();

      const heroVal = document.getElementById('cb-ex-hero-val');
      const heroSub = document.getElementById('cb-ex-hero-sub');
      const rowsEl = document.getElementById('cb-ex-impact-rows');
      const mobVal = document.getElementById('cb-ex-mob-val');
      const mobSub = document.getElementById('cb-ex-mob-sub');
      const postBtn = document.getElementById('btn-post-ex');
      const mobPostBtn = document.getElementById('btn-mob-post-ex');
      const prevBtn = document.getElementById('btn-prev-ex');
      const mobPrevBtn = document.getElementById('btn-mob-prev-ex');
      if (!heroVal || !rowsEl) return;

      const curSyp = Number(cashboxes.SYP || 0);
      const curUsd = Number(cashboxes.USD || 0);
      const allowNegCash = Boolean(storeCfg?.allow_negative_cash);
      const hasAmt = (fromAmt > 0 && toAmt > 0);

      let mainTxt = '';
      let nextSyp = curSyp;
      let nextUsd = curUsd;
      let negSyp = false;
      let negUsd = false;
      if (dir === 'USD_TO_SYP') {
        mainTxt = `$${fmt(fromAmt, 2)} ⬅️ ${fmtSyp(toAmt, 0)}`;
        nextUsd = curUsd - fromAmt;
        nextSyp = curSyp + toAmt;
        negUsd = fromAmt > 0 && !allowNegCash && nextUsd < -0.005;
        if (mobSub) mobSub.textContent = 'بيع دولار وقبض ليرة';
      } else {
        mainTxt = `${fmtSyp(fromAmt, 0)} ⬅️ $${fmt(toAmt, 2)}`;
        nextSyp = curSyp - fromAmt;
        nextUsd = curUsd + toAmt;
        negSyp = fromAmt > 0 && !allowNegCash && nextSyp < -0.5;
        if (mobSub) mobSub.textContent = 'شراء دولار من صندوق الليرة';
      }

      const effRate = hasAmt
        ? (dir === 'USD_TO_SYP' ? roundClean(toAmt / fromAmt, 2) : roundClean(fromAmt / toAmt, 2))
        : dealRate;
      const subTxt = `سعر الصرف الفعلي: ${fmtSyp(effRate, 0)} لكل 1$`;

      heroVal.textContent = mainTxt;
      if (heroSub) { heroSub.textContent = subTxt; heroSub.classList.remove('hidden'); }
      rowsEl.innerHTML = [
        buildCbImpactRowHtml('💵 صندوق الليرة', fmtSyp(curSyp, 0), fmtSyp(nextSyp, 0), negSyp ? 'is-warn' : (dir === 'USD_TO_SYP' && hasAmt ? 'is-good' : '')),
        buildCbImpactRowHtml('💲 صندوق الدولار', `$${fmt(curUsd, 2)}`, `$${fmt(nextUsd, 2)}`, negUsd ? 'is-warn' : (dir === 'SYP_TO_USD' && hasAmt ? 'is-good' : ''))
      ].join('');

      if (mobVal) mobVal.textContent = mainTxt;
      if (prevBtn) prevBtn.disabled = !hasAmt;
      if (mobPrevBtn) mobPrevBtn.disabled = !hasAmt;
      if (postBtn && !submitLocks.ex) postBtn.disabled = !hasAmt;
      if (mobPostBtn && !submitLocks.ex) mobPostBtn.disabled = !hasAmt;
      syncCbOptChipsUI('ex');
    }

    function fillFullSupplierDebt() {
      const pid = Number(document.getElementById('pay-supp-sel')?.value || 0);
      const p = partiesList.find(x => x.id === pid);
      if (!p) return;
      const bal = getPartyBalanceVal(p);
      const tol = p.currency === 'SYP' ? 0.5 : 0.01;
      if (bal <= tol) { toast('لا يوجد رصيد مستحق لهذا المورد حالياً', 'info'); return; }
      if (p.currency === 'SYP') {
        setFormattedNumInput('pay-syp', Math.round(bal));
        document.getElementById('pay-usd').value = '';
      } else {
        setFormattedNumInput('pay-usd', roundClean(bal, 2));
        document.getElementById('pay-syp').value = '';
      }
      const discEl = document.getElementById('pay-disc');
      if (discEl) discEl.value = '';
      pendingPayReqId = null;
      pendingPayDiscReqId = null;
      recalcCashboxPayment();
    }

    function showLastPostedCashboxBar(mode, payload) {
      lastPostedCbVoucher[mode] = payload;
      const idMap = {
        receipt: ['cb-rcp-last-bar', 'cb-rcp-last-txt'],
        payment: ['cb-pay-last-bar', 'cb-pay-last-txt'],
        exchange: ['cb-ex-last-bar', 'cb-ex-last-txt']
      };
      const [barId, txtId] = idMap[mode] || [];
      const bar = barId ? document.getElementById(barId) : null;
      const txt = txtId ? document.getElementById(txtId) : null;
      if (bar && txt && payload) {
        txt.textContent = `✅ تم ترحيل ${payload.title} (${payload.doc_no || 'مُرحّل'}) • ${payload.totalSummary || ''}`;
        bar.classList.remove('hidden');
      }
    }

    function previewLastPostedCashboxVoucher(mode) {
      const v = lastPostedCbVoucher[mode];
      if (!v) return;
      renderEditorialVoucherPdf(v);
    }

    // قالب طباعة إيصال سندات الصندوق التحريري النظيف (Editorial A4 — متناسق مع الفواتير v58 ومعزول بالأبيض)
    function renderEditorialVoucherPdf(v) {
      lastPreviewInvoiceObj = null;
      if (typeof syncInvoicePdfModeBtn === 'function') syncInvoicePdfModeBtn();

      const sheet = document.getElementById('pdf-print-sheet');
      const modal = document.getElementById('pdf-preview-modal');
      const stage = document.getElementById('pdf-stage');
      if (!sheet || !modal) return;

      lastPdfExportTitle = `${v.title || 'voucher'}_${v.doc_no || 'draft'}`;
      const rawShop = String(storeCfg.shop_name || 'المتجر').trim();
      const shopName = escapeHtml(rawShop.replace(/السماوي/g, '').trim() || 'المتجر');
      const shopPhone = escapeHtml(storeCfg.shop_phone || '');
      const shopAddress = escapeHtml(storeCfg.shop_address || '');
      const shopFooter = escapeHtml(storeCfg.shop_footer || 'شكراً لتعاملكم معنا');
      const shopMeta = [shopAddress, shopPhone ? `هاتف: ${shopPhone}` : ''].filter(Boolean).join(' • ');

      const nowDt = new Date();
      const printedAt = `${nowDt.getFullYear()}-${String(nowDt.getMonth() + 1).padStart(2, '0')}-${String(nowDt.getDate()).padStart(2, '0')} ${String(nowDt.getHours()).padStart(2, '0')}:${String(nowDt.getMinutes()).padStart(2, '0')}`;
      const statusSuffix = v.status === 'draft' ? ' [مسودة]' : (v.status === 'reversed' ? ' [ملغى]' : '');

      const rowsHtml = (v.lines || []).map((ln, idx) => `
        <tr>
          <td class="num" style="width:36px;">${idx + 1}</td>
          <td class="col-desc"><strong>${escapeHtml(ln.desc || '—')}</strong></td>
          <td class="num">${escapeHtml(ln.currency || '—')}</td>
          <td class="num"><strong>${escapeHtml(ln.amountTxt || '0')}</strong></td>
        </tr>
      `).join('') || '<tr><td colspan="4" style="text-align:center;">لا توجد بنود</td></tr>';

      const totRowsHtml = (v.totals || []).map(t => `
        <div class="ed-tot-row ${t.cls || ''}">
          <span>${escapeHtml(t.label)}</span>
          <span class="num">${escapeHtml(t.value)}</span>
        </div>
      `).join('');

      sheet.innerHTML = `
        <div class="ed-inv-hdr">
          <div>
            <div class="ed-inv-shop">${shopName}</div>
            ${shopMeta ? `<div class="ed-inv-shop-sub">${shopMeta}</div>` : ''}
          </div>
          <div class="ed-inv-meta">
            <div class="ed-inv-title">${escapeHtml((v.title || 'سند صندوق') + statusSuffix)}</div>
            <div>الرقم: <strong class="num">${escapeHtml(v.doc_no || 'مسودة')}</strong></div>
            <div>التاريخ: <span class="num">${escapeHtml(v.date || (serverTodayStr || todayIso()))}</span></div>
          </div>
        </div>

        <div class="ed-inv-party-strip">
          <span><strong>${escapeHtml(v.subjectLabel || 'البيان')}:</strong> ${escapeHtml(v.subjectValue || '—')}</span>
          ${v.metaRight ? `<span>${escapeHtml(v.metaRight)}</span>` : ''}
        </div>

        <table class="ed-inv-table">
          <thead>
            <tr>
              <th style="width:36px;">#</th>
              <th class="col-desc">تفصيل الحركة</th>
              <th>العملة</th>
              <th>المبلغ</th>
            </tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>

        <div class="ed-inv-bottom">
          <div class="ed-inv-notes-col">
            ${v.notes ? `<div><strong>ملاحظة:</strong> ${escapeHtml(v.notes)}</div>` : ''}
          </div>
          <div class="ed-inv-totals-card">
            ${totRowsHtml}
          </div>
        </div>

        <div class="ed-inv-footer">
          <span>${shopFooter}</span>
          <span>طُبع بتاريخ: <span class="num">${escapeHtml(printedAt)}</span></span>
        </div>
      `;

      pdfZoomMode = 'fit';
      document.body.style.overflow = 'hidden';
      modal.classList.remove('hidden');
      if (stage) { stage.scrollTop = 0; stage.scrollLeft = 0; }
      if (typeof invalidatePdfImagePreRender === 'function') invalidatePdfImagePreRender();
      applyEditorialTablePolish(sheet);
      applyPdfPreviewScale();
      requestAnimationFrame(() => applyPdfPreviewScale());
      if (typeof schedulePdfImagePreRender === 'function') schedulePdfImagePreRender();
    }

    // قالب طباعة الكشوفات التحريري النظيف (Editorial A4 — لكشوفات الصندوق والزبائن والموردين والمصاريف وحركة المادة)
    function renderEditorialStatementPdf({
      title = 'كشف حساب',
      metaLines = [],
      subjectLabel = '',
      subjectValue = '',
      stripRight = '',
      kpis = [],
      headers = [],
      descColIdx = 1,
      rowsHtml = '',
      beforeTableHtml = '',
      afterTableHtml = '',
      footerNote = '',
      preferFooterNote = false
    }) {
      lastPreviewInvoiceObj = null;
      if (typeof syncInvoicePdfModeBtn === 'function') syncInvoicePdfModeBtn();
      lastPdfExportTitle = String(title || 'statement');

      const sheet = document.getElementById('pdf-print-sheet');
      const modal = document.getElementById('pdf-preview-modal');
      const stage = document.getElementById('pdf-stage');
      if (!sheet || !modal) return;

      const isSupRole = (me?.role === 'super_admin');
      const rawShop = isSupRole ? 'إدارة النظام — الاشتراكات' : String(storeCfg.shop_name || 'المتجر').trim();
      const shopName = escapeHtml(rawShop.replace(/السماوي/g, '').trim() || 'المتجر');
      const shopPhone = escapeHtml(isSupRole ? (globalSupportPhone || '') : (storeCfg.shop_phone || ''));
      const shopAddress = escapeHtml(isSupRole ? '' : (storeCfg.shop_address || ''));
      const shopFooter = escapeHtml((preferFooterNote && footerNote) ? footerNote : (isSupRole ? 'تقرير صادر من لوحة إدارة النظام' : (storeCfg.shop_footer || footerNote || 'شكراً لتعاملكم معنا')));
      const shopMeta = [shopAddress, shopPhone ? `هاتف: ${shopPhone}` : ''].filter(Boolean).join(' • ');

      const nowDt = new Date();
      const printedAt = `${nowDt.getFullYear()}-${String(nowDt.getMonth() + 1).padStart(2, '0')}-${String(nowDt.getDate()).padStart(2, '0')} ${String(nowDt.getHours()).padStart(2, '0')}:${String(nowDt.getMinutes()).padStart(2, '0')}`;

      const kpiHtml = (kpis && kpis.length) ? `
        <div class="ed-stmt-kpis">
          ${kpis.map(k => `
            <div class="ed-stmt-kpi ${k.isFinal ? 'is-final' : ''}">
              <div class="ed-stmt-kpi-lbl">${escapeHtml(k.label)}</div>
              <div class="ed-stmt-kpi-val num">${escapeHtml(k.value)}</div>
            </div>
          `).join('')}
        </div>` : '';

      const stripHtml = (subjectValue || stripRight) ? `
        <div class="ed-inv-party-strip">
          <span>${subjectLabel ? `<strong>${escapeHtml(subjectLabel)}:</strong> ` : ''}${escapeHtml(subjectValue)}</span>
          ${stripRight ? `<span>${escapeHtml(stripRight)}</span>` : ''}
        </div>` : '';

      const tblHtml = (headers && headers.length) ? `
        <table class="ed-inv-table">
          <thead>
            <tr>${headers.map((h, i) => `<th${i === descColIdx ? ' class="col-desc"' : ''}>${escapeHtml(h)}</th>`).join('')}</tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>` : '';

      sheet.innerHTML = `
        <div class="ed-inv-hdr">
          <div>
            <div class="ed-inv-shop">${shopName}</div>
            ${shopMeta ? `<div class="ed-inv-shop-sub">${shopMeta}</div>` : ''}
          </div>
          <div class="ed-inv-meta">
            <div class="ed-inv-title">${escapeHtml(title)}</div>
            ${(metaLines || []).filter(Boolean).map(l => `<div>${escapeHtml(l)}</div>`).join('')}
          </div>
        </div>
        ${stripHtml}
        ${kpiHtml}
        ${beforeTableHtml || ''}
        ${tblHtml}
        ${afterTableHtml || ''}
        <div class="ed-inv-footer">
          <span>${shopFooter}</span>
          <span>طُبع بتاريخ: <span class="num">${escapeHtml(printedAt)}</span></span>
        </div>
      `;

      pdfZoomMode = 'fit';
      document.body.style.overflow = 'hidden';
      modal.classList.remove('hidden');
      if (stage) { stage.scrollTop = 0; stage.scrollLeft = 0; }
      if (typeof invalidatePdfImagePreRender === 'function') invalidatePdfImagePreRender();
      applyEditorialTablePolish(sheet);
      applyPdfPreviewScale();
      requestAnimationFrame(() => applyPdfPreviewScale());
      if (typeof schedulePdfImagePreRender === 'function') schedulePdfImagePreRender();
    }

    // صقل تلقائي للجداول التحريرية (v187): تخفيف الأصفار والشرطات وتوحيد محاذاة الأرقام
    function applyEditorialTablePolish(sheetEl) {
      if (!sheetEl) return;
      const zeroRx = /^(?:0|0\.0+|—|-|\$0(?:\.0+)?|0\s*(?:ل\.س|دولار))$/;
      sheetEl.querySelectorAll('table.ed-inv-table tbody tr').forEach(tr => {
        if (tr.classList.contains('row-totals') || tr.classList.contains('row-opening') || tr.classList.contains('ed-sub-detail')) return;
        tr.querySelectorAll('td').forEach(td => {
          if (td.hasAttribute('colspan') || td.querySelector('.badge')) return;
          const txt = (td.textContent || '').replace(/[\u200e\u200f\u2060\u2066-\u2069\s]+/g, ' ').trim();
          if (zeroRx.test(txt)) td.classList.add('ed-zero-val');
        });
      });
      if (typeof applyGlobalNumberPolishToRoot === 'function') {
        isGlobalNumPolishing = true;
        try { applyGlobalNumberPolishToRoot(sheetEl); } finally { isGlobalNumPolishing = false; }
      }
    }

    function onCashboxPartyHint(selId, hintId) {
      const pid = Number(document.getElementById(selId)?.value || 0);
      const hint = document.getElementById(hintId);
      const p = partiesList.find(x => x.id === pid);
      const isRcp = selId === 'rcp-party-sel';
      const rcpBar = isRcp ? document.getElementById('rcp-party-bar') : null;
      const payBar = (!isRcp && selId === 'pay-supp-sel') ? document.getElementById('pay-supp-bar') : null;
      const fillBtn = isRcp ? document.getElementById('btn-rcp-fill-debt') : (selId === 'pay-supp-sel' ? document.getElementById('btn-pay-fill-supp') : null);
      const fillSypBtn = isRcp ? document.getElementById('btn-rcp-fill-debt-syp') : document.getElementById('btn-pay-fill-supp-syp');
      const discLblId = isRcp ? 'rcp-disc-lbl' : (selId === 'pay-supp-sel' ? 'pay-disc-lbl' : '');
      const discLbl = discLblId ? document.getElementById(discLblId) : null;
      if (!p || !hint) {
        hint?.classList.add('hidden');
        rcpBar?.classList.add('hidden');
        payBar?.classList.add('hidden');
        if (discLbl) discLbl.textContent = isRcp ? 'حسم سداد / تصفية كسور (اختياري)' : 'حسم سداد من المورد / تصفية كسور (اختياري)';
        return;
      }
      const bal = getPartyBalanceVal(p);
      const rate = getOfficialRate();
      const sideTxt = p.party_type === 'customer'
        ? (bal > 0.005 ? 'لنا عنده (دين)' : (bal < -0.005 ? 'له عندنا' : 'رصيد مصفّر'))
        : (bal > 0.005 ? 'علينا له' : (bal < -0.005 ? 'لنا عنده' : 'رصيد مصفّر'));
      const sypEqSuffix = (p.currency === 'USD' && Math.abs(bal) > 0.005)
        ? ` — ≈ ${fmtSyp(roundSypByStep(Math.abs(bal) * rate), 0)}`
        : '';
      hint.textContent = `الرصيد المسجّل: ${fmtCurrVal(Math.abs(bal), p.currency)} (${sideTxt})${sypEqSuffix}`;
      hint.classList.remove('hidden');
      if (rcpBar) rcpBar.classList.remove('hidden');
      if (payBar) payBar.classList.remove('hidden');
      const hasPosDebt = bal > (p.currency === 'SYP' ? 0.5 : 0.01);
      if (fillBtn) fillBtn.classList.toggle('hidden', !hasPosDebt);
      if (fillSypBtn) fillSypBtn.classList.toggle('hidden', !(p.currency === 'USD' && hasPosDebt));
      if (discLbl) {
        const cTxt = p.currency === 'USD' ? '$' : 'ل.س';
        discLbl.textContent = isRcp
          ? `حسم سداد / تصفية كسور (${cTxt} — اختياري)`
          : `حسم سداد من المورد (${cTxt} — اختياري)`;
      }
    }

    function fillFullCustomerDebtSyp() {
      const pid = Number(document.getElementById('rcp-party-sel')?.value || 0);
      const p = partiesList.find(x => x.id === pid);
      if (!p || p.currency !== 'USD') return;
      const bal = getPartyBalanceVal(p);
      if (bal <= 0.01) { toast('لا يوجد دين مستحق على هذا الزبون حالياً', 'info'); return; }
      const rate = Math.max(1, parseNum(document.getElementById('rcp-deal-rate')?.value) || getOfficialRate());
      setFormattedNumInput('rcp-syp', Math.round(bal * rate));
      document.getElementById('rcp-usd').value = '';
      const discEl = document.getElementById('rcp-disc');
      if (discEl) discEl.value = '';
      pendingRcpReqId = null;
      pendingRcpDiscReqId = null;
      recalcCashboxReceipt();
    }

    function fillFullSupplierDebtSyp() {
      const pid = Number(document.getElementById('pay-supp-sel')?.value || 0);
      const p = partiesList.find(x => x.id === pid);
      if (!p || p.currency !== 'USD') return;
      const bal = getPartyBalanceVal(p);
      if (bal <= 0.01) { toast('لا يوجد رصيد مستحق لهذا المورد حالياً', 'info'); return; }
      const rate = Math.max(1, parseNum(document.getElementById('pay-deal-rate')?.value) || getOfficialRate());
      setFormattedNumInput('pay-syp', Math.round(bal * rate));
      document.getElementById('pay-usd').value = '';
      const discEl = document.getElementById('pay-disc');
      if (discEl) discEl.value = '';
      pendingPayReqId = null;
      pendingPayDiscReqId = null;
      recalcCashboxPayment();
    }

    // --- الفرع 1: القبض (قبض من زبون + إيرادات متنوعة للمالك) ---
    function onRcpKindSwitch() {
      const sel = document.getElementById('rcp-kind');
      if (sel && (sel.value === 'other_income' || sel.value === 'owner_inject') && me?.role !== 'owner') {
        sel.value = 'receipt_customer';
      }
      const k = sel?.value || 'receipt_customer';
      const isCust = (k === 'receipt_customer');
      const isInject = (k === 'owner_inject');
      document.getElementById('btn-rcp-tab-cust')?.classList.toggle('active', isCust);
      document.getElementById('btn-rcp-tab-other')?.classList.toggle('active', k === 'other_income');
      document.getElementById('btn-rcp-tab-inject')?.classList.toggle('active', isInject);

      document.getElementById('rcp-party-wrap')?.classList.toggle('hidden', !isCust);
      document.getElementById('rcp-inject-wrap')?.classList.toggle('hidden', !isInject);
      document.getElementById('rcp-dual-amt-wrap')?.classList.toggle('hidden', isInject);
      if (isInject) {
        document.getElementById('rcp-rate-wrap')?.classList.add('hidden');
        document.getElementById('rcp-status-hint')?.classList.add('hidden');
        const injCurrSel = document.getElementById('rcp-inject-curr');
        if (injCurrSel && !injCurrSel.dataset.touched) injCurrSel.value = getSmartReportCurrency();
        syncRcpInjectCurrPills();
      }
      const titleEl = document.getElementById('rcp-card-title');
      if (titleEl) {
        titleEl.textContent = isCust ? '📥 سند قبض من زبون'
          : isInject ? '🏛️ إيداع من المالك (زيادة رأس المال)'
          : '💰 سند قبض — إيرادات متنوعة';
      }
      const btn = document.getElementById('btn-post-rcp');
      const mobBtn = document.getElementById('btn-mob-post-rcp');
      if (btn) {
        btn.textContent = isCust ? '✅ ترحيل سند القبض'
          : isInject ? '✅ اعتماد زيادة رأس المال'
          : '✅ ترحيل الإيرادات المتنوعة';
      }
      if (mobBtn) {
        mobBtn.textContent = isInject ? '✅ اعتماد الإيداع' : '✅ ترحيل القبض';
      }
      const notesEl = document.getElementById('rcp-notes');
      if (notesEl) {
        notesEl.placeholder = isCust ? 'مثال: دفعة على الحساب...'
          : isInject ? 'مثال: زيادة رأس مال المحل...'
          : 'مثال: عمولة شحن / بيع عبوات / إيجار رف...';
      }
      syncCbOptChipsUI('rcp');
      recalcCashboxReceipt();
    }

    function fillFullCustomerDebt() {
      const pid = Number(document.getElementById('rcp-party-sel')?.value || 0);
      const p = partiesList.find(x => x.id === pid);
      if (!p) return;
      const bal = getPartyBalanceVal(p);
      const tol = p.currency === 'SYP' ? 0.5 : 0.01;
      if (bal <= tol) { toast('لا يوجد دين مستحق على هذا الزبون حالياً', 'info'); return; }
      if (p.currency === 'SYP') {
        setFormattedNumInput('rcp-syp', Math.round(bal));
        document.getElementById('rcp-usd').value = '';
      } else {
        setFormattedNumInput('rcp-usd', roundClean(bal, 2));
        document.getElementById('rcp-syp').value = '';
      }
      const discEl = document.getElementById('rcp-disc');
      if (discEl) discEl.value = '';
      pendingRcpReqId = null;
      pendingRcpDiscReqId = null;
      recalcCashboxReceipt();
    }

    function onRcpDealRateInput() {
      rcpDealRateDirty = true;
      recalcCashboxReceipt();
    }

    function resetRcpDealRate() {
      rcpDealRateDirty = false;
      setFormattedNumInput('rcp-deal-rate', getOfficialRate());
      recalcCashboxReceipt();
    }

    function recalcCashboxReceipt() {
      const off = getOfficialRate();
      const k = document.getElementById('rcp-kind')?.value || 'receipt_customer';
      const syp = Math.max(0, parseNum(document.getElementById('rcp-syp')?.value));
      const usd = Math.max(0, parseNum(document.getElementById('rcp-usd')?.value));
      const disc = (k === 'receipt_customer' && me?.role === 'owner') ? Math.max(0, parseNum(document.getElementById('rcp-disc')?.value)) : 0;
      const wrap = document.getElementById('rcp-rate-wrap');
      const hint = document.getElementById('rcp-fx-preview');
      const statusEl = document.getElementById('rcp-status-hint');
      if (!wrap || !hint) return;
      if (k === 'owner_inject') {
        wrap.classList.add('hidden');
        statusEl?.classList.add('hidden');
        renderReceiptImpactCard();
        return;
      }

      const rateInp = document.getElementById('rcp-deal-rate');
      const pid = Number(document.getElementById('rcp-party-sel')?.value || 0);
      const p = k === 'receipt_customer' ? partiesList.find(x => x.id === pid) : null;

      const needsRateBox = (k === 'other_income')
        ? (syp > 0 && usd > 0)
        : Boolean(p && ((p.currency === 'SYP' && usd > 0) || (p.currency === 'USD' && syp > 0)));

      if (!needsRateBox) {
        wrap.classList.add('hidden');
        wrap.classList.remove('warn');
        hint.classList.add('hidden');
        hint.textContent = '';
        if (rcpDealRateDirty || (rateInp && parseNum(rateInp.value) !== off)) {
          rcpDealRateDirty = false;
          if (rateInp) setFormattedNumInput(rateInp, off);
        }
      } else {
        const wasHidden = wrap.classList.contains('hidden');
        wrap.classList.remove('hidden');
        if ((wasHidden || !rateInp?.value.trim()) && document.activeElement !== rateInp) {
          setFormattedNumInput(rateInp, off);
        }
      }

      const rawRate = parseNum(rateInp?.value);
      const dealRate = (needsRateBox && rawRate > 0) ? rawRate : off;
      const sanity = checkDealRateSanity(dealRate, off);
      if (needsRateBox && !sanity.ok) {
        wrap.classList.add('warn');
        hint.textContent = '⚠️ ' + sanity.hardMsg;
        hint.classList.remove('hidden');
        statusEl?.classList.add('hidden');
        return;
      }

      if (k === 'other_income') {
        statusEl?.classList.add('hidden');
        if (needsRateBox) {
          const bookUsd = (syp / off) + usd;
          const econUsd = (syp / dealRate) + usd;
          const fxDiff = roundClean(bookUsd - econUsd, 3);
          wrap.classList.toggle('warn', Math.abs(dealRate - off) / off > 0.05);
          if (Math.abs(fxDiff) >= 0.005) {
            hint.textContent = `فرق صرف: ${fxDiff > 0 ? '+' : '-'}$${fmt(Math.abs(fxDiff), 2)} (${fxDiff > 0 ? 'ربح' : 'خسارة'})`;
            hint.classList.remove('hidden');
          } else {
            hint.textContent = '';
            hint.classList.add('hidden');
          }
        }
        renderReceiptImpactCard();
        return;
      }

      // قبض من زبون
      if (!p) {
        statusEl?.classList.add('hidden');
        renderReceiptImpactCard();
        return;
      }

      const bal = getPartyBalanceVal(p);
      const tol = p.currency === 'SYP' ? 0.5 : 0.01;
      const appliedCash = p.currency === 'SYP' ? (syp + usd * dealRate) : (usd + syp / dealRate);
      const totalApplied = appliedCash + disc;
      const cashBookUsd = (syp / off) + usd;
      const partyBookUsd = p.currency === 'SYP' ? (appliedCash / off) : appliedCash;
      const fxDiff = roundClean(cashBookUsd - partyBookUsd, 3);
      const overDebt = totalApplied > bal + tol && totalApplied > 0;

      if (needsRateBox) {
        wrap.classList.toggle('warn', sanity.highDev);
        if (Math.abs(fxDiff) >= 0.005) {
          hint.textContent = `فرق صرف: ${fxDiff > 0 ? '+' : '-'}$${fmt(Math.abs(fxDiff), 2)} (${fxDiff > 0 ? 'ربح' : 'خسارة'})`;
          hint.classList.remove('hidden');
        } else {
          hint.textContent = '';
          hint.classList.add('hidden');
        }
      }

      if (statusEl) {
        if (totalApplied <= 0) {
          statusEl.textContent = '';
          statusEl.classList.add('hidden');
        } else if (overDebt) {
          statusEl.style.color = 'var(--danger)';
          statusEl.textContent = `🚫 المجموع (${fmtCurrVal(totalApplied, p.currency)}) يتجاوز دين الزبون (${fmtCurrVal(Math.max(0, bal), p.currency)})`;
          statusEl.classList.remove('hidden');
        } else {
          const remAfter = Math.max(0, bal - totalApplied);
          statusEl.style.color = 'var(--primary-dark)';
          statusEl.textContent = `المتبقي بعد القبض: ${fmtCurrVal(remAfter, p.currency)}`;
          statusEl.classList.remove('hidden');
        }
      }
      renderReceiptImpactCard();
    }

    async function postCashboxReceipt() {
      const k = document.getElementById('rcp-kind')?.value || 'receipt_customer';
      const syp = Math.max(0, parseNum(document.getElementById('rcp-syp')?.value));
      const usd = Math.max(0, parseNum(document.getElementById('rcp-usd')?.value));
      const notes = document.getElementById('rcp-notes')?.value.trim() || '';
      const off = getOfficialRate();
      const rawRate = parseNum(document.getElementById('rcp-deal-rate')?.value);
      const dealRate = rawRate > 0 ? rawRate : off;
      const btn = document.getElementById('btn-post-rcp');

      if (k === 'owner_inject') {
        if (me?.role !== 'owner') { toast('زيادة رأس المال متاحة لصاحب المحل فقط', 'error'); return; }
        const injCurr = document.getElementById('rcp-inject-curr')?.value || 'SYP';
        const injAmt = Math.max(0, parseNum(document.getElementById('rcp-inject-amt')?.value));
        if (injAmt <= 0) { toast('أدخل مبلغ زيادة رأس المال بشكل صحيح', 'error'); return; }
        const runRes = await runIdempotentRpc('rcp_inject', 'rpc_post_voucher', {
          p_voucher_type: 'owner_inject',
          p_currency: injCurr,
          p_amount: injAmt,
          p_account_id: null,
          p_party_id: null,
          p_target_currency: null,
          p_target_amount: null,
          p_deal_rate: null,
          p_notes: notes || 'زيادة رأس مال المحل',
          p_voucher_date: null,
          p_opening_side: null,
          p_paid_syp: null,
          p_paid_usd: null
        }, { label: 'إيداع زيادة رأس المال', btn });
        if (!runRes || runRes.locked || runRes.aborted) return;
        const data = runRes.data;
        if (!runRes.ok) { toast(runRes.error?.message || 'تعذّر ترحيل السند', 'error'); return; }
        toast(data?.idempotent_replay ? `تم تأكيد زيادة رأس المال مسبقاً (${data.doc_no}) ✓` : `تم إيداع ${fmtCurrVal(injAmt, injCurr)} وزيادة رأس المال (${data.doc_no}) ✓`, 'success');
        showLastPostedCashboxBar('receipt', {
          title: 'سند إيداع زيادة رأس المال',
          doc_no: data?.doc_no || '—',
          date: serverTodayStr || todayIso(),
          status: 'posted',
          subjectLabel: 'البيان',
          subjectValue: 'إيداع نقدي من المالك في الصندوق',
          metaRight: `سعر الصرف: ${fmtSyp(off, 0)}`,
          notes: notes || 'زيادة رأس مال المحل',
          totalSummary: fmtCurrVal(injAmt, injCurr),
          lines: [{ desc: notes || 'زيادة رأس مال المحل', currency: injCurr, amountTxt: fmtCurrVal(injAmt, injCurr) }],
          totals: [{ label: 'المبلغ المودع', value: fmtCurrVal(injAmt, injCurr), cls: 'is-net' }]
        });
        pendingRcpReqId = null;
        ['rcp-inject-amt', 'rcp-notes'].forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
        cbOptOpen.rcp.notes = false;
        document.getElementById('cb-rcp-drawer-notes')?.classList.add('hidden');
        await refreshAfterTransaction({ items: false, invoices: false });
        recalcCashboxReceipt();
        return;
      }

      if (k === 'other_income') {
        if (me?.role !== 'owner') { toast('بند الإيرادات المتنوعة متاح لصاحب المحل فقط', 'error'); return; }
        if (syp <= 0 && usd <= 0) { toast('أدخل مبلغ الإيراد بالليرة أو بالدولار', 'error'); return; }
        const effRate = (syp > 0 && usd === 0 && !rcpDealRateDirty) ? off : dealRate;
        const sanity = checkDealRateSanity(effRate, off);
        if (!sanity.ok) { toast(sanity.hardMsg, 'error'); return; }
        if (sanity.highDev && syp > 0) {
          const ok = await skyConfirm(`سعر الصرف الفعلي (${fmtSyp(effRate, 0)}) يختلف بنسبة ${fmt(sanity.devPct * 100, 1)}% عن الرسمي (${fmtSyp(off, 0)}). هل تريد المتابعة؟`);
          if (!ok) return;
        }
        const econUsd = roundClean(usd + (syp / effRate), 6);
        const effCurr = (syp > 0 && usd === 0) ? 'SYP' : 'USD';
        const runRes = await runIdempotentRpc('rcp_other', 'rpc_post_voucher', {
          p_voucher_type: 'other_income',
          p_currency: effCurr,
          p_amount: effCurr === 'SYP' ? syp : econUsd,
          p_account_id: null,
          p_party_id: null,
          p_target_currency: null,
          p_target_amount: null,
          p_deal_rate: effRate,
          p_notes: notes,
          p_voucher_date: null,
          p_opening_side: null,
          p_paid_syp: syp,
          p_paid_usd: usd
        }, { label: 'سند إيرادات متنوعة', btn });
        if (!runRes || runRes.locked || runRes.aborted) return;
        const data = runRes.data;
        if (!runRes.ok) { toast(runRes.error?.message || 'تعذّر ترحيل الإيرادات', 'error'); return; }
        toast(data?.idempotent_replay ? `تم تأكيد ترحيل الإيرادات مسبقاً (${data.doc_no}) ✓` : `تم ترحيل إيرادات متنوعة (${data.doc_no}) بنجاح ✓`, 'success');
        {
          const ls = [], ts = [], pts = [];
          if (syp > 0) { ls.push({ desc: 'مقبوض نقداً بالليرة السورية', currency: 'SYP', amountTxt: fmtSyp(syp, 0) }); ts.push({ label: 'المقبوض (ل.س)', value: fmtSyp(syp, 0), cls: 'is-net' }); pts.push(fmtSyp(syp, 0)); }
          if (usd > 0) { ls.push({ desc: 'مقبوض نقداً بالدولار الأمريكي', currency: 'USD', amountTxt: `$${fmt(usd, 2)}` }); ts.push({ label: 'المقبوض ($)', value: `$${fmt(usd, 2)}`, cls: 'is-net' }); pts.push(`$${fmt(usd, 2)}`); }
          showLastPostedCashboxBar('receipt', {
            title: 'سند قبض إيرادات متنوعة',
            doc_no: data?.doc_no || '—',
            date: serverTodayStr || todayIso(),
            status: 'posted',
            subjectLabel: 'النوع',
            subjectValue: 'إيرادات متنوعة',
            metaRight: `سعر الصرف: ${fmtSyp(effRate, 0)}`,
            notes,
            totalSummary: pts.join(' + '),
            lines: ls,
            totals: ts
          });
        }
        pendingRcpReqId = null;
        rcpDealRateDirty = false;
        cbOptOpen.rcp = { disc: false, notes: false };
        document.getElementById('cb-rcp-drawer-notes')?.classList.add('hidden');
        ['rcp-syp', 'rcp-usd', 'rcp-disc', 'rcp-notes'].forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
        setFormattedNumInput('rcp-deal-rate', getOfficialRate());
        await refreshAfterTransaction({ items: false, invoices: false });
        recalcCashboxReceipt();
        return;
      }

      // قبض من زبون
      const pid = Number(document.getElementById('rcp-party-sel')?.value || 0);
      const p = partiesList.find(x => x.id === pid);
      const disc = me?.role === 'owner' ? Math.max(0, parseNum(document.getElementById('rcp-disc')?.value)) : 0;
      if (!p) { toast('اختر الزبون أولاً', 'error'); return; }
      if (syp <= 0 && usd <= 0 && disc <= 0) { toast('أدخل مبلغ القبض أو قيمة حسم السداد', 'error'); return; }

      const sanity = checkDealRateSanity(dealRate, off);
      if (!sanity.ok) { toast(sanity.hardMsg, 'error'); return; }

      // منع القبض أو الحسم بأكثر من قيمة دين الزبون
      const bal = getPartyBalanceVal(p);
      const tol = p.currency === 'SYP' ? 0.5 : 0.01;
      if (bal <= tol) {
        toast(`لا يوجد دين مستحق على الزبون "${p.name}" حالياً`, 'error');
        return;
      }
      const appliedCash = p.currency === 'SYP' ? (syp + usd * dealRate) : (usd + syp / dealRate);
      if (appliedCash + disc > bal + tol) {
        toast(`لا يمكن قبض مبلغ أكبر من دين الزبون (${fmtCurrVal(bal, p.currency)})`, 'error');
        return;
      }

      const hasCross = (p.currency === 'SYP' && usd > 0) || (p.currency === 'USD' && syp > 0);
      if (hasCross && sanity.highDev) {
        const ok = await skyConfirm(`سعر الصرف الفعلي (${fmtSyp(dealRate, 0)}) يختلف بنسبة ${fmt(sanity.devPct * 100, 1)}% عن الرسمي (${fmtSyp(off, 0)}). هل تريد المتابعة؟`);
        if (!ok) return;
      }

      const runRes = await runIdempotentRpc('rcp_cust', 'rpc_post_party_voucher', {
        p_voucher_type: 'receipt_customer',
        p_party_id: pid,
        p_paid_syp: syp,
        p_paid_usd: usd,
        p_notes: notes,
        p_voucher_date: null,
        p_deal_rate: dealRate,
        p_discount_amount: disc
      }, { label: 'سند قبض من زبون', btn });
      if (!runRes || runRes.locked || runRes.aborted) return;
      if (!runRes.ok) { toast(runRes.error?.message || 'تعذّر ترحيل سند القبض', 'error'); return; }
      pendingRcpReqId = null;
      pendingRcpDiscReqId = null;
      toast(disc > 0 && (syp > 0 || usd > 0) ? 'تم ترحيل سند القبض وحسم السداد بنجاح ✓' : (disc > 0 ? 'تم ترحيل حسم السداد بنجاح ✓' : 'تم ترحيل سند القبض بنجاح ✓'), 'success');
      {
        const ls = [], ts = [], pts = [];
        if (syp > 0) { ls.push({ desc: 'مقبوض نقداً بالليرة السورية', currency: 'SYP', amountTxt: fmtSyp(syp, 0) }); ts.push({ label: 'المقبوض (ل.س)', value: fmtSyp(syp, 0), cls: 'is-net' }); pts.push(fmtSyp(syp, 0)); }
        if (usd > 0) { ls.push({ desc: 'مقبوض نقداً بالدولار الأمريكي', currency: 'USD', amountTxt: `$${fmt(usd, 2)}` }); ts.push({ label: 'المقبوض ($)', value: `$${fmt(usd, 2)}`, cls: 'is-net' }); pts.push(`$${fmt(usd, 2)}`); }
        if (disc > 0) { ls.push({ desc: 'حسم سداد / تصفية كسور', currency: p.currency, amountTxt: fmtCurrVal(disc, p.currency) }); ts.push({ label: 'حسم السداد', value: fmtCurrVal(disc, p.currency) }); pts.push(`حسم ${fmtCurrVal(disc, p.currency)}`); }
        const remAfter = Math.max(0, bal - (appliedCash + disc));
        ts.push({ label: 'المتبقي على الزبون', value: fmtCurrVal(remAfter, p.currency), cls: remAfter > tol ? 'is-rem' : '' });
        showLastPostedCashboxBar('receipt', {
          title: 'سند قبض من زبون',
          doc_no: runRes.data?.doc_no || 'مُرحّل',
          date: serverTodayStr || todayIso(),
          status: 'posted',
          subjectLabel: 'الزبون',
          subjectValue: `${p.name} (حساب ${p.currency})`,
          metaRight: hasCross ? `سعر الصرف: ${fmtSyp(dealRate, 0)}` : '',
          notes,
          totalSummary: pts.join(' + '),
          lines: ls,
          totals: ts
        });
      }
      rcpDealRateDirty = false;
      cbOptOpen.rcp = { disc: false, notes: false };
      document.getElementById('rcp-disc-wrap')?.classList.add('hidden');
      document.getElementById('cb-rcp-drawer-notes')?.classList.add('hidden');
      ['rcp-syp', 'rcp-usd', 'rcp-disc', 'rcp-notes'].forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
      setFormattedNumInput('rcp-deal-rate', getOfficialRate());
      await refreshAfterTransaction({ items: false, invoices: false });
      recalcCashboxReceipt();
    }

    // --- الفرع 2: الدفع (ليرة + دولار معاً مع سعر الصرف الفعلي لجميع أنواع الدفع) ---
    function onPayKindSwitch() {
      const sel = document.getElementById('pay-kind');
      if (sel && (sel.value === 'payment_supplier' || sel.value === 'owner_draw') && me?.role !== 'owner') {
        sel.value = 'expense';
      }
      const k = sel?.value || 'expense';
      const isSupp = k === 'payment_supplier';
      const isExp = k === 'expense';
      const isDraw = k === 'owner_draw';
      document.getElementById('btn-pay-tab-exp')?.classList.toggle('active', isExp);
      document.getElementById('btn-pay-tab-supp')?.classList.toggle('active', isSupp);
      document.getElementById('btn-pay-tab-draw')?.classList.toggle('active', isDraw);

      document.getElementById('pay-exp-wrap')?.classList.toggle('hidden', !isExp);
      document.getElementById('pay-supp-wrap')?.classList.toggle('hidden', !isSupp);
      if (isDraw) { document.getElementById('pay-rate-wrap')?.classList.add('hidden'); document.getElementById('pay-status-hint')?.classList.add('hidden'); }

      const titleEl = document.getElementById('pay-card-title');
      if (titleEl) {
        titleEl.textContent = isSupp ? '💸 سند دفع لمورد' : (isDraw ? '👤 سحب شخصي للمالك' : '📤 سند مصروف للمحل');
      }
      const btn = document.getElementById('btn-post-pay');
      const mobBtn = document.getElementById('btn-mob-post-pay');
      if (btn) btn.textContent = isSupp ? '✅ ترحيل دفع المورد' : (isDraw ? '✅ ترحيل السحب الشخصي' : '✅ ترحيل المصروف');
      if (mobBtn) mobBtn.textContent = isSupp ? '✅ ترحيل للمورد' : (isDraw ? '✅ ترحيل السحب' : '✅ ترحيل المصروف');
      syncCbOptChipsUI('pay');
      recalcCashboxPayment();
    }

    function onPayDealRateInput() {
      payDealRateDirty = true;
      recalcCashboxPayment();
    }

    function resetPayDealRate() {
      payDealRateDirty = false;
      setFormattedNumInput('pay-deal-rate', getOfficialRate());
      recalcCashboxPayment();
    }

    function recalcCashboxPayment() {
      const off = getOfficialRate();
      const k = document.getElementById('pay-kind')?.value || 'expense';
      const syp = Math.max(0, parseNum(document.getElementById('pay-syp')?.value));
      const usd = Math.max(0, parseNum(document.getElementById('pay-usd')?.value));
      const wrap = document.getElementById('pay-rate-wrap');
      const hint = document.getElementById('pay-fx-preview');
      const statusEl = document.getElementById('pay-status-hint');
      if (!wrap || !hint) return;

      const rateInp = document.getElementById('pay-deal-rate');
      const pid = Number(document.getElementById('pay-supp-sel')?.value || 0);
      const p = k === 'payment_supplier' ? partiesList.find(x => x.id === pid) : null;

      const needsRateBox = (k === 'payment_supplier')
        ? Boolean(p && ((p.currency === 'SYP' && usd > 0) || (p.currency === 'USD' && syp > 0)))
        : (k === 'expense' && syp > 0 && usd > 0);

      if (!needsRateBox) {
        wrap.classList.add('hidden');
        wrap.classList.remove('warn');
        hint.classList.add('hidden');
        hint.textContent = '';
        if (payDealRateDirty || (rateInp && parseNum(rateInp.value) !== off)) {
          payDealRateDirty = false;
          if (rateInp) setFormattedNumInput(rateInp, off);
        }
      } else {
        const wasHidden = wrap.classList.contains('hidden');
        wrap.classList.remove('hidden');
        if ((wasHidden || !rateInp?.value.trim()) && document.activeElement !== rateInp) {
          setFormattedNumInput(rateInp, off);
        }
      }

      const rawRate = parseNum(rateInp?.value);
      const effRate = (needsRateBox && rawRate > 0) ? rawRate : off;
      const sanity = checkDealRateSanity(effRate, off);
      if (needsRateBox && !sanity.ok) {
        wrap.classList.add('warn');
        hint.textContent = '⚠️ ' + sanity.hardMsg;
        hint.classList.remove('hidden');
        statusEl?.classList.add('hidden');
        return;
      }

      if (k === 'payment_supplier') {
        const disc = me?.role === 'owner' ? Math.max(0, parseNum(document.getElementById('pay-disc')?.value)) : 0;
        if (!p || (syp <= 0 && usd <= 0 && disc <= 0)) {
          statusEl?.classList.add('hidden');
          renderPaymentImpactCard();
          return;
        }
        const appliedCash = p.currency === 'SYP' ? (syp + usd * effRate) : (usd + syp / effRate);
        const cashBookUsd = (syp / off) + usd;
        const partyBookUsd = p.currency === 'SYP' ? (appliedCash / off) : appliedCash;
        const fxDiff = roundClean(partyBookUsd - cashBookUsd, 3);
        if (needsRateBox) {
          wrap.classList.toggle('warn', sanity.highDev);
          if (Math.abs(fxDiff) >= 0.005) {
            hint.textContent = `فرق صرف: ${fxDiff > 0 ? '+' : '-'}$${fmt(Math.abs(fxDiff), 2)} (${fxDiff > 0 ? 'ربح' : 'خسارة'})`;
            hint.classList.remove('hidden');
          } else {
            hint.textContent = '';
            hint.classList.add('hidden');
          }
        }
        if (statusEl) {
          const curSuppBal = getPartyBalanceVal(p);
          const excessAdv = Math.max(0, appliedCash - Math.max(0, curSuppBal));
          if (excessAdv > (p.currency === 'SYP' ? 0.5 : 0.01)) {
            statusEl.style.color = 'var(--pos)';
            statusEl.textContent = `💳 الفائض (${fmtCurrVal(excessAdv, p.currency)}) يُسجّل سلفة لدى المورد`;
            statusEl.classList.remove('hidden');
          } else {
            const remAfter = Math.max(0, curSuppBal - (appliedCash + disc));
            statusEl.style.color = 'var(--primary-dark)';
            statusEl.textContent = `المتبقي للمورد: ${fmtCurrVal(remAfter, p.currency)}`;
            statusEl.classList.remove('hidden');
          }
        }
        renderPaymentImpactCard();
        return;
      }

      statusEl?.classList.add('hidden');
      if (needsRateBox) {
        const bookUsd = (syp / off) + usd;
        const econUsd = (syp / effRate) + usd;
        const fxDiff = roundClean(econUsd - bookUsd, 3);
        wrap.classList.toggle('warn', sanity.highDev);
        if (Math.abs(fxDiff) >= 0.005) {
          hint.textContent = `فرق صرف: ${fxDiff > 0 ? '+' : '-'}$${fmt(Math.abs(fxDiff), 2)} (${fxDiff > 0 ? 'ربح' : 'خسارة'})`;
          hint.classList.remove('hidden');
        } else {
          hint.textContent = '';
          hint.classList.add('hidden');
        }
      }
      renderPaymentImpactCard();
    }

    async function postCashboxPayment() {
      const k = document.getElementById('pay-kind')?.value || 'expense';
      const syp = Math.max(0, parseNum(document.getElementById('pay-syp')?.value));
      const usd = Math.max(0, parseNum(document.getElementById('pay-usd')?.value));
      const notes = document.getElementById('pay-notes')?.value.trim() || '';
      const off = getOfficialRate();
      const rawRate = parseNum(document.getElementById('pay-deal-rate')?.value);
      const dealRate = rawRate > 0 ? rawRate : off;
      const btn = document.getElementById('btn-post-pay');

      if (k === 'payment_supplier') {
        const pid = Number(document.getElementById('pay-supp-sel')?.value || 0);
        const disc = me?.role === 'owner' ? Math.max(0, parseNum(document.getElementById('pay-disc')?.value)) : 0;
        if (!pid) { toast('اختر المورد أولاً', 'error'); return; }
        if (syp <= 0 && usd <= 0 && disc <= 0) { toast('أدخل مبلغ الدفع أو قيمة حسم السداد', 'error'); return; }
        const sanity = checkDealRateSanity(dealRate, off);
        if (!sanity.ok) { toast(sanity.hardMsg, 'error'); return; }
        const p = partiesList.find(x => x.id === pid);
        const hasCross = p && ((p.currency === 'SYP' && usd > 0) || (p.currency === 'USD' && syp > 0));
        if (hasCross && sanity.highDev) {
          const ok = await skyConfirm(`سعر الصرف الفعلي (${fmtSyp(dealRate, 0)}) يختلف بنسبة ${fmt(sanity.devPct * 100, 1)}% عن الرسمي (${fmtSyp(off, 0)}). هل تريد المتابعة؟`);
          if (!ok) return;
        }
        const runRes = await runIdempotentRpc('pay_supp', 'rpc_post_party_voucher', {
          p_voucher_type: 'payment_supplier',
          p_party_id: pid,
          p_paid_syp: syp,
          p_paid_usd: usd,
          p_notes: notes,
          p_voucher_date: null,
          p_deal_rate: dealRate,
          p_discount_amount: disc
        }, { label: 'سند دفع لمورد', btn });
        if (!runRes || runRes.locked || runRes.aborted) return;
        if (!runRes.ok) { toast(runRes.error?.message || 'تعذّر ترحيل سند الدفع', 'error'); return; }
        const isAdvPosted = Boolean(runRes.data?.is_advance);
        pendingPayReqId = null;
        pendingPayDiscReqId = null;
        toast(isAdvPosted ? 'تم ترحيل الدفعة وتسجيل الفائض كسلفة لدى المورد ✓' : (disc > 0 && (syp > 0 || usd > 0) ? 'تم ترحيل سند الدفع وحسم السداد بنجاح ✓' : (disc > 0 ? 'تم ترحيل حسم السداد بنجاح ✓' : 'تم ترحيل سند الدفع بنجاح ✓')), 'success');
        {
          const ls = [], ts = [], pts = [];
          if (syp > 0) { ls.push({ desc: 'مدفوع نقداً بالليرة السورية', currency: 'SYP', amountTxt: fmtSyp(syp, 0) }); ts.push({ label: 'المدفوع (ل.س)', value: fmtSyp(syp, 0), cls: 'is-net' }); pts.push(fmtSyp(syp, 0)); }
          if (usd > 0) { ls.push({ desc: 'مدفوع نقداً بالدولار الأمريكي', currency: 'USD', amountTxt: `$${fmt(usd, 2)}` }); ts.push({ label: 'المدفوع ($)', value: `$${fmt(usd, 2)}`, cls: 'is-net' }); pts.push(`$${fmt(usd, 2)}`); }
          if (disc > 0 && p) { ls.push({ desc: 'حسم سداد من المورد', currency: p.currency, amountTxt: fmtCurrVal(disc, p.currency) }); ts.push({ label: 'حسم السداد', value: fmtCurrVal(disc, p.currency) }); pts.push(`حسم ${fmtCurrVal(disc, p.currency)}`); }
          showLastPostedCashboxBar('payment', {
            title: 'سند دفع لمورد',
            doc_no: runRes.data?.doc_no || 'مُرحّل',
            date: serverTodayStr || todayIso(),
            status: 'posted',
            subjectLabel: 'المورد',
            subjectValue: p ? `${p.name} (حساب ${p.currency})` : '—',
            metaRight: hasCross ? `سعر الصرف: ${fmtSyp(dealRate, 0)}` : '',
            notes,
            totalSummary: pts.join(' + '),
            lines: ls,
            totals: ts
          });
        }
        payDealRateDirty = false;
        cbOptOpen.pay = { disc: false, notes: false };
        document.getElementById('pay-supp-disc-wrap')?.classList.add('hidden');
        document.getElementById('cb-pay-drawer-notes')?.classList.add('hidden');
        ['pay-syp', 'pay-usd', 'pay-disc', 'pay-notes'].forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
        setFormattedNumInput('pay-deal-rate', getOfficialRate());
        await refreshAfterTransaction({ items: false, invoices: false });
        recalcCashboxPayment();
        return;
      }

      // مصروف للمحل أو سحب شخصي للمالك (ليرة + دولار معاً)
      const accId = k === 'expense' ? Number(document.getElementById('pay-exp-sel')?.value || 0) : null;
      if (syp <= 0 && usd <= 0) { toast('أدخل المبلغ بالليرة أو بالدولار', 'error'); return; }

      // قاعدة الدفع بالليرة فقط: يعتمد السعر الرسمي تلقائياً (دون فرق صرف) إلا إذا عدّله المستخدم عمداً
      const effRate = (syp > 0 && usd === 0 && !payDealRateDirty) ? off : dealRate;
      const sanity = checkDealRateSanity(effRate, off);
      if (!sanity.ok) { toast(sanity.hardMsg, 'error'); return; }
      if (sanity.highDev && syp > 0) {
        const ok = await skyConfirm(`سعر الصرف الفعلي (${fmtSyp(effRate, 0)}) يختلف بنسبة ${fmt(sanity.devPct * 100, 1)}% عن الرسمي (${fmtSyp(off, 0)}). هل تريد المتابعة؟`);
        if (!ok) return;
      }

      const econUsd = roundClean(usd + (syp / effRate), 6);
      const effCurr = (syp > 0 && usd === 0) ? 'SYP' : 'USD';
      const res = await runIdempotentRpc('pay_vch', 'rpc_post_voucher', {
        p_voucher_type: k,
        p_currency: effCurr,
        p_amount: effCurr === 'SYP' ? syp : econUsd,
        p_account_id: accId,
        p_party_id: null,
        p_target_currency: null,
        p_target_amount: null,
        p_deal_rate: effRate,
        p_notes: notes,
        p_voucher_date: null,
        p_opening_side: null,
        p_paid_syp: syp,
        p_paid_usd: usd
      }, { label: k === 'owner_draw' ? 'سحب شخصي للمالك' : 'سند مصروف', btn });
      if (!res || res.locked || res.aborted) return;
      if (!res.ok) { toast(res.error?.message || 'تعذّر ترحيل سند الدفع', 'error'); return; }
      toast(res.data?.idempotent_replay ? `تم تأكيد سند الدفع مسبقاً (${res.data.doc_no}) ✓` : 'تم ترحيل سند الدفع بنجاح ✓', 'success');
      {
        const expSel = document.getElementById('pay-exp-sel');
        const expName = expSel?.options?.[expSel.selectedIndex]?.textContent || 'مصروف';
        const ls = [], ts = [], pts = [];
        if (syp > 0) { ls.push({ desc: 'مدفوع نقداً بالليرة السورية', currency: 'SYP', amountTxt: fmtSyp(syp, 0) }); ts.push({ label: 'المدفوع (ل.س)', value: fmtSyp(syp, 0), cls: 'is-net' }); pts.push(fmtSyp(syp, 0)); }
        if (usd > 0) { ls.push({ desc: 'مدفوع نقداً بالدولار الأمريكي', currency: 'USD', amountTxt: `$${fmt(usd, 2)}` }); ts.push({ label: 'المدفوع ($)', value: `$${fmt(usd, 2)}`, cls: 'is-net' }); pts.push(`$${fmt(usd, 2)}`); }
        showLastPostedCashboxBar('payment', {
          title: k === 'owner_draw' ? 'سند سحب شخصي للمالك' : 'سند دفع مصروف',
          doc_no: res.data?.doc_no || 'مُرحّل',
          date: serverTodayStr || todayIso(),
          status: 'posted',
          subjectLabel: k === 'owner_draw' ? 'النوع' : 'بند المصروف',
          subjectValue: k === 'owner_draw' ? 'مسحوبات نقدية للمالك' : expName,
          metaRight: `سعر الصرف: ${fmtSyp(k === 'owner_draw' ? off : effRate, 0)}`,
          notes,
          totalSummary: pts.join(' + '),
          lines: ls,
          totals: ts
        });
      }
      pendingPayReqId = null;
      payDealRateDirty = false;
      cbOptOpen.pay = { disc: false, notes: false };
      document.getElementById('cb-pay-drawer-notes')?.classList.add('hidden');
      ['pay-syp', 'pay-usd', 'pay-disc', 'pay-notes'].forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
      setFormattedNumInput('pay-deal-rate', getOfficialRate());
      await refreshAfterTransaction({ items: false, invoices: false });
      recalcCashboxPayment();
    }

    // --- الفرع 3: تصريف العملة (الافتراضي SYP -> USD + الترابط الثلاثي) ---
    function onExDirSwitch() {
      const dir = document.getElementById('ex-dir')?.value || 'SYP_TO_USD';
      document.getElementById('btn-ex-dir-s2u')?.classList.toggle('active', dir !== 'USD_TO_SYP');
      document.getElementById('btn-ex-dir-u2s')?.classList.toggle('active', dir === 'USD_TO_SYP');
      const fLbl = document.getElementById('ex-from-lbl');
      const tLbl = document.getElementById('ex-to-lbl');
      if (dir === 'USD_TO_SYP') {
        if (fLbl) fLbl.textContent = 'الخارج بالدولار ($)';
        if (tLbl) tLbl.textContent = 'الداخل بالليرة (ل.س)';
      } else {
        if (fLbl) fLbl.textContent = 'الخارج بالليرة (ل.س)';
        if (tLbl) tLbl.textContent = 'الداخل بالدولار ($)';
      }
      onExTriInput('from');
    }

    function resetExDealRate() {
      exDealRateDirty = false;
      setFormattedNumInput('ex-deal-rate', getOfficialRate());
      onExTriInput('rate');
    }

    function onExTriInput(source) {
      const dir = document.getElementById('ex-dir')?.value || 'SYP_TO_USD';
      const off = getOfficialRate();
      const fromEl = document.getElementById('ex-from-amt');
      const toEl = document.getElementById('ex-to-amt');
      const rateEl = document.getElementById('ex-deal-rate');
      if (!fromEl || !toEl || !rateEl) return;

      if (source === 'rate') exDealRateDirty = true;
      if (!rateEl.value.trim() && source !== 'rate') setFormattedNumInput(rateEl, off);

      const fromAmt = Math.max(0, parseNum(fromEl.value));
      const toAmt = Math.max(0, parseNum(toEl.value));
      const dealRate = Math.max(0, parseNum(rateEl.value));

      if (source === 'from') {
        if (fromAmt <= 0) {
          toEl.value = '';
        } else if (dealRate > 0) {
          const calcTo = dir === 'SYP_TO_USD' ? roundClean(fromAmt / dealRate, 3) : Math.round(fromAmt * dealRate);
          setFormattedNumInput(toEl, calcTo);
        } else if (toAmt > 0) {
          const calcR = dir === 'SYP_TO_USD' ? roundClean(fromAmt / toAmt, 2) : roundClean(toAmt / fromAmt, 2);
          setFormattedNumInput(rateEl, calcR);
        }
      } else if (source === 'rate') {
        if (dealRate > 0) {
          if (fromAmt > 0) {
            const calcTo = dir === 'SYP_TO_USD' ? roundClean(fromAmt / dealRate, 3) : Math.round(fromAmt * dealRate);
            setFormattedNumInput(toEl, calcTo);
          } else if (toAmt > 0) {
            const calcFrom = dir === 'SYP_TO_USD' ? Math.round(toAmt * dealRate) : roundClean(toAmt / dealRate, 3);
            setFormattedNumInput(fromEl, calcFrom);
          }
        }
      } else if (source === 'to') {
        if (toAmt <= 0) {
          if (fromAmt <= 0) { /* keep rate */ }
        } else if (fromAmt > 0) {
          const calcR = dir === 'SYP_TO_USD' ? roundClean(fromAmt / toAmt, 2) : roundClean(toAmt / fromAmt, 2);
          exDealRateDirty = true;
          setFormattedNumInput(rateEl, calcR);
        } else if (dealRate > 0) {
          const calcFrom = dir === 'SYP_TO_USD' ? Math.round(toAmt * dealRate) : roundClean(toAmt / dealRate, 3);
          setFormattedNumInput(fromEl, calcFrom);
        }
      }

      updateExchangeFxPreview();
    }

    function updateExchangeFxPreview() {
      const dir = document.getElementById('ex-dir')?.value || 'SYP_TO_USD';
      const off = getOfficialRate();
      const fromAmt = Math.max(0, parseNum(document.getElementById('ex-from-amt')?.value));
      const toAmt = Math.max(0, parseNum(document.getElementById('ex-to-amt')?.value));
      const dealRate = Math.max(0, parseNum(document.getElementById('ex-deal-rate')?.value)) || off;
      const wrap = document.getElementById('ex-rate-wrap');
      const hint = document.getElementById('ex-fx-preview');
      if (!wrap || !hint) return;

      const effRate = (fromAmt > 0 && toAmt > 0)
        ? (dir === 'SYP_TO_USD' ? (fromAmt / toAmt) : (toAmt / fromAmt))
        : dealRate;

      const sanity = checkDealRateSanity(effRate, off);
      if (!sanity.ok) {
        wrap.classList.add('warn');
        hint.textContent = '⚠️ ' + sanity.hardMsg;
        hint.classList.remove('hidden');
        return;
      }

      wrap.classList.toggle('warn', sanity.highDev);
      if (fromAmt <= 0 || toAmt <= 0) {
        hint.textContent = '';
        hint.classList.add('hidden');
        renderExchangeImpactCard();
        return;
      }

      const outBookUsd = dir === 'SYP_TO_USD' ? (fromAmt / off) : fromAmt;
      const inBookUsd = dir === 'SYP_TO_USD' ? toAmt : (toAmt / off);
      const fxDiff = roundClean(inBookUsd - outBookUsd, 3);
      if (Math.abs(fxDiff) < 0.005) {
        hint.textContent = '';
        hint.classList.add('hidden');
      } else {
        hint.textContent = `فرق صرف: ${fxDiff > 0 ? '+' : '-'}$${fmt(Math.abs(fxDiff), 2)} (${fxDiff > 0 ? 'ربح' : 'خسارة'})`;
        hint.classList.remove('hidden');
      }
      renderExchangeImpactCard();
    }

    async function postCashboxExchange() {
      const dir = document.getElementById('ex-dir')?.value || 'SYP_TO_USD';
      const fromCurr = dir === 'USD_TO_SYP' ? 'USD' : 'SYP';
      const toCurr = dir === 'USD_TO_SYP' ? 'SYP' : 'USD';
      const fromAmt = parseNum(document.getElementById('ex-from-amt')?.value);
      const toAmt = parseNum(document.getElementById('ex-to-amt')?.value);
      const notes = document.getElementById('ex-notes')?.value.trim() || '';
      if (fromAmt <= 0 || toAmt <= 0) { toast('أدخل مبلغي التصريف', 'error'); return; }

      const officialRate = getOfficialRate();
      const impliedRate = dir === 'USD_TO_SYP' ? roundClean(toAmt / fromAmt, 4) : roundClean(fromAmt / toAmt, 4);
      const sanity = checkDealRateSanity(impliedRate, officialRate);
      if (!sanity.ok) { toast(sanity.hardMsg, 'error'); return; }

      if (sanity.highDev) {
        const pctStr = fmt(sanity.devPct * 100, 1);
        const ok = await skyConfirm(
          `تنبيه فرق سعر الصرف (${pctStr}%):\nالسعر الرسمي المعتمد: ${fmtSyp(officialRate, 0)}\nسعر التصريف الفعلي: ${fmtSyp(impliedRate, 0)}\nهل أنت متأكد من ترحيل السند بهذا السعر؟`
        );
        if (!ok) return;
      }

      const btn = document.getElementById('btn-post-ex');
      const runRes = await runIdempotentRpc('ex', 'rpc_post_voucher', {
        p_voucher_type: 'exchange',
        p_currency: fromCurr,
        p_amount: fromAmt,
        p_account_id: null,
        p_party_id: null,
        p_target_currency: toCurr,
        p_target_amount: toAmt,
        p_deal_rate: impliedRate,
        p_notes: notes,
        p_voucher_date: null,
        p_opening_side: null,
        p_paid_syp: null,
        p_paid_usd: null
      }, { label: 'سند تصريف عملة', btn });
      if (!runRes || runRes.locked || runRes.aborted) return;
      const data = runRes.data;
      if (!runRes.ok) { toast(runRes.error?.message || 'تعذّر ترحيل سند التصريف', 'error'); return; }
      toast(data?.idempotent_replay ? `تم تأكيد سند التصريف مسبقاً (${data.doc_no}) ✓` : 'تم ترحيل سند التصريف بنجاح ✓', 'success');
      showLastPostedCashboxBar('exchange', {
        title: 'سند تصريف عملة',
        doc_no: data?.doc_no || 'مُرحّل',
        date: serverTodayStr || todayIso(),
        status: 'posted',
        subjectLabel: 'اتجاه التصريف',
        subjectValue: dir === 'SYP_TO_USD' ? 'دفع ليرة سورية ⬅️ شراء دولار أمريكي' : 'بيع دولار أمريكي ⬅️ قبض ليرة سورية',
        metaRight: `سعر التصريف: ${fmtSyp(impliedRate, 0)}`,
        notes,
        totalSummary: `${fmtCurrVal(fromAmt, fromCurr)} ⬅️ ${fmtCurrVal(toAmt, toCurr)}`,
        lines: [
          { desc: 'المبلغ الخارج من الصندوق', currency: fromCurr, amountTxt: fmtCurrVal(fromAmt, fromCurr) },
          { desc: 'المبلغ الداخل إلى الصندوق', currency: toCurr, amountTxt: fmtCurrVal(toAmt, toCurr) }
        ],
        totals: [
          { label: 'الخارج', value: fmtCurrVal(fromAmt, fromCurr) },
          { label: 'الداخل', value: fmtCurrVal(toAmt, toCurr), cls: 'is-net' },
          { label: 'سعر التصريف الفعلي', value: fmtSyp(impliedRate, 0) }
        ]
      });
      pendingExReqId = null;
      exDealRateDirty = false;
      cbOptOpen.ex.notes = false;
      document.getElementById('cb-ex-drawer-notes')?.classList.add('hidden');
      ['ex-from-amt', 'ex-to-amt', 'ex-notes'].forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
      setFormattedNumInput('ex-deal-rate', getOfficialRate());
      await refreshAfterTransaction({ items: false, invoices: false });
      updateExchangeFxPreview();
    }

    async function loadCashboxStatement() {
      syncAllStmtSortButtons();
      const curr = document.getElementById('cb-stmt-curr')?.value || 'SYP';
      const dFrom = document.getElementById('cb-stmt-from')?.value || '';
      const dTo = document.getElementById('cb-stmt-to')?.value || '';
      const tb = document.getElementById('cb-stmt-tbody');
      const feed = document.getElementById('cb-stmt-feed');
      if (!tb) return;
      lastCbStmtCurr = curr;
      lastCbStmtRows = [];
      tb.innerHTML = '<tr><td colspan="6" class="text-muted" style="text-align:center;">جاري تحميل كشف الصندوق...</td></tr>';
      if (feed) feed.innerHTML = '<div class="text-muted text-sm" style="text-align:center;padding:14px;">جاري تحميل كشف الصندوق...</div>';

      let usedRpc = false;
      try {
        const rpcRes = await sb.rpc('rpc_get_cashbox_statement', {
          p_currency: curr, p_date_from: dFrom || null, p_date_to: dTo || null
        });
        if (!rpcRes.error && rpcRes.data) {
          const d = rpcRes.data;
          const rows = Array.isArray(d) ? d : (Array.isArray(d.rows) ? d.rows : []);
          const hasSummary = d.opening_balance != null || d.ending_balance != null || d.closing_balance != null;
          if (rows.length > 0 || hasSummary) {
            usedRpc = true;
            const openBal = Number(d.opening_balance ?? 0);
            const displayRows = [];
            if (Math.abs(openBal) > 0.0005) {
              displayRows.push({
                isOpening: true,
                date: dFrom || '—',
                created_at: null,
                ref: 'رصيد',
                desc: 'رصيد افتتاحي مدوّر للفترة',
                inAmt: openBal > 0 ? openBal : 0,
                outAmt: openBal < 0 ? Math.abs(openBal) : 0,
                bal: openBal,
                source_type: 'opening',
                sub_type: ''
              });
            }
            let calcIn = 0, calcOut = 0;
            rows.forEach(r => {
              const inc = Number(r.amt_in ?? r.in_amount ?? r.debit ?? r.cash_in ?? 0);
              const out = Number(r.amt_out ?? r.out_amount ?? r.credit ?? r.cash_out ?? 0);
              calcIn += inc;
              calcOut += out;
              displayRows.push({
                isOpening: false,
                date: String(r.entry_date ?? r.move_date ?? r.date ?? '').slice(0, 10),
                created_at: r.created_at || null,
                ref: r.doc_no ?? r.ref ?? '—',
                desc: r.memo ?? r.description ?? r.notes ?? r.label ?? 'حركة صندوق',
                inAmt: inc,
                outAmt: out,
                bal: Number(r.balance ?? r.running_balance ?? 0),
                source_type: r.source_type || '',
                sub_type: r.sub_type || ''
              });
            });
            const totIn = d.total_in != null ? Number(d.total_in) : calcIn;
            const totOut = d.total_out != null ? Number(d.total_out) : calcOut;
            const finalBal = Number(d.ending_balance ?? d.closing_balance ?? (displayRows.length ? displayRows[displayRows.length - 1].bal : openBal));
            renderCashboxStatementRows(displayRows, openBal, totIn, totOut, finalBal, curr);
            return;
          }
        }
      } catch {}

      if (usedRpc) return;

      toast('تعذّر تحميل كشف الصندوق من السيرفر — يرجى المحاولة مجدداً', 'error');
      tb.innerHTML = '<tr><td colspan="6" class="text-muted" style="text-align:center;">تعذّر تحميل كشف الصندوق</td></tr>';
      if (feed) feed.innerHTML = '<div class="text-muted text-sm" style="text-align:center;padding:14px;">تعذّر تحميل كشف الصندوق</div>';
    }

    // ---------------- كشف مصاريف الصندوق المستقل (v122 — مكيّف للسماوي) ----------------
    async function loadCashboxExpensesStatement() {
      syncAllStmtSortButtons();
      const accIdRaw = document.getElementById('cb-exp-acc')?.value || '';
      const curr = document.getElementById('cb-exp-curr')?.value || '';
      const dFrom = document.getElementById('cb-exp-from')?.value || '';
      const dTo = document.getElementById('cb-exp-to')?.value || '';
      const tb = document.getElementById('cb-exp-tbody');
      const feed = document.getElementById('cb-exp-feed');
      if (!tb) return;

      tb.innerHTML = '<tr><td colspan="7" class="text-muted" style="text-align:center;">جاري تحميل كشف المصاريف...</td></tr>';
      if (feed) feed.innerHTML = '<div class="text-muted text-sm" style="text-align:center;padding:14px;">جاري تحميل كشف المصاريف...</div>';

      try {
        const { data, error } = await sb.rpc('rpc_get_cashbox_expenses_statement', {
          p_account_id: accIdRaw ? Number(accIdRaw) : null,
          p_currency: curr || null,
          p_date_from: dFrom || null,
          p_date_to: dTo || null
        });
        if (error) throw error;
        lastCbExpData = data || { total_syp: 0, total_usd: 0, count: 0, by_account: [], rows: [] };
        renderCashboxExpensesView();
      } catch (err) {
        lastCbExpData = null;
        toast('تعذّر تحميل كشف المصاريف: ' + (err?.message || err), 'error');
        tb.innerHTML = '<tr><td colspan="7" class="text-muted" style="text-align:center;">تعذّر تحميل كشف المصاريف — تأكد من تنفيذ ملف SQL رقم 24</td></tr>';
        if (feed) feed.innerHTML = '<div class="text-muted text-sm" style="text-align:center;padding:14px;">تعذّر تحميل كشف المصاريف</div>';
      }
    }

    function getFilteredExpenseRows() {
      if (!lastCbExpData || !Array.isArray(lastCbExpData.rows)) return [];
      const q = normalizeSearchArabic(document.getElementById('cb-exp-search')?.value || '');
      const tokens = q ? q.split(' ').filter(Boolean) : [];
      let rows = lastCbExpData.rows.slice();
      if (tokens.length) {
        rows = rows.filter(r => {
          const hay = normalizeSearchArabic([r.doc_no, r.account_name, r.notes, r.created_by_name, r.voucher_date].join(' '));
          return tokens.every(tk => hay.includes(tk));
        });
      }
      rows.sort((a, b) => {
        const dA = String(a.voucher_date || '');
        const dB = String(b.voucher_date || '');
        if (dA !== dB) return stmtSortOrder === 'asc' ? dA.localeCompare(dB) : dB.localeCompare(dA);
        return stmtSortOrder === 'asc' ? (Number(a.id) - Number(b.id)) : (Number(b.id) - Number(a.id));
      });
      return rows;
    }

    function onCbExpChipTap(accId) {
      const sel = document.getElementById('cb-exp-acc');
      if (!sel) return;
      const target = String(accId || '');
      sel.value = (sel.value === target) ? '' : target;
      loadCashboxExpensesStatement();
    }

    function renderCashboxExpensesView() {
      syncSmartFilterPills('cbexp');
      const tb = document.getElementById('cb-exp-tbody');
      const feed = document.getElementById('cb-exp-feed');
      const chipsEl = document.getElementById('cb-exp-chips');
      if (!tb || !lastCbExpData) return;

      const rate = Math.max(1, Number(lastCbExpData.exchange_rate || storeCfg.exchange_rate || 15000));
      const dFrom = document.getElementById('cb-exp-from')?.value || '';
      const dTo = document.getElementById('cb-exp-to')?.value || '';
      const todayStr = serverTodayStr || todayIso();
      const subEl = document.getElementById('cb-exp-hero-sub');
      if (subEl) {
        if (dFrom && dTo && dFrom === dTo && dFrom === todayStr) subEl.textContent = `مصاريف اليوم (${dFrom})`;
        else if (dFrom || dTo) subEl.textContent = `الفترة: ${dFrom || 'البداية'} إلى ${dTo || 'اليوم'}`;
        else subEl.textContent = 'كامل سجل المصاريف';
      }

      const rows = getFilteredExpenseRows();
      let sumSyp = 0, sumUsd = 0;
      rows.forEach(r => {
        sumSyp += Number(r.paid_syp || 0);
        sumUsd += Number(r.paid_usd || 0);
      });
      const eqSyp = Math.round(sumSyp + (sumUsd * rate));
      document.getElementById('cb-exp-tot-syp').innerHTML = fmtSypHtml(sumSyp, 0);
      document.getElementById('cb-exp-tot-usd').innerHTML = fmtUsdHtml(sumUsd, 2);
      document.getElementById('cb-exp-tot-cnt').textContent = fmt(rows.length, 0);
      document.getElementById('cb-exp-eq').innerHTML = fmtSypHtml(eqSyp, 0);
      document.getElementById('cb-exp-count-lbl').textContent = `${fmt(rows.length, 0)} سند • معادل ≈ $${fmt(eqSyp / rate, 2)}`;

      if (chipsEl) {
        const byAcc = Array.isArray(lastCbExpData.by_account) ? lastCbExpData.by_account : [];
        const activeAcc = document.getElementById('cb-exp-acc')?.value || '';
        if (byAcc.length) {
          chipsEl.classList.remove('hidden');
          chipsEl.innerHTML = byAcc.map(g => {
            const isAct = String(g.account_id || '') === activeAcc && activeAcc !== '';
            const parts = [];
            if (Number(g.total_syp || 0) > 0.5) parts.push(fmtSyp(g.total_syp, 0));
            if (Number(g.total_usd || 0) > 0.0005) parts.push(`$${fmt(g.total_usd, 2)}`);
            return `<button type="button" class="exp-cat-chip ${isAct ? 'active' : ''}" onclick="onCbExpChipTap(${Number(g.account_id || 0)})"><span>${escapeHtml(g.account_name)}</span><span class="chip-amt num">(${fmt(g.count, 0)} • ${escapeHtml(parts.join(' + ') || '0')})</span></button>`;
          }).join('');
        } else {
          chipsEl.classList.add('hidden');
          chipsEl.innerHTML = '';
        }
      }

      if (!rows.length) {
        tb.innerHTML = '<tr><td colspan="7" class="text-muted" style="text-align:center;">لا توجد مصاريف مطابقة للتصفية الحالية</td></tr>';
        if (feed) feed.innerHTML = '<div class="card text-muted text-sm" style="text-align:center;padding:16px;">لا توجد مصاريف مطابقة للتصفية الحالية</div>';
        return;
      }

      tb.innerHTML = rows.map(r => {
        const sypTxt = Number(r.paid_syp || 0) > 0.5 ? fmtSyp(r.paid_syp, 0) : '—';
        const usdTxt = Number(r.paid_usd || 0) > 0.0005 ? `$${fmt(r.paid_usd, 2)}` : '—';
        return `
          <tr>
            <td class="num text-xs">${formatDateTime24Html(r.voucher_date, r.created_at)}</td>
            <td class="num font-bold">${escapeHtml(r.doc_no || '—')}</td>
            <td><span class="badge badge-info">${escapeHtml(r.account_name || 'مصروف')}</span></td>
            <td>${escapeHtml(r.notes || '—')}${r.created_by_name ? `<div class="text-xs text-muted">${escapeHtml(r.created_by_name)}</div>` : ''}</td>
            <td class="num font-bold" style="color:var(--danger);">${sypTxt}</td>
            <td class="num font-bold" style="color:var(--danger);">${usdTxt}</td>
            <td><button type="button" class="btn-pdf btn-sm" onclick="previewExpenseVoucherReceiptPdf(${r.id})">${UI_OUTLINE_ICONS.eye}<span>PDF</span></button></td>
          </tr>
        `;
      }).join('');

      if (feed) {
        feed.innerHTML = rows.map(r => {
          const amtParts = [];
          if (Number(r.paid_syp || 0) > 0.5) amtParts.push(fmtSyp(r.paid_syp, 0));
          if (Number(r.paid_usd || 0) > 0.0005) amtParts.push(`$${fmt(r.paid_usd, 2)}`);
          return `
            <div class="bank-card tone-red is-clickable" onclick="previewExpenseVoucherReceiptPdf(${r.id})">
              <div class="bank-card-top">
                <div class="bank-card-desc">
                  <span>${escapeHtml(r.account_name || 'مصروف')}</span>
                  ${r.notes ? `<div class="text-xs text-muted" style="font-weight:600;margin-top:2px;">${escapeHtml(r.notes)}</div>` : ''}
                </div>
                <div class="bank-card-amt num amt-red">${escapeHtml(amtParts.join(' + ') || '0')}</div>
              </div>
              <div class="bank-card-mid">
                <div class="flex items-center gap-1 flex-wrap">
                  <span class="badge badge-gray num">${escapeHtml(r.doc_no || '—')}</span>
                  ${formatDateTime24Html(r.voucher_date, r.created_at)}
                  ${r.created_by_name ? `<span class="text-xs">${escapeHtml(r.created_by_name)}</span>` : ''}
                </div>
                <button type="button" class="btn-pdf btn-sm" style="min-height:30px;padding:3px 9px;font-size:11.5px;" onclick="previewExpenseVoucherReceiptPdf(${r.id})">${UI_OUTLINE_ICONS.eye}<span>إيصال PDF</span></button>
              </div>
            </div>
          `;
        }).join('');
      }
    }

    function previewExpenseVoucherReceiptPdf(voucherId) {
      const r = (lastCbExpData?.rows || []).find(x => Number(x.id) === Number(voucherId));
      if (!r) { toast('السند غير موجود', 'error'); return; }
      const syp = Number(r.paid_syp || 0);
      const usd = Number(r.paid_usd || 0);
      const lines = [];
      const totals = [];
      if (syp > 0.5) {
        lines.push({ desc: `${r.account_name || 'مصروف'} — بالليرة السورية`, currency: 'SYP', amountTxt: fmtSyp(syp, 0) });
        totals.push({ label: 'المدفوع (ل.س)', value: fmtSyp(syp, 0), cls: 'is-net' });
      }
      if (usd > 0.0005) {
        lines.push({ desc: `${r.account_name || 'مصروف'} — بالدولار الأمريكي`, currency: 'USD', amountTxt: `$${fmt(usd, 2)}` });
        totals.push({ label: 'المدفوع ($)', value: `$${fmt(usd, 2)}`, cls: 'is-net' });
      }
      renderEditorialVoucherPdf({
        title: 'إيصال سند مصروف',
        doc_no: r.doc_no || '—',
        date: String(r.voucher_date || '').slice(0, 10),
        status: 'posted',
        subjectLabel: 'بند المصروف',
        subjectValue: r.account_name || 'مصروف',
        metaRight: r.created_by_name ? `المسجّل: ${r.created_by_name}` : '',
        notes: r.notes || '',
        lines,
        totals
      });
    }

    function exportCashboxExpensesPdf() {
      const rows = getFilteredExpenseRows().slice().sort((a, b) => {
        const dA = String(a.voucher_date || '');
        const dB = String(b.voucher_date || '');
        if (dA !== dB) return dA.localeCompare(dB);
        return Number(a.id || 0) - Number(b.id || 0);
      });
      if (!rows.length) { toast('لا توجد مصاريف لتصديرها', 'error'); return; }

      const dFrom = document.getElementById('cb-exp-from')?.value || '';
      const dTo = document.getElementById('cb-exp-to')?.value || '';
      const accSel = document.getElementById('cb-exp-acc');
      const accLabel = (accSel && accSel.value) ? (accSel.options[accSel.selectedIndex]?.textContent || '') : 'كل بنود المصاريف';
      const rate = Math.max(1, Number(lastCbExpData?.exchange_rate || storeCfg.exchange_rate || 15000));

      let sumSyp = 0, sumUsd = 0;
      const byAccMap = new Map();
      rows.forEach(r => {
        const s = Number(r.paid_syp || 0);
        const u = Number(r.paid_usd || 0);
        sumSyp += s;
        sumUsd += u;
        const key = String(r.account_name || 'مصروف');
        const prev = byAccMap.get(key) || { name: key, cnt: 0, syp: 0, usd: 0 };
        prev.cnt++;
        prev.syp += s;
        prev.usd += u;
        byAccMap.set(key, prev);
      });
      const eqSyp = Math.round(sumSyp + (sumUsd * rate));
      const catList = Array.from(byAccMap.values()).sort((a, b) => (b.usd * rate + b.syp) - (a.usd * rate + a.syp));

      const catSummaryHtml = catList.length > 1 ? `
        <div style="margin-bottom:12px;">
          <div class="ed-stmt-sec-title">ملخص المصاريف حسب البند</div>
          <table class="ed-inv-table" style="margin-bottom:8px;">
            <thead>
              <tr><th class="col-desc">بند المصروف</th><th>السندات</th><th>الإجمالي (ل.س)</th><th>الإجمالي ($)</th></tr>
            </thead>
            <tbody>
              ${catList.map(c => `
                <tr>
                  <td class="col-desc"><strong>${escapeHtml(c.name)}</strong></td>
                  <td class="num">${fmt(c.cnt, 0)}</td>
                  <td class="num">${c.syp > 0.5 ? escapeHtml(fmtSyp(c.syp, 0)) : '—'}</td>
                  <td class="num">${c.usd > 0.0005 ? '$' + fmt(c.usd, 2) : '—'}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>` : '';

      const detailParts = rows.map(r => `
        <tr>
          <td class="num">${escapeHtml(String(r.voucher_date || '').slice(0, 10) || '—')}</td>
          <td><strong>${escapeHtml(r.account_name || 'مصروف')}</strong></td>
          <td class="col-desc">${escapeHtml(r.notes || '—')}</td>
          <td class="num">${Number(r.paid_syp || 0) > 0.5 ? escapeHtml(fmtSyp(r.paid_syp, 0)) : '—'}</td>
          <td class="num">${Number(r.paid_usd || 0) > 0.0005 ? '$' + fmt(r.paid_usd, 2) : '—'}</td>
        </tr>
      `);
      detailParts.push(`
        <tr class="row-totals">
          <td colspan="3" class="col-desc">المجموع الإجمالي للمصاريف</td>
          <td class="num">${sumSyp > 0.5 ? escapeHtml(fmtSyp(sumSyp, 0)) : '—'}</td>
          <td class="num">${sumUsd > 0.0005 ? '$' + fmt(sumUsd, 2) : '—'}</td>
        </tr>
      `);

      renderEditorialStatementPdf({
        title: 'كشف مصاريف الصندوق',
        metaLines: [
          (dFrom || dTo) ? `الفترة: ${dFrom || 'البداية'} إلى ${dTo || 'اليوم'}` : 'الفترة: كامل السجل',
          `سعر الصرف: ${fmtSyp(rate, 0)}`
        ],
        subjectLabel: 'التصفية',
        subjectValue: accLabel,
        stripRight: `عدد السندات: ${fmt(rows.length, 0)}`,
        kpis: [
          { label: 'عدد السندات', value: `${fmt(rows.length, 0)} سند` },
          { label: 'إجمالي الليرة', value: fmtSyp(sumSyp, 0) },
          { label: 'إجمالي الدولار', value: `$${fmt(sumUsd, 2)}` },
          { label: 'المعادل الإجمالي', value: fmtSyp(eqSyp, 0), isFinal: true }
        ],
        beforeTableHtml: catSummaryHtml,
        headers: ['التاريخ', 'البند', 'البيان', 'الليرة (ل.س)', 'الدولار ($)'],
        descColIdx: 2,
        rowsHtml: detailParts.join('')
      });
    }

    function exportCashboxExpensesCsv() {
      const rows = getFilteredExpenseRows();
      if (!rows.length) { toast('لا توجد مصاريف لتصديرها', 'error'); return; }
      const escCsv = (v) => '"' + String(v ?? '').replace(/"/g, '""') + '"';
      const header = ['التاريخ', 'المرجع', 'بند المصروف', 'البيان', 'المبلغ بالليرة', 'المبلغ بالدولار', 'المسجّل'].map(escCsv).join(',');
      const body = rows.map(r => [
        String(r.voucher_date || '').slice(0, 10),
        r.doc_no || '',
        r.account_name || '',
        r.notes || '',
        Number(r.paid_syp || 0),
        Number(r.paid_usd || 0),
        r.created_by_name || ''
      ].map(escCsv).join(','));
      const csvStr = '\uFEFF' + [header, ...body].join('\r\n');
      const blob = new Blob([csvStr], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      const dStr = (serverTodayStr || todayIso()).replace(/[^0-9-]/g, '');
      a.href = url;
      a.download = `expenses_${dStr}.csv`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1500);
      toast('تم تنزيل ملف مصاريف Excel (CSV) ✓', 'success');
    }

    function renderCashboxStatementRows(rows, openBal, totIn, totOut, finalBal, curr) {
      lastCbStmtRows = rows;
      lastCbStmtSummary = { openBal: Number(openBal || 0), inAmt: Number(totIn || 0), outAmt: Number(totOut || 0), finalBal: Number(finalBal || 0) };
      syncSmartFilterPills('cbstmt');
      const rate = getOfficialRate();
      const subEl = document.getElementById('cb-hero-sub');
      if (subEl) subEl.textContent = curr === 'USD' ? 'صندوق الدولار الأمريكي (USD)' : 'صندوق الليرة السورية (SYP)';
      const openEl = document.getElementById('cb-stmt-open');
      if (openEl) openEl.innerHTML = fmtAmtHtml(openBal, curr);
      document.getElementById('cb-stmt-in').innerHTML = fmtAmtHtml(totIn, curr);
      document.getElementById('cb-stmt-out').innerHTML = fmtAmtHtml(totOut, curr);
      document.getElementById('cb-stmt-bal').innerHTML = fmtAmtHtml(finalBal, curr);
      const eqEl = document.getElementById('cb-stmt-bal-eq');
      if (eqEl) {
        if (curr === 'USD' && Math.abs(finalBal) > 0.0005) {
          eqEl.textContent = `≈ ${fmtSyp(roundSypByTier(finalBal * rate, 'retail'), 0)}`;
          eqEl.classList.remove('hidden');
        } else {
          eqEl.classList.add('hidden');
        }
      }

      // تحديث عدّادات شرائح تصفية نوع الحركة
      const kindCounts = { all: 0, sales: 0, receipts: 0, expenses: 0, suppliers: 0, exchange: 0 };
      rows.forEach(r => {
        if (r.isOpening) return;
        kindCounts.all++;
        const k = classifyCbStmtRowKind(r);
        if (kindCounts[k] != null) kindCounts[k]++;
      });
      const kindLbls = { all: 'الكل', sales: '🧾 مبيعات', receipts: '📥 قبض', expenses: '📤 مصاريف', suppliers: '🚚 موردين/شراء', exchange: '💱 تصريف' };
      document.querySelectorAll('#cb-stmt-type-chips .mov-chip').forEach(btn => {
        const k = btn.dataset.kind;
        const c = kindCounts[k] || 0;
        btn.textContent = k === 'all' ? `${kindLbls[k]} (${fmt(c, 0)})` : (c > 0 ? `${kindLbls[k]} (${fmt(c, 0)})` : kindLbls[k]);
        btn.classList.toggle('active', k === cbStmtTypeFilter);
      });

      const tb = document.getElementById('cb-stmt-tbody');
      const feed = document.getElementById('cb-stmt-feed');
      const filtered = cbStmtTypeFilter === 'all'
        ? rows
        : rows.filter(r => !r.isOpening && classifyCbStmtRowKind(r) === cbStmtTypeFilter);
      const ordered = getSortedStatementRows(filtered);
      window.__cbStmtVisibleRows = ordered;

      if (!ordered.length) {
        tb.innerHTML = '<tr><td colspan="6" class="text-muted" style="text-align:center;">لا توجد حركات صندوق مطابقة</td></tr>';
        if (feed) feed.innerHTML = '<div class="card text-muted text-sm" style="text-align:center;padding:16px;">لا توجد حركات صندوق مطابقة للتصفية الحالية</div>';
        return;
      }

      tb.innerHTML = ordered.map((r, idx) => {
        const canOpen = !r.isOpening && r.ref && r.ref !== '—';
        return `
        <tr class="${canOpen ? 'stmt-doc-row' : ''}" ${canOpen ? `onclick="openCbStmtRowDoc(${idx})"` : ''}>
          <td class="num text-xs">${formatDateTime24Html(r.date, r.created_at)}</td>
          <td class="num font-bold">${escapeHtml(r.ref)}${canOpen ? ' <span class="doc-open-chip" style="margin-right:4px;">📄</span>' : ''}</td>
          <td>${escapeHtml(r.desc)}</td>
          <td class="num" style="color:var(--pos-strong);">${r.inAmt > 0.0005 ? '+' + fmtCurrVal(r.inAmt, curr) : '—'}</td>
          <td class="num" style="color:var(--danger);">${r.outAmt > 0.0005 ? '-' + fmtCurrVal(r.outAmt, curr) : '—'}</td>
          <td class="num font-bold">${fmtCurrVal(r.bal, curr)}</td>
        </tr>
      `;
      }).join('');

      if (feed) {
        feed.innerHTML = ordered.map((r, idx) => {
          const isAmber = !r.isOpening && (r.source_type === 'reversal' || ['exchange', 'sale_return', 'purchase_return', 'cash_overage', 'cash_shortage'].includes(r.sub_type));
          const tone = r.isOpening ? 'tone-sky' : (isAmber ? 'tone-amber' : (r.inAmt > 0.0005 ? 'tone-green' : 'tone-red'));
          const amtCls = r.isOpening ? 'amt-sky' : (isAmber ? 'amt-amber' : (r.inAmt > 0.0005 ? 'amt-green' : 'amt-red'));
          const amtTxt = r.isOpening
            ? fmtCurrVal(r.bal, curr)
            : (r.inAmt > 0.0005 ? `+${fmtCurrVal(r.inAmt, curr)}` : `-${fmtCurrVal(r.outAmt, curr)}`);
          const canOpen = !r.isOpening && r.ref && r.ref !== '—';
          return `
            <div class="bank-card ${tone} ${canOpen ? 'is-clickable' : ''}" ${canOpen ? `onclick="openCbStmtRowDoc(${idx})"` : ''}>
              <div class="bank-card-top">
                <div class="bank-card-desc">${escapeHtml(r.desc)}</div>
                <div class="bank-card-amt num ${amtCls}">${amtTxt}</div>
              </div>
              <div class="bank-card-mid">
                <div class="flex items-center gap-1 flex-wrap">
                  <span class="badge badge-gray num">${escapeHtml(r.ref)}</span>
                  ${formatDateTime24Html(r.date, r.created_at)}
                  ${canOpen ? '<span class="doc-open-chip">📄 معاينة</span>' : ''}
                </div>
                <span class="bank-card-bal num">الرصيد: ${fmtCurrVal(r.bal, curr)}</span>
              </div>
            </div>
          `;
        }).join('');
      }
    }

    let pdfZoomMode = 'fit'; // 'fit' | 'full'

    function applyPdfPreviewScale() {
      const modal = document.getElementById('pdf-preview-modal');
      const stage = document.getElementById('pdf-stage');
      const shell = document.getElementById('pdf-scale-shell');
      const sheet = document.getElementById('pdf-print-sheet');
      const zoomBtn = document.getElementById('btn-pdf-zoom-toggle');
      if (!modal || modal.classList.contains('hidden') || !stage || !shell || !sheet) return;

      const sheetW = 760;
      const availW = Math.max(260, stage.clientWidth - 20);
      const needsScale = availW < sheetW;

      if (zoomBtn) {
        zoomBtn.classList.toggle('hidden', !needsScale);
        zoomBtn.textContent = pdfZoomMode === 'fit' ? '🔍 تكبير 100%' : '📄 عرض كامل';
      }

      if (!needsScale || pdfZoomMode === 'full') {
        sheet.style.position = 'static';
        sheet.style.top = '';
        sheet.style.left = '';
        sheet.style.transform = 'none';
        shell.style.width = `${sheetW}px`;
        shell.style.height = 'auto';
        return;
      }

      const scale = Math.max(0.35, Math.min(1, availW / sheetW));
      sheet.style.position = 'absolute';
      sheet.style.top = '0';
      sheet.style.left = '0';
      sheet.style.transform = `scale(${scale})`;
      const naturalH = sheet.offsetHeight || 900;
      shell.style.width = `${Math.round(sheetW * scale)}px`;
      shell.style.height = `${Math.ceil(naturalH * scale)}px`;
    }

    function togglePdfPreviewZoom() {
      pdfZoomMode = (pdfZoomMode === 'fit') ? 'full' : 'fit';
      applyPdfPreviewScale();
      const stage = document.getElementById('pdf-stage');
      if (stage) {
        stage.scrollTop = 0;
        stage.scrollLeft = pdfZoomMode === 'full' ? stage.scrollWidth : 0;
      }
    }

    window.addEventListener('resize', () => {
      const modal = document.getElementById('pdf-preview-modal');
      if (modal && !modal.classList.contains('hidden')) applyPdfPreviewScale();
    });

    function openPdfPreviewSheet({ title, subtitle, periodTxt, summaryBoxes = [], headers = [], rowsHtml = '', extraHtml = '', afterTableHtml = '', footerNote = '', preferFooterNote = false }) {
      lastPreviewInvoiceObj = null;
      if (typeof syncInvoicePdfModeBtn === 'function') syncInvoicePdfModeBtn();
      lastPdfExportTitle = String(title || 'report');
      const sheet = document.getElementById('pdf-print-sheet');
      const modal = document.getElementById('pdf-preview-modal');
      const stage = document.getElementById('pdf-stage');
      if (!sheet || !modal) return;
      const pdfLogoBadgeHtml = '<div class="pdf-logo-badge"><svg viewBox="0 0 48 48" fill="none" stroke-linecap="round" stroke-linejoin="round" style="width:32px;height:32px;display:block;" aria-hidden="true"><rect x="9" y="6" width="30" height="36" rx="6" fill="#ffffff" fill-opacity="0.16" stroke="#ffffff" stroke-width="2.8"/><rect x="14" y="11.5" width="20" height="8" rx="2.5" fill="#7dd3fc" fill-opacity="0.38" stroke="#bae6fd" stroke-width="2.4"/><circle cx="16.5" cy="26.5" r="2.2" fill="#ffffff"/><circle cx="23.5" cy="26.5" r="2.2" fill="#ffffff"/><circle cx="16.5" cy="34.5" r="2.2" fill="#ffffff"/><circle cx="23.5" cy="34.5" r="2.2" fill="#ffffff"/><rect x="29.5" y="24.3" width="4.5" height="12.4" rx="2.1" fill="#bae6fd"/></svg></div>';
      const shopName = escapeHtml(storeCfg.shop_name || 'SMART SHOP POS');
      const shopPhone = escapeHtml(storeCfg.shop_phone || '');
      const shopAddress = escapeHtml(storeCfg.shop_address || '');
      const shopFooter = escapeHtml((preferFooterNote && footerNote) ? footerNote : (storeCfg.shop_footer || footerNote || 'شكراً لتعاملكم معنا'));
      const metaParts = [shopAddress, shopPhone ? `هاتف: ${shopPhone}` : ''].filter(Boolean).join(' • ');
      const nowDt = new Date();
      const printedAt = `${nowDt.getFullYear()}-${String(nowDt.getMonth() + 1).padStart(2, '0')}-${String(nowDt.getDate()).padStart(2, '0')} ${String(nowDt.getHours()).padStart(2, '0')}:${String(nowDt.getMinutes()).padStart(2, '0')}`;

      const sumHtml = (summaryBoxes && summaryBoxes.length) ? `
        <div class="pdf-summary-grid">
          ${summaryBoxes.map(b => `
            <div class="pdf-sum-box">
              <div class="pdf-sum-lbl">${escapeHtml(b.label)}</div>
              <div class="pdf-sum-val">${escapeHtml(b.value)}</div>
            </div>
          `).join('')}
        </div>` : '';

      const tblHtml = (headers && headers.length) ? `
        <table class="pdf-table">
          <thead>
            <tr>${headers.map(h => `<th>${escapeHtml(h)}</th>`).join('')}</tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>` : '';

      sheet.innerHTML = `
        <div class="pdf-hdr">
          <div class="pdf-hdr-brand">
            ${pdfLogoBadgeHtml}
            <div>
              <div class="pdf-shop-name">${shopName}</div>
              ${metaParts ? `<div class="pdf-shop-meta">${metaParts}</div>` : ''}
            </div>
          </div>
          <div class="pdf-doc-meta">
            <div class="pdf-doc-title">${escapeHtml(title)}</div>
            ${subtitle ? `<div><strong>${escapeHtml(subtitle)}</strong></div>` : ''}
            <div>${escapeHtml(periodTxt)}</div>
          </div>
        </div>
        ${sumHtml}
        ${extraHtml || ''}
        ${tblHtml}
        ${afterTableHtml || ''}
        <div class="pdf-footer">
          <span>${shopFooter}</span>
          <span style="color:#0369a1;font-weight:800;font-size:11.5px;" dir="ltr">SMART SHOP POS</span>
          <span>تاريخ الطباعة: <span class="num">${escapeHtml(printedAt)}</span></span>
        </div>
      `;
      pdfZoomMode = 'fit';
      document.body.style.overflow = 'hidden';
      modal.classList.remove('hidden');
      if (stage) { stage.scrollTop = 0; stage.scrollLeft = 0; }
      if (typeof invalidatePdfImagePreRender === 'function') invalidatePdfImagePreRender();
      applyEditorialTablePolish(sheet);
      applyPdfPreviewScale();
      requestAnimationFrame(() => applyPdfPreviewScale());
      if (typeof schedulePdfImagePreRender === 'function') schedulePdfImagePreRender();
    }

    function closePdfPreview() {
      if (typeof invalidatePdfImagePreRender === 'function') invalidatePdfImagePreRender();
      lastPreviewInvoiceObj = null;
      if (typeof syncInvoicePdfModeBtn === 'function') syncInvoicePdfModeBtn();
      document.getElementById('pdf-preview-modal')?.classList.add('hidden');
      document.body.style.overflow = '';
    }

    function triggerPdfPrint() {
      window.print();
    }

    function exportCashboxStatementPdf() {
      const openBal = Number(lastCbStmtSummary.openBal || 0);
      const totIn = Number(lastCbStmtSummary.inAmt || 0);
      const totOut = Number(lastCbStmtSummary.outAmt || 0);
      const finalBal = Number(lastCbStmtSummary.finalBal || 0);
      const movementsAsc = lastCbStmtRows.filter(r => !r.isOpening).slice();
      if (!movementsAsc.length && Math.abs(openBal) <= 0.0005) {
        toast('لا توجد حركات لتصديرها', 'error');
        return;
      }

      const dFrom = document.getElementById('cb-stmt-from')?.value || '';
      const dTo = document.getElementById('cb-stmt-to')?.value || '';
      const periodLine = (dFrom || dTo) ? `الفترة: ${dFrom || 'البداية'} إلى ${dTo || 'اليوم'}` : 'الفترة: كامل السجل';
      const currLbl = lastCbStmtCurr === 'USD' ? 'صندوق الدولار الأمريكي ($)' : 'صندوق الليرة السورية (ل.س)';

      const rowsParts = [];
      // أول صف دائماً: الرصيد السابق المدوّر في عمود الرصيد فقط (بترتيب زمني تصاعدي واضح)
      rowsParts.push(`
        <tr class="row-opening">
          <td class="num">${escapeHtml(dFrom || '—')}</td>
          <td class="col-desc">رصيد مدوّر (سابق)</td>
          <td class="num">—</td>
          <td class="num">—</td>
          <td class="num">${escapeHtml(fmtCurrVal(openBal, lastCbStmtCurr))}</td>
        </tr>
      `);

      movementsAsc.forEach(r => {
        const dateOnly = String(r.date || '').slice(0, 10) || '—';
        rowsParts.push(`
          <tr>
            <td class="num">${escapeHtml(dateOnly)}</td>
            <td class="col-desc">${escapeHtml(r.desc || 'حركة صندوق')}</td>
            <td class="num">${r.inAmt > 0.0005 ? escapeHtml(fmtCurrVal(r.inAmt, lastCbStmtCurr)) : '—'}</td>
            <td class="num">${r.outAmt > 0.0005 ? escapeHtml(fmtCurrVal(r.outAmt, lastCbStmtCurr)) : '—'}</td>
            <td class="num"><strong>${escapeHtml(fmtCurrVal(r.bal, lastCbStmtCurr))}</strong></td>
          </tr>
        `);
      });

      // آخر صف دائماً: مجموع حركات الفترة والرصيد النهائي
      rowsParts.push(`
        <tr class="row-totals">
          <td colspan="2" class="col-desc">المجموع والرصيد النهائي للصندوق</td>
          <td class="num">${escapeHtml(fmtCurrVal(totIn, lastCbStmtCurr))}</td>
          <td class="num">${escapeHtml(fmtCurrVal(totOut, lastCbStmtCurr))}</td>
          <td class="num">${escapeHtml(fmtCurrVal(finalBal, lastCbStmtCurr))}</td>
        </tr>
      `);

      renderEditorialStatementPdf({
        title: 'كشف حركات الصندوق',
        metaLines: [periodLine],
        subjectLabel: 'الصندوق',
        subjectValue: currLbl,
        stripRight: `عدد الحركات: ${fmt(movementsAsc.length, 0)}`,
        kpis: [
          { label: 'رصيد مدوّر (سابق)', value: fmtCurrVal(openBal, lastCbStmtCurr) },
          { label: 'إجمالي الوارد (+)', value: fmtCurrVal(totIn, lastCbStmtCurr) },
          { label: 'إجمالي الصادر (−)', value: fmtCurrVal(totOut, lastCbStmtCurr) },
          { label: 'الرصيد النهائي', value: fmtCurrVal(finalBal, lastCbStmtCurr), isFinal: true }
        ],
        headers: ['التاريخ', 'البيان', 'وارد (+)', 'صادر (−)', 'الرصيد'],
        descColIdx: 1,
        rowsHtml: rowsParts.join('')
      });
    }

    // ---------------- CATEGORIES & ITEM CARDS (الأصناف وبطاقات المواد) ----------------
    function openCategoryInDirectory(catId) {
      openItemsSub('cards_item_dir');
      setTimeout(() => {
        const sel = document.getElementById('cards-dir-cat-filter');
        if (sel) {
          sel.value = String(catId || '');
          renderItemCardsTable();
        }
      }, 20);
    }

    function renderCategoriesUI() {
      const chipsWrap = document.getElementById('categories-chips-wrap');
      const cntBadge = document.getElementById('cats-count-badge');
      const searchWrap = document.getElementById('cats-search-wrap');
      const q = normalizeSearchArabic(document.getElementById('cats-search-inp')?.value || '');
      if (cntBadge) cntBadge.textContent = `${fmt(categoriesList.length, 0)} صنف`;
      if (searchWrap) searchWrap.classList.toggle('hidden', categoriesList.length <= 8 && !q);

      if (chipsWrap) {
        const countMap = new Map();
        itemsList.forEach(it => {
          const cid = Number(it.category_id || 0);
          if (cid) countMap.set(cid, (countMap.get(cid) || 0) + 1);
        });
        const shown = q
          ? categoriesList.filter(c => normalizeSearchArabic(c.name).includes(q))
          : categoriesList;
        chipsWrap.innerHTML = shown.length
          ? shown.map(c => {
              const cnt = countMap.get(Number(c.id)) || 0;
              const cntPill = cnt > 0
                ? `<span class="ref-cnt-pill num">${fmt(cnt, 0)} ${cnt === 1 ? 'مادة' : 'مواد'}</span>`
                : '<span class="ref-cnt-pill is-empty">فارغ</span>';
              const usedCls = cnt > 0 ? 'is-used' : '';
              return `
                <div class="ref-list-row ${cnt > 0 ? 'is-clickable' : ''}" ${cnt > 0 ? `onclick="openCategoryInDirectory(${c.id})"` : ''}>
                  <div class="ref-list-main">
                    <div class="ref-list-ico is-cat" aria-hidden="true">🏷️</div>
                    <div class="ref-list-info">
                      <div class="ref-list-name">${escapeHtml(c.name)}</div>
                      <div class="ref-list-meta">${cntPill}${cnt > 0 ? '<span>• اضغط لعرض مواده</span>' : ''}</div>
                    </div>
                  </div>
                  <div class="ref-list-acts" onclick="event.stopPropagation()">
                    <button type="button" class="ref-act-btn" onclick="editStoreCategory(${c.id})" title="تعديل اسم الصنف" aria-label="تعديل">${UI_OUTLINE_ICONS.edit}</button>
                    <button type="button" class="ref-act-btn del ${usedCls}" onclick="deleteStoreCategory(${c.id})" title="${cnt > 0 ? 'مرتبط بمواد مسجّلة' : 'حذف الصنف'}" aria-label="حذف">${UI_OUTLINE_ICONS.trash}</button>
                  </div>
                </div>
              `;
            }).join('')
          : `<div class="text-sm text-muted" style="text-align:center;padding:16px;">${q ? 'لا توجد أصناف مطابقة للبحث' : 'لا توجد أصناف مسجّلة بعد — أضف أول صنف أعلاه'}</div>`;
      }
      const catSel = document.getElementById('new-it-cat');
      if (catSel) {
        const prev = catSel.value;
        catSel.innerHTML = '<option value="">-- بدون صنف --</option>' + categoriesList.map(c => `<option value="${c.id}">${escapeHtml(c.name)}</option>`).join('');
        if (prev && categoriesList.some(c => String(c.id) === prev)) catSel.value = prev;
      }
      ['stock-cat-filter', 'low-cat-filter', 'cards-dir-cat-filter', 'prb-cat-filter', 'vel-cat-filter'].forEach(selId => {
        const fltSel = document.getElementById(selId);
        if (fltSel) {
          const prev = fltSel.value;
          fltSel.innerHTML = '<option value="">-- كل الأصناف --</option>' + categoriesList.map(c => `<option value="${c.id}">${escapeHtml(c.name)}</option>`).join('');
          if (prev && categoriesList.some(c => String(c.id) === prev)) fltSel.value = prev;
        }
      });
      refreshAllItemPickers();
    }

    async function createStoreCategory() {
      const inp = document.getElementById('new-cat-name');
      const name = (inp?.value || '').trim();
      if (!name) { toast('أدخل اسم الصنف الجديد', 'error'); return; }
      const btn = document.getElementById('btn-create-cat');
      btn.disabled = true;
      let error = null;
      try {
        const __res = await sb.from('categories').insert({ store_id: me.store_id, name });
          error = __res.error;
      } catch (err) {
        error = { message: err?.message || 'تعذّر الاتصال بالسيرفر' };
      } finally {
        btn.disabled = false;
      }
      if (error) {
        if (/categories|relation|does not exist/i.test(error.message)) {
          toast('يرجى تنفيذ كود SQL الخاص بجدول الأصناف في Supabase مرة واحدة', 'error');
        } else {
          toast(error.message, 'error');
        }
        return;
      }
      toast(`تم فتح الصنف "${name}" بنجاح ✓`, 'success');
      inp.value = '';
      if (typeof broadcastStoreSync === 'function') broadcastStoreSync(['categories_units', 'items']);
      await refreshStoreData();
    }

    async function editStoreCategory(catId) {
      const c = categoriesList.find(x => Number(x.id) === Number(catId));
      if (!c) return;
      const raw = await skyPrompt('أدخل الاسم الجديد للصنف:', c.name, {
        title: '✏️ تعديل اسم الصنف',
        placeholder: 'اسم الصنف الجديد',
        okText: 'حفظ',
        tone: 'info'
      });
      if (raw === null) return;
      const newName = raw.trim().replace(/\s+/g, ' ');
      if (!newName) { toast('يرجى إدخال اسم الصنف', 'error'); return; }
      if (newName === c.name) return;
      const dup = categoriesList.some(x => Number(x.id) !== Number(catId) && normalizeSearchArabic(x.name) === normalizeSearchArabic(newName));
      if (dup) { toast(`الصنف "${newName}" مسجّل مسبقاً`, 'error'); return; }
      const { error } = await sb.from('categories').update({ name: newName }).eq('id', catId).eq('store_id', me.store_id);
      if (error) { toast(error.message, 'error'); return; }
      toast(`تم تعديل الصنف إلى "${newName}" ✓`, 'success');
      await refreshStoreData();
    }

    async function deleteStoreCategory(catId) {
      const usedCnt = itemsList.filter(it => Number(it.category_id || 0) === Number(catId)).length;
      if (usedCnt > 0) {
        toast(`لا يمكن حذف هذا الصنف لارتباطه بـ ${fmt(usedCnt, 0)} مادة مسجّلة — عدّل صنف المواد أولاً.`, 'warning');
        return;
      }
      if (!(await skyConfirm('هل أنت متأكد من حذف هذا الصنف؟', { title: 'حذف صنف', okText: 'حذف', tone: 'danger' }))) return;
      const { error } = await sb.from('categories').delete().eq('id', catId).eq('store_id', me.store_id);
      if (error) { toast(error.message, 'error'); return; }
      toast('تم حذف الصنف ✓', 'success');
      await refreshStoreData();
    }

    function renderUnitsUI() {
      const wrap = document.getElementById('units-chips-wrap');
      const cntBadge = document.getElementById('units-count-badge');
      const searchWrap = document.getElementById('units-search-wrap');
      const q = normalizeSearchArabic(document.getElementById('units-search-inp')?.value || '');
      if (cntBadge) cntBadge.textContent = `${fmt(unitsList.length, 0)} وحدة`;
      if (searchWrap) searchWrap.classList.toggle('hidden', unitsList.length <= 8 && !q);

      if (wrap) {
        const countMap = new Map();
        itemsList.forEach(it => {
          const uid = Number(it.unit_id || 0);
          if (uid) countMap.set(uid, (countMap.get(uid) || 0) + 1);
        });
        const fracPattern = /(كغ|كيلو|ليتر|لتر|متر|غرام|وزن|kg|liter|meter)/i;
        const shown = q
          ? unitsList.filter(u => normalizeSearchArabic(u.name).includes(q))
          : unitsList;
        wrap.innerHTML = shown.length
          ? shown.map(u => {
              const cnt = countMap.get(Number(u.id)) || 0;
              const cntPill = cnt > 0
                ? `<span class="ref-cnt-pill num">${fmt(cnt, 0)} ${cnt === 1 ? 'مادة' : 'مواد'}</span>`
                : '<span class="ref-cnt-pill is-empty">غير مستخدمة</span>';
              const fracLbl = fracPattern.test(String(u.name || '')) ? '⚖️ تقبل الكسور افتراضياً' : '🔢 أعداد صحيحة افتراضياً';
              const usedCls = cnt > 0 ? 'is-used' : '';
              return `
                <div class="ref-list-row">
                  <div class="ref-list-main">
                    <div class="ref-list-ico" aria-hidden="true">📏</div>
                    <div class="ref-list-info">
                      <div class="ref-list-name">${escapeHtml(u.name)}</div>
                      <div class="ref-list-meta">${cntPill}<span>• ${fracLbl}</span></div>
                    </div>
                  </div>
                  <div class="ref-list-acts">
                    <button type="button" class="ref-act-btn" onclick="editStoreUnit(${u.id})" title="تعديل اسم الوحدة" aria-label="تعديل">${UI_OUTLINE_ICONS.edit}</button>
                    <button type="button" class="ref-act-btn del ${usedCls}" onclick="deleteStoreUnit(${u.id})" title="${cnt > 0 ? 'مستخدمة في مواد مسجّلة' : 'حذف الوحدة'}" aria-label="حذف">${UI_OUTLINE_ICONS.trash}</button>
                  </div>
                </div>
              `;
            }).join('')
          : `<div class="text-sm text-muted" style="text-align:center;padding:16px;">${q ? 'لا توجد وحدات مطابقة للبحث' : 'لا توجد وحدات قياس مسجّلة بعد — أضف أول وحدة أعلاه'}</div>`;
      }
      const uSel = document.getElementById('new-it-unit');
      if (uSel) {
        const prev = uSel.value;
        uSel.innerHTML = '<option value="">-- بدون وحدة --</option>' + unitsList.map(u => `<option value="${u.id}">${escapeHtml(u.name)}</option>`).join('');
        if (prev && unitsList.some(u => String(u.id) === prev)) uSel.value = prev;
      }
    }

    async function createStoreUnit() {
      const inp = document.getElementById('new-unit-name');
      const name = (inp?.value || '').trim();
      if (!name) { toast('أدخل اسم الوحدة الجديدة', 'error'); return; }
      const btn = document.getElementById('btn-create-unit');
      btn.disabled = true;
      let error = null;
      try {
        const __res = await sb.from('units').insert({ store_id: me.store_id, name });
          error = __res.error;
      } catch (err) {
        error = { message: err?.message || 'تعذّر الاتصال بالسيرفر' };
      } finally {
        btn.disabled = false;
      }
      if (error) { toast(error.message, 'error'); return; }
      toast(`تم إضافة الوحدة "${name}" ✓`, 'success');
      inp.value = '';
      if (typeof broadcastStoreSync === 'function') broadcastStoreSync(['categories_units', 'items']);
      await refreshStoreData();
    }

    async function editStoreUnit(unitId) {
      const u = unitsList.find(x => Number(x.id) === Number(unitId));
      if (!u) return;
      const raw = await skyPrompt('أدخل الاسم الجديد لوحدة القياس:', u.name, {
        title: '✏️ تعديل وحدة القياس',
        placeholder: 'اسم الوحدة الجديد',
        okText: 'حفظ',
        tone: 'info'
      });
      if (raw === null) return;
      const newName = raw.trim().replace(/\s+/g, ' ');
      if (!newName) { toast('يرجى إدخال اسم الوحدة', 'error'); return; }
      if (newName === u.name) return;
      const dup = unitsList.some(x => Number(x.id) !== Number(unitId) && normalizeSearchArabic(x.name) === normalizeSearchArabic(newName));
      if (dup) { toast(`الوحدة "${newName}" مسجّلة مسبقاً`, 'error'); return; }
      const { error } = await sb.from('units').update({ name: newName }).eq('id', unitId).eq('store_id', me.store_id);
      if (error) { toast(error.message, 'error'); return; }
      toast(`تم تعديل الوحدة إلى "${newName}" ✓`, 'success');
      await refreshStoreData();
    }

    async function deleteStoreUnit(unitId) {
      const usedCnt = itemsList.filter(it => Number(it.unit_id || 0) === Number(unitId)).length;
      if (usedCnt > 0) {
        toast(`لا يمكن حذف هذه الوحدة لارتباطها بـ ${fmt(usedCnt, 0)} مادة مسجّلة.`, 'warning');
        return;
      }
      if (!(await skyConfirm('هل أنت متأكد من حذف هذه الوحدة؟', { title: 'حذف وحدة قياس', okText: 'حذف', tone: 'danger' }))) return;
      const { error } = await sb.from('units').delete().eq('id', unitId).eq('store_id', me.store_id);
      if (error) { toast(error.message, 'error'); return; }
      toast('تم حذف الوحدة ✓', 'success');
      await refreshStoreData();
    }

    // ---------------- v67: ITEM CARD PROGRESSIVE DISCLOSURE & LIVE PREVIEW ----------------
    let itcOptOpen = { meta: false, sub: false, alerts: false };

    function toggleItemCardOptDrawer(key, forceOpen = null) {
      if (!(key in itcOptOpen)) return;
      const next = (forceOpen === null) ? !itcOptOpen[key] : Boolean(forceOpen);
      itcOptOpen[key] = next;
      document.getElementById('itc-drawer-' + key)?.classList.toggle('hidden', !next);
      syncItemCardOptChipsUI();
      if (next) {
        const focusMap = { meta: 'new-it-bar', sub: 'new-it-sub-unit-factor', alerts: 'new-it-min' };
        if (key === 'sub') {
          const chk = document.getElementById('new-it-has-pieces');
          if (chk && !chk.checked) { chk.checked = true; onItemHasPiecesToggle(); }
        }
        const fId = focusMap[key];
        if (fId) setTimeout(() => document.getElementById(fId)?.focus(), 30);
      }
    }

    function selectItemCardCurrPill(curr) {
      const sel = document.getElementById('new-it-curr');
      if (!sel) return;
      sel.value = (curr === 'USD') ? 'USD' : 'SYP';
      onItemPricingCurrencyChange();
    }

    function selectItemCardDecPill(allowDec) {
      const sel = document.getElementById('new-it-decimals');
      if (!sel || sel.disabled) return;
      sel.value = allowDec ? 'true' : 'false';
      syncItemCardTogglePills();
      renderItemCardLivePreview();
    }

    function syncItemCardTogglePills() {
      const curr = document.getElementById('new-it-curr')?.value || 'SYP';
      document.getElementById('btn-itc-curr-syp')?.classList.toggle('active', curr !== 'USD');
      document.getElementById('btn-itc-curr-usd')?.classList.toggle('active', curr === 'USD');

      const decSel = document.getElementById('new-it-decimals');
      const allowDec = decSel ? (decSel.value === 'true') : false;
      const locked = Boolean(decSel?.disabled);
      const bF = document.getElementById('btn-itc-dec-false');
      const bT = document.getElementById('btn-itc-dec-true');
      if (bF) { bF.classList.toggle('active', !allowDec); bF.disabled = locked; }
      if (bT) { bT.classList.toggle('active', allowDec); bT.disabled = locked; }
    }

    function syncItemCardOptChipsUI() {
      const hasBar = Boolean((document.getElementById('new-it-bar')?.value || '').trim());
      const hasSpec = Boolean((document.getElementById('new-it-spec')?.value || '').trim());
      const hasMeta = hasBar || hasSpec;
      const cMeta = document.getElementById('itc-chip-meta');
      if (cMeta) {
        cMeta.classList.toggle('is-open', Boolean(itcOptOpen.meta));
        cMeta.classList.toggle('is-active', hasMeta);
        cMeta.textContent = hasMeta ? '🏷️ باركود / مواصفة ✓' : '+ باركود ومواصفة';
      }

      const hasSub = Boolean(document.getElementById('new-it-has-pieces')?.checked);
      const subF = parseNum(document.getElementById('new-it-sub-unit-factor')?.value);
      const subNm = (document.getElementById('new-it-sub-unit-name')?.value || '').trim() || 'قطعة';
      const cSub = document.getElementById('itc-chip-sub');
      if (cSub) {
        cSub.classList.toggle('is-open', Boolean(itcOptOpen.sub));
        cSub.classList.toggle('is-active', hasSub);
        cSub.textContent = hasSub ? (subF > 1 ? `🧩 تجزئة: ${fmt(subF, 0)} ${subNm}` : '🧩 تجزئة مفعّلة ✓') : '+ البيع بالقطعة (تجزئة)';
      }

      const minV = parseNum(document.getElementById('new-it-min')?.value);
      const tgtR = (document.getElementById('new-it-tgt-ret')?.value || '').trim();
      const tgtW = (document.getElementById('new-it-tgt-wh')?.value || '').trim();
      const hasAlerts = minV > 0 || tgtR !== '' || tgtW !== '';
      const cAl = document.getElementById('itc-chip-alerts');
      if (cAl) {
        cAl.classList.toggle('is-open', Boolean(itcOptOpen.alerts));
        cAl.classList.toggle('is-active', hasAlerts);
        cAl.textContent = hasAlerts ? '🎯 حد أدنى / ربح ✓' : '+ حد أدنى ونسب ربح';
      }

    }

    function renderItemCardLivePreview() {
      const nameEl = document.getElementById('itc-prev-name');
      const badgesEl = document.getElementById('itc-prev-badges');
      const retEl = document.getElementById('itc-prev-ret');
      const whEl = document.getElementById('itc-prev-wh');
      const extEl = document.getElementById('itc-prev-extras');
      const mobTitle = document.getElementById('itc-mob-title');
      const mobSub = document.getElementById('itc-mob-sub');
      if (!nameEl) return;

      const rawName = (document.getElementById('new-it-name')?.value || '').trim();
      const editId = Number(document.getElementById('edit-item-id')?.value || 0);
      const dispName = rawName || (editId ? 'تعديل بطاقة مادة' : 'بطاقة مادة جديدة');
      nameEl.textContent = dispName;

      const catId = Number(document.getElementById('new-it-cat')?.value || 0);
      const unitId = Number(document.getElementById('new-it-unit')?.value || 0);
      const catNm = catId ? getCategoryNameById(catId) : '';
      const unitNm = unitId ? getUnitNameById(unitId) : '';
      const curr = document.getElementById('new-it-curr')?.value || 'SYP';
      const allowDec = document.getElementById('new-it-decimals')?.value === 'true';

      const bList = [];
      if (catNm && catNm !== '—') bList.push(`<span class="badge badge-info">🏷️ ${escapeHtml(catNm)}</span>`);
      if (unitNm && unitNm !== '—') bList.push(`<span class="badge badge-gray">⚖️ ${escapeHtml(unitNm)}</span>`);
      bList.push(`<span class="badge ${curr === 'USD' ? 'badge-warning' : 'badge-success'}">${curr === 'USD' ? 'جملة $' : 'ليرة ثابتة'}</span>`);
      bList.push(`<span class="badge badge-gray">${allowDec ? 'تقبل الكسور' : 'صحيح فقط'}</span>`);
      if (badgesEl) badgesEl.innerHTML = bList.join('');

      const retVal = Math.max(0, Math.round(parseNum(document.getElementById('new-it-ret')?.value)));
      const whVal = Math.max(0, parseNum(document.getElementById('new-it-wh')?.value));
      const rate = getPricingRate();
      const retStr = retVal > 0 ? fmtSyp(retVal, 0) : '—';
      const whStr = whVal > 0
        ? (curr === 'USD' ? `$${fmt(whVal, 2)} (${fmtSyp(roundSypByTier(whVal * rate, 'wholesale'), 0)})` : fmtSyp(Math.round(whVal), 0))
        : '—';
      if (retEl) retEl.textContent = retStr;
      if (whEl) whEl.textContent = whStr;

      const extras = [];
      const hasSub = Boolean(document.getElementById('new-it-has-pieces')?.checked);
      const subF = parseNum(document.getElementById('new-it-sub-unit-factor')?.value);
      const subNm = (document.getElementById('new-it-sub-unit-name')?.value || '').trim() || 'قطعة';
      if (hasSub && subF > 1) {
        const subCustom = Math.round(parseNum(document.getElementById('new-it-sub-unit-ret')?.value));
        const subEff = subCustom > 0 ? subCustom : (retVal > 0 ? roundSypByTier(retVal / subF, 'retail') : 0);
        extras.push(`🧩 التجزئة: ${fmt(subF, 0)} ${subNm}${subEff > 0 ? ` • سعر الـ ${subNm}: ${fmtSyp(subEff, 0)}` : ''}`);
      }
      const minV = parseNum(document.getElementById('new-it-min')?.value);
      if (minV > 0) extras.push(`🔔 حد التنبيه: ${fmt(minV, allowDec ? 2 : 0)}${unitNm && unitNm !== '—' ? ' ' + unitNm : ''}`);
      const barV = (document.getElementById('new-it-bar')?.value || '').trim();
      const specV = (document.getElementById('new-it-spec')?.value || '').trim();
      if (barV || specV) extras.push(`🏷️ ${[barV ? `[${barV}]` : '', specV].filter(Boolean).join(' • ')}`);

      if (extEl) {
        if (extras.length) {
          extEl.innerHTML = extras.map(x => `<div>${escapeHtml(x)}</div>`).join('');
          extEl.classList.remove('hidden');
        } else {
          extEl.innerHTML = '';
          extEl.classList.add('hidden');
        }
      }

      if (mobTitle) mobTitle.textContent = dispName;
      if (mobSub) {
        const pParts = [];
        if (retVal > 0) pParts.push(`مفرق: ${fmtSyp(retVal, 0)}`);
        if (whVal > 0) pParts.push(`جملة: ${curr === 'USD' ? '$' + fmt(whVal, 2) : fmtSyp(Math.round(whVal), 0)}`);
        mobSub.textContent = pParts.length ? pParts.join(' • ') : 'أدخل الاسم والأسعار ثم احفظ';
      }
    }

    function onItemUnitChosen() {
      const uid = Number(document.getElementById('new-it-unit')?.value || 0);
      const decSel = document.getElementById('new-it-decimals');
      if (uid && decSel && !decSel.disabled) {
        const uName = getUnitNameById(uid).trim().toLowerCase();
        if (uName) {
          const fracPattern = /(كغ|كيلو|ليتر|لتر|متر|غرام|وزن|kg|liter|meter)/i;
          decSel.value = fracPattern.test(uName) ? 'true' : 'false';
        }
      }
      syncItemCardTogglePills();
      renderItemCardLivePreview();
    }

    function applyBusinessTypeUIHints() {
      const specInp = document.getElementById('new-it-spec');
      if (specInp) {
        const placeholders = {
          grocery: 'الوزن / النكهة / الحجم (مثال: 500 غرام)',
          mobile: 'الذاكرة / اللون / الكفالة (مثال: 128GB أسود)',
          clothing: 'المقاس / اللون / القماش (مثال: XL كحلي)',
          general: 'قياس / لون / مواصفة'
        };
        specInp.placeholder = placeholders[storeBusinessType] || placeholders.general;
      }

    }

    let itemEditReturnToDir = false;

    function resetItemCardForm() {
      itemEditReturnToDir = false;
      document.getElementById('edit-item-id').value = '';
      document.getElementById('item-card-form-title').textContent = '➕ بطاقة مادة جديدة';
      document.getElementById('btn-save-item').textContent = '💾 حفظ بطاقة المادة';
      document.getElementById('btn-cancel-edit-item')?.classList.add('hidden');
      const lockNote = document.getElementById('item-stock-lock-note');
      if (lockNote) { lockNote.textContent = ''; lockNote.classList.add('hidden'); }
      const costBar = document.getElementById('new-it-cost-ref-bar');
      if (costBar) { costBar.innerHTML = ''; costBar.classList.add('hidden'); }
      ['new-it-name', 'new-it-bar', 'new-it-spec', 'new-it-ret', 'new-it-wh', 'new-it-min', 'new-it-tgt-ret', 'new-it-tgt-wh', 'new-it-sub-unit-name', 'new-it-sub-unit-factor', 'new-it-sub-unit-ret'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = '';
      });
      const catSel = document.getElementById('new-it-cat');
      if (catSel) catSel.value = '';
      const unitSel = document.getElementById('new-it-unit');
      if (unitSel) { unitSel.value = ''; unitSel.disabled = false; }
      const currSel = document.getElementById('new-it-curr');
      if (currSel) currSel.value = (storeCfg.pricing_mode === 'linked_usd') ? 'USD' : 'SYP';
      const decSel = document.getElementById('new-it-decimals');
      if (decSel) { decSel.value = 'false'; decSel.disabled = false; }
      const hpChk = document.getElementById('new-it-has-pieces');
      if (hpChk) hpChk.checked = false;
      document.getElementById('new-it-pieces-fields')?.classList.add('hidden');
      itcOptOpen = { meta: false, sub: false, alerts: false };
      ['meta', 'sub', 'alerts'].forEach(k => document.getElementById('itc-drawer-' + k)?.classList.add('hidden'));
      const mobSaveBtn = document.getElementById('btn-mob-save-item');
      if (mobSaveBtn) mobSaveBtn.textContent = '💾 حفظ المادة';
      applyBusinessTypeUIHints();
      syncItemCardTogglePills();
      syncItemCardOptChipsUI();
      updateItemCardPriceEquiv();
      updateItemCardSubUnitHint();
      renderItemCardLivePreview();
    }

    function onItemPricingCurrencyChange() {
      const curr = document.getElementById('new-it-curr')?.value || 'SYP';
      const rate = getPricingRate();
      const whInp = document.getElementById('new-it-wh');
      if (whInp) {
        const curVal = parseNum(whInp.value);
        if (curVal > 0) {
          if (curr === 'USD' && curVal >= 100) {
            setFormattedNumInput(whInp, roundClean(curVal / rate, 3));
          } else if (curr === 'SYP' && curVal < 100) {
            setFormattedNumInput(whInp, roundSypByTier(curVal * rate, 'wholesale'));
          }
        }
      }
      updateItemCardPriceEquiv();
    }

    function updateItemCardPriceEquiv() {
      const curr = document.getElementById('new-it-curr')?.value || 'SYP';
      const isWhUsd = (curr === 'USD');
      const rate = getPricingRate();
      const retLbl = document.getElementById('new-it-ret-lbl');
      const whLbl = document.getElementById('new-it-wh-lbl');
      if (retLbl) retLbl.textContent = 'سعر المفرق (ل.س ثابت)';
      if (whLbl) whLbl.textContent = isWhUsd ? 'سعر الجملة ($ مرتبط بالصرف)' : 'سعر الجملة (ل.س ثابت)';

      const editId = Number(document.getElementById('edit-item-id')?.value || 0);
      const editIt = editId ? itemsList.find(x => Number(x.id) === editId) : null;
      const safeCost = editIt ? getItemSafetyCost(editIt) : { safeUsd: 0, safeSyp: 0, avgUsd: 0, lastUsd: 0, refSource: 'avg' };

      const costBar = document.getElementById('new-it-cost-ref-bar');
      if (costBar) {
        if (editIt && safeCost.safeUsd > 0) {
          const srcLbl = safeCost.refSource === 'last' ? 'آخر شراء' : 'المتوسط المرجّح';
          costBar.innerHTML = `
            <span>🛡️ التكلفة الحامية (${srcLbl}): <strong class="num">$${fmt(safeCost.safeUsd, 3)}</strong> (<span class="num">${fmtSyp(safeCost.safeSyp, 0)}</span>)</span>
            <span class="text-xs text-muted num">متوسط: $${fmt(safeCost.avgUsd, 3)}${safeCost.lastUsd > 0 ? ` • آخر شراء: $${fmt(safeCost.lastUsd, 3)}` : ''}</span>
          `;
          costBar.classList.remove('hidden');
        } else {
          costBar.classList.add('hidden');
        }
      }

      const retVal = parseNum(document.getElementById('new-it-ret')?.value);
      const whVal = parseNum(document.getElementById('new-it-wh')?.value);
      const retEq = document.getElementById('new-it-ret-eq');
      const whEq = document.getElementById('new-it-wh-eq');

      if (retEq) {
        if (retVal > 0) {
          let txt = `≈ $${fmt(retVal / rate, 3)} — لا يتغيّر بالصرف`;
          if (safeCost.safeSyp > 0) {
            const mPct = ((retVal - safeCost.safeSyp) / safeCost.safeSyp) * 100;
            txt += ` • هامش: ${fmt(mPct, 1)}%`;
          }
          retEq.textContent = txt;
        } else {
          retEq.textContent = '';
        }
      }

      if (whEq) {
        if (whVal > 0) {
          const whSyp = isWhUsd ? roundSypByTier(whVal * rate, 'wholesale') : whVal;
          let txt = isWhUsd
            ? `≈ ${fmtSyp(whSyp, 0)} (يتغيّر ويُقرّب تلقائياً بالصرف)`
            : `≈ $${fmt(whVal / rate, 3)} — لا يتغيّر بالصرف`;
          if (safeCost.safeSyp > 0) {
            const mPct = ((whSyp - safeCost.safeSyp) / safeCost.safeSyp) * 100;
            txt += ` • هامش: ${fmt(mPct, 1)}%`;
          }
          whEq.textContent = txt;
        } else {
          whEq.textContent = '';
        }
      }
      syncItemCardTogglePills();
      syncItemCardOptChipsUI();
      updateItemCardSubUnitHint();
      renderItemCardLivePreview();
    }

    function onItemHasPiecesToggle() {
      const checked = Boolean(document.getElementById('new-it-has-pieces')?.checked);
      const wrap = document.getElementById('new-it-pieces-fields');
      wrap?.classList.toggle('hidden', !checked);
      if (checked) {
        const nameEl = document.getElementById('new-it-sub-unit-name');
        if (nameEl && !nameEl.value.trim()) nameEl.value = 'قطعة';
        const decSel = document.getElementById('new-it-decimals');
        if (decSel && !decSel.disabled) decSel.value = 'true';
      }
      syncItemCardTogglePills();
      syncItemCardOptChipsUI();
      updateItemCardSubUnitHint();
      renderItemCardLivePreview();
    }

    function onItemSubUnitFactorInput() {
      const f = parseNum(document.getElementById('new-it-sub-unit-factor')?.value);
      const nameEl = document.getElementById('new-it-sub-unit-name');
      const decSel = document.getElementById('new-it-decimals');
      if (f > 1) {
        if (nameEl && !nameEl.value.trim()) nameEl.value = 'قطعة';
        if (decSel && !decSel.disabled) decSel.value = 'true';
      }
      syncItemCardTogglePills();
      syncItemCardOptChipsUI();
      updateItemCardSubUnitHint();
      renderItemCardLivePreview();
    }

    function updateItemCardSubUnitHint() {
      const hintEl = document.getElementById('new-it-sub-unit-hint');
      if (!hintEl) return;
      const checked = Boolean(document.getElementById('new-it-has-pieces')?.checked);
      const factor = checked ? parseNum(document.getElementById('new-it-sub-unit-factor')?.value) : 0;
      if (!(factor > 1)) { hintEl.textContent = ''; return; }
      const subName = (document.getElementById('new-it-sub-unit-name')?.value || '').trim() || 'قطعة';
      const retBase = parseNum(document.getElementById('new-it-ret')?.value);
      const customSubRet = parseNum(document.getElementById('new-it-sub-unit-ret')?.value);
      const rate = Math.max(1, Number(storeCfg.exchange_rate || 15000));
      const editId = Number(document.getElementById('edit-item-id')?.value || 0);
      const editIt = editId ? itemsList.find(x => Number(x.id) === editId) : null;
      const safeCost = editIt ? getItemSafetyCost(editIt) : { safeUsd: 0 };

      const autoPieceSyp = retBase > 0 ? roundSypByTier(retBase / factor, 'retail') : 0;
      const effPieceSyp = customSubRet > 0 ? Math.round(customSubRet) : autoPieceSyp;
      const parts = [];
      if (effPieceSyp > 0) {
        parts.push(customSubRet > 0
          ? `سعر الـ ${subName} المعتمد: ${fmtSyp(effPieceSyp, 0)}`
          : `السعر التلقائي للـ ${subName}: ${fmtSyp(effPieceSyp, 0)}`);
      }
      if (safeCost.safeUsd > 0) {
        const pieceCostUsd = safeCost.safeUsd / factor;
        const pieceCostSyp = Math.round(pieceCostUsd * rate);
        parts.push(`كلفة الـ ${subName}: $${fmt(pieceCostUsd, 3)} (${fmtSyp(pieceCostSyp, 0)})`);
      }
      parts.push(`كل 1 ${subName} يخصم ${fmt(1 / factor, 4)} من الوحدة الأساسية`);
      hintEl.textContent = parts.join(' • ');
      syncItemCardOptChipsUI();
      renderItemCardLivePreview();
    }

    function cancelEditItemCard() {
      const goDir = itemEditReturnToDir;
      resetItemCardForm();
      if (goDir) openItemsSub('cards_item_dir');
    }

    function startEditItemCard(itemId) {
      if (me?.role !== 'owner') return;
      const it = itemsList.find(x => Number(x.id) === Number(itemId));
      if (!it) return;
      openItemsSub('cards_item_form', itemId);
    }

    function populateEditItemCardForm(it) {
      if (!it) return;
      itemEditReturnToDir = true;
      document.getElementById('edit-item-id').value = String(it.id);
      document.getElementById('item-card-form-title').textContent = `✏️ تعديل بطاقة: ${it.name}`;
      document.getElementById('btn-save-item').textContent = '💾 حفظ التعديلات';
      document.getElementById('btn-cancel-edit-item')?.classList.remove('hidden');
      document.getElementById('new-it-name').value = it.name || '';
      document.getElementById('new-it-cat').value = it.category_id ? String(it.category_id) : '';
      const unitSel = document.getElementById('new-it-unit');
      const decSel = document.getElementById('new-it-decimals');
      if (unitSel) unitSel.value = it.unit_id ? String(it.unit_id) : '';
      document.getElementById('new-it-bar').value = it.barcode || '';
      document.getElementById('new-it-spec').value = it.specs || '';
      document.getElementById('new-it-curr').value = it.pricing_currency || 'SYP';
      if (decSel) decSel.value = itemAllowsDecimals(it) ? 'true' : 'false';

      const ep = getItemEffectivePrices(it);
      setFormattedNumInput('new-it-ret', ep.retailSyp > 0 ? Math.round(ep.retailSyp) : '');
      setFormattedNumInput('new-it-wh', ep.isWholesaleUsd ? ep.wholesaleUsd : (ep.wholesaleSyp > 0 ? Math.round(ep.wholesaleSyp) : ''));
      setFormattedNumInput('new-it-min', it.min_stock);
      setFormattedNumInput('new-it-tgt-ret', it.target_retail_margin_pct != null ? it.target_retail_margin_pct : '');
      setFormattedNumInput('new-it-tgt-wh', it.target_wholesale_margin_pct != null ? it.target_wholesale_margin_pct : '');
      const hasPcs = Number(it.pieces_per_unit || 0) > 1;
      const hpChk = document.getElementById('new-it-has-pieces');
      if (hpChk) hpChk.checked = hasPcs;
      document.getElementById('new-it-pieces-fields')?.classList.toggle('hidden', !hasPcs);
      const subNameEl = document.getElementById('new-it-sub-unit-name');
      if (subNameEl) subNameEl.value = hasPcs ? (it.sub_unit_name || 'قطعة') : '';
      setFormattedNumInput('new-it-sub-unit-factor', hasPcs ? Number(it.pieces_per_unit) : '');
      setFormattedNumInput('new-it-sub-unit-ret', (hasPcs && Number(it.sub_unit_retail_syp || 0) > 0) ? Math.round(Number(it.sub_unit_retail_syp)) : '');
      updateItemCardPriceEquiv();

      const hasStock = Math.abs(Number(it.stock_qty || 0)) > 0.0001;
      if (unitSel) unitSel.disabled = hasStock;
      if (decSel) decSel.disabled = hasStock;
      const lockNote = document.getElementById('item-stock-lock-note');
      if (lockNote) {
        if (hasStock) {
          const uName = getUnitNameById(it.unit_id);
          const qtyTxt = fmt(it.stock_qty, itemAllowsDecimals(it) ? 2 : 0) + (uName ? ' ' + uName : '');
          lockNote.textContent = `🔒 وحدة القياس والكسور مقفلتان لوجود رصيد حالي (${qtyTxt})`;
          lockNote.classList.remove('hidden');
        } else {
          lockNote.textContent = '';
          lockNote.classList.add('hidden');
        }
      }
      itcOptOpen = {
        meta: Boolean((it.barcode || '').trim() || (it.specs || '').trim()),
        sub: hasPcs,
        alerts: Boolean(Number(it.min_stock || 0) > 0 || it.target_retail_margin_pct != null || it.target_wholesale_margin_pct != null)
      };
      ['meta', 'sub', 'alerts'].forEach(k => {
        document.getElementById('itc-drawer-' + k)?.classList.toggle('hidden', !itcOptOpen[k]);
      });
      const mobSaveBtn = document.getElementById('btn-mob-save-item');
      if (mobSaveBtn) mobSaveBtn.textContent = '💾 حفظ التعديلات';
      syncItemCardTogglePills();
      syncItemCardOptChipsUI();
      renderItemCardLivePreview();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    async function saveStoreItemCard() {
      const btn = document.getElementById('btn-save-item');
      if (btn && btn.disabled) return;
      const name = document.getElementById('new-it-name').value.trim();
      if (!name) { toast('أدخل اسم المادة', 'error'); return; }
      const editId = Number(document.getElementById('edit-item-id')?.value || 0);

      // فحص فوري لتكرار اسم المادة قبل الإرسال (مع التنبيه إذا كانت موقوفة)
      const normName = normalizeSearchArabic(name);
      const dupItem = itemsList.find(x => Number(x.id) !== editId && normalizeSearchArabic(x.name) === normName);
      if (dupItem) {
        if (dupItem.is_active === false) {
          toast(`المادة "${dupItem.name}" مسجّلة مسبقاً ولكنها موقوفة — افتح «دليل المواد ← تعديل» لإعادة تفعيلها.`, 'warning');
        } else {
          toast(`توجد مادة أخرى بنفس الاسم "${dupItem.name}" مسجّلة مسبقاً — يرجى اختيار اسم مختلف أو تعديل البطاقة الحالية.`, 'error');
        }
        return;
      }

      const existingItem = editId ? itemsList.find(x => Number(x.id) === editId) : null;
      const isStockLocked = Boolean(existingItem && Math.abs(Number(existingItem.stock_qty || 0)) > 0.0001);

      const catId = Number(document.getElementById('new-it-cat')?.value || 0) || null;
      const unitId = isStockLocked ? (existingItem.unit_id || null) : (Number(document.getElementById('new-it-unit')?.value || 0) || null);
      const curr = document.getElementById('new-it-curr').value === 'USD' ? 'USD' : 'SYP';
      const allowDec = isStockLocked ? itemAllowsDecimals(existingItem) : (document.getElementById('new-it-decimals').value === 'true');
      const retSyp = Math.max(0, Math.round(parseNum(document.getElementById('new-it-ret').value)));
      const wh = Math.max(0, parseNum(document.getElementById('new-it-wh').value));
      const minS = Math.max(0, parseNum(document.getElementById('new-it-min').value));

      const rawTgtRet = (document.getElementById('new-it-tgt-ret')?.value || '').trim();
      const rawTgtWh = (document.getElementById('new-it-tgt-wh')?.value || '').trim();
      const tgtRet = rawTgtRet !== '' ? Math.max(0, Math.min(1000, parseNum(rawTgtRet))) : null;
      const tgtWh = rawTgtWh !== '' ? Math.max(0, Math.min(1000, parseNum(rawTgtWh))) : null;


      const hasPiecesChecked = Boolean(document.getElementById('new-it-has-pieces')?.checked);
      const rawSubFactor = hasPiecesChecked ? (document.getElementById('new-it-sub-unit-factor')?.value || '').trim() : '';
      const piecesPerUnit = (hasPiecesChecked && rawSubFactor !== '') ? parseNum(rawSubFactor) : null;
      const subUnitName = hasPiecesChecked ? ((document.getElementById('new-it-sub-unit-name')?.value || '').trim() || 'قطعة') : null;
      const subUnitRetSyp = hasPiecesChecked ? Math.max(0, Math.round(parseNum(document.getElementById('new-it-sub-unit-ret')?.value))) : 0;
      if (hasPiecesChecked && (!piecesPerUnit || piecesPerUnit <= 1)) {
        toggleItemCardOptDrawer('sub', true);
        toast('أدخل عدد القطع في الوحدة الأساسية (أكبر من 1)، أو ألغِ تفعيل خيار التجزئة بالقطعة.', 'error');
        return;
      }
      if (hasPiecesChecked && !allowDec) {
        toast('تفعيل البيع بالقطعة من الوحدة الأساسية يتطلب قبول الكسور في الكمية.', 'error');
        return;
      }

      // Split Pricing: المفرق دائماً ليرة سورية ثابتة، والجملة حسب النمط المختار ($ أو ل.س)
      const payload = {
        name,
        category_id: catId,
        unit_id: unitId,
        barcode: document.getElementById('new-it-bar').value.trim(),
        specs: document.getElementById('new-it-spec').value.trim(),
        pricing_currency: curr,
        allow_decimals: allowDec,
        sale_price_syp: retSyp,
        sale_price_usd: 0,
        wholesale_price_usd: curr === 'USD' ? wh : 0,
        wholesale_price_syp: curr === 'SYP' ? Math.round(wh) : 0,
        target_retail_margin_pct: tgtRet,
        target_wholesale_margin_pct: tgtWh,
        min_stock: minS
      };
      if (hasPiecesChecked && piecesPerUnit > 1) {
        payload.pieces_per_unit = piecesPerUnit;
        payload.sub_unit_name = subUnitName;
        payload.sub_unit_retail_syp = subUnitRetSyp;
      } else if (existingItem && Number(existingItem.pieces_per_unit || 0) > 1) {
        payload.pieces_per_unit = null;
        payload.sub_unit_name = null;
        payload.sub_unit_retail_syp = 0;
      }

      const mobBtn = document.getElementById('btn-mob-save-item');
      const origBtnTxt = btn ? btn.textContent : '';
      const origMobTxt = mobBtn ? mobBtn.textContent : '';
      if (btn) { btn.disabled = true; btn.textContent = '⏳ جاري الحفظ...'; }
      if (mobBtn) { mobBtn.disabled = true; mobBtn.textContent = '⏳ جاري الحفظ...'; }
      let res = { error: null };
      try {
        if (editId) {
          res = await sb.from('items').update(payload).eq('id', editId).eq('store_id', me.store_id);
        } else {
          res = await sb.from('items').insert({ store_id: me.store_id, ...payload });
        }
      } catch (err) {
        res = { error: { message: err?.message || 'تعذّر الاتصال بالسيرفر' } };
      } finally {
        if (btn) { btn.disabled = false; btn.textContent = origBtnTxt || (editId ? '💾 حفظ التعديلات' : '💾 حفظ بطاقة المادة'); }
        if (mobBtn) { mobBtn.disabled = false; mobBtn.textContent = origMobTxt || (editId ? '💾 حفظ التعديلات' : '💾 حفظ المادة'); }
      }
      if (res.error) { toast(res.error.message, 'error'); return; }
      toast(editId ? 'تم تحديث بطاقة المادة ✓' : 'تم حفظ بطاقة المادة ✓', 'success');
      if (typeof broadcastStoreSync === 'function') broadcastStoreSync(['items', 'priceLists']);
      const goDirAfter = Boolean(editId && itemEditReturnToDir);
      resetItemCardForm();
      await refreshStoreData();
      if (goDirAfter) openItemsSub('cards_item_dir');
    }

    function compareArabicNames(a, b) {
      const na = normalizeSearchArabic(a);
      const nb = normalizeSearchArabic(b);
      return na.localeCompare(nb, 'ar', { numeric: true, sensitivity: 'base' });
    }

    function getFilteredSortedStockItems() {
      const q = normalizeSearchArabic(document.getElementById('stock-search')?.value || '');
      const tokens = q ? q.split(' ').filter(Boolean) : [];
      const catFlt = document.getElementById('stock-cat-filter')?.value || '';
      const sortMode = document.getElementById('stock-sort')?.value || 'cat_alpha';

      const list = itemsList.filter(it => {
        if (catFlt && String(it.category_id || '') !== catFlt) return false;
        if (tokens.length) {
          const hay = normalizeSearchArabic([
            it.name,
            it.barcode,
            it.specs,
            getCategoryNameById(it.category_id),
            getUnitNameById(it.unit_id)
          ].join(' '));
          if (!tokens.every(tk => hay.includes(tk))) return false;
        }
        return true;
      });

      if (sortMode === 'alpha') {
        list.sort((a, b) => compareArabicNames(a.name, b.name));
      } else if (sortMode === 'cat_alpha') {
        list.sort((a, b) => {
          const hasCatA = Boolean(a.category_id && getCategoryNameById(a.category_id) !== '—');
          const hasCatB = Boolean(b.category_id && getCategoryNameById(b.category_id) !== '—');
          if (hasCatA !== hasCatB) return hasCatA ? -1 : 1;
          if (hasCatA && hasCatB) {
            const catCmp = compareArabicNames(getCategoryNameById(a.category_id), getCategoryNameById(b.category_id));
            if (catCmp !== 0) return catCmp;
          }
          return compareArabicNames(a.name, b.name);
        });
      }

      return { list, catFlt, sortMode };
    }

    function getItemCategoryLabel(itemIdOrObj, fallbackName = '') {
      const fb = String(fallbackName || '').trim();
      if (fb && fb !== '—' && fb !== 'بدون صنف') return fb;
      const it = (itemIdOrObj && typeof itemIdOrObj === 'object')
        ? itemIdOrObj
        : itemsList.find(x => Number(x.id) === Number(itemIdOrObj));
      if (!it || !it.category_id) return '—';
      const nm = getCategoryNameById(it.category_id);
      return (nm && nm !== '—') ? nm : '—';
    }

    // ---------------- v69: SQUARE POS + ODOO COMPACT 2-LINE ITEM LISTS ENGINE ----------------
    function toggleItmRowExpand(cardEl) {
      if (!cardEl) return;
      cardEl.classList.toggle('is-open');
    }

    function renderItemCategoryChips(containerId, selectId, onPickFnName, countSourceList = null) {
      const wrap = document.getElementById(containerId);
      if (!wrap) return;
      const sel = document.getElementById(selectId);
      const activeCat = sel ? String(sel.value || '') : '';
      const src = Array.isArray(countSourceList) ? countSourceList : itemsList;

      if (!categoriesList.length) {
        wrap.classList.add('hidden');
        wrap.innerHTML = '';
        return;
      }
      wrap.classList.remove('hidden');

      const counts = new Map();
      src.forEach(it => {
        const cid = String(it.category_id || '');
        if (cid) counts.set(cid, (counts.get(cid) || 0) + 1);
      });

      const allLbl = `الكل (${fmt(src.length, 0)})`;
      const chips = [
        `<button type="button" class="mov-chip ${!activeCat ? 'active' : ''}" onclick="${onPickFnName}('')">${escapeHtml(allLbl)}</button>`
      ];
      categoriesList.forEach(c => {
        const cid = String(c.id);
        const cnt = counts.get(cid) || 0;
        const lbl = cnt > 0 ? `${c.name} (${fmt(cnt, 0)})` : c.name;
        chips.push(`<button type="button" class="mov-chip ${activeCat === cid ? 'active' : ''}" onclick="${onPickFnName}('${cid}')">${escapeHtml(lbl)}</button>`);
      });
      wrap.innerHTML = chips.join('');
    }

    function selectStockCatChip(catId) {
      const sel = document.getElementById('stock-cat-filter');
      if (sel) sel.value = catId || '';
      renderStoreItemsStock();
    }

    function selectCardsDirCatChip(catId) {
      const sel = document.getElementById('cards-dir-cat-filter');
      if (sel) sel.value = catId || '';
      renderItemCardsTable();
    }

    function selectLowCatChip(catId) {
      const sel = document.getElementById('low-cat-filter');
      if (sel) sel.value = catId || '';
      loadLowStockItems();
    }

    function renderStoreItemsStock() {
      const tb = document.getElementById('store-items-tbody');
      const feed = document.getElementById('stock-feed');
      if (!tb) return;

      renderItemCategoryChips('stock-cat-chips', 'stock-cat-filter', 'selectStockCatChip', itemsList);

      const { list } = getFilteredSortedStockItems();
      const isOwner = me?.role === 'owner';
      const smartCurr = getSmartReportCurrency();
      const rate = Math.max(1, Number(storeCfg.exchange_rate || 15000));

      let availCnt = 0, outCnt = 0, totalValUsd = 0;
      list.forEach(it => {
        const q = Number(it.stock_qty || 0);
        if (q > 0.0001) availCnt++;
        else outCnt++;
        totalValUsd += q * Number(it.avg_cost_usd || 0);
      });
      const kCnt = document.getElementById('stock-kpi-cnt');
      const kAv = document.getElementById('stock-kpi-avail');
      const kVal = document.getElementById('stock-kpi-val');
      if (kCnt) kCnt.textContent = `${fmt(list.length, 0)} مادة`;
      if (kAv) kAv.textContent = `${fmt(availCnt, 0)} / ${fmt(outCnt, 0)}`;
      if (kVal) kVal.innerHTML = fmtReportMoneyHtml(totalValUsd, smartCurr, rate);

      if (!list.length) {
        tb.innerHTML = '<tr><td colspan="10" class="text-muted" style="text-align:center;">لا توجد مواد مطابقة</td></tr>';
        if (feed) feed.innerHTML = '<div class="card text-muted text-sm" style="text-align:center;padding:16px;">لا توجد مواد مطابقة للتصفية الحالية</div>';
        return;
      }

      tb.innerHTML = list.map(it => {
        const allowDec = itemAllowsDecimals(it);
        const catName = getItemCategoryLabel(it);
        const uName = getUnitNameById(it.unit_id) || '—';
        const ep = getItemEffectivePrices(it);
        const sm = getItemSubUnitMeta(it);
        const subPcsHtml = sm.enabled
          ? ` <span class="sub-unit-pill">≈ ${fmt(Math.floor(Math.max(0, Number(it.stock_qty || 0)) * sm.factor), 0)} ${escapeHtml(sm.name)}</span>`
          : '';
        return `
          <tr>
            <td><span class="item-name-pill">${escapeHtml(it.name)}</span></td>
            <td>${escapeHtml(catName)}</td>
            <td>${escapeHtml(uName)}</td>
            <td class="text-xs text-muted">${escapeHtml([it.barcode, it.specs].filter(Boolean).join(' • ') || '-')}</td>
            <td><span class="badge ${it.pricing_currency === 'USD' ? 'badge-warning' : 'badge-success'}">${it.pricing_currency === 'USD' ? 'جملة $ متغيّر' : 'ليرة ثابتة'}</span></td>
            <td><span class="badge ${allowDec ? 'badge-info' : 'badge-warning'}">${allowDec ? 'تقبل الكسور' : 'صحيح فقط'}</span></td>
            <td class="num">${ep.retailSyp > 0 ? fmtSyp(ep.retailSyp, 0) : '—'}</td>
            <td class="num">${ep.wholesaleSyp > 0 ? (ep.isWholesaleUsd ? `${fmtSyp(ep.wholesaleSyp, 0)} <span class="text-xs text-muted">($${fmt(ep.wholesaleUsd, 2)})</span>` : fmtSyp(ep.wholesaleSyp, 0)) : '—'}</td>
            <td class="num font-bold">${fmt(it.stock_qty, allowDec ? 2 : 0)}${uName !== '—' ? ' ' + escapeHtml(uName) : ''}${subPcsHtml}</td>
            <td><button type="button" class="btn-outline btn-sm" onclick="openItemsSub('ledger', ${it.id})">📋 حركة</button></td>
          </tr>
        `;
      }).join('');

      if (feed) {
        feed.innerHTML = list.map(it => {
          const allowDec = itemAllowsDecimals(it);
          const catName = getItemCategoryLabel(it);
          const uName = getUnitNameById(it.unit_id) || '';
          const ep = getItemEffectivePrices(it);
          const sm = getItemSubUnitMeta(it);
          const qty = Number(it.stock_qty || 0);
          const minS = Number(it.min_stock || 0);
          const isOut = qty <= 0.0001;
          const isLow = !isOut && minS > 0.0001 && qty <= minS + 0.0001;
          const toneCls = isOut ? 'tone-out' : (isLow ? 'tone-low' : 'tone-ok');
          const pillCls = isOut ? 'is-out' : (isLow ? 'is-low' : 'is-ok');
          const qtyTxt = `${fmt(qty, allowDec ? 2 : 0)}${uName ? ' ' + uName : ''}`;
          const subParts = [catName !== '—' ? catName : '', uName].filter(Boolean).join(' • ');

          const retPill = ep.retailSyp > 0
            ? `<span class="itm-price-pill"><span class="pl-k">مفرق</span><span class="num">${escapeHtml(fmtSyp(ep.retailSyp, 0))}</span></span>`
            : '';
          const whPill = ep.wholesaleSyp > 0
            ? `<span class="itm-price-pill is-wh"><span class="pl-k">جملة</span><span class="num">${escapeHtml(fmtSyp(ep.wholesaleSyp, 0))}${ep.isWholesaleUsd ? ` ($${fmt(ep.wholesaleUsd, 2)})` : ''}</span></span>`
            : '';

          const detTags = [];
          const barSpec = [it.barcode ? `[${it.barcode}]` : '', it.specs || ''].filter(Boolean).join(' • ');
          if (barSpec) detTags.push(`<span class="itm-det-tag">🏷️ ${escapeHtml(barSpec)}</span>`);
          detTags.push(`<span class="itm-det-tag">${it.pricing_currency === 'USD' ? '💲 جملة $ متغيّر' : '💵 ليرة ثابتة'}</span>`);
          detTags.push(`<span class="itm-det-tag">${allowDec ? '⚖️ تقبل الكسور' : '🔢 صحيح فقط'}</span>`);
          if (sm.enabled) {
            const pcs = Math.floor(Math.max(0, qty) * sm.factor);
            detTags.push(`<span class="itm-det-tag">🧩 ${fmt(sm.factor, 0)} ${escapeHtml(sm.name)} • المتوفر ≈ ${fmt(pcs, 0)} ${escapeHtml(sm.name)}</span>`);
          }
          if (minS > 0.0001) {
            detTags.push(`<span class="itm-det-tag">🔔 الحد الأدنى: ${fmt(minS, allowDec ? 2 : 0)}</span>`);
          }
          if (isOwner) {
            const valUsd = qty * Number(it.avg_cost_usd || 0);
            if (valUsd > 0.001) {
              detTags.push(`<span class="itm-det-tag is-cost num">💰 التكلفة: ${escapeHtml(fmtReportMoney(valUsd, smartCurr, rate))}</span>`);
            }
          }

          return `
            <div class="itm-row-card ${toneCls}" onclick="toggleItmRowExpand(this)">
              <div class="itm-row-l1">
                <div class="itm-row-title-wrap">
                  <div class="itm-row-name">${escapeHtml(it.name)}</div>
                  ${subParts ? `<div class="itm-row-sub">${escapeHtml(subParts)}</div>` : ''}
                </div>
                <span class="itm-stock-pill ${pillCls} num">${escapeHtml(qtyTxt)}</span>
              </div>
              <div class="itm-row-l2">
                <div class="itm-pills-grp">
                  ${retPill}${whPill}
                </div>
                <button type="button" class="itm-act-mini" onclick="event.stopPropagation(); openItemsSub('ledger', ${it.id})">📋 حركة</button>
              </div>
              <div class="itm-row-details">${detTags.join('')}</div>
            </div>
          `;
        }).join('');
      }
    }

    function exportStoreStockPdf() {
      const { list, catFlt, sortMode } = getFilteredSortedStockItems();
      if (!list.length) {
        toast('لا توجد مواد في القائمة الحالية لتصديرها', 'error');
        return;
      }

      const isOwner = me?.role === 'owner';
      const smartCurr = getSmartReportCurrency();
      const rate = Math.max(1, Number(storeCfg.exchange_rate || 15000));
      const currTag = smartCurr === 'SYP' ? 'ل.س' : '$';

      let availCnt = 0;
      let outCnt = 0;
      let totalValUsd = 0;

      list.forEach(it => {
        const qty = Number(it.stock_qty || 0);
        const valUsd = qty * Number(it.avg_cost_usd || 0);
        if (qty > 0.0001) availCnt++;
        else outCnt++;
        totalValUsd += valUsd;
      });

      const sortLabels = {
        cat_alpha: 'حسب الصنف (أبجدياً ضمنه)',
        alpha: 'ترتيب أبجدي (أ - ي)',
        default: 'الترتيب الافتراضي'
      };
      const catTitle = catFlt ? `الصنف: ${getCategoryNameById(catFlt)}` : 'كامل الأصناف';
      const kpis = [
        { label: 'عدد المواد', value: `${fmt(list.length, 0)} مادة` },
        { label: 'متوفر / نافد', value: `متوفر: ${fmt(availCnt, 0)} • نافد: ${fmt(outCnt, 0)}` }
      ];
      if (isOwner) {
        kpis.push({ label: 'قيمة المخزن بالتكلفة', value: fmtReportMoney(totalValUsd, smartCurr, rate), isFinal: true });
      }

      const headers = isOwner
        ? ['#', 'المادة', 'الصنف', 'الوحدة', 'مفرق', 'جملة', 'الرصيد', `القيمة (${currTag})`]
        : ['#', 'المادة', 'الصنف', 'الوحدة', 'مفرق', 'جملة', 'الرصيد'];

      const rows = list.map((it, idx) => {
        const allowDec = itemAllowsDecimals(it);
        const catName = getItemCategoryLabel(it);
        const uName = getUnitNameById(it.unit_id) || '—';
        const ep = getItemEffectivePrices(it);
        const retStr = ep.retailSyp > 0 ? fmtSyp(ep.retailSyp, 0) : '—';
        const whStr = ep.wholesaleSyp > 0
          ? (ep.isWholesaleUsd ? `${fmtSyp(ep.wholesaleSyp, 0)} ($${fmt(ep.wholesaleUsd, 2)})` : fmtSyp(ep.wholesaleSyp, 0))
          : '—';
        const qtyStr = fmt(it.stock_qty, allowDec ? 2 : 0) + (uName !== '—' ? ' ' + uName : '');
        const lineValUsd = Number(it.stock_qty || 0) * Number(it.avg_cost_usd || 0);
        return `
          <tr>
            <td class="num" style="width:32px;">${idx + 1}</td>
            <td class="col-desc"><strong>${escapeHtml(it.name)}</strong>${it.barcode ? ` <span style="color:#64748b;font-size:11px;">[${escapeHtml(it.barcode)}]</span>` : ''}</td>
            <td>${escapeHtml(catName)}</td>
            <td>${escapeHtml(uName)}</td>
            <td class="num">${escapeHtml(retStr)}</td>
            <td class="num">${escapeHtml(whStr)}</td>
            <td class="num"><strong>${escapeHtml(qtyStr)}</strong></td>
            ${isOwner ? `<td class="num">${escapeHtml(fmtReportMoney(lineValUsd, smartCurr, rate))}</td>` : ''}
          </tr>
        `;
      });
      if (isOwner) {
        rows.push(`
          <tr class="row-totals">
            <td colspan="7" class="col-desc">إجمالي قيمة المخزن بالتكلفة (${fmt(list.length, 0)} مادة)</td>
            <td class="num">${escapeHtml(fmtReportMoney(totalValUsd, smartCurr, rate))}</td>
          </tr>
        `);
      }

      renderEditorialStatementPdf({
        title: 'كشف موجودات المخزن والأسعار',
        metaLines: [`التاريخ: ${serverTodayStr || todayIso()}`, `سعر الصرف: ${fmtSyp(rate, 0)}`],
        subjectLabel: 'النطاق',
        subjectValue: catTitle,
        stripRight: `الترتيب: ${sortLabels[sortMode] || sortLabels.cat_alpha}`,
        kpis,
        headers,
        descColIdx: 1,
        rowsHtml: rows.join('')
      });
    }

    function getFilteredSortedCatalogItems() {
      const q = normalizeSearchArabic(document.getElementById('cards-dir-search')?.value || '');
      const tokens = q ? q.split(' ').filter(Boolean) : [];
      const catFlt = document.getElementById('cards-dir-cat-filter')?.value || '';
      const sortMode = document.getElementById('cards-dir-sort')?.value || 'cat_alpha';

      const list = itemsList.filter(it => {
        if (catFlt && String(it.category_id || '') !== catFlt) return false;
        if (tokens.length) {
          const hay = normalizeSearchArabic([
            it.name,
            it.barcode,
            it.specs,
            getCategoryNameById(it.category_id),
            getUnitNameById(it.unit_id)
          ].join(' '));
          if (!tokens.every(tk => hay.includes(tk))) return false;
        }
        return true;
      });

      if (sortMode === 'alpha') {
        list.sort((a, b) => compareArabicNames(a.name, b.name));
      } else if (sortMode === 'cat_alpha') {
        list.sort((a, b) => {
          const hasCatA = Boolean(a.category_id && getCategoryNameById(a.category_id) !== '—');
          const hasCatB = Boolean(b.category_id && getCategoryNameById(b.category_id) !== '—');
          if (hasCatA !== hasCatB) return hasCatA ? -1 : 1;
          if (hasCatA && hasCatB) {
            const catCmp = compareArabicNames(getCategoryNameById(a.category_id), getCategoryNameById(b.category_id));
            if (catCmp !== 0) return catCmp;
          }
          return compareArabicNames(a.name, b.name);
        });
      }

      return { list, catFlt, sortMode };
    }

    function renderItemCardsTable() {
      const tb = document.getElementById('item-cards-tbody');
      const feed = document.getElementById('item-cards-feed');
      if (!tb) return;

      renderItemCategoryChips('cards-dir-cat-chips', 'cards-dir-cat-filter', 'selectCardsDirCatChip', itemsList);

      const isOwner = me?.role === 'owner';
      const colSpan = isOwner ? 9 : 8;
      const { list } = getFilteredSortedCatalogItems();
      const cntBadge = document.getElementById('cards-dir-cnt-badge');
      if (cntBadge) cntBadge.textContent = `${fmt(list.length, 0)} مادة`;

      if (!list.length) {
        tb.innerHTML = `<tr><td colspan="${colSpan}" class="text-muted" style="text-align:center;">لا توجد مواد مطابقة</td></tr>`;
        if (feed) feed.innerHTML = '<div class="card text-muted text-sm" style="text-align:center;padding:16px;">لا توجد مواد مطابقة للتصفية الحالية</div>';
        return;
      }

      tb.innerHTML = list.map(it => {
        const allowDec = itemAllowsDecimals(it);
        const catName = getItemCategoryLabel(it);
        const uName = getUnitNameById(it.unit_id) || '—';
        const ep = getItemEffectivePrices(it);
        const sm = getItemSubUnitMeta(it);
        const subPr = sm.enabled ? getItemSubUnitPriceForInvoice(it, 'retail', 'SYP') : 0;
        const unitCell = escapeHtml(uName) + (sm.enabled ? ` <span class="sub-unit-pill">🧩 ${fmt(sm.factor, 0)} ${escapeHtml(sm.name)}</span>` : '');
        const retCell = (ep.retailSyp > 0 ? fmtSyp(ep.retailSyp, 0) : '—') + (sm.enabled && subPr > 0 ? ` <span class="sub-unit-pill">${fmtSyp(subPr, 0)}/${escapeHtml(sm.name)}</span>` : '');
        const whCell = ep.wholesaleSyp > 0 ? (ep.isWholesaleUsd ? `${fmtSyp(ep.wholesaleSyp, 0)} <span class="text-xs text-muted">($${fmt(ep.wholesaleUsd, 2)})</span>` : fmtSyp(ep.wholesaleSyp, 0)) : '—';
        return `
          <tr>
            <td><span class="item-name-pill">${escapeHtml(it.name)}</span></td>
            <td>${escapeHtml(catName)}</td>
            <td>${unitCell}</td>
            <td class="text-xs text-muted">${escapeHtml([it.barcode, it.specs].filter(Boolean).join(' • ') || '-')}</td>
            <td><span class="badge ${it.pricing_currency === 'USD' ? 'badge-warning' : 'badge-success'}">${it.pricing_currency === 'USD' ? 'جملة $ متغيّر' : 'ليرة ثابتة'}</span></td>
            <td><span class="badge ${allowDec ? 'badge-info' : 'badge-warning'}">${allowDec ? 'تقبل الكسور' : 'صحيح فقط'}</span></td>
            <td class="num">${retCell}</td>
            <td class="num">${whCell}</td>
            ${isOwner ? `<td><button type="button" class="btn-outline btn-sm" onclick="startEditItemCard(${it.id})">${UI_OUTLINE_ICONS.edit}<span>تعديل</span></button></td>` : ''}
          </tr>
        `;
      }).join('');

      if (feed) {
        feed.innerHTML = list.map(it => {
          const allowDec = itemAllowsDecimals(it);
          const catName = getItemCategoryLabel(it);
          const uName = getUnitNameById(it.unit_id) || '';
          const ep = getItemEffectivePrices(it);
          const sm = getItemSubUnitMeta(it);
          const subPr = sm.enabled ? getItemSubUnitPriceForInvoice(it, 'retail', 'SYP') : 0;
          const subParts = [catName !== '—' ? catName : '', uName].filter(Boolean).join(' • ');

          const topPill = it.pricing_currency === 'USD'
            ? '<span class="itm-stock-pill is-low">💲 جملة $</span>'
            : (sm.enabled
                ? `<span class="itm-stock-pill is-sky">🧩 ${fmt(sm.factor, 0)} ${escapeHtml(sm.name)}</span>`
                : '<span class="itm-stock-pill is-sky">💵 ليرة ثابتة</span>');

          const retPill = ep.retailSyp > 0
            ? `<span class="itm-price-pill"><span class="pl-k">مفرق</span><span class="num">${escapeHtml(fmtSyp(ep.retailSyp, 0))}</span></span>`
            : '';
          const whPill = ep.wholesaleSyp > 0
            ? `<span class="itm-price-pill is-wh"><span class="pl-k">جملة</span><span class="num">${escapeHtml(fmtSyp(ep.wholesaleSyp, 0))}${ep.isWholesaleUsd ? ` ($${fmt(ep.wholesaleUsd, 2)})` : ''}</span></span>`
            : '';

          const detTags = [];
          const barSpec = [it.barcode ? `[${it.barcode}]` : '', it.specs || ''].filter(Boolean).join(' • ');
          if (barSpec) detTags.push(`<span class="itm-det-tag">🏷️ ${escapeHtml(barSpec)}</span>`);
          detTags.push(`<span class="itm-det-tag">${allowDec ? '⚖️ تقبل الكسور' : '🔢 صحيح فقط'}</span>`);
          if (sm.enabled) {
            detTags.push(`<span class="itm-det-tag">🧩 ${fmt(sm.factor, 0)} ${escapeHtml(sm.name)}${subPr > 0 ? ` • ${fmtSyp(subPr, 0)}/${escapeHtml(sm.name)}` : ''}</span>`);
          }
          const qty = Number(it.stock_qty || 0);
          detTags.push(`<span class="itm-det-tag num">📦 الرصيد الحالي: ${fmt(qty, allowDec ? 2 : 0)}${uName ? ' ' + escapeHtml(uName) : ''}</span>`);
          if (Number(it.min_stock || 0) > 0.0001) {
            detTags.push(`<span class="itm-det-tag num">🔔 الحد الأدنى: ${fmt(it.min_stock, allowDec ? 2 : 0)}</span>`);
          }

          return `
            <div class="itm-row-card" onclick="toggleItmRowExpand(this)">
              <div class="itm-row-l1">
                <div class="itm-row-title-wrap">
                  <div class="itm-row-name">${escapeHtml(it.name)}</div>
                  ${subParts ? `<div class="itm-row-sub">${escapeHtml(subParts)}</div>` : ''}
                </div>
                ${topPill}
              </div>
              <div class="itm-row-l2">
                <div class="itm-pills-grp">
                  ${retPill}${whPill}
                </div>
                ${isOwner ? `<button type="button" class="itm-act-mini" onclick="event.stopPropagation(); startEditItemCard(${it.id})">${UI_OUTLINE_ICONS.edit}<span>تعديل</span></button>` : ''}
              </div>
              <div class="itm-row-details">${detTags.join('')}</div>
            </div>
          `;
        }).join('');
      }
    }

    function exportItemCardsPdf() {
      const { list, catFlt, sortMode } = getFilteredSortedCatalogItems();
      if (!list.length) {
        toast('لا توجد مواد في الدليل لتصديرها', 'error');
        return;
      }
      const sortLabels = {
        cat_alpha: 'حسب الصنف (أبجدياً ضمنه)',
        alpha: 'ترتيب أبجدي (أ - ي)',
        default: 'الترتيب الافتراضي'
      };
      const catTitle = catFlt ? `الصنف: ${getCategoryNameById(catFlt)}` : 'كامل الأصناف';

      const rows = list.map((it, idx) => {
        const catName = getItemCategoryLabel(it);
        const uName = getUnitNameById(it.unit_id) || '—';
        const ep = getItemEffectivePrices(it);
        const retStr = ep.retailSyp > 0 ? fmtSyp(ep.retailSyp, 0) : '—';
        const whStr = ep.wholesaleSyp > 0
          ? (ep.isWholesaleUsd ? `${fmtSyp(ep.wholesaleSyp, 0)} ($${fmt(ep.wholesaleUsd, 2)})` : fmtSyp(ep.wholesaleSyp, 0))
          : '—';
        const extraMeta = [it.specs, it.barcode ? `[${it.barcode}]` : ''].filter(Boolean).join(' • ');
        return `
          <tr>
            <td class="num" style="width:32px;">${idx + 1}</td>
            <td class="col-desc"><strong>${escapeHtml(it.name)}</strong>${extraMeta ? ` <span style="color:#64748b;font-size:11px;">${escapeHtml(extraMeta)}</span>` : ''}</td>
            <td>${escapeHtml(catName)}</td>
            <td>${escapeHtml(uName)}</td>
            <td class="num">${escapeHtml(retStr)}</td>
            <td class="num">${escapeHtml(whStr)}</td>
          </tr>
        `;
      });

      renderEditorialStatementPdf({
        title: 'دليل المواد ولائحة الأسعار',
        metaLines: [`التاريخ: ${serverTodayStr || todayIso()}`],
        subjectLabel: 'النطاق',
        subjectValue: catTitle,
        stripRight: `الترتيب: ${sortLabels[sortMode] || 'افتراضي'} • ${fmt(list.length, 0)} مادة`,
        kpis: [
          { label: 'عدد المواد', value: `${fmt(list.length, 0)} مادة`, isFinal: true },
          { label: 'التصنيف', value: catTitle }
        ],
        headers: ['#', 'المادة', 'الصنف', 'الوحدة', 'مفرق', 'جملة'],
        descColIdx: 1,
        rowsHtml: rows.join('')
      });
    }


    // ---------------- LOW STOCK ALERTS & ITEM LEDGER (نواقص المخزن وحركة مادة) ----------------
    function updateLowStockAlertBadges() {
      const cnt = itemsList.filter(it => Number(it.min_stock || 0) > 0.0001 && Number(it.stock_qty || 0) <= Number(it.min_stock || 0) + 0.0001).length;
      ['home-items-low-badge', 'items-hub-low-badge', 'ck-tab-low-badge'].forEach(id => {
        const el = document.getElementById(id);
        if (!el) return;
        el.textContent = fmt(cnt, 0);
        el.classList.toggle('hidden', cnt <= 0);
      });
    }

    function jumpToItemLedgerFromReport(itemId) {
      applyStoreRoute({ sec: 'items', sub: 'ledger', itemId, title: 'حركة مادة' });
      pushAppHistoryState({ sec: 'items', sub: 'ledger', itemId, title: 'حركة مادة' });
    }

    async function loadLowStockItems() {
      const catVal = document.getElementById('low-cat-filter')?.value || '';
      const q = (document.getElementById('low-search')?.value || '').trim();
      const tb = document.getElementById('low-stock-tbody');
      const feed = document.getElementById('low-stock-feed');
      const lowSrc = itemsList.filter(it => Number(it.min_stock || 0) > 0.0001 && Number(it.stock_qty || 0) <= Number(it.min_stock || 0) + 0.0001);
      renderItemCategoryChips('low-cat-chips', 'low-cat-filter', 'selectLowCatChip', lowSrc);
      if (tb) tb.innerHTML = '<tr><td colspan="7" class="text-muted" style="text-align:center;">جاري فحص نواقص المخزن...</td></tr>';
      if (feed) feed.innerHTML = '<div class="card text-muted text-sm" style="text-align:center;padding:14px;">جاري فحص نواقص المخزن...</div>';

      const { data, error } = await sb.rpc('rpc_get_low_stock_items', {
        p_category_id: catVal ? Number(catVal) : null,
        p_search: q || null
      });
      if (error || !data) {
        toast('تعذّر تحميل نواقص المخزن: ' + (error?.message || 'لا توجد استجابة'), 'error');
        if (tb) tb.innerHTML = '<tr><td colspan="7" class="text-muted" style="text-align:center;">تعذّر تحميل البيانات</td></tr>';
        if (feed) feed.innerHTML = '<div class="card text-muted text-sm" style="text-align:center;padding:14px;">تعذّر تحميل البيانات</div>';
        return;
      }

      lastLowStockData = data;
      const sum = data.summary || {};
      document.getElementById('low-sum-total').textContent = fmt(sum.total_count || 0, 0);
      document.getElementById('low-sum-out').textContent = fmt(sum.out_of_stock_count || 0, 0);
      document.getElementById('low-sum-low').textContent = fmt(sum.low_stock_count || 0, 0);
      const lowCurr = getSmartReportCurrency();
      const lowRate = Math.max(1, Number(data.exchange_rate || storeCfg.exchange_rate || 15000));
      const costEl = document.getElementById('low-sum-cost');
      if (costEl) costEl.innerHTML = fmtReportMoneyHtml(sum.estimated_restock_usd, lowCurr, lowRate);

      const rows = Array.isArray(data.rows) ? data.rows : [];
      if (!rows.length) {
        if (tb) tb.innerHTML = '<tr><td colspan="7" class="text-muted" style="text-align:center;">✅ جميع المواد فوق الحد الأدنى — لا توجد نواقص حالياً</td></tr>';
        if (feed) feed.innerHTML = '<div class="card text-muted text-sm" style="text-align:center;padding:16px;">✅ جميع المواد فوق الحد الأدنى — لا توجد نواقص حالياً</div>';
        return;
      }
      const isOwner = me?.role === 'owner';
      if (tb) {
        tb.innerHTML = rows.map(r => {
          const dec = r.allow_decimals ? 2 : 0;
          const u = r.unit_name ? ` ${r.unit_name}` : '';
          const badge = r.alert_level === 'out'
            ? '<span class="badge badge-danger">نفد</span>'
            : '<span class="badge badge-warning">منخفض</span>';
          const orderSub = (isOwner && Number(r.suggested_cost_usd || 0) > 0.005)
            ? `<div class="text-xs text-muted num">≈ ${escapeHtml(fmtReportMoney(r.suggested_cost_usd, lowCurr, lowRate))}</div>`
            : '';
          return `
            <tr>
              <td><div class="td-stack"><span class="item-name-pill">${escapeHtml(r.item_name)}</span>${r.barcode ? `<span class="td-phone-line">${escapeHtml(r.barcode)}</span>` : ''}</div></td>
              <td>${escapeHtml(r.category_name || '—')}</td>
              <td>${badge}</td>
              <td class="num font-bold" style="color:${r.alert_level === 'out' ? 'var(--danger)' : 'var(--warning)'};">${fmt(r.stock_qty, dec)}${escapeHtml(u)}</td>
              <td class="num">${fmt(r.min_stock, dec)}${escapeHtml(u)}</td>
              <td class="num font-bold" style="color:var(--primary-dark);">${fmt(r.suggested_order_qty, dec)}${escapeHtml(u)}${orderSub}</td>
              <td><button type="button" class="btn-outline btn-sm" onclick="jumpToItemLedgerFromReport(${r.item_id})">📋 حركة</button></td>
            </tr>
          `;
        }).join('');
      }

      if (feed) {
        feed.innerHTML = rows.map(r => {
          const dec = r.allow_decimals ? 2 : 0;
          const u = r.unit_name ? ` ${r.unit_name}` : '';
          const isOut = r.alert_level === 'out';
          const toneCls = isOut ? 'tone-out' : 'tone-low';
          const pillCls = isOut ? 'is-out' : 'is-low';
          const pillTxt = isOut ? `🔴 نفد (${fmt(r.stock_qty, dec)})` : `🟠 ${fmt(r.stock_qty, dec)}${u}`;
          const detTags = [];
          if (r.barcode) detTags.push(`<span class="itm-det-tag">🏷️ [${escapeHtml(r.barcode)}]</span>`);
          if (isOwner && Number(r.suggested_cost_usd || 0) > 0.005) {
            detTags.push(`<span class="itm-det-tag is-cost num">💰 كلفة الطلب التقديرية: ${escapeHtml(fmtReportMoney(r.suggested_cost_usd, lowCurr, lowRate))}</span>`);
          }
          const hasDet = detTags.length > 0;
          return `
            <div class="itm-row-card ${toneCls}" ${hasDet ? 'onclick="toggleItmRowExpand(this)"' : ''}>
              <div class="itm-row-l1">
                <div class="itm-row-title-wrap">
                  <div class="itm-row-name">${escapeHtml(r.item_name)}</div>
                  ${r.category_name && r.category_name !== '—' ? `<div class="itm-row-sub">${escapeHtml(r.category_name)}</div>` : ''}
                </div>
                <span class="itm-stock-pill ${pillCls} num">${escapeHtml(pillTxt)}</span>
              </div>
              <div class="itm-row-l2">
                <div class="itm-pills-grp">
                  <span class="itm-price-pill"><span class="pl-k">الحد</span><span class="num">${fmt(r.min_stock, dec)}${escapeHtml(u)}</span></span>
                  <span class="itm-price-pill is-order"><span class="pl-k">الطلب</span><span class="num">${fmt(r.suggested_order_qty, dec)}${escapeHtml(u)}</span></span>
                </div>
                <button type="button" class="itm-act-mini" onclick="event.stopPropagation(); jumpToItemLedgerFromReport(${r.item_id})">📋 حركة</button>
              </div>
              ${hasDet ? `<div class="itm-row-details">${detTags.join('')}</div>` : ''}
            </div>
          `;
        }).join('');
      }
    }

    function exportLowStockPdf() {
      if (!lastLowStockData || !(lastLowStockData.rows || []).length) {
        toast('لا توجد نواقص لتصديرها', 'error');
        return;
      }
      const d = lastLowStockData;
      const sum = d.summary || {};
      const isOwner = me?.role === 'owner';
      const lowCurr = getSmartReportCurrency();
      const lowRate = Math.max(1, Number(d.exchange_rate || storeCfg.exchange_rate || 15000));
      const kpis = [
        { label: 'إجمالي النواقص', value: `${fmt(sum.total_count || 0, 0)} مادة` },
        { label: 'نفدت تماماً', value: `${fmt(sum.out_of_stock_count || 0, 0)}` },
        { label: 'رصيد منخفض', value: `${fmt(sum.low_stock_count || 0, 0)}` }
      ];
      if (isOwner) {
        kpis.push({ label: 'تقدير كلفة الطلبية', value: fmtReportMoney(sum.estimated_restock_usd, lowCurr, lowRate), isFinal: true });
      }
      const headers = isOwner
        ? ['#', 'المادة', 'الصنف', 'الرصيد', 'الحد الأدنى', 'المقترح للطلب', `التكلفة (${lowCurr === 'SYP' ? 'ل.س' : '$'})`]
        : ['#', 'المادة', 'الصنف', 'الحالة', 'الرصيد', 'الحد الأدنى', 'المقترح للطلب'];
      const rowsArr = d.rows.map((r, i) => {
        const dec = r.allow_decimals ? 2 : 0;
        const u = r.unit_name ? ` ${r.unit_name}` : '';
        return isOwner ? `
          <tr>
            <td class="num" style="width:32px;">${i + 1}</td>
            <td class="col-desc"><strong>${escapeHtml(r.item_name)}</strong></td>
            <td>${escapeHtml(r.category_name || '—')}</td>
            <td class="num">${escapeHtml(fmt(r.stock_qty, dec) + u)}</td>
            <td class="num">${escapeHtml(fmt(r.min_stock, dec) + u)}</td>
            <td class="num"><strong>${escapeHtml(fmt(r.suggested_order_qty, dec) + u)}</strong></td>
            <td class="num">${escapeHtml(fmtReportMoney(r.suggested_cost_usd, lowCurr, lowRate))}</td>
          </tr>
        ` : `
          <tr>
            <td class="num" style="width:32px;">${i + 1}</td>
            <td class="col-desc"><strong>${escapeHtml(r.item_name)}</strong></td>
            <td>${escapeHtml(r.category_name || '—')}</td>
            <td>${r.alert_level === 'out' ? 'نفد' : 'منخفض'}</td>
            <td class="num">${escapeHtml(fmt(r.stock_qty, dec) + u)}</td>
            <td class="num">${escapeHtml(fmt(r.min_stock, dec) + u)}</td>
            <td class="num"><strong>${escapeHtml(fmt(r.suggested_order_qty, dec) + u)}</strong></td>
          </tr>
        `;
      });
      if (isOwner) {
        rowsArr.push(`
          <tr class="row-totals">
            <td colspan="6" class="col-desc">التكلفة التقديرية الإجمالية للطلبية</td>
            <td class="num">${escapeHtml(fmtReportMoney(sum.estimated_restock_usd, lowCurr, lowRate))}</td>
          </tr>
        `);
      }

      renderEditorialStatementPdf({
        title: 'قائمة نواقص المخزن (طلبية بضاعة)',
        metaLines: [`التاريخ: ${serverTodayStr || todayIso()}`],
        subjectLabel: 'حالة الطلبية',
        subjectValue: `${fmt(sum.total_count || 0, 0)} مادة تحتاج توريداً`,
        stripRight: `نفد: ${fmt(sum.out_of_stock_count || 0, 0)} • منخفض: ${fmt(sum.low_stock_count || 0, 0)}`,
        kpis,
        headers,
        descColIdx: 1,
        rowsHtml: rowsArr.join('')
      });
    }

    function filterLedgerItemSelect(forceId = null) {
      const inp = document.getElementById('ldg-item-sel');
      if (!inp) return;
      if (forceId != null && itemsList.some(it => String(it.id) === String(forceId))) {
        setItemPickerValue('ldg', forceId, false);
      } else {
        if (inp.value && !itemsList.some(it => String(it.id) === String(inp.value))) inp.value = '';
        renderItemPicker('ldg');
      }
    }

    async function loadItemLedger() {
      syncAllStmtSortButtons();
      const sel = document.getElementById('ldg-item-sel');
      const tb = document.getElementById('ldg-tbody');
      const feed = document.getElementById('ldg-feed');
      if (!sel || !tb) return;
      const itemId = Number(sel.value || 0);
      lastItemLedgerData = null;

      if (!itemId) {
        ['ldg-sum-open', 'ldg-sum-in', 'ldg-sum-out', 'ldg-sum-end'].forEach(id => {
          const el = document.getElementById(id); if (el) el.textContent = '0';
        });
        const vEl = document.getElementById('ldg-sum-val'); if (vEl) vEl.textContent = '$0';
        const subEl = document.getElementById('ldg-hero-sub'); if (subEl) subEl.textContent = 'اختر مادة لعرض كشف حركتها';
        tb.innerHTML = '<tr><td colspan="6" class="text-muted" style="text-align:center;">اختر مادة لعرض حركتها</td></tr>';
        if (feed) feed.innerHTML = '<div class="card text-muted text-sm" style="text-align:center;padding:16px;">اختر مادة لعرض حركتها</div>';
        return;
      }

      tb.innerHTML = '<tr><td colspan="6" class="text-muted" style="text-align:center;">جاري تحميل حركة المادة...</td></tr>';
      if (feed) feed.innerHTML = '<div class="text-muted text-sm" style="text-align:center;padding:14px;">جاري تحميل حركة المادة...</div>';
      const dFrom = document.getElementById('ldg-from')?.value || null;
      const dTo = document.getElementById('ldg-to')?.value || null;
      const { data, error } = await sb.rpc('rpc_get_item_ledger', {
        p_item_id: itemId,
        p_date_from: dFrom,
        p_date_to: dTo
      });
      if (error || !data) {
        toast('تعذّر تحميل حركة المادة: ' + (error?.message || 'لا توجد استجابة'), 'error');
        tb.innerHTML = '<tr><td colspan="6" class="text-muted" style="text-align:center;">تعذّر تحميل الحركة</td></tr>';
        if (feed) feed.innerHTML = '<div class="text-muted text-sm" style="text-align:center;padding:14px;">تعذّر تحميل الحركة</div>';
        return;
      }

      lastItemLedgerData = data;
      renderItemLedgerView();
    }

    function renderItemLedgerView() {
      const tb = document.getElementById('ldg-tbody');
      const feed = document.getElementById('ldg-feed');
      if (!tb || !lastItemLedgerData) return;
      const data = lastItemLedgerData;
      const it = data.item || {};
      const dec = it.allow_decimals ? 2 : 0;
      const u = it.unit_name ? ` ${it.unit_name}` : '';
      const dFrom = document.getElementById('ldg-from')?.value || '';

      const subEl = document.getElementById('ldg-hero-sub');
      if (subEl) subEl.textContent = `${it.name || ''}${it.category_name && it.category_name !== '—' ? ' • ' + it.category_name : ''}`;
      document.getElementById('ldg-sum-open').textContent = `${fmt(data.opening_qty, dec)}${u}`;
      document.getElementById('ldg-sum-in').textContent = `${fmt(data.total_in, dec)}${u}`;
      document.getElementById('ldg-sum-out').textContent = `${fmt(data.total_out, dec)}${u}`;
      document.getElementById('ldg-sum-end').textContent = `${fmt(data.ending_qty, dec)}${u}`;
      const valEl = document.getElementById('ldg-sum-val');
      if (valEl) {
        valEl.textContent = (me?.role === 'owner' && it.stock_value_usd != null)
          ? `قيمة بالتكلفة: ${fmtReportMoney(it.stock_value_usd, getSmartReportCurrency(), storeCfg.exchange_rate)}`
          : '';
      }

      const rows = Array.isArray(data.rows) ? data.rows : [];
      const displayRows = [];
      if (Math.abs(Number(data.opening_qty || 0)) > 0.0001) {
        displayRows.push({
          isOpening: true,
          move_date: dFrom || '—',
          created_at: null,
          doc_no: 'رصيد',
          source_type: 'opening',
          notes: 'رصيد سابق مدوّر قبل الفترة',
          qty_in: Number(data.opening_qty) > 0 ? Number(data.opening_qty) : 0,
          qty_out: Number(data.opening_qty) < 0 ? Math.abs(Number(data.opening_qty)) : 0,
          balance_after: Number(data.opening_qty)
        });
      }
      rows.forEach(r => displayRows.push({ isOpening: false, ...r }));

      syncSmartFilterPills('ldg');
      const ldgCounts = { all: 0, in: 0, out: 0, adj: 0 };
      displayRows.forEach(r => {
        if (r.isOpening) return;
        ldgCounts.all++;
        if (r.source_type === 'stock_adjustment' || r.source_type === 'reversal') ldgCounts.adj++;
        else if (Number(r.qty_in || 0) > 0.0001) ldgCounts.in++;
        else ldgCounts.out++;
      });
      const ldgLbls = { all: 'الكل', in: '📥 وارد (+)', out: '📤 صادر (−)', adj: '⚖️ تسويات وجرد' };
      document.querySelectorAll('#ldg-type-chips .mov-chip').forEach(btn => {
        const k = btn.dataset.kind;
        const c = ldgCounts[k] || 0;
        btn.textContent = k === 'all' ? `${ldgLbls[k]} (${fmt(c, 0)})` : (c > 0 ? `${ldgLbls[k]} (${fmt(c, 0)})` : ldgLbls[k]);
        btn.classList.toggle('active', k === ldgTypeFilter);
      });

      const filteredRows = ldgTypeFilter === 'all'
        ? displayRows
        : displayRows.filter(r => {
            if (r.isOpening) return false;
            if (ldgTypeFilter === 'adj') return r.source_type === 'stock_adjustment' || r.source_type === 'reversal';
            if (ldgTypeFilter === 'in') return Number(r.qty_in || 0) > 0.0001 && r.source_type !== 'stock_adjustment';
            if (ldgTypeFilter === 'out') return Number(r.qty_out || 0) > 0.0001 && r.source_type !== 'stock_adjustment';
            return true;
          });

      const ordered = getSortedStatementRows(filteredRows);
      window.__ldgVisibleRows = ordered;
      if (!ordered.length) {
        tb.innerHTML = '<tr><td colspan="6" class="text-muted" style="text-align:center;">لا توجد حركات مطابقة لهذه المادة</td></tr>';
        if (feed) feed.innerHTML = '<div class="card text-muted text-sm" style="text-align:center;padding:16px;">لا توجد حركات مطابقة لهذه المادة</div>';
        return;
      }

      tb.innerHTML = ordered.map((r, idx) => {
        const canOpen = !r.isOpening && r.doc_no && r.doc_no !== '—' && isInvoiceDocRef(r.doc_no, r.source_type, '');
        return `
        <tr class="${canOpen ? 'stmt-doc-row' : ''}" ${canOpen ? `onclick="openLdgRowDoc(${idx})"` : ''}>
          <td class="num text-xs">${formatDateTime24Html(r.move_date, r.created_at)}</td>
          <td class="num font-bold">${escapeHtml(r.doc_no || '—')}${canOpen ? ' <span class="doc-open-chip" style="margin-right:4px;">📄</span>' : ''}</td>
          <td>${escapeHtml(r.notes || 'حركة مخزون')}</td>
          <td class="num" style="color:var(--pos-strong);">${Number(r.qty_in || 0) > 0.0001 ? '+' + fmt(r.qty_in, dec) + escapeHtml(u) : '—'}</td>
          <td class="num" style="color:var(--danger);">${Number(r.qty_out || 0) > 0.0001 ? '-' + fmt(r.qty_out, dec) + escapeHtml(u) : '—'}</td>
          <td class="num font-bold">${fmt(r.balance_after, dec)}${escapeHtml(u)}</td>
        </tr>
      `;
      }).join('');

      if (feed) {
        feed.innerHTML = ordered.map((r, idx) => {
          const qIn = Number(r.qty_in || 0);
          const qOut = Number(r.qty_out || 0);
          const isAmber = !r.isOpening && (r.source_type === 'reversal' || r.source_type === 'stock_adjustment');
          const tone = r.isOpening ? 'tone-sky' : (isAmber ? 'tone-amber' : (qIn > 0.0001 ? 'tone-green' : 'tone-red'));
          const amtCls = r.isOpening ? 'amt-sky' : (isAmber ? 'amt-amber' : (qIn > 0.0001 ? 'amt-green' : 'amt-red'));
          const qtyTxt = r.isOpening
            ? `${fmt(r.balance_after, dec)}${escapeHtml(u)}`
            : (qIn > 0.0001 ? `+${fmt(qIn, dec)}${escapeHtml(u)}` : `-${fmt(qOut, dec)}${escapeHtml(u)}`);
          const canOpen = !r.isOpening && r.doc_no && r.doc_no !== '—' && isInvoiceDocRef(r.doc_no, r.source_type, '');
          return `
            <div class="bank-card ${tone} ${canOpen ? 'is-clickable' : ''}" ${canOpen ? `onclick="openLdgRowDoc(${idx})"` : ''}>
              <div class="bank-card-top">
                <div class="bank-card-desc">${escapeHtml(r.notes || 'حركة مخزون')}</div>
                <div class="bank-card-amt num ${amtCls}">${qtyTxt}</div>
              </div>
              <div class="bank-card-mid">
                <div class="flex items-center gap-1 flex-wrap">
                  <span class="badge badge-gray num">${escapeHtml(r.doc_no || '—')}</span>
                  ${formatDateTime24Html(r.move_date, r.created_at)}
                  ${canOpen ? '<span class="doc-open-chip">📄 الفاتورة</span>' : ''}
                </div>
                <span class="bank-card-bal num">الرصيد: ${fmt(r.balance_after, dec)}${escapeHtml(u)}</span>
              </div>
            </div>
          `;
        }).join('');
      }
    }

    function exportItemLedgerPdf() {
      if (!lastItemLedgerData) { toast('اختر مادة أولاً لتصدير حركتها', 'error'); return; }
      const d = lastItemLedgerData;
      const it = d.item || {};
      const dec = it.allow_decimals ? 2 : 0;
      const u = it.unit_name ? ` ${it.unit_name}` : '';
      const dFrom = document.getElementById('ldg-from')?.value || '';
      const dTo = document.getElementById('ldg-to')?.value || '';
      const periodLine = (dFrom || dTo) ? `الفترة: ${dFrom || 'البداية'} إلى ${dTo || 'اليوم'}` : 'الفترة: كامل السجل';
      const openQty = Number(d.opening_qty || 0);
      const totIn = Number(d.total_in || 0);
      const totOut = Number(d.total_out || 0);
      const endQty = Number(d.ending_qty || 0);
      const movesAsc = Array.isArray(d.rows) ? d.rows.slice() : [];
      if (!movesAsc.length && Math.abs(openQty) <= 0.0001) {
        toast('لا توجد حركات لتصديرها', 'error');
        return;
      }

      const rowsParts = [];
      rowsParts.push(`
        <tr class="row-opening">
          <td class="num">${escapeHtml(dFrom || '—')}</td>
          <td class="col-desc">رصيد مدوّر (سابق)</td>
          <td class="num">—</td>
          <td class="num">—</td>
          <td class="num">${escapeHtml(fmt(openQty, dec) + u)}</td>
        </tr>
      `);

      movesAsc.forEach(r => {
        const dateOnly = String(r.move_date || '').slice(0, 10) || '—';
        const docRef = String(r.doc_no || '').trim();
        const baseDesc = String(r.notes || 'حركة مخزون').trim();
        const descFull = (docRef && docRef !== '—' && !baseDesc.includes(docRef)) ? `${baseDesc} (${docRef})` : baseDesc;
        rowsParts.push(`
          <tr>
            <td class="num">${escapeHtml(dateOnly)}</td>
            <td class="col-desc">${escapeHtml(descFull)}</td>
            <td class="num">${Number(r.qty_in || 0) > 0.0001 ? escapeHtml(fmt(r.qty_in, dec) + u) : '—'}</td>
            <td class="num">${Number(r.qty_out || 0) > 0.0001 ? escapeHtml(fmt(r.qty_out, dec) + u) : '—'}</td>
            <td class="num"><strong>${escapeHtml(fmt(r.balance_after, dec) + u)}</strong></td>
          </tr>
        `);
      });

      rowsParts.push(`
        <tr class="row-totals">
          <td colspan="2" class="col-desc">المجموع والرصيد النهائي للمادة</td>
          <td class="num">${escapeHtml(fmt(totIn, dec) + u)}</td>
          <td class="num">${escapeHtml(fmt(totOut, dec) + u)}</td>
          <td class="num">${escapeHtml(fmt(endQty, dec) + u)}</td>
        </tr>
      `);

      renderEditorialStatementPdf({
        title: 'كشف حركة مادة تفصيلي',
        metaLines: [periodLine],
        subjectLabel: 'المادة',
        subjectValue: `${it.name || ''}${it.category_name && it.category_name !== '—' ? ' (' + it.category_name + ')' : ''}`,
        stripRight: `عدد الحركات: ${fmt(movesAsc.length, 0)}`,
        kpis: [
          { label: 'رصيد مدوّر (سابق)', value: `${fmt(openQty, dec)}${u}` },
          { label: 'إجمالي الوارد (+)', value: `${fmt(totIn, dec)}${u}` },
          { label: 'إجمالي الصادر (−)', value: `${fmt(totOut, dec)}${u}` },
          { label: 'الرصيد النهائي', value: `${fmt(endQty, dec)}${u}`, isFinal: true }
        ],
        headers: ['التاريخ', 'البيان', 'وارد (+)', 'صادر (−)', 'الرصيد'],
        descColIdx: 1,
        rowsHtml: rowsParts.join('')
      });
    }

    // ---------------- UNIFIED PARTY SETTLEMENTS ENGINE (v70 — Square POS + Odoo) ----------------
    let activePartySettlementTab = 'discount'; // 'discount' | 'writeoff' | 'recover'
    let stlOptOpen = {
      dsc: { date: false, notes: false },
      bd: { date: false },
      bdr: { date: false, notes: false }
    };

    function setPartySettlementTab(tab) {
      const next = ['discount', 'writeoff', 'recover'].includes(tab) ? tab : 'discount';
      activePartySettlementTab = next;
      document.getElementById('stl-tab-btn-discount')?.classList.toggle('active', next === 'discount');
      document.getElementById('stl-tab-btn-writeoff')?.classList.toggle('active', next === 'writeoff');
      document.getElementById('stl-tab-btn-recover')?.classList.toggle('active', next === 'recover');

      const dscWrap = document.getElementById('parties-sub-discount');
      const bdWrap = document.getElementById('parties-sub-baddebt');
      dscWrap?.classList.toggle('hidden', next !== 'discount');
      bdWrap?.classList.toggle('hidden', next === 'discount');

      if (next === 'discount') {
        populateDiscountPartySelect();
        renderDiscountImpactCard();
      } else {
        populateBadDebtSelectors();
        setBadDebtTab(next);
      }
    }

    function toggleStlOptDrawer(sec, key, forceOpen = null) {
      if (!stlOptOpen[sec]) return;
      const next = (forceOpen === null) ? !stlOptOpen[sec][key] : Boolean(forceOpen);
      stlOptOpen[sec][key] = next;
      document.getElementById(`stl-${sec}-drawer-${key}`)?.classList.toggle('hidden', !next);
      syncStlOptChipsUI(sec);
      if (next) {
        const inpId = `${sec}-${key}`;
        setTimeout(() => document.getElementById(inpId)?.focus(), 30);
      }
    }

    function syncStlOptChipsUI(sec) {
      const td = serverTodayStr || todayIso();
      const dtVal = document.getElementById(`${sec}-date`)?.value || td;
      const isCustomDt = Boolean(dtVal && dtVal !== td);
      const dtChip = document.getElementById(`stl-${sec}-chip-date`);
      if (dtChip) {
        dtChip.classList.toggle('is-open', Boolean(stlOptOpen[sec]?.date));
        dtChip.classList.toggle('is-active', isCustomDt);
        dtChip.textContent = isCustomDt ? `📅 ${dtVal}` : '📅 التاريخ: اليوم';
      }
      if (sec === 'dsc' || sec === 'bdr') {
        const nVal = (document.getElementById(`${sec}-notes`)?.value || '').trim();
        const nChip = document.getElementById(`stl-${sec}-chip-notes`);
        if (nChip) {
          nChip.classList.toggle('is-open', Boolean(stlOptOpen[sec]?.notes));
          nChip.classList.toggle('is-active', Boolean(nVal));
          nChip.textContent = nVal ? '📝 ملاحظة ✓' : '+ ملاحظة / بيان';
        }
      }
    }

    function selectDiscountPartyFilter(flt) {
      const sel = document.getElementById('dsc-pt-flt');
      if (sel) sel.value = ['all', 'customer', 'supplier'].includes(flt) ? flt : 'all';
      ['all', 'customer', 'supplier'].forEach(k => {
        document.getElementById('btn-dsc-flt-' + k)?.classList.toggle('active', k === (sel?.value || 'all'));
      });
      populateDiscountPartySelect();
    }

    function calcSmartRoundingFraction(bal, curr) {
      const n = Math.max(0, Number(bal || 0));
      if (curr === 'USD') {
        if (n <= 0.01) return 0;
        const cents = roundClean(n - Math.floor(n), 2);
        if (cents >= 0.01) return cents;
        const mod5 = roundClean(n % 5, 2);
        if (mod5 > 0.01 && mod5 < n) return mod5;
        return roundClean(n, 2);
      }
      const r = Math.round(n);
      if (r <= 0) return 0;
      if (r % 1000 > 0) return r % 1000;
      if (r % 5000 > 0) return r % 5000;
      if (r % 10000 > 0) return r % 10000;
      return r;
    }

    function populateDiscountPartySelect() {
      const flt = document.getElementById('dsc-pt-flt')?.value || 'all';
      ['all', 'customer', 'supplier'].forEach(k => {
        document.getElementById('btn-dsc-flt-' + k)?.classList.toggle('active', k === flt);
      });
      const sel = document.getElementById('dsc-pt-sel');
      if (!sel) return;
      const prev = sel.value;
      const list = partiesList.filter(p => flt === 'all' || p.party_type === flt);
      sel.innerHTML = '<option value="">-- اختر الزبون أو المورد --</option>' + list.map(p => {
        const tag = p.party_type === 'customer' ? 'زبون' : 'مورد';
        const bal = getPartyBalanceVal(p);
        const balStr = Math.abs(bal) > (p.currency === 'USD' ? 0.01 : 0.5) ? ` • ${fmtCurrVal(Math.abs(bal), p.currency)}` : '';
        return `<option value="${p.id}">${escapeHtml(p.name)} — ${tag} (${p.currency})${escapeHtml(balStr)}</option>`;
      }).join('');
      if (prev && list.some(p => String(p.id) === prev)) sel.value = prev;
      onDiscountPartyChosen();
    }

    function onDiscountPartyChosen() {
      const pid = Number(document.getElementById('dsc-pt-sel')?.value || 0);
      const p = partiesList.find(x => x.id === pid);
      const bar = document.getElementById('dsc-pt-bar');
      const hint = document.getElementById('dsc-pt-hint');
      const amtLbl = document.getElementById('dsc-amt-lbl');
      const currTag = document.getElementById('dsc-curr-tag');
      const fracBtn = document.getElementById('btn-dsc-fill-frac');
      const fullBtn = document.getElementById('btn-dsc-fill-full');

      if (!p) {
        bar?.classList.add('hidden');
        if (amtLbl) amtLbl.textContent = 'قيمة الحسم';
        if (currTag) currTag.textContent = '';
        renderDiscountImpactCard();
        return;
      }
      const isCust = p.party_type === 'customer';
      const bal = getPartyBalanceVal(p);
      const tol = p.currency === 'SYP' ? 0.5 : 0.01;
      const sideTxt = isCust ? (bal > tol ? 'لنا عنده' : (bal < -tol ? 'له عندنا' : 'مصفّر')) : (bal > tol ? 'علينا له' : (bal < -tol ? 'سلفة لنا' : 'مصفّر'));
      if (hint) hint.textContent = `الرصيد الحالي: ${fmtCurrVal(Math.abs(bal), p.currency)} (${sideTxt})`;
      bar?.classList.remove('hidden');
      if (amtLbl) amtLbl.textContent = `قيمة الحسم (${p.currency === 'USD' ? '$' : 'ل.س'})`;
      if (currTag) currTag.textContent = p.currency === 'USD' ? 'USD ($)' : 'SYP (ل.س)';

      const hasPos = bal > tol;
      const fracVal = hasPos ? calcSmartRoundingFraction(bal, p.currency) : 0;
      const showFrac = hasPos && fracVal > tol && fracVal < bal - tol;
      if (fracBtn) {
        fracBtn.classList.toggle('hidden', !showFrac);
        if (showFrac) fracBtn.textContent = `✨ تصفية الكسر (${fmtCurrVal(fracVal, p.currency)})`;
      }
      if (fullBtn) fullBtn.classList.toggle('hidden', !hasPos);
      renderDiscountImpactCard();
    }

    function fillDiscountRoundingFraction() {
      const pid = Number(document.getElementById('dsc-pt-sel')?.value || 0);
      const p = partiesList.find(x => x.id === pid);
      if (!p) return;
      const bal = getPartyBalanceVal(p);
      const frac = calcSmartRoundingFraction(bal, p.currency);
      if (frac <= 0) return;
      setFormattedNumInput('dsc-amt', p.currency === 'SYP' ? Math.round(frac) : roundClean(frac, 2));
      pendingDscReqId = null;
      renderDiscountImpactCard();
    }

    function fillDiscountFullBalance() {
      const pid = Number(document.getElementById('dsc-pt-sel')?.value || 0);
      const p = partiesList.find(x => x.id === pid);
      if (!p) return;
      const bal = getPartyBalanceVal(p);
      const tol = p.currency === 'SYP' ? 0.5 : 0.01;
      if (bal <= tol) { toast('لا يوجد رصيد مستحق لتصفيته', 'info'); return; }
      setFormattedNumInput('dsc-amt', p.currency === 'SYP' ? Math.round(bal) : roundClean(bal, 2));
      pendingDscReqId = null;
      renderDiscountImpactCard();
    }

    function renderDiscountImpactCard() {
      const pid = Number(document.getElementById('dsc-pt-sel')?.value || 0);
      const p = partiesList.find(x => x.id === pid);
      const amt = Math.max(0, parseNum(document.getElementById('dsc-amt')?.value));
      const curr = p?.currency || 'SYP';
      const heroVal = document.getElementById('stl-dsc-hero-val');
      const heroSub = document.getElementById('stl-dsc-hero-sub');
      const rowsEl = document.getElementById('stl-dsc-impact-rows');
      const mobVal = document.getElementById('stl-dsc-mob-val');
      const mobSub = document.getElementById('stl-dsc-mob-sub');
      const postBtn = document.getElementById('btn-post-dsc');
      const mobBtn = document.getElementById('btn-mob-post-dsc');
      if (!heroVal || !rowsEl) return;

      const valTxt = fmtCurrVal(amt, curr);
      heroVal.textContent = valTxt;
      if (mobVal) mobVal.textContent = valTxt;

      let blocked = !p || amt <= 0;
      const rows = [];
      let subTxt = '';
      if (p) {
        const bal = getPartyBalanceVal(p);
        const tol = curr === 'SYP' ? 0.5 : 0.01;
        const isCust = p.party_type === 'customer';
        const overCust = isCust && amt > bal + tol;
        if (overCust) blocked = true;
        const afterBal = bal - amt;
        const afterTxt = overCust
          ? 'يتجاوز الدين!'
          : (Math.abs(afterBal) <= tol ? fmtCurrVal(0, curr) + ' (مصفّر)' : fmtCurrVal(Math.abs(afterBal), curr));
        rows.push(buildCbImpactRowHtml(
          `${isCust ? '👤' : '🚚'} ${p.name}`,
          fmtCurrVal(Math.abs(bal), curr),
          afterTxt,
          overCust ? 'is-warn' : (amt > 0 ? 'is-good' : '')
        ));
        subTxt = overCust ? 'قيمة الحسم تتجاوز دين الزبون' : (isCust ? 'حسم مسموح به للزبون (بدون نقد)' : 'حسم مكتسب من المورد (بدون نقد)');
        if (mobSub) mobSub.textContent = p.name;
      } else {
        rows.push('<div class="cb-imp-row"><span class="cb-imp-title text-muted">اختر زبوناً أو مورّداً لعرض أثر الحسم</span></div>');
        if (mobSub) mobSub.textContent = 'اختر الحساب أولاً';
      }

      if (heroSub) { heroSub.textContent = subTxt; heroSub.classList.toggle('hidden', !subTxt); }
      rowsEl.innerHTML = rows.join('');
      if (postBtn && !submitLocks.dsc) postBtn.disabled = blocked;
      if (mobBtn && !submitLocks.dsc) mobBtn.disabled = blocked;
      syncStlOptChipsUI('dsc');
    }

    async function postStandalonePaymentDiscount() {
      const pid = Number(document.getElementById('dsc-pt-sel')?.value || 0);
      const p = partiesList.find(x => x.id === pid);
      const amt = parseNum(document.getElementById('dsc-amt')?.value);
      const dt = document.getElementById('dsc-date')?.value || null;
      const notes = (document.getElementById('dsc-notes')?.value || '').trim();
      if (!p) { toast('اختر الزبون أو المورد أولاً', 'error'); return; }
      if (amt <= 0) { toast('أدخل قيمة الحسم أكبر من صفر', 'error'); return; }
      if (p.party_type === 'customer') {
        const bal = getPartyBalanceVal(p);
        const tol = p.currency === 'SYP' ? 0.5 : 0.01;
        if (bal <= tol) { toast(`لا يوجد دين مستحق على الزبون "${p.name}" لمنحه حسم سداد`, 'error'); return; }
        if (amt > bal + tol) { toast(`لا يمكن أن يتجاوز حسم السداد دين الزبون (${fmtCurrVal(bal, p.currency)})`, 'error'); return; }
      }

      const btn = document.getElementById('btn-post-dsc');
      const runRes = await runIdempotentRpc('dsc', 'rpc_post_payment_discount', {
        p_party_id: p.id,
        p_amount: amt,
        p_notes: notes || 'حسم سداد وتصفية كسور',
        p_voucher_date: dt
      }, { label: 'سند حسم سداد', btn });
      if (!runRes || runRes.locked || runRes.aborted) return;
      const data = runRes.data;
      if (!runRes.ok) { toast(runRes.error?.message || 'تعذّر اعتماد حسم السداد', 'error'); return; }
      toast(data?.idempotent_replay ? `تم تأكيد حسم السداد مسبقاً (${data.doc_no}) ✓` : `تم اعتماد حسم السداد لـ "${p.name}" (${data.doc_no}) ✓`, 'success');
      pendingDscReqId = null;
      document.getElementById('dsc-amt').value = '';
      document.getElementById('dsc-notes').value = '';
      stlOptOpen.dsc = { date: false, notes: false };
      document.getElementById('stl-dsc-drawer-date')?.classList.add('hidden');
      document.getElementById('stl-dsc-drawer-notes')?.classList.add('hidden');
      await refreshAfterTransaction({ items: false, invoices: false });
      populateDiscountPartySelect();
    }

    // ---------------- شطب الديون المتعذّرة وتحصيلها لاحقاً (للمالك فقط) ----------------
    function setBadDebtTab(tab) {
      const nextTab = (tab === 'recover') ? 'recover' : 'writeoff';
      const switched = (activeBadDebtTab !== nextTab);
      activeBadDebtTab = nextTab;
      document.getElementById('bd-btn-writeoff')?.classList.toggle('active', activeBadDebtTab === 'writeoff');
      document.getElementById('bd-btn-recover')?.classList.toggle('active', activeBadDebtTab === 'recover');
      document.getElementById('bd-tab-writeoff')?.classList.toggle('hidden', activeBadDebtTab !== 'writeoff');
      document.getElementById('bd-tab-recover')?.classList.toggle('hidden', activeBadDebtTab !== 'recover');
      if (switched) resetBadDebtForms(activeBadDebtTab);
      if (activeBadDebtTab === 'writeoff') { onBadDebtCustomerChosen(); renderBadDebtImpactCard(); }
      else { onBadDebtRecoveryCustomerChosen(); renderBadDebtRecImpactCard(); }
    }

    function applyBadDebtReasonPreset(txt) {
      const el = document.getElementById('bd-reason');
      if (el) el.value = txt;
      document.querySelectorAll('#bd-reason-presets .mov-chip').forEach(btn => {
        btn.classList.toggle('active', btn.textContent.trim() === txt || txt.startsWith(btn.textContent.trim()));
      });
      renderBadDebtImpactCard();
    }

    function selectBdrCurrPill(curr) {
      const sel = document.getElementById('bdr-curr');
      if (sel) sel.value = curr === 'USD' ? 'USD' : 'SYP';
      syncBdrCurrPills();
      renderBadDebtRecImpactCard();
    }

    function syncBdrCurrPills() {
      const cur = document.getElementById('bdr-curr')?.value || 'SYP';
      document.getElementById('btn-bdr-curr-syp')?.classList.toggle('active', cur !== 'USD');
      document.getElementById('btn-bdr-curr-usd')?.classList.toggle('active', cur === 'USD');
    }

    function populateBadDebtSelectors() {
      const custs = partiesList.filter(p => p.party_type === 'customer');
      const bdSel = document.getElementById('bd-cust-sel');
      if (bdSel) {
        const prev = bdSel.value;
        bdSel.innerHTML = '<option value="">-- اختر الزبون --</option>' + custs.map(p => {
          const bal = getPartyBalanceVal(p);
          const balTag = bal > (p.currency === 'SYP' ? 0.5 : 0.01) ? ` — دين: ${fmtCurrVal(bal, p.currency)}` : '';
          return `<option value="${p.id}">${escapeHtml(p.name)} (${p.currency})${escapeHtml(balTag)}</option>`;
        }).join('');
        if (prev && custs.some(p => String(p.id) === prev)) bdSel.value = prev;
        onBadDebtCustomerChosen();
      }
      const bdrSel = document.getElementById('bdr-cust-sel');
      if (bdrSel) {
        const prev = bdrSel.value;
        bdrSel.innerHTML = '<option value="">-- اختر الزبون --</option>' + custs.map(p =>
          `<option value="${p.id}">${escapeHtml(p.name)} (${p.currency})</option>`
        ).join('');
        if (prev && custs.some(p => String(p.id) === prev)) bdrSel.value = prev;
        if (activeStoreSec === 'parties' && activePartiesSub === 'settlements' && activePartySettlementTab === 'recover') {
          onBadDebtRecoveryCustomerChosen();
        }
      }
    }

    function onBadDebtCustomerChosen() {
      const pid = Number(document.getElementById('bd-cust-sel')?.value || 0);
      const p = partiesList.find(x => x.id === pid);
      const bar = document.getElementById('bd-cust-bar');
      const hint = document.getElementById('bd-cust-hint');
      const fillBtn = document.getElementById('btn-bd-fill-full');
      const amtLbl = document.getElementById('bd-amt-lbl');
      const currTag = document.getElementById('bd-curr-tag');
      if (!p) {
        bar?.classList.add('hidden');
        if (amtLbl) amtLbl.textContent = 'مبلغ الشطب';
        if (currTag) currTag.textContent = '';
        renderBadDebtImpactCard();
        return;
      }
      const bal = getPartyBalanceVal(p);
      const tol = p.currency === 'SYP' ? 0.5 : 0.01;
      const sideTxt = bal > tol ? 'دين مستحق لنا عنده' : (bal < -tol ? 'له رصيد عندنا' : 'رصيد مصفّر');
      if (hint) hint.textContent = `الرصيد الحالي: ${fmtCurrVal(Math.abs(bal), p.currency)} (${sideTxt})`;
      bar?.classList.remove('hidden');
      fillBtn?.classList.toggle('hidden', bal <= tol);
      if (amtLbl) amtLbl.textContent = `مبلغ الشطب (${p.currency === 'USD' ? '$' : 'ل.س'})`;
      if (currTag) currTag.textContent = p.currency === 'USD' ? 'USD ($)' : 'SYP (ل.س)';
      renderBadDebtImpactCard();
    }

    function fillFullBadDebt() {
      const pid = Number(document.getElementById('bd-cust-sel')?.value || 0);
      const p = partiesList.find(x => x.id === pid);
      if (!p) return;
      const bal = getPartyBalanceVal(p);
      const tol = p.currency === 'SYP' ? 0.5 : 0.01;
      if (bal <= tol) { toast('لا يوجد دين مستحق على هذا الزبون لشطبه', 'info'); return; }
      setFormattedNumInput('bd-amt', p.currency === 'SYP' ? Math.round(bal) : roundClean(bal, 2));
      pendingBadDebtReqId = null;
      renderBadDebtImpactCard();
    }

    function renderBadDebtImpactCard() {
      const pid = Number(document.getElementById('bd-cust-sel')?.value || 0);
      const p = partiesList.find(x => x.id === pid);
      const amt = Math.max(0, parseNum(document.getElementById('bd-amt')?.value));
      const reason = (document.getElementById('bd-reason')?.value || '').trim();
      const curr = p?.currency || 'SYP';
      const heroVal = document.getElementById('stl-bd-hero-val');
      const heroSub = document.getElementById('stl-bd-hero-sub');
      const rowsEl = document.getElementById('stl-bd-impact-rows');
      const mobVal = document.getElementById('stl-bd-mob-val');
      const mobSub = document.getElementById('stl-bd-mob-sub');
      const postBtn = document.getElementById('btn-post-bd');
      const mobBtn = document.getElementById('btn-mob-post-bd');
      if (!heroVal || !rowsEl) return;

      const valTxt = fmtCurrVal(amt, curr);
      heroVal.textContent = valTxt;
      if (mobVal) mobVal.textContent = valTxt;

      let blocked = !p || amt <= 0;
      const rows = [];
      let subTxt = '';
      if (p) {
        const bal = getPartyBalanceVal(p);
        const tol = curr === 'SYP' ? 0.5 : 0.01;
        const over = amt > bal + tol;
        if (over || bal <= tol) blocked = true;
        const remAfter = Math.max(0, bal - amt);
        rows.push(buildCbImpactRowHtml(
          `👤 ${p.name}`,
          fmtCurrVal(Math.max(0, bal), curr),
          over ? 'يتجاوز الدين!' : fmtCurrVal(remAfter, curr),
          over ? 'is-warn' : ''
        ));
        subTxt = over ? 'مبلغ الشطب يتجاوز الدين المستحق' : (reason ? `السبب: ${reason}` : 'اختر أو اكتب سبب الشطب قبل الاعتماد');
        if (mobSub) mobSub.textContent = p.name;
      } else {
        rows.push('<div class="cb-imp-row"><span class="cb-imp-title text-muted">اختر زبوناً لعرض أثر شطب الدين</span></div>');
        if (mobSub) mobSub.textContent = 'اختر الزبون أولاً';
      }

      if (heroSub) { heroSub.textContent = subTxt; heroSub.classList.toggle('hidden', !subTxt); }
      rowsEl.innerHTML = rows.join('');
      if (postBtn && !submitLocks.bad_debt) postBtn.disabled = blocked;
      if (mobBtn && !submitLocks.bad_debt) mobBtn.disabled = blocked;
      syncStlOptChipsUI('bd');
    }

    async function postBadDebtWriteOff() {
      if (me?.role !== 'owner') { toast('شطب الديون متاح لصاحب المحل فقط', 'error'); return; }
      const pid = Number(document.getElementById('bd-cust-sel')?.value || 0);
      const p = partiesList.find(x => x.id === pid && x.party_type === 'customer');
      const amt = parseNum(document.getElementById('bd-amt')?.value);
      const dt = document.getElementById('bd-date')?.value || null;
      const reason = (document.getElementById('bd-reason')?.value || '').trim();

      if (!p) { toast('اختر الزبون أولاً', 'error'); return; }
      if (amt <= 0) { toast('أدخل مبلغ الشطب أكبر من صفر', 'error'); return; }
      if (!reason) {
        toast('يرجى اختيار أو كتابة سبب شطب الدين (إلزامي)', 'error');
        document.getElementById('bd-reason')?.focus();
        return;
      }
      const bal = getPartyBalanceVal(p);
      const tol = p.currency === 'SYP' ? 0.5 : 0.01;
      if (bal <= tol) { toast(`لا يوجد دين مستحق على الزبون "${p.name}" لشطبه`, 'error'); return; }
      if (amt > bal + tol) { toast(`مبلغ الشطب يتجاوز الدين المستحق (${fmtCurrVal(bal, p.currency)})`, 'error'); return; }

      const ok = await skyConfirm(
        `هل أنت متأكد من شطب مبلغ (${fmtCurrVal(amt, p.currency)}) من ذمة الزبون "${p.name}"؟\nسيُخفّض رصيد الزبون ويُسجّل المبلغ ضمن خسائر «ديون غير محصّلة».`,
        { title: 'تأكيد شطب الدين', okText: 'نعم، شطب الدين', tone: 'danger' }
      );
      if (!ok) return;

      const btn = document.getElementById('btn-post-bd');
      const runRes = await runIdempotentRpc('bad_debt', 'rpc_post_bad_debt', {
        p_party_id: p.id,
        p_amount: amt,
        p_reason: reason,
        p_voucher_date: dt
      }, { label: 'شطب دين', btn });
      if (!runRes || runRes.locked || runRes.aborted) return;
      const data = runRes.data;
      if (!runRes.ok) { toast(runRes.error?.message || 'تعذّر شطب الدين', 'error'); return; }
      toast(data?.idempotent_replay ? `تم تأكيد شطب الدين مسبقاً (${data.doc_no}) ✓` : `تم شطب الدين عن "${p.name}" (${data.doc_no}) ✓`, 'success');
      pendingBadDebtReqId = null;
      document.getElementById('bd-amt').value = '';
      document.getElementById('bd-reason').value = '';
      document.querySelectorAll('#bd-reason-presets .mov-chip').forEach(b => b.classList.remove('active'));
      stlOptOpen.bd.date = false;
      document.getElementById('stl-bd-drawer-date')?.classList.add('hidden');
      await refreshAfterTransaction({ items: false, invoices: false });
      populateBadDebtSelectors();
      renderBadDebtImpactCard();
    }

    async function onBadDebtRecoveryCustomerChosen() {
      const pid = Number(document.getElementById('bdr-cust-sel')?.value || 0);
      const p = partiesList.find(x => x.id === pid && x.party_type === 'customer');
      const bar = document.getElementById('bdr-cust-bar');
      const hint = document.getElementById('bdr-cust-hint');
      const fillBtn = document.getElementById('btn-bdr-fill-rem');
      lastBadDebtRemInfo = null;

      if (!p) {
        bar?.classList.add('hidden');
        fillBtn?.classList.add('hidden');
        renderBadDebtRecImpactCard();
        return;
      }
      const currSel = document.getElementById('bdr-curr');
      if (currSel && (p.currency === 'SYP' || p.currency === 'USD')) {
        currSel.value = p.currency;
        syncBdrCurrPills();
      }

      if (hint) hint.textContent = 'جاري فحص الديون المشطوبة سابقاً لهذا الزبون...';
      bar?.classList.remove('hidden');
      fillBtn?.classList.add('hidden');
      renderBadDebtRecImpactCard();

      try {
        const { data, error } = await sb
          .from('vouchers')
          .select('voucher_type, currency, amount')
          .eq('store_id', me.store_id)
          .eq('party_id', p.id)
          .eq('status', 'posted')
          .in('voucher_type', ['bad_debt', 'bad_debt_recovery']);

        if (error) {
          if (hint) hint.textContent = `العملة المعتادة للزبون: ${p.currency === 'USD' ? 'دولار ($)' : 'ليرة (ل.س)'}`;
          renderBadDebtRecImpactCard();
          return;
        }
        let bdAmt = 0;
        let recAmt = 0;
        (data || []).forEach(v => {
          if (v.currency !== p.currency) return;
          if (v.voucher_type === 'bad_debt') bdAmt += Number(v.amount || 0);
          else if (v.voucher_type === 'bad_debt_recovery') recAmt += Number(v.amount || 0);
        });
        const rem = Math.max(0, bdAmt - recAmt);
        const tol = p.currency === 'SYP' ? 0.5 : 0.01;
        if (bdAmt > tol) {
          if (hint) {
            hint.textContent = recAmt > tol
              ? `مشطوب: ${fmtCurrVal(bdAmt, p.currency)} • محصّل: ${fmtCurrVal(recAmt, p.currency)} • متبقي: ${fmtCurrVal(rem, p.currency)}`
              : `إجمالي الديون المشطوبة سابقاً: ${fmtCurrVal(bdAmt, p.currency)}`;
          }
          if (rem > tol) {
            lastBadDebtRemInfo = { amount: rem, currency: p.currency };
            fillBtn?.classList.remove('hidden');
          }
        } else {
          if (hint) hint.textContent = 'لا توجد سندات شطب سابقة مسجّلة على النظام (يمكن تسجيل تحصيل دين قديم)';
        }
      } catch {
        if (hint) hint.textContent = `العملة المعتادة للزبون: ${p.currency === 'USD' ? 'دولار ($)' : 'ليرة (ل.س)'}`;
      }
      renderBadDebtRecImpactCard();
    }

    function fillRemainingWrittenOffDebt() {
      if (!lastBadDebtRemInfo) return;
      const cSel = document.getElementById('bdr-curr');
      if (cSel) { cSel.value = lastBadDebtRemInfo.currency; syncBdrCurrPills(); }
      const val = lastBadDebtRemInfo.currency === 'SYP'
        ? Math.round(lastBadDebtRemInfo.amount)
        : roundClean(lastBadDebtRemInfo.amount, 2);
      setFormattedNumInput('bdr-amt', val);
      pendingBadDebtRecReqId = null;
      renderBadDebtRecImpactCard();
    }

    function renderBadDebtRecImpactCard() {
      syncBdrCurrPills();
      const pid = Number(document.getElementById('bdr-cust-sel')?.value || 0);
      const p = partiesList.find(x => x.id === pid);
      const curr = document.getElementById('bdr-curr')?.value || 'SYP';
      const amt = Math.max(0, parseNum(document.getElementById('bdr-amt')?.value));
      const curCb = Number(curr === 'USD' ? (cashboxes.USD || 0) : (cashboxes.SYP || 0));

      const availEl = document.getElementById('bdr-avail-cb');
      if (availEl) availEl.textContent = `الرصيد: ${fmtCurrVal(curCb, curr)}`;

      const heroVal = document.getElementById('stl-bdr-hero-val');
      const heroSub = document.getElementById('stl-bdr-hero-sub');
      const rowsEl = document.getElementById('stl-bdr-impact-rows');
      const mobVal = document.getElementById('stl-bdr-mob-val');
      const mobSub = document.getElementById('stl-bdr-mob-sub');
      const postBtn = document.getElementById('btn-post-bdr');
      const mobBtn = document.getElementById('btn-mob-post-bdr');
      if (!heroVal || !rowsEl) return;

      const valTxt = fmtCurrVal(amt, curr);
      heroVal.textContent = valTxt;
      if (mobVal) mobVal.textContent = valTxt;

      const rows = [
        buildCbImpactRowHtml(
          curr === 'USD' ? '💲 صندوق الدولار' : '💵 صندوق الليرة',
          fmtCurrVal(curCb, curr),
          fmtCurrVal(curCb + amt, curr),
          amt > 0 ? 'is-good' : ''
        )
      ];
      if (lastBadDebtRemInfo && lastBadDebtRemInfo.currency === curr) {
        const remAfter = Math.max(0, lastBadDebtRemInfo.amount - amt);
        rows.push(buildCbImpactRowHtml(
          '🚫 المتبقي من المشطوب',
          fmtCurrVal(lastBadDebtRemInfo.amount, curr),
          fmtCurrVal(remAfter, curr),
          amt > 0 ? 'is-good' : ''
        ));
      }
      if (heroSub) {
        const s = p ? `تحصيل مسترد من: ${p.name}` : 'اختر الزبون أولاً';
        heroSub.textContent = s;
        heroSub.classList.remove('hidden');
      }
      if (mobSub) mobSub.textContent = p ? p.name : 'اختر الزبون أولاً';
      rowsEl.innerHTML = rows.join('');

      const blocked = !p || amt <= 0;
      if (postBtn && !submitLocks.bad_debt_rec) postBtn.disabled = blocked;
      if (mobBtn && !submitLocks.bad_debt_rec) mobBtn.disabled = blocked;
      syncStlOptChipsUI('bdr');
    }

    async function postBadDebtRecovery() {
      if (me?.role !== 'owner') { toast('تحصيل الديون المشطوبة متاح لصاحب المحل فقط', 'error'); return; }
      const pid = Number(document.getElementById('bdr-cust-sel')?.value || 0);
      const p = partiesList.find(x => x.id === pid && x.party_type === 'customer');
      const curr = document.getElementById('bdr-curr')?.value || 'SYP';
      const amt = parseNum(document.getElementById('bdr-amt')?.value);
      const dt = document.getElementById('bdr-date')?.value || null;
      const notes = (document.getElementById('bdr-notes')?.value || '').trim();

      if (!p) { toast('اختر الزبون أولاً', 'error'); return; }
      if (amt <= 0) { toast('أدخل المبلغ المحصّل أكبر من صفر', 'error'); return; }

      const btn = document.getElementById('btn-post-bdr');
      const runRes = await runIdempotentRpc('bad_debt_rec', 'rpc_post_bad_debt_recovery', {
        p_party_id: p.id,
        p_currency: curr,
        p_amount: amt,
        p_notes: notes,
        p_voucher_date: dt
      }, { label: 'تحصيل دين مشطوب', btn });
      if (!runRes || runRes.locked || runRes.aborted) return;
      const data = runRes.data;
      if (!runRes.ok) { toast(runRes.error?.message || 'تعذّر اعتماد التحصيل', 'error'); return; }
      toast(data?.idempotent_replay ? `تم تأكيد التحصيل مسبقاً (${data.doc_no}) ✓` : `تم إيداع ${fmtCurrVal(amt, curr)} في الصندوق (تحصيل دين مشطوب • ${data.doc_no}) ✓`, 'success');
      pendingBadDebtRecReqId = null;
      document.getElementById('bdr-amt').value = '';
      document.getElementById('bdr-notes').value = '';
      stlOptOpen.bdr = { date: false, notes: false };
      document.getElementById('stl-bdr-drawer-date')?.classList.add('hidden');
      document.getElementById('stl-bdr-drawer-notes')?.classList.add('hidden');
      await refreshAfterTransaction({ items: false, invoices: false });
      onBadDebtRecoveryCustomerChosen();
    }

    async function createStoreParty() {
      const name = document.getElementById('new-pt-name').value.trim();
      const phone = document.getElementById('new-pt-phone').value.trim();
      const pType = document.getElementById('new-pt-type').value;
      if (!name) { toast('أدخل الاسم', 'error'); return; }
      try {
        const simRes = await sb.rpc('rpc_check_similar_party', { p_name: name, p_phone: phone, p_party_type: pType });
        const matches = simRes?.data?.matches || (Array.isArray(simRes?.data) ? simRes.data : []);
        if (matches.length > 0) {
          const namesTxt = matches.slice(0, 3).map(m => m.name + (m.phone ? ' (' + m.phone + ')' : '')).join('، ');
          if (!(await skyConfirm(`تنبيه: يوجد حساب مشابه مسجّل مسبقاً (${namesTxt}).\nهل تريد المتابعة وإضافة حساب جديد؟`))) return;
        }
      } catch {}
      const { error } = await sb.from('parties').insert({
        store_id: me.store_id,
        party_type: pType,
        name,
        phone,
        currency: document.getElementById('new-pt-curr').value,
        created_by: me.id
      });
      if (error) { toast(error.message, 'error'); return; }
      toast('تم حفظ الحساب ✓', 'success');
      document.getElementById('new-pt-name').value = '';
      document.getElementById('new-pt-phone').value = '';
      if (typeof broadcastStoreSync === 'function') broadcastStoreSync(['parties']);
      await refreshStoreData();
    }

    function openEditPartyCard(partyId) {
      if (me?.role !== 'owner') return;
      const p = partiesList.find(x => Number(x.id) === Number(partyId));
      if (!p) return;
      const card = document.getElementById('party-edit-card');
      document.getElementById('edit-pt-id').value = String(p.id);
      document.getElementById('edit-pt-name').value = p.name || '';
      document.getElementById('edit-pt-phone').value = p.phone || '';
      const typeLbl = p.party_type === 'customer' ? 'زبون' : 'مورد';
      const currLbl = p.currency === 'USD' ? 'دولار أمريكي ($)' : 'ليرة سورية (SYP)';
      const titleEl = document.getElementById('edit-pt-title');
      if (titleEl) titleEl.textContent = `✏️ تعديل بطاقة: ${p.name}`;
      const metaEl = document.getElementById('edit-pt-meta-note');
      if (metaEl) metaEl.textContent = `${typeLbl} • ${currLbl}`;
      card?.classList.remove('hidden');
      card?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      setTimeout(() => document.getElementById('edit-pt-name')?.focus(), 60);
    }

    function closeEditPartyCard() {
      document.getElementById('party-edit-card')?.classList.add('hidden');
      const idEl = document.getElementById('edit-pt-id');
      if (idEl) idEl.value = '';
      ['edit-pt-name', 'edit-pt-phone'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = '';
      });
    }

    async function saveEditedPartyCard() {
      if (me?.role !== 'owner') { toast('تعديل البطاقة متاح لصاحب المحل فقط', 'error'); return; }
      const pid = Number(document.getElementById('edit-pt-id')?.value || 0);
      const p = partiesList.find(x => Number(x.id) === pid);
      if (!p) { toast('الحساب غير موجود', 'error'); return; }
      const newName = (document.getElementById('edit-pt-name')?.value || '').trim().replace(/\s+/g, ' ');
      const newPhone = (document.getElementById('edit-pt-phone')?.value || '').trim();
      if (!newName) { toast('يرجى إدخال اسم الحساب', 'error'); return; }

      const nameChanged = newName.toLowerCase() !== String(p.name || '').trim().replace(/\s+/g, ' ').toLowerCase();
      if (nameChanged) {
        try {
          const simRes = await sb.rpc('rpc_check_similar_party', { p_name: newName, p_phone: newPhone, p_party_type: p.party_type });
          const rawMatches = simRes?.data?.matches || (Array.isArray(simRes?.data) ? simRes.data : []);
          const otherMatches = rawMatches.filter(m => Number(m.id) !== pid);
          if (otherMatches.length > 0) {
            const namesTxt = otherMatches.slice(0, 3).map(m => m.name + (m.phone ? ' (' + m.phone + ')' : '')).join('، ');
            if (!(await skyConfirm(`تنبيه: يوجد حساب مشابه مسجّل مسبقاً (${namesTxt}).
هل تريد اعتماد الاسم الجديد؟`))) return;
          }
        } catch {}
      }

      const btn = document.getElementById('btn-save-edit-pt');
      if (btn) btn.disabled = true;
      let error = null;
      try {
        const res = await sb.rpc('rpc_update_party_card', {
          p_party_id: pid,
          p_name: newName,
          p_phone: newPhone
        });
        error = res.error;
      } catch (err) {
        error = { message: err?.message || 'تعذّر الاتصال بالسيرفر' };
      } finally {
        if (btn) btn.disabled = false;
      }
      if (error) { toast(error.message, 'error'); return; }
      toast(`تم تحديث بطاقة "${newName}" بنجاح ✓`, 'success');
      closeEditPartyCard();
      if (typeof broadcastStoreSync === 'function') broadcastStoreSync(['parties']);
      await refreshStoreData();
    }

    async function saveStoreRate() {
      const r = parseNum(document.getElementById('st-rate-inp').value);
      const prRawStr = (document.getElementById('st-pricing-rate-inp')?.value || '').trim();
      const prVal = prRawStr ? parseNum(prRawStr) : 0;
      const clearPr = !prRawStr || prVal <= 0;
      const pmode = document.getElementById('st-pricing-mode')?.value || null;
      const autoFx = document.getElementById('st-auto-reval-fx') ? Boolean(document.getElementById('st-auto-reval-fx').checked) : false;
      const rStep = Math.max(1, Math.round(parseNum(document.getElementById('st-round-step')?.value) || storeCfg.rounding_step || 100));
      const wStep = Math.max(1, Math.round(parseNum(document.getElementById('st-wh-round-step')?.value) || storeCfg.wholesale_rounding_step || rStep));
      const rMode = document.getElementById('st-round-mode')?.value || storeCfg.rounding_mode || 'nearest';

      let res = await sb.rpc('rpc_update_exchange_rate', {
        p_new_rate: r,
        p_pricing_mode: pmode,
        p_auto_revalue_fx: autoFx,
        p_rounding_step: rStep,
        p_wholesale_rounding_step: wStep,
        p_rounding_mode: rMode,
        p_pricing_exchange_rate: clearPr ? null : prVal,
        p_clear_pricing_rate: clearPr
      });
      if (res.error && /rpc_update_exchange_rate|function|schema cache|p_pricing_exchange_rate/i.test(res.error.message || '')) {
        res = await sb.rpc('rpc_update_exchange_rate', {
          p_new_rate: r,
          p_pricing_mode: pmode,
          p_auto_revalue_fx: autoFx,
          p_rounding_step: rStep,
          p_wholesale_rounding_step: wStep,
          p_rounding_mode: rMode
        });
      }
      const { data, error } = res;
      if (error) { toast(error.message, 'error'); return; }
      pendingFxRevalReqId = null;
      const fxDone = data?.fx_revaluation?.posted;
      toast(fxDone ? `تم اعتماد سعر الصرف وتسوية فروقات الليرة تلقائياً (${data.fx_revaluation.doc_no}) ✓` : 'تم اعتماد سعر الصرف وسياسة التسعير ✓', 'success');
      if (typeof broadcastStoreSync === 'function') broadcastStoreSync(['settings', 'items', 'cash']);
      await refreshStoreData();
      if (activeStoreSec === 'manage') await loadFxAndClosingsPanel();
      if (activeStoreSec === 'items') {
        if (activeItemsSub === 'pricing_bench') renderPricingWorkbench();
        else if (activeItemsSub === 'pricing_custom_list') renderCustomPriceListScreen();
      }
    }

    async function saveStoreBranding() {
      const btn = document.getElementById('btn-save-branding');
      if (btn) btn.disabled = true;
      let error = null;
      try {
        const __res = await sb.rpc('rpc_update_store_branding', {
          p_shop_name: document.getElementById('st-brand-name')?.value.trim() || null,
          p_shop_phone: document.getElementById('st-brand-phone')?.value.trim() || '',
          p_shop_address: document.getElementById('st-brand-address')?.value.trim() || '',
          p_shop_footer: document.getElementById('st-brand-footer')?.value.trim() || ''
        });
          error = __res.error;
      } catch (err) {
        error = { message: err?.message || 'تعذّر الاتصال بالسيرفر' };
      } finally {
        if (btn) btn.disabled = false;
      }
      if (error) { toast(error.message, 'error'); return; }
      toast('تم حفظ إعدادات ترويسة المحل (PDF) ✓', 'success');
      if (typeof broadcastStoreSync === 'function') broadcastStoreSync(['settings']);
      await refreshStoreData();
    }

    async function exportStoreBackupJson() {
      const btn = document.getElementById('btn-export-backup');
      if (btn) btn.disabled = true;
      let data = null, error = null;
      try {
        const __res = await sb.rpc('rpc_export_store_backup');
          data = __res.data; error = __res.error;
      } catch (err) {
        error = { message: err?.message || 'تعذّر الاتصال بالسيرفر' };
      } finally {
        if (btn) btn.disabled = false;
      }
      if (error || !data) { toast('تعذّر إنشاء النسخة الاحتياطية: ' + (error?.message || ''), 'error'); return; }
      try {
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `backup_store_${me.store_id}_${todayIso()}.json`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        toast('تم تحميل النسخة الاحتياطية بنجاح ✓', 'success');
      } catch {
        toast('تعذّر حفظ الملف على هذا المتصفح', 'error');
      }
    }

    let pendingRestoreBackupPayload = null;

    function triggerRestoreBackupFilePicker() {
      if (me?.role !== 'owner') { toast('استعادة النسخة الاحتياطية متاحة لصاحب المحل فقط', 'error'); return; }
      const inp = document.getElementById('inp-restore-backup-file');
      if (!inp) return;
      inp.value = '';
      inp.click();
    }

    function cancelRestoreStoreBackup() {
      pendingRestoreBackupPayload = null;
      const inp = document.getElementById('inp-restore-backup-file');
      if (inp) inp.value = '';
      document.getElementById('restore-backup-preview-box')?.classList.add('hidden');
    }

    async function onRestoreBackupFileChosen(ev) {
      const file = ev?.target?.files?.[0];
      if (!file) return;
      try {
        const rawText = await file.text();
        const parsed = JSON.parse(rawText);
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
          toast('ملف النسخة الاحتياطية غير صالح — يجب أن يكون بصيغة JSON معتمدة من النظام', 'error');
          cancelRestoreStoreBackup();
          return;
        }
        const root = (parsed.tables && typeof parsed.tables === 'object')
          ? parsed.tables
          : ((parsed.backup && typeof parsed.backup === 'object') ? parsed.backup : parsed);
        const hasKnownSection = ['items', 'parties', 'invoices', 'vouchers', 'journal_entries', 'accounts', 'store_settings', 'cashboxes'].some(k => k in root);
        if (!hasKnownSection) {
          toast('هذا الملف لا يحتوي على جداول نسخة احتياطية صالحة للمحل', 'error');
          cancelRestoreStoreBackup();
          return;
        }

        pendingRestoreBackupPayload = parsed;
        const cntOf = k => Array.isArray(root[k]) ? root[k].length : null;
        const metaParts = [];
        const exportedAt = parsed.exported_at || parsed.created_at || root.exported_at || root.created_at || '';
        const ssRow = Array.isArray(root.store_settings) ? root.store_settings[0] : root.store_settings;
        const shopLabel = parsed.store_name || ssRow?.shop_name || root.store_name || root.store?.name || '';
        if (shopLabel) metaParts.push(`المحل في النسخة: ${shopLabel}`);
        if (exportedAt) metaParts.push(`تاريخ النسخة: ${String(exportedAt).slice(0, 19).replace('T', ' ')}`);

        const counts = [
          ['المواد', cntOf('items')],
          ['الزبائن والموردون', cntOf('parties')],
          ['الفواتير', cntOf('invoices')],
          ['السندات', cntOf('vouchers')],
          ['القيود', cntOf('journal_entries')]
        ].filter(([, c]) => c !== null).map(([lbl, c]) => `${lbl}: ${fmt(c, 0)}`);
        if (counts.length) metaParts.push(counts.join(' • '));
        metaParts.push('تنبيه: سيتم مسح بيانات المحل الحالية واستبدالها بالكامل بمحتوى هذه النسخة.');

        document.getElementById('restore-backup-file-title').textContent = `📄 الملف المختار: ${file.name}`;
        document.getElementById('restore-backup-summary').textContent = metaParts.join(' — ');
        document.getElementById('restore-backup-preview-box')?.classList.remove('hidden');
      } catch {
        toast('تعذّر قراءة ملف JSON — تأكد من سلامة الملف', 'error');
        cancelRestoreStoreBackup();
      }
    }

    async function confirmRestoreStoreBackup() {
      if (me?.role !== 'owner') { toast('غير مصرّح لك بهذه العملية', 'error'); return; }
      if (!pendingRestoreBackupPayload) { toast('اختر ملف النسخة الاحتياطية أولاً', 'error'); return; }

      const ok = await skyConfirm(
        'تحذير نهائي قبل الاستعادة:\nسيتم استبدال كافة بيانات المحل الحالية (المواد، الفواتير، السندات، الصناديق، الذمم، والقيود) بالنسخة الاحتياطية المختارة.\nهل أنت متأكد من المتابعة؟'
      );
      if (!ok) return;

      const btn = document.getElementById('btn-confirm-restore');
      if (btn) { btn.disabled = true; btn.textContent = 'جاري استعادة البيانات...'; }
      let data = null, error = null;
      try {
        const __res = await sb.rpc('rpc_restore_store_backup', { p_backup: pendingRestoreBackupPayload });
          data = __res.data; error = __res.error;
      } catch (err) {
        error = { message: err?.message || 'تعذّر الاتصال بالسيرفر' };
      } finally {
        if (btn) { btn.disabled = false; btn.textContent = '⚠️ تأكيد استعادة النسخة الآن'; }
      }

      if (error) {
        toast('فشلت استعادة النسخة الاحتياطية: ' + error.message, 'error');
        return;
      }

      cancelRestoreStoreBackup();
      toast('تمت استعادة النسخة الاحتياطية وتحديث كافة الأرصدة بنجاح ✓', 'success');
      await refreshStoreData();
      if (activeStoreSec === 'manage') await loadFxAndClosingsPanel();
    }

    function getAutoEmployeeUsername(rawInput) {
      return normalizeDigits(String(rawInput || '')).replace(/[^0-9]/g, '').slice(0, 10);
    }

    function updateEmpUsernamePreview() {
      const prevEl = document.getElementById('emp-user-preview');
      if (!prevEl) return;
      const raw = document.getElementById('emp-username')?.value || '';
      const finalUn = getAutoEmployeeUsername(raw);
      if (!finalUn) {
        prevEl.textContent = 'أدخل رقم موبايل الموظف من 10 خانات بأرقام إنكليزية (مثال: 0912345678)';
        prevEl.style.color = '';
      } else if (finalUn.length < 10) {
        prevEl.textContent = `المُدخل حالياً: ${finalUn} (${finalUn.length}/10 خانات — يرجى إكمال 10 أرقام)`;
        prevEl.style.color = 'var(--warning)';
      } else {
        prevEl.textContent = `✓ رقم الدخول المعتمد للموظف: ${finalUn} (فريد على مستوى النظام)`;
        prevEl.style.color = 'var(--pos)';
      }
    }

    async function createStoreEmployee() {
      const fn = document.getElementById('emp-full-name').value.trim();
      const un = getAutoEmployeeUsername(document.getElementById('emp-username').value);
      const pw = document.getElementById('emp-password').value.trim();
      if (!fn) { toast('أدخل اسم الموظف', 'error'); return; }
      if (!isValidMobile10(un)) { toast('رقم موبايل الموظف يجب أن يتكون من 10 خانات بأرقام إنكليزية فقط (مثال: 0912345678)', 'error'); return; }
      if (pw.length < 6) { toast('كلمة المرور يجب أن تكون 6 أحرف على الأقل', 'error'); return; }
      const btn = document.getElementById('btn-create-emp');
      if (btn) btn.disabled = true;
      let error = null;
      try {
        const res = await sb.rpc('rpc_create_employee_user', { p_full_name: fn, p_username: un, p_password: pw });
        error = res.error;
      } catch (err) {
        error = { message: err?.message || 'تعذّر الاتصال بالسيرفر' };
      } finally {
        if (btn) btn.disabled = false;
      }
      if (error) { toast(error.message, 'error'); return; }
      toast(`تم إنشاء حساب الموظف (${un}) ✓`, 'success');
      ['emp-full-name','emp-username','emp-password'].forEach(id => document.getElementById(id).value = '');
      updateEmpUsernamePreview();
      await refreshStoreData();
    }

    function openEmpPasswordReset(userId, empName) {
      document.getElementById('emp-pw-reset-id').value = userId;
      document.getElementById('emp-pw-reset-title').textContent = `🔑 تعيين كلمة مرور جديدة للموظف: ${empName}`;
      document.getElementById('emp-pw-reset-val').value = '';
      document.getElementById('emp-pw-reset-box')?.classList.remove('hidden');
      document.getElementById('emp-pw-reset-val')?.focus();
    }

    function closeEmpPasswordReset() {
      document.getElementById('emp-pw-reset-box')?.classList.add('hidden');
      document.getElementById('emp-pw-reset-id').value = '';
      document.getElementById('emp-pw-reset-val').value = '';
    }

    async function saveEmployeePasswordReset() {
      const userId = document.getElementById('emp-pw-reset-id')?.value || '';
      const newPw = (document.getElementById('emp-pw-reset-val')?.value || '').trim();
      if (!userId) return;
      if (newPw.length < 6) {
        toast('كلمة المرور يجب أن تكون 6 أحرف على الأقل', 'error');
        return;
      }
      const { error } = await sb.rpc('rpc_update_employee_user', { p_user_id: userId, p_new_password: newPw });
      if (error) { toast(error.message, 'error'); return; }
      toast('تم تحديث كلمة مرور الموظف بنجاح ✓', 'success');
      closeEmpPasswordReset();
    }

    async function toggleEmployeeActive(userId, nextAct) {
      const { error } = await sb.rpc('rpc_update_employee_user', { p_user_id: userId, p_is_active: nextAct });
      if (error) { toast(error.message, 'error'); return; }
      toast('تم تحديث حالة الموظف ✓', 'success');
      await refreshStoreData();
    }

    // ---------------- FINANCIAL REPORTS SUITE (التقارير المالية الـ 6 + الصرف والإقفال) ----------------
    function fmtSignedUsd(val, dec = 2) {
      const n = Number(val || 0);
      if (Math.abs(n) < 0.0005) return '$0';
      return `${n < 0 ? '-' : ''}$${fmt(Math.abs(n), dec)}`;
    }

    function getSmartReportCurrency() {
      return (storeCfg?.pricing_mode === 'linked_usd') ? 'USD' : 'SYP';
    }

    function syncCurrencyToggleBtn(btnId, curr) {
      const btn = document.getElementById(btnId);
      if (!btn) return;
      btn.textContent = curr === 'SYP' ? 'ل.س ⇄ $' : '$ ⇄ ل.س';
      btn.title = curr === 'SYP' ? 'المعروض بالليرة السورية — اضغط للعرض بالدولار' : 'المعروض بالدولار — اضغط للعرض بالليرة السورية';
    }

    function syncAllReportCurrButtons() {
      syncCurrencyToggleBtn('btn-ov-curr', ovDisplayCurr);
      syncCurrencyToggleBtn('btn-perf-curr', perfDisplayCurr);
      syncCurrencyToggleBtn('btn-top-curr', topDisplayCurr);
      syncCurrencyToggleBtn('btn-inc-curr', incDisplayCurr);
      syncCurrencyToggleBtn('btn-bs-curr', bsDisplayCurr);
      syncCurrencyToggleBtn('btn-dbt-curr', dbtDisplayCurr);
      syncCurrencyToggleBtn('btn-ssum-curr', ssumDisplayCurr);
      syncCurrencyToggleBtn('btn-vel-curr', velDisplayCurr);
    }

    function syncSmartCurrenciesFromStorePolicy(force = false) {
      const pmode = storeCfg?.pricing_mode || 'fixed_syp';
      if (!force && lastAppliedPricingModeForCurr === pmode) {
        syncAllReportCurrButtons();
        return;
      }
      lastAppliedPricingModeForCurr = pmode;
      const smart = getSmartReportCurrency();
      ovDisplayCurr = smart;
      perfDisplayCurr = smart;
      topDisplayCurr = smart;
      incDisplayCurr = smart;
      bsDisplayCurr = smart;
      dbtDisplayCurr = smart;
      ssumDisplayCurr = smart;
      velDisplayCurr = smart;
      syncAllReportCurrButtons();
    }

    function fmtReportMoney(usdVal, dispCurr, rate) {
      const n = Number(usdVal || 0);
      const r = Math.max(1, Number(rate || storeCfg.exchange_rate || 15000));
      if (dispCurr === 'SYP') {
        const s = Math.round(n * r);
        return `${s < 0 ? '-' : ''}${fmtSyp(Math.abs(s), 0)}`;
      }
      return fmtSignedUsd(n, 2);
    }

    function fmtReportMoneyHtml(usdVal, dispCurr, rate) {
      const n = Number(usdVal || 0);
      const r = Math.max(1, Number(rate || storeCfg.exchange_rate || 15000));
      if (dispCurr === 'SYP') {
        return fmtSypHtml(Math.round(n * r), 0);
      }
      return fmtUsdHtml(n, 2);
    }

    // ---------------- v75: NON-BLOCKING LAZY LOADER FOR OWNER REPORTS (app-reports.js) ----------------
    let reportsBundleState = 'idle'; // 'idle' | 'loading' | 'ready' | 'error' | 'version_mismatch'
    let reportsBundlePromise = null;
    let reportsGateSeq = 0;

    function isReportsBundleReady() {
      return Boolean(
        window.__skyReportsBundleReady
        && Number(window.__appReportsVersion) === APP_VERSION_NUM
        && typeof window.__skyRealShowCockpitHub === 'function'
        && typeof window.__skyRealOpenCockpitSub === 'function'
      );
    }

    function showReportsGateUI(mode = 'loading', pendingSub = 'hub') {
      const gate = document.getElementById('ck-reports-gate');
      const hub = document.getElementById('ck-hub');
      if (!gate) return;
      if (mode === 'hide') {
        gate.classList.add('hidden');
        gate.innerHTML = '';
        return;
      }
      hub?.classList.add('hidden');
      ['overview', 'performance', 'top_items', 'income', 'balance', 'debts', 'cashflow', 'sales_summary', 'stock_velocity', 'low_stock'].forEach(k => {
        document.getElementById('ck-sub-' + k)?.classList.add('hidden');
      });
      gate.classList.remove('hidden');
      if (mode === 'loading') {
        gate.innerHTML = `
          <div class="card" style="text-align:center;padding:28px 16px;">
            <div style="font-size:32px;margin-bottom:8px;">📊</div>
            <div class="font-bold" style="color:var(--secondary);margin-bottom:6px;">جاري تجهيز وحدة التقارير المالية...</div>
            <div class="text-xs text-muted">ثوانٍ معدودة وتفتح الشاشة تلقائياً</div>
          </div>`;
      } else if (mode === 'version_mismatch') {
        gate.innerHTML = `
          <div class="card" style="text-align:center;padding:24px 16px;border-color:var(--tone-red-bd);">
            <div style="font-size:32px;margin-bottom:8px;">🔄</div>
            <div class="font-bold" style="color:var(--danger);margin-bottom:6px;">تم اكتشاف اختلاف في إصدار ملف التقارير</div>
            <div class="text-xs text-muted mb-2">يجب تحديث الصفحة لتطابق جميع الملفات على الإصدار v${APP_VERSION_NUM}.</div>
            <button type="button" class="btn-primary" style="width:100%;" onclick="forceHardAppReload()">🔄 تحديث الواجهة الآن</button>
          </div>`;
      } else {
        const safeSub = escapeHtml(pendingSub || 'hub');
        gate.innerHTML = `
          <div class="card" style="text-align:center;padding:24px 16px;">
            <div style="font-size:32px;margin-bottom:8px;">⚠️</div>
            <div class="font-bold" style="color:var(--secondary);margin-bottom:6px;">تعذّر تحميل ملف التقارير المالية</div>
            <div class="text-xs text-muted mb-2">تحقّق من الاتصال بالإنترنت ثم أعد المحاولة</div>
            <button type="button" class="btn-primary" style="width:100%;" onclick="retryLoadReportsAndOpen('${safeSub}')">🔄 إعادة المحاولة</button>
          </div>`;
      }
    }

    function preloadOwnerReportsBundle(forceReload = false) {
      if (me?.role !== 'owner') return Promise.resolve(false);
      if (isReportsBundleReady()) {
        reportsBundleState = 'ready';
        return Promise.resolve(true);
      }
      if (reportsBundleState === 'version_mismatch' && !forceReload) {
        return Promise.resolve(false);
      }
      if (reportsBundlePromise && !forceReload) return reportsBundlePromise;

      reportsBundleState = 'loading';
      reportsBundlePromise = new Promise((resolve) => {
        const existing = document.getElementById('sky-reports-script');
        if (existing) existing.remove();
        const sc = document.createElement('script');
        sc.id = 'sky-reports-script';
        sc.src = `app-reports.js?v=${APP_VERSION_NUM}${forceReload ? '&t=' + Date.now() : ''}`;
        sc.async = true;
        sc.onload = () => {
          if (Number(window.__appReportsVersion) !== APP_VERSION_NUM) {
            reportsBundleState = 'version_mismatch';
            reportsBundlePromise = null;
            showVersionMismatchLockModal(`ملف التقارير (v${window.__appReportsVersion || '?'}) لا يطابق التطبيق (v${APP_VERSION_NUM})`);
            resolve(false);
            return;
          }
          reportsBundleState = 'ready';
          resolve(true);
        };
        sc.onerror = () => {
          reportsBundleState = 'error';
          reportsBundlePromise = null;
          resolve(false);
        };
        document.body.appendChild(sc);
      });
      return reportsBundlePromise;
    }

    async function ensureReportsAndNavigate(subKey = 'hub', fromPop = false) {
      if (me?.role !== 'owner') return;
      const mySeq = ++reportsGateSeq;
      if (isReportsBundleReady()) {
        showReportsGateUI('hide');
        if (subKey === 'hub') window.__skyRealShowCockpitHub(!fromPop);
        else window.__skyRealOpenCockpitSub(subKey, fromPop);
        return;
      }
      if (reportsBundleState === 'version_mismatch') {
        showReportsGateUI('version_mismatch', subKey);
        return;
      }
      showReportsGateUI('loading', subKey);
      const ok = await preloadOwnerReportsBundle(false);
      if (mySeq !== reportsGateSeq || activeStoreSec !== 'cockpit') return;
      if (ok && isReportsBundleReady()) {
        showReportsGateUI('hide');
        if (subKey === 'hub') window.__skyRealShowCockpitHub(!fromPop);
        else window.__skyRealOpenCockpitSub(subKey, fromPop);
      } else {
        showReportsGateUI(reportsBundleState === 'version_mismatch' ? 'version_mismatch' : 'error', subKey);
      }
    }

    async function retryLoadReportsAndOpen(subKey = 'hub') {
      if (reportsBundleState === 'version_mismatch') {
        forceHardAppReload();
        return;
      }
      const mySeq = ++reportsGateSeq;
      showReportsGateUI('loading', subKey);
      const ok = await preloadOwnerReportsBundle(true);
      if (mySeq !== reportsGateSeq || activeStoreSec !== 'cockpit') return;
      if (ok && isReportsBundleReady()) {
        showReportsGateUI('hide');
        if (subKey === 'hub') window.__skyRealShowCockpitHub(false);
        else window.__skyRealOpenCockpitSub(subKey, false);
      } else {
        showReportsGateUI(reportsBundleState === 'version_mismatch' ? 'version_mismatch' : 'error', subKey);
      }
    }

    function setCockpitHubTab(tab) {
      activeCockpitHubTab = (tab === 'inventory') ? 'inventory' : 'financial';
      document.getElementById('ck-hub-tab-financial')?.classList.toggle('active', activeCockpitHubTab === 'financial');
      document.getElementById('ck-hub-tab-inventory')?.classList.toggle('active', activeCockpitHubTab === 'inventory');
      document.getElementById('ck-hub-financial')?.classList.toggle('hidden', activeCockpitHubTab !== 'financial');
      document.getElementById('ck-hub-inventory')?.classList.toggle('hidden', activeCockpitHubTab !== 'inventory');
    }

    function showCockpitHub(pushHist = false) {
      if (isReportsBundleReady()) {
        showReportsGateUI('hide');
        window.__skyRealShowCockpitHub(pushHist);
        return;
      }
      ensureReportsAndNavigate('hub', !pushHist);
    }

    function openCockpitSub(subKey, fromPop = false) {
      if (isReportsBundleReady()) {
        showReportsGateUI('hide');
        window.__skyRealOpenCockpitSub(subKey, fromPop);
        return;
      }
      ensureReportsAndNavigate(subKey || 'hub', fromPop);
    }

    // --- 7) ⚖️ الصرف وإقفال الفترة داخل الإدارة (FX Revaluation + Fiscal Period Closing) ---
    async function loadFxAndClosingsPanel() {
      if (me?.role !== 'owner') return;
      const { data, error } = await sb.rpc('rpc_list_fx_and_closings', { p_limit: 40 });
      if (error || !data) {
        toast('تعذّر تحميل سجل الصرف والإقفالات: ' + (error?.message || 'لا توجد استجابة من السيرفر'), 'error');
        return;
      }

      const autoChk = document.getElementById('st-auto-reval-fx');
      const isAutoFxOn = Boolean(data.auto_revalue_fx);
      if (autoChk) autoChk.checked = isAutoFxOn;
      const autoBadge = document.getElementById('fx-auto-badge');
      if (autoBadge) {
        autoBadge.textContent = isAutoFxOn ? 'تلقائي مفعّل' : 'يدوي فقط';
        autoBadge.className = `badge ${isAutoFxOn ? 'badge-success' : 'badge-gray'}`;
      }

      const lockBadge = document.getElementById('cls-lock-badge');
      if (lockBadge) {
        if (data.lock_date) {
          lockBadge.textContent = `مقفل حتى ${data.lock_date}`;
          lockBadge.className = 'badge badge-warning num';
        } else {
          lockBadge.textContent = 'مفتوح';
          lockBadge.className = 'badge badge-info';
        }
      }

      const revals = Array.isArray(data.fx_revaluations) ? data.fx_revaluations : [];
      const fxTb = document.getElementById('fx-log-tbody');
      if (fxTb) {
        fxTb.innerHTML = revals.length ? revals.map(r => {
          const dv = Number(r.total_diff_usd || 0);
          return `
            <tr>
              <td class="num font-bold">${escapeHtml(r.doc_no)}</td>
              <td class="num text-xs">${escapeHtml(r.reval_date)}</td>
              <td class="num">${fmt(r.applied_rate, 0)}</td>
              <td class="num">${fmt(r.lines_count, 0)}</td>
              <td class="num font-bold" style="color:${dv < 0 ? 'var(--danger)' : 'var(--pos)'};">${dv >= 0 ? '+' : '-'}$${fmt(Math.abs(dv), 2)}</td>
            </tr>
          `;
        }).join('') : '<tr><td colspan="5" class="text-muted" style="text-align:center;">لا توجد تسويات صرف مسجّلة</td></tr>';
      }

      const closings = Array.isArray(data.fiscal_closings) ? data.fiscal_closings : [];
      const latestPostedId = closings.find(c => c.status === 'posted')?.id || null;
      const clsTb = document.getElementById('cls-log-tbody');
      if (clsTb) {
        clsTb.innerHTML = closings.length ? closings.map(c => {
          const tName = c.target_account_code === '31000' ? 'رأس المال' : 'الأرباح المدوّرة';
          const act = c.status !== 'posted'
            ? '<span class="badge badge-gray">تم فتحها</span>'
            : (c.id === latestPostedId
                ? `<button type="button" class="btn-outline btn-sm" onclick="reopenLastFiscalPeriod('${escapeHtml(c.doc_no)}')">↩️ فكّ آخر إقفال</button>`
                : '<span class="badge badge-info">مقفلة</span>');
          return `
            <tr>
              <td class="num font-bold">${escapeHtml(c.doc_no)}</td>
              <td class="num text-xs">${escapeHtml(c.closing_date)}</td>
              <td class="num font-bold">${fmtSignedUsd(c.net_profit_usd, 2)}</td>
              <td>${tName}</td>
              <td>${act}</td>
            </tr>
          `;
        }).join('') : '<tr><td colspan="5" class="text-muted" style="text-align:center;">لا توجد إقفالات سابقة</td></tr>';
      }
    }

    async function previewFxRevaluation() {
      if (me?.role !== 'owner') return;
      const btn = document.getElementById('btn-fx-preview');
      if (btn) btn.disabled = true;
      let data = null, error = null;
      try {
        const __res = await sb.rpc('rpc_preview_fx_revaluation', { p_new_rate: null, p_as_of_date: null });
          data = __res.data; error = __res.error;
      } catch (err) {
        error = { message: err?.message || 'تعذّر الاتصال بالسيرفر' };
      } finally {
        if (btn) btn.disabled = false;
      }
      if (error) { toast(error.message, 'error'); return; }

      const wrap = document.getElementById('fx-preview-wrap');
      const sumEl = document.getElementById('fx-preview-summary');
      const tb = document.getElementById('fx-preview-tbody');
      wrap?.classList.remove('hidden');

      const items = Array.isArray(data?.items) ? data.items : [];
      const netD = Number(data?.net_diff_usd || 0);
      sumEl.classList.remove('over', 'short');
      if (!items.length) {
        sumEl.innerHTML = `<span>✅ أرصدة الليرة متطابقة تماماً مع سعر الصرف الحالي (${fmtSyp(data?.rate || storeCfg.exchange_rate, 0)})</span>`;
        tb.innerHTML = '<tr><td colspan="5" class="text-muted" style="text-align:center;">لا توجد فروقات صرف مفتوحة</td></tr>';
        return;
      }
      sumEl.classList.add(netD >= 0 ? 'over' : 'short');
      sumEl.innerHTML = `<span>صافي فرق الصرف (${items.length} بنود بسعر ${fmt(data.rate, 0)}):</span><span class="num">${netD >= 0 ? '+' : '-'}$${fmt(Math.abs(netD), 2)}</span>`;
      tb.innerHTML = items.map(it => {
        const dv = Number(it.diff_usd || 0);
        return `
          <tr>
            <td class="font-bold">${escapeHtml(it.label)}</td>
            <td class="num">${escapeHtml(fmtSyp(it.net_syp, 0))}</td>
            <td class="num">$${fmt(it.book_usd, 2)}</td>
            <td class="num">$${fmt(it.target_usd, 2)}</td>
            <td class="num font-bold" style="color:${dv < 0 ? 'var(--danger)' : 'var(--pos-strong)'};">${dv >= 0 ? '+' : '-'}$${fmt(Math.abs(dv), 2)}</td>
          </tr>
        `;
      }).join('');
    }

    async function runFxRevaluationNow() {
      if (me?.role !== 'owner') return;
      const btn = document.getElementById('btn-fx-apply');
      const runRes = await runIdempotentRpc('fx_reval', 'rpc_revalue_syp_balances', {
        p_new_rate: null,
        p_as_of_date: null,
        p_notes: 'تسوية فروقات صرف يدوية'
      }, { label: 'إعادة تقييم الصرف', btn });
      if (!runRes || runRes.locked || runRes.aborted) return;
      const data = runRes.data;
      if (!runRes.ok) { toast(runRes.error?.message || 'تعذّر إعادة التقييم', 'error'); return; }
      pendingFxRevalReqId = null;
      if (!data?.posted) {
        toast('لا توجد فروقات صرف تحتاج لتسوية ✓', 'info');
      } else {
        toast(`تم تسوية فروقات أرصدة الليرة بنجاح (${data.doc_no}) ✓`, 'success');
      }
      document.getElementById('fx-preview-wrap')?.classList.add('hidden');
      await loadFxAndClosingsPanel();
      await refreshAfterTransaction({ items: false, invoices: false });
    }

    async function previewFiscalClose() {
      if (me?.role !== 'owner') return;
      const cDate = document.getElementById('cls-date')?.value || '';
      const targetCode = document.getElementById('cls-target')?.value || '33000';
      const closeDraw = Boolean(document.getElementById('cls-close-draw')?.checked);
      if (!cDate) { toast('يرجى تحديد تاريخ الإقفال أولاً', 'error'); return; }
      const btn = document.getElementById('btn-preview-close');
      const box = document.getElementById('cls-preview-box');
      if (btn) btn.disabled = true;
      let data = null, error = null;
      try {
        const __res = await sb.rpc('rpc_preview_fiscal_close', {
          p_closing_date: cDate,
          p_target_account_code: targetCode,
          p_close_owner_draw: closeDraw,
          p_closing_rate: null
        });
        data = __res.data; error = __res.error;
      } catch (err) {
        error = { message: err?.message || 'تعذّر الاتصال بالسيرفر' };
      } finally {
        if (btn) btn.disabled = false;
      }
      if (error || !data) { toast('تعذّر معاينة الإقفال: ' + (error?.message || 'خطأ'), 'error'); return; }
      if (!box) return;
      const targetLbl = data.target_account_code === '31000' ? 'رأس المال' : 'الأرباح المدوّرة';
      const warnHtml = data.warning
        ? `<div class="mb-1" style="color:var(--danger);font-weight:800;">⚠️ ${escapeHtml(data.warning)}</div>`
        : `<div class="mb-1" style="color:var(--pos);font-weight:800;">✅ جاهز للإقفال حتى ${escapeHtml(data.closing_date)} (صرف: ${fmt(data.applied_rate, 0)} ل.س)</div>`;
      box.innerHTML = `
        ${warnHtml}
        <div>• إيرادات الفترة: <strong class="num">${fmtSignedUsd(data.revenue_total_usd, 2)}</strong> • المصاريف والتكلفة: <strong class="num">${fmtSignedUsd(data.expense_total_usd, 2)}</strong></div>
        <div>• أثر تقييم الصرف المفتوح (${fmt(data.fx_lines_count, 0)} بند): <strong class="num">${fmtSignedUsd(data.fx_diff_usd, 2)}</strong></div>
        <div>• صافي النتيجة المترحلة إلى (${targetLbl}): <strong class="num" style="color:${Number(data.net_profit_usd) < 0 ? 'var(--danger)' : 'var(--pos)'};">${fmtSignedUsd(data.net_profit_usd, 2)}</strong></div>
        ${data.close_owner_draw ? `<div>• مسحوبات المالك التي ستُقفل: <strong class="num">${fmtSignedUsd(data.owner_draw_usd, 2)}</strong></div>` : ''}
      `;
      box.classList.remove('hidden');
    }

    async function runCloseFiscalPeriod() {
      if (me?.role !== 'owner') return;
      const cDate = document.getElementById('cls-date')?.value || '';
      const targetCode = document.getElementById('cls-target')?.value || '33000';
      const closeDraw = Boolean(document.getElementById('cls-close-draw')?.checked);
      const notes = (document.getElementById('cls-notes')?.value || '').trim();
      if (!cDate) { toast('يرجى تحديد تاريخ الإقفال', 'error'); return; }

      const targetLbl = targetCode === '31000' ? 'رأس المال' : 'الأرباح المدوّرة';
      const ok = await skyConfirm(
        `تأكيد إقفال الأرباح وقفل الفترة حتى تاريخ (${cDate}):\n• سيتم تسوية فروقات الصرف تلقائياً أولاً\n• ترحيل صافي الربح إلى: ${targetLbl}\n• منع تعديل أو إلغاء أي مستند بتاريخ ${cDate} أو قبله\nهل تريد المتابعة؟`
      );
      if (!ok) return;

      const btn = document.getElementById('btn-close-period');
      const runRes = await runIdempotentRpc('close_period', 'rpc_close_fiscal_period', {
        p_closing_date: cDate,
        p_target_account_code: targetCode,
        p_close_owner_draw: closeDraw,
        p_notes: notes
      }, { label: 'إقفال الفترة المالية', btn });
      if (!runRes || runRes.locked || runRes.aborted) return;
      const data = runRes.data;
      if (!runRes.ok) { toast(runRes.error?.message || 'تعذّر إقفال الفترة', 'error'); return; }
      pendingClosePeriodReqId = null;
      document.getElementById('cls-notes').value = '';
      toast(`تم إقفال الفترة (${data.doc_no}) بنجاح — صافي الربح: ${fmtSignedUsd(data.net_profit_usd, 2)} ✓`, 'success');
      await loadFxAndClosingsPanel();
      await refreshStoreData();
    }

    async function reopenLastFiscalPeriod(docNo) {
      const reason = await skyPrompt(`فكّ آخر إقفال مالي (${docNo}) — اكتب سبب إعادة الفتح:`);
      if (!reason || !reason.trim()) return;
      const repRes = await guardAccountingPost('reopen_cls_' + (docNo || 'last'), 'فك الإقفال المالي ' + (docNo || ''), () =>
        sb.rpc('rpc_reopen_last_fiscal_period', { p_reason: reason.trim() })
      );
      if (repRes.locked || repRes.aborted) return;
      const data = repRes.data;
      if (!repRes.ok) { toast(repRes.error?.message || 'تعذّر فك الإقفال', 'error'); return; }
      toast(`تم فكّ الإقفال (${data.reopened_doc_no}) وإعادة فتح الفترة ✓`, 'success');
      await loadFxAndClosingsPanel();
      await refreshStoreData();
    }

    function applyEmployeeUiRules() {
      const lockPrice = (me?.role === 'employee' && storeCfg.employee_can_edit_price === false);
      const priceInp = document.getElementById('inv-price');
      if (priceInp) {
        priceInp.readOnly = lockPrice;
        priceInp.title = lockPrice ? 'تعديل السعر الرسمي مقفول للموظف من إعدادات المحل' : '';
      }
      const discInp = document.getElementById('inv-discount');
      if (discInp) {
        discInp.readOnly = lockPrice;
        if (lockPrice && discInp.value) discInp.value = '';
        discInp.title = lockPrice ? 'الحسم مقفول للموظف عند قفل تعديل الأسعار' : '';
      }
    }

    async function mergeItemsExtraMeta(list) {
      if (!Array.isArray(list) || !list.length) return list;
      try {
        const res = await sb.rpc('rpc_get_items_extra_meta');
        if (!res?.error && res?.data && typeof res.data === 'object') {
          const subMap = {};
          (Array.isArray(res.data.sub_units) ? res.data.sub_units : []).forEach(r => { subMap[r.id] = r; });
          const dtMap = {};
          (Array.isArray(res.data.last_purchase_dates) ? res.data.last_purchase_dates : []).forEach(r => { dtMap[r.item_id] = r.last_purchase_date; });
          list.forEach(it => {
            const sm = subMap[it.id];
            if (sm) {
              it.pieces_per_unit = sm.pieces_per_unit != null ? Number(sm.pieces_per_unit) : null;
              it.sub_unit_name = sm.sub_unit_name || 'قطعة';
              it.sub_unit_retail_syp = Number(sm.sub_unit_retail_syp || 0);
            }
            if (dtMap[it.id]) {
              it.last_purchase_date = dtMap[it.id];
            }
          });
        }
      } catch {}
      return list;
    }

    async function refreshStoreData() {
      const safeReq = (p) => Promise.resolve(p).catch(err => ({ data: null, error: { message: err?.message || 'تعذّر الاتصال بالسيرفر' } }));
      const [sysRes, ssRes, cbRes, itRes, ptRes, pbRes, pliRes, accRes, invRes, catRes, unitRes] = await Promise.all([
        safeReq(sb.rpc('rpc_get_system_status')),
        safeReq(sb.from('store_settings').select('*').eq('store_id', me.store_id).maybeSingle()),
        safeReq(sb.from('cashboxes').select('*').eq('store_id', me.store_id)),
        safeReq(sb.rpc('rpc_get_items_catalog')),
        safeReq(fetchAllRows('parties', me.store_id, 'name', true)),
        safeReq(sb.rpc('rpc_get_party_balances')),
        safeReq(sb.rpc('rpc_get_party_last_invoices')),
        safeReq(sb.from('accounts').select('*').eq('store_id', me.store_id).eq('is_expense_item', true).order('code')),
        safeReq((() => { const df = document.getElementById('inv-log-from')?.value || serverTodayStr || todayIso(); const dt = document.getElementById('inv-log-to')?.value || serverTodayStr || todayIso(); let q = sb.from('invoices').select('*').eq('store_id', me.store_id); if (df) q = q.gte('invoice_date', df); if (dt) q = q.lte('invoice_date', dt); return q.order('invoice_date', { ascending: false }).order('id', { ascending: false }).limit(120); })()),
        safeReq(sb.from('categories').select('*').eq('store_id', me.store_id).order('name')),
        safeReq(sb.from('units').select('*').eq('store_id', me.store_id).order('name'))
      ]);

      // إعادة فحص الاشتراك أثناء العمل وإغلاق الجلسة فوراً عند انتهاء المدة أو الإيقاف
      if (!sysRes?.error && sysRes?.data) {
        const sysSt = sysRes.data;
        if (sysSt.server_today) serverTodayStr = String(sysSt.server_today).slice(0, 10);
        if (sysSt.business_type) storeBusinessType = sysSt.business_type;
        if (sysSt.support_phone) {
          globalSupportPhone = sysSt.support_phone;
          try { localStorage.setItem('sky_pos_support_phone', globalSupportPhone); } catch {}
        }
        const lockReason = evaluateStoreLockReason(sysSt);
        if (lockReason) {
          await sb.auth.signOut();
          showSubscriptionLockScreen(lockReason, sysSt);
          return;
        }
        applySystemBanners(sysSt);
      }
      if (typeof fetchCentralSeasonTheme === 'function') fetchCentralSeasonTheme();

      if (ssRes?.data) { storeCfg = ssRes.data; syncSmartCurrenciesFromStorePolicy(); }
      if (!cbRes?.error && Array.isArray(cbRes?.data)) {
        cashboxes = { SYP: 0, USD: 0 };
        cbRes.data.forEach(c => { cashboxes[c.currency] = Number(c.balance || 0); });
      } else if (cbRes?.error) {
        toast('تعذّر تحديث أرصدة الصناديق — تم الإبقاء على آخر أرصدة محمّلة', 'error');
      }
      if (!itRes?.error && Array.isArray(itRes?.data)) itemsList = await mergeItemsExtraMeta(itRes.data);

      const prevPartyBal = {};
      partiesList.forEach(p => { prevPartyBal[p.id] = { balance: p.balance ?? 0, balance_usd: p.balance_usd ?? 0, last_invoice_date: p.last_invoice_date || null }; });
      const balMap = {};
      const pbOk = !pbRes?.error && Array.isArray(pbRes?.data);
      if (pbOk) {
        pbRes.data.forEach(row => {
          balMap[row.party_id] = {
            balance: Number(row.balance_orig ?? 0),
            balance_usd: Number(row.balance_usd ?? 0)
          };
        });
      } else if (pbRes?.error) {
        toast('تعذّر تحديث أرصدة الذمم — تم الإبقاء على آخر أرصدة معروفة', 'error');
      }
      const lastInvMap = {};
      const pliOk = !pliRes?.error && Array.isArray(pliRes?.data);
      if (pliOk) {
        pliRes.data.forEach(row => {
          if (row?.party_id) lastInvMap[row.party_id] = row.last_invoice_date || null;
        });
      }
      if (!ptRes?.error && Array.isArray(ptRes?.data)) {
        partiesList = ptRes.data.map(p => ({
          ...p,
          balance: pbOk ? (balMap[p.id]?.balance ?? 0) : (prevPartyBal[p.id]?.balance ?? 0),
          balance_usd: pbOk ? (balMap[p.id]?.balance_usd ?? 0) : (prevPartyBal[p.id]?.balance_usd ?? 0),
          last_invoice_date: pliOk ? (lastInvMap[p.id] || null) : (prevPartyBal[p.id]?.last_invoice_date || null)
        }));
      }

      expenseCats = accRes.data || [];
      invoicesList = invRes.data || [];
      categoriesList = (!catRes?.error && Array.isArray(catRes?.data)) ? catRes.data : [];
      unitsList = (!unitRes?.error && Array.isArray(unitRes?.data)) ? unitRes.data : [];

      document.getElementById('hdr-title').textContent = storeCfg.shop_name || 'SMART SHOP POS';
      document.getElementById('hdr-val-1').innerHTML = fmtSypHtml(cashboxes.SYP, 0);
      document.getElementById('hdr-val-2').innerHTML = fmtUsdHtml(cashboxes.USD, 3);
      renderHeaderRateCard();
      setFormattedNumInput('st-rate-inp', storeCfg.exchange_rate);
      const prInpEl = document.getElementById('st-pricing-rate-inp');
      if (prInpEl && document.activeElement !== prInpEl) {
        if (Number(storeCfg.pricing_exchange_rate || 0) > 0) setFormattedNumInput(prInpEl, storeCfg.pricing_exchange_rate);
        else prInpEl.value = '';
      }
      const pmSel = document.getElementById('st-pricing-mode');
      if (pmSel && storeCfg.pricing_mode) pmSel.value = storeCfg.pricing_mode;
      const autoFxChk = document.getElementById('st-auto-reval-fx');
      if (autoFxChk) autoFxChk.checked = Boolean(storeCfg.auto_revalue_fx);
      setFormattedNumInput('st-round-step', storeCfg.rounding_step || 100);
      setFormattedNumInput('st-wh-round-step', storeCfg.wholesale_rounding_step || storeCfg.rounding_step || 100);
      const rmSel = document.getElementById('st-round-mode');
      if (rmSel) rmSel.value = storeCfg.rounding_mode || 'nearest';
      const shopNameLbl = document.getElementById('st-shop-name-lbl');
      if (shopNameLbl) shopNameLbl.textContent = storeCfg.shop_name || 'SMART SHOP POS';
      const bn = document.getElementById('st-brand-name');
      if (bn) bn.value = storeCfg.shop_name || '';
      const bp = document.getElementById('st-brand-phone');
      if (bp) bp.value = storeCfg.shop_phone || '';
      const ba = document.getElementById('st-brand-address');
      if (ba) ba.value = storeCfg.shop_address || '';
      const bf = document.getElementById('st-brand-footer');
      if (bf) bf.value = storeCfg.shop_footer || 'شكراً لتعاملكم معنا';

      applyEmployeeUiRules();
      applyBusinessTypeUIHints();
      renderCategoriesUI();
      renderUnitsUI();
      onInvTypeSwitch();
      filterInvItemSelect();
      renderInvoicesLog();
      populateCashboxSelectors();
      renderStoreItemsStock();
      renderItemCardsTable();
      updateLowStockAlertBadges();
      filterLedgerItemSelect();
      renderPartiesDirectory();
      populateStatementPartySelect();
      if (me?.role === 'owner') { populateDiscountPartySelect(); populateBadDebtSelectors(); }
      if (activeStoreSec === 'cockpit' && activeCockpitSub === 'low_stock') loadLowStockItems();
      if (activeStoreSec === 'items' && activeItemsSub === 'ledger') loadItemLedger();

      if (activeStoreSec === 'cashbox' && activeCashboxSub === 'statement') {
        loadCashboxStatement();
      }
      if (activeStoreSec === 'parties' && activePartiesSub === 'statement') {
        loadPartyStatement();
      }
      if (me?.role === 'owner') {
        populateAuditSelectors();
        if (activeStoreSec === 'audit' && activeAuditSub === 'logs') loadAuditLogs();
      }

      if (me.role === 'owner') {
        const stRes = await sb.from('user_profiles').select('*').eq('store_id', me.store_id).eq('role', 'employee');
        staffList = stRes.data || [];
        updateEmpUsernamePreview();
        document.getElementById('st-emp-tbody').innerHTML = staffList.map(u => {
          const safeName = escapeHtml(String(u.full_name || '')).replace(/'/g, '&#39;');
          return `
          <tr>
            <td class="font-bold">${escapeHtml(u.full_name)}</td>
            <td dir="ltr">${escapeHtml(u.username)}</td>
            <td><span class="badge ${u.is_active ? 'badge-info' : 'badge-danger'}">${u.is_active ? 'فعّال' : 'موقوف'}</span></td>
            <td class="flex gap-1">
              <button type="button" class="btn-outline btn-sm" onclick="openEmpPasswordReset('${u.id}', '${safeName}')">🔑 كلمة السر</button>
              <button type="button" class="btn-outline btn-sm" onclick="toggleEmployeeActive('${u.id}', ${( !u.is_active ).toString()})">${u.is_active ? 'إيقاف' : 'تفعيل'}</button>
            </td>
          </tr>
        `;
        }).join('') || '<tr><td colspan="4" class="text-muted" style="text-align:center;">لا يوجد موظفون بعد</td></tr>';
        const empFeed = document.getElementById('st-emp-feed');
        if (empFeed) {
          empFeed.innerHTML = staffList.map(u => {
            const safeName = escapeHtml(String(u.full_name || '')).replace(/'/g, '&#39;');
            return `
              <div class="itm-row-card ${u.is_active ? 'tone-ok' : 'tone-out'}">
                <div class="itm-row-l1">
                  <div class="itm-row-title-wrap">
                    <div class="itm-row-name">${escapeHtml(u.full_name)}</div>
                    <div class="itm-row-sub num" dir="ltr" style="text-align:right;">📱 ${escapeHtml(u.username)}</div>
                  </div>
                  <span class="itm-stock-pill ${u.is_active ? 'is-ok' : 'is-out'}">${u.is_active ? 'فعّال' : 'موقوف'}</span>
                </div>
                <div class="itm-row-l2">
                  <button type="button" class="itm-act-mini" onclick="openEmpPasswordReset('${u.id}', '${safeName}')">🔑 كلمة السر</button>
                  <button type="button" class="itm-act-mini" onclick="toggleEmployeeActive('${u.id}', ${(!u.is_active).toString()})">${u.is_active ? '⏸ إيقاف' : '▶ تفعيل'}</button>
                </div>
              </div>
            `;
          }).join('') || '<div class="text-muted text-sm" style="text-align:center;padding:14px;">لا يوجد موظفون مسجّلون بعد</div>';
        }
        if (activeStoreSec === 'manage') await loadFxAndClosingsPanel();
        if (activeStoreSec === 'cockpit' && activeCockpitSub === 'overview') await loadStoreCockpit();
      }
    }

    // تحديث جزئي سريع بعد الترحيل (الأرصدة المتأثرة فقط بدون إعادة جلب كافة الجداول)
    async function refreshAfterTransaction({ items = false, invoices = false } = {}) {
      const safeReq = (p) => Promise.resolve(p).catch(err => ({ data: null, error: { message: err?.message || 'تعذّر الاتصال بالسيرفر' } }));
      const tasks = [
        safeReq(sb.from('cashboxes').select('*').eq('store_id', me.store_id)),
        safeReq(sb.rpc('rpc_get_party_balances')),
        items ? safeReq(sb.rpc('rpc_get_items_catalog')) : Promise.resolve(null),
        invoices ? safeReq((() => { const df = document.getElementById('inv-log-from')?.value || serverTodayStr || todayIso(); const dt = document.getElementById('inv-log-to')?.value || serverTodayStr || todayIso(); let q = sb.from('invoices').select('*').eq('store_id', me.store_id); if (df) q = q.gte('invoice_date', df); if (dt) q = q.lte('invoice_date', dt); return q.order('invoice_date', { ascending: false }).order('id', { ascending: false }).limit(120); })()) : Promise.resolve(null),
        invoices ? safeReq(sb.rpc('rpc_get_party_last_invoices')) : Promise.resolve(null)
      ];
      const [cbRes, pbRes, itRes, invRes, pliRes] = await Promise.all(tasks);

      if (!cbRes?.error && Array.isArray(cbRes?.data)) {
        cashboxes = { SYP: 0, USD: 0 };
        cbRes.data.forEach(c => { cashboxes[c.currency] = Number(c.balance || 0); });
      } else if (cbRes?.error) {
        toast('تعذّر تحديث أرصدة الصناديق بسبب انقطاع الشبكة', 'error');
      }
      document.getElementById('hdr-val-1').innerHTML = fmtSypHtml(cashboxes.SYP, 0);
      document.getElementById('hdr-val-2').innerHTML = fmtUsdHtml(cashboxes.USD, 3);

      if (pbRes?.error) {
        toast('تعذّر تحديث أرصدة الذمم — تم الإبقاء على آخر أرصدة معروفة', 'error');
      } else if (Array.isArray(pbRes?.data)) {
        const balMap = {};
        pbRes.data.forEach(row => {
          balMap[row.party_id] = {
            balance: Number(row.balance_orig ?? 0),
            balance_usd: Number(row.balance_usd ?? 0)
          };
        });
        const lastInvMap = {};
        const pliOk = pliRes && !pliRes.error && Array.isArray(pliRes.data);
        if (pliOk) pliRes.data.forEach(r => { if (r?.party_id) lastInvMap[r.party_id] = r.last_invoice_date || null; });
        partiesList = partiesList.map(p => ({
          ...p,
          balance: balMap[p.id]?.balance ?? 0,
          balance_usd: balMap[p.id]?.balance_usd ?? 0,
          last_invoice_date: pliOk ? (lastInvMap[p.id] || null) : (p.last_invoice_date || null)
        }));
      }

      if (itRes?.data) {
        itemsList = await mergeItemsExtraMeta(itRes.data);
        filterInvItemSelect();
        renderStoreItemsStock();
        renderItemCardsTable();
        updateLowStockAlertBadges();
        filterLedgerItemSelect();
        if (activeStoreSec === 'cockpit' && activeCockpitSub === 'low_stock') loadLowStockItems();
        if (activeStoreSec === 'items' && activeItemsSub === 'ledger') loadItemLedger();
      }
      if (invRes?.data) {
        invoicesList = invRes.data;
        renderInvoicesLog();
      }

      onInvPartyChosen(false);
      populateCashboxSelectors();
      renderPartiesDirectory();

      invalidatePartyStatementCache();
      const bcastDomains = ['cash', 'parties'];
      if (items) bcastDomains.push('items', 'stock');
      if (invoices) bcastDomains.push('invoices');
      else bcastDomains.push('vouchers');
      if (typeof broadcastStoreSync === 'function') broadcastStoreSync(bcastDomains);

      if (activeStoreSec === 'cashbox' && activeCashboxSub === 'statement') loadCashboxStatement();
      if (activeStoreSec === 'parties' && activePartiesSub === 'statement') loadPartyStatement(true);
      if (me?.role === 'owner') {
        populateAuditSelectors();
        if (activeStoreSec === 'cockpit' && activeCockpitSub === 'overview') loadStoreCockpit();
        if (activeStoreSec === 'manage') loadFxAndClosingsPanel();
        if (activeStoreSec === 'audit' && activeAuditSub === 'logs') loadAuditLogs();
      }
    }

    async function refreshCurrentRoleData() {
      if (me?.role === 'super_admin') await loadSuperAdmin();
      else if (me) await refreshStoreData();
      toast('تم التحديث ✓', 'success');
    }

    // ---------------- PARTIES HUB, DIRECTORY & ACCOUNT STATEMENT ----------------
    function getVisibleParties() {
      if (me?.role === 'owner') return partiesList;
      return partiesList.filter(p => p.party_type === 'customer');
    }

    function showPartiesHub(pushHist = false) {
      activePartiesSub = 'hub';
      closeEditPartyCard();
      document.getElementById('parties-hub')?.classList.remove('hidden');
      document.getElementById('parties-add-hub')?.classList.add('hidden');
      document.getElementById('parties-sub-add-new')?.classList.add('hidden');
      document.getElementById('parties-sub-directory')?.classList.add('hidden');
      document.getElementById('parties-sub-statement')?.classList.add('hidden');
      document.getElementById('parties-sub-settlements')?.classList.add('hidden');
      const titleTxt = me?.role === 'owner' ? 'الزبائن والموردون' : 'الزبائن';
      document.getElementById('sub-screen-title').textContent = titleTxt;
      if (pushHist) pushAppHistoryState({ sec: 'parties', sub: 'hub', title: titleTxt });
    }

    function openPartiesSub(subKey, preselectPartyId = null, fromPop = false) {
      if (subKey === 'add') subKey = 'add_hub';
      let initialStlTab = 'discount';
      if (subKey === 'discount') { subKey = 'settlements'; initialStlTab = 'discount'; }
      else if (subKey === 'baddebt') { subKey = 'settlements'; initialStlTab = 'writeoff'; }
      if (subKey === 'settlements' && me?.role !== 'owner') subKey = 'add_hub';
      activePartiesSub = subKey;
      closeEditPartyCard();
      document.getElementById('parties-hub')?.classList.add('hidden');
      document.getElementById('parties-add-hub')?.classList.toggle('hidden', subKey !== 'add_hub');
      document.getElementById('parties-sub-add-new')?.classList.toggle('hidden', subKey !== 'add_new');
      document.getElementById('parties-sub-directory')?.classList.toggle('hidden', subKey !== 'directory');
      document.getElementById('parties-sub-statement')?.classList.toggle('hidden', subKey !== 'statement');
      document.getElementById('parties-sub-settlements')?.classList.toggle('hidden', subKey !== 'settlements');
      let titleTxt = 'الزبائن والموردون';
      if (subKey === 'add_hub') {
        titleTxt = me?.role === 'owner' ? 'إضافة ودليل الحسابات' : 'إضافة ودليل الزبائن';
        document.getElementById('sub-screen-title').textContent = titleTxt;
      } else if (subKey === 'add_new') {
        titleTxt = me?.role === 'owner' ? 'إضافة حساب جديد' : 'إضافة زبون جديد';
        document.getElementById('sub-screen-title').textContent = titleTxt;
        resetAddPartyForm();
      } else if (subKey === 'directory') {
        titleTxt = me?.role === 'owner' ? 'سجل الزبائن والموردين' : 'سجل الزبائن';
        document.getElementById('sub-screen-title').textContent = titleTxt;
        const sInp = document.getElementById('pt-dir-search');
        if (sInp) sInp.value = '';
        partyDirStaleOnly = false;
        syncPartyDirStaleUi();
        setPartyDirFilter('all');
      } else if (subKey === 'statement') {
        titleTxt = 'كشف حساب تفصيلي';
        document.getElementById('sub-screen-title').textContent = titleTxt;
        populateStatementPartySelect(preselectPartyId);
        loadPartyStatement();
      } else if (subKey === 'settlements') {
        titleTxt = 'تسويات وتصفية الذمم';
        document.getElementById('sub-screen-title').textContent = titleTxt;
        resetPaymentDiscountForm();
        resetBadDebtForms();
        setPartySettlementTab(initialStlTab);
      }
      if (!fromPop) {
        pushAppHistoryState({ sec: 'parties', sub: subKey, partyId: preselectPartyId, title: titleTxt });
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function setPartyDirFilter(flt) {
      partyDirFilter = flt;
      ['all', 'customer', 'supplier'].forEach(k => {
        document.getElementById('pt-flt-' + k)?.classList.toggle('active', k === flt);
      });
      renderPartiesDirectory();
    }

    function calcDaysSinceIsoDate(isoDate) {
      const s = String(isoDate || '').slice(0, 10);
      if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return null;
      const baseStr = serverTodayStr || todayIso();
      const [y1, m1, d1] = s.split('-').map(Number);
      const [y2, m2, d2] = baseStr.split('-').map(Number);
      const t1 = Date.UTC(y1, (m1 || 1) - 1, d1 || 1);
      const t2 = Date.UTC(y2, (m2 || 1) - 1, d2 || 1);
      return Math.max(0, Math.floor((t2 - t1) / 86400000));
    }

    function getPartyLastInvoiceBadge(p, forPdf = false) {
      const dt = p?.last_invoice_date ? String(p.last_invoice_date).slice(0, 10) : '';
      if (!dt) return { days: null, isStale: false, html: '<span class="text-xs text-muted">—</span>', pdfText: '—' };
      const days = calcDaysSinceIsoDate(dt);
      const bal = getPartyBalanceVal(p);
      const hasBal = Math.abs(bal) > 0.005;
      const isStale = hasBal && days !== null && days >= 14;
      const ageTxt = days === 0 ? 'اليوم' : (days === 1 ? 'أمس' : `منذ ${fmt(days, 0)} ي`);
      let cls = 'pt-age-ok';
      let prefix = '';
      if (days >= 30) { cls = 'pt-age-danger'; prefix = '🔴 '; }
      else if (days >= 14) { cls = 'pt-age-warn'; prefix = '⚠️ '; }
      if (forPdf) {
        return { days, isStale, html: `${escapeHtml(dt)} (${escapeHtml(ageTxt)})`, pdfText: `${dt} (${ageTxt})` };
      }
      return {
        days,
        isStale,
        html: `<span class="pt-age-wrap"><span class="num text-xs">${escapeHtml(dt)}</span><span class="pt-age-badge ${cls}">${prefix}${escapeHtml(ageTxt)}</span></span>`,
        pdfText: `${dt} (${ageTxt})`
      };
    }

    function syncPartyDirStaleUi() {
      document.getElementById('btn-pt-stale-flt')?.classList.toggle('active', partyDirStaleOnly);
      document.getElementById('pt-kpi-stale-btn')?.classList.toggle('active-stale', partyDirStaleOnly);
    }

    function togglePartyDirStaleFilter() {
      partyDirStaleOnly = !partyDirStaleOnly;
      syncPartyDirStaleUi();
      renderPartiesDirectory();
    }

    function renderPartiesDirectoryKpis(allVisible) {
      const activeCnt = allVisible.filter(p => Math.abs(getPartyBalanceVal(p)) > 0.005).length;
      let custSyp = 0, custUsd = 0, suppSyp = 0, suppUsd = 0, staleCnt = 0;
      allVisible.forEach(p => {
        const bal = getPartyBalanceVal(p);
        const days = calcDaysSinceIsoDate(p.last_invoice_date);
        if (Math.abs(bal) > 0.005 && days !== null && days >= 14) staleCnt++;
        if (p.party_type === 'customer') {
          if (p.currency === 'USD') custUsd += bal; else custSyp += bal;
        } else {
          if (p.currency === 'USD') suppUsd += bal; else suppSyp += bal;
        }
      });
      const fmtDual = (syp, usd) => {
        const parts = [];
        if (Math.abs(syp) > 0.5) parts.push(fmtSyp(syp, 0));
        if (Math.abs(usd) > 0.005) parts.push(`${usd < 0 ? '-' : ''}$${fmt(Math.abs(usd), 2)}`);
        return parts.length ? parts.join(' • ') : fmtSyp(0, 0);
      };
      const cntEl = document.getElementById('pt-kpi-count');
      if (cntEl) cntEl.textContent = `${fmt(allVisible.length, 0)} (${fmt(activeCnt, 0)} نشط)`;
      const custEl = document.getElementById('pt-kpi-cust');
      if (custEl) custEl.textContent = fmtDual(custSyp, custUsd);
      const suppEl = document.getElementById('pt-kpi-supp');
      if (suppEl) suppEl.textContent = fmtDual(suppSyp, suppUsd);
      const staleEl = document.getElementById('pt-kpi-stale');
      if (staleEl) staleEl.textContent = `${fmt(staleCnt, 0)} حساب`;
      syncPartyDirStaleUi();
    }

    function renderPartiesDirectory() {
      const tb = document.getElementById('parties-dir-tbody');
      if (!tb) return;
      const visibleAll = getVisibleParties();
      renderPartiesDirectoryKpis(visibleAll);
      const q = (document.getElementById('pt-dir-search')?.value || '').trim().toLowerCase();
      const base = visibleAll.filter(p => {
        if (partyDirFilter !== 'all' && p.party_type !== partyDirFilter) return false;
        if (partyDirStaleOnly) {
          const b = getPartyBalanceVal(p);
          const d = calcDaysSinceIsoDate(p.last_invoice_date);
          if (Math.abs(b) <= 0.005 || d === null || d < 14) return false;
        }
        if (q && !(p.name || '').toLowerCase().includes(q) && !(p.phone || '').toLowerCase().includes(q)) return false;
        return true;
      });
      if (!base.length) {
        tb.innerHTML = '<tr><td colspan="7" class="text-muted" style="text-align:center;">لا توجد حسابات مطابقة</td></tr>';
        return;
      }
      tb.innerHTML = base.map(p => {
        const bal = getPartyBalanceVal(p);
        const typeLbl = p.party_type === 'customer' ? 'زبون' : 'مورد';
        const typeCls = p.party_type === 'customer' ? 'badge-info' : 'badge-warning';
        const isSuppAdv = (p.party_type === 'supplier' && bal < -0.005);
        const sideTxt = Math.abs(bal) <= 0.005
          ? ''
          : (p.party_type === 'customer'
              ? (bal > 0 ? 'لنا عنده' : 'دفعة مقدمة')
              : (bal > 0 ? 'علينا له' : 'سلفة لدى المورد'));
        const balHtml = Math.abs(bal) <= 0.005
          ? fmtCurrVal(0, p.currency)
          : (isSuppAdv
              ? `${fmtCurrVal(Math.abs(bal), p.currency)} <span class="badge badge-success">💳 سلفة لدى المورد</span>`
              : `${fmtCurrVal(Math.abs(bal), p.currency)} <span class="text-xs text-muted">(${sideTxt})</span>`);
        const ageInfo = getPartyLastInvoiceBadge(p, false);
        return `
          <tr>
            <td class="font-bold">${escapeHtml(p.name)}</td>
            <td><span class="badge ${typeCls}">${typeLbl}</span></td>
            <td><span class="td-phone-line">${escapeHtml(p.phone || '—')}</span></td>
            <td class="num">${p.currency}</td>
            <td class="font-bold">${balHtml}</td>
            <td>${ageInfo.html}</td>
            <td class="flex gap-1">
              <button type="button" class="btn-outline btn-sm" onclick="openPartiesSub('statement', ${p.id})">${UI_OUTLINE_ICONS.pdf}<span>كشف حساب</span></button>
              ${me?.role === 'owner' ? `<button type="button" class="btn-outline btn-sm" onclick="openEditPartyCard(${p.id})" title="تعديل الاسم والهاتف">${UI_OUTLINE_ICONS.edit}<span>تعديل</span></button>` : ''}
            </td>
          </tr>
        `;
      }).join('');
    }

    function populateStatementPartySelect(forceId = null) {
      const sel = document.getElementById('stmt-party-sel');
      if (!sel) return;
      const prev = forceId != null ? String(forceId) : sel.value;
      const list = getVisibleParties();
      sel.innerHTML = '<option value="">-- اختر حساباً --</option>' + list.map(p => {
        const tag = p.party_type === 'customer' ? 'زبون' : 'مورد';
        return `<option value="${p.id}">${escapeHtml(p.name)} — ${tag} (${escapeHtml(p.currency)})</option>`;
      }).join('');
      if (prev && list.some(p => String(p.id) === prev)) sel.value = prev;
      else if (list.length === 1) sel.value = String(list[0].id);
    }

    function convertAmtToCurr(amount, fromCurr, toCurr, rate) {
      const r = Math.max(1, Number(rate || storeCfg.exchange_rate || 15000));
      if (fromCurr === toCurr) return Number(amount || 0);
      return toCurr === 'USD' ? Number(amount || 0) / r : Number(amount || 0) * r;
    }

    // ---------------- EXECUTIVE STATEMENTS ENGINE (v37: Sort Sync + Mobile Banking Feed + Detailed Receipts) ----------------
    let stmtSortOrder = 'desc'; // 'desc' (الأحدث أولاً) | 'asc' (الأقدم أولاً)
    let partyStmtDetailed = false;
    let partyStmtShowCash = false;

    try {
      const savedSort = localStorage.getItem('sky_pos_stmt_sort');
      if (savedSort === 'asc' || savedSort === 'desc') stmtSortOrder = savedSort;
    } catch {}

    function syncAllStmtSortButtons() {
      const lbl = stmtSortOrder === 'desc' ? '⬇️ الأحدث أولاً' : '⬆️ الأقدم أولاً';
      document.querySelectorAll('.js-stmt-sort-btn').forEach(b => { b.textContent = lbl; });
    }

    function getSortedStatementRows(rows) {
      if (!Array.isArray(rows) || !rows.length) return [];
      const openRows = rows.filter(r => r.isOpening);
      const bodyRows = rows.filter(r => !r.isOpening);
      return stmtSortOrder === 'desc'
        ? [...bodyRows].reverse().concat(openRows)
        : openRows.concat(bodyRows);
    }

    function toggleGlobalStmtSort() {
      stmtSortOrder = (stmtSortOrder === 'desc') ? 'asc' : 'desc';
      try { localStorage.setItem('sky_pos_stmt_sort', stmtSortOrder); } catch {}
      syncAllStmtSortButtons();
      if (lastStatementRows.length && lastStatementParty) renderPartyStatementView();
      if (lastCbStmtRows.length) {
        renderCashboxStatementRows(
          lastCbStmtRows,
          lastCbStmtSummary.openBal || 0,
          lastCbStmtSummary.inAmt || 0,
          lastCbStmtSummary.outAmt || 0,
          lastCbStmtSummary.finalBal || 0,
          lastCbStmtCurr
        );
      }
      if (lastItemLedgerData) renderItemLedgerView();
      if (lastCbExpData) renderCashboxExpensesView();
      if (activeStoreSec === 'invoices' && activeInvoicesSub === 'log') renderInvoicesLog();
    }

    function setPartyStmtMode(detailed) {
      partyStmtDetailed = Boolean(detailed);
      document.getElementById('btn-stmt-mode-summary')?.classList.toggle('active', !partyStmtDetailed);
      document.getElementById('btn-stmt-mode-detail')?.classList.toggle('active', partyStmtDetailed);
      loadPartyStatement();
    }

    function togglePartyStmtCashInvoices() {
      partyStmtShowCash = !partyStmtShowCash;
      const btn = document.getElementById('btn-stmt-cash-toggle');
      if (btn) {
        btn.classList.toggle('active', partyStmtShowCash);
        btn.textContent = partyStmtShowCash ? '💵 إخفاء الفواتير النقدية' : '💵 إظهار الفواتير النقدية';
      }
      loadPartyStatement();
    }

    function buildInvoiceMiniReceiptHtml(det, forPdf = false) {
      if (!det || !Array.isArray(det.items) || !det.items.length) return '';
      const c = det.currency || 'SYP';
      if (forPdf) {
        const itemLines = det.items.map(it => {
          const isSub = Boolean(it.sold_in_sub_unit && Number(it.display_qty || 0) > 0);
          const dec = isSub ? 0 : (it.allow_decimals ? 2 : 0);
          const qVal = isSub ? Number(it.display_qty) : Number(it.qty);
          const pVal = isSub ? Number(it.display_unit_price) : Number(it.unit_price);
          const uRaw = isSub ? (it.display_unit_name || 'قطعة') : (it.unit_name || '');
          const u = uRaw ? ` ${escapeHtml(uRaw)}` : '';
          return `
            <div style="display:flex;justify-content:space-between;gap:8px;padding:2px 0;border-bottom:1px dotted #cbd5e1;font-size:11px;">
              <span>• <strong>${escapeHtml(it.name)}</strong> (${fmt(qVal, dec)}${u} × ${escapeHtml(fmtCurrVal(pVal, c))})</span>
              <span class="num" style="font-weight:700;">${escapeHtml(fmtCurrVal(it.line_total, c))}</span>
            </div>
          `;
        }).join('');
        const discPart = Number(det.discount || 0) > 0.0005 ? ` • حسم: ${escapeHtml(fmtCurrVal(det.discount, c))}` : '';
        const paidPart = Number(det.paid_amount || 0) > 0.0005 ? ` • مدفوع نقداً: ${escapeHtml(fmtCurrVal(det.paid_amount, c))}` : '';
        const crPart = Number(det.credit_amount || 0) > 0.0005 ? ` • آجل: ${escapeHtml(fmtCurrVal(det.credit_amount, c))}` : ' • مسدّدة نقداً بالكامل';
        return `
          <div style="background:#f8fafc;border:1px dashed #94a3b8;border-radius:6px;padding:6px 9px;text-align:right;">
            <div style="font-size:11px;font-weight:800;color:#0369a1;margin-bottom:3px;">🧾 تفصيل بنود الفاتورة (${fmt(det.items.length, 0)} مادة)</div>
            ${itemLines}
            <div style="margin-top:4px;padding-top:3px;border-top:1px solid #cbd5e1;font-size:11px;font-weight:800;color:#0c4a6e;">
              صافي الفاتورة: ${escapeHtml(fmtCurrVal(det.net_total, c))}${discPart}${paidPart}${crPart}
            </div>
          </div>
        `;
      }
      const linesHtml = det.items.map(it => {
        const isSub = Boolean(it.sold_in_sub_unit && Number(it.display_qty || 0) > 0);
        const dec = isSub ? 0 : (it.allow_decimals ? 2 : 0);
        const qVal = isSub ? Number(it.display_qty) : Number(it.qty);
        const pVal = isSub ? Number(it.display_unit_price) : Number(it.unit_price);
        const uRaw = isSub ? (it.display_unit_name || 'قطعة') : (it.unit_name || '');
        const u = uRaw ? ` ${escapeHtml(uRaw)}` : '';
        return `
          <div class="bank-mini-line">
            <span>${escapeHtml(it.name)} <span class="text-xs text-muted num">(${fmt(qVal, dec)}${u} × ${fmtCurrVal(pVal, c)})</span></span>
            <span class="num font-bold">${fmtCurrVal(it.line_total, c)}</span>
          </div>
        `;
      }).join('');
      const footParts = [`<span>الصافي: <strong class="num">${fmtCurrVal(det.net_total, c)}</strong></span>`];
      if (Number(det.discount || 0) > 0.0005) footParts.push(`<span>حسم: <strong class="num">${fmtCurrVal(det.discount, c)}</strong></span>`);
      if (Number(det.paid_amount || 0) > 0.0005) footParts.push(`<span>مدفوع: <strong class="num">${fmtCurrVal(det.paid_amount, c)}</strong></span>`);
      if (Number(det.credit_amount || 0) > 0.0005) footParts.push(`<span>آجل: <strong class="num">${fmtCurrVal(det.credit_amount, c)}</strong></span>`);
      return `
        <div class="bank-mini-receipt">
          <div class="bank-mini-hdr">
            <span>🧾 تفصيل مواد الفاتورة</span>
            <span class="num">${fmt(det.items.length, 0)} مادة</span>
          </div>
          ${linesHtml}
          <div class="bank-mini-foot">${footParts.join('')}</div>
        </div>
      `;
    }

    const partyStmtCache = new Map();
    const lazyInvoiceDetailsCache = new Map();
    const expandedStmtInvoiceIds = new Set();

    function invalidatePartyStatementCache() {
      partyStmtCache.clear();
      lazyInvoiceDetailsCache.clear();
    }

    function refreshStalePartyStatement() {
      document.getElementById('rep-ps-stale-banner')?.classList.add('hidden');
      invalidatePartyStatementCache();
      loadPartyStatement(true);
    }

    async function toggleLazyStmtInvoice(invId) {
      const idNum = Number(invId || 0);
      if (!idNum) return;
      if (expandedStmtInvoiceIds.has(idNum)) {
        expandedStmtInvoiceIds.delete(idNum);
        renderPartyStatementView();
        return;
      }
      expandedStmtInvoiceIds.add(idNum);
      if (!lazyInvoiceDetailsCache.has(idNum)) {
        lazyInvoiceDetailsCache.set(idNum, { loading: true });
        renderPartyStatementView();
        try {
          const ordRes = await fetchOrderedInvoiceItems(idNum);
          if (ordRes.error) throw ordRes.error;
          const rowMeta = lastStatementRows.find(r => Number(r.invoice_id) === idNum) || {};
          const itemsArr = ordRes.lines;
          const netTot = Number(rowMeta.inv_net_total ?? itemsArr.reduce((a, x) => a + Number(x.line_total || 0), 0));
          const credAmt = Number(rowMeta.inv_credit_amount ?? (rowMeta.is_cash_invoice ? 0 : Math.max(rowMeta.debit || 0, rowMeta.credit || 0)));
          lazyInvoiceDetailsCache.set(idNum, {
            invoice_id: idNum,
            invoice_type: rowMeta.sub_type || '',
            currency: rowMeta.invoice_currency || lastPartyStmtSummary.pCurr || 'SYP',
            subtotal: Number(rowMeta.inv_subtotal ?? netTot),
            discount: Number(rowMeta.inv_discount ?? 0),
            net_total: netTot,
            paid_amount: Math.max(0, roundClean(netTot - credAmt, 4)),
            credit_amount: credAmt,
            items: itemsArr
          });
        } catch (err) {
          lazyInvoiceDetailsCache.delete(idNum);
          expandedStmtInvoiceIds.delete(idNum);
          toast('تعذّر تحميل بنود الفاتورة: ' + (err?.message || ''), 'error');
        }
      }
      renderPartyStatementView();
    }

    async function loadPartyStatement(forceBypassCache = false) {
      syncAllStmtSortButtons();
      document.getElementById('rep-ps-stale-banner')?.classList.add('hidden');
      const sel = document.getElementById('stmt-party-sel');
      const tb = document.getElementById('stmt-tbody');
      const feed = document.getElementById('stmt-feed');
      if (!sel || !tb) return;
      const pid = Number(sel.value || 0);
      const p = partiesList.find(x => x.id === pid);
      lastStatementParty = p || null;
      lastStatementRows = [];
      expandedStmtInvoiceIds.clear();

      if (!p) {
        const openEl = document.getElementById('stmt-open-bal'); if (openEl) openEl.textContent = '0';
        document.getElementById('stmt-tot-debit').textContent = '0';
        document.getElementById('stmt-tot-credit').textContent = '0';
        document.getElementById('stmt-lbl-bal').textContent = 'الرصيد النهائي';
        document.getElementById('stmt-final-bal').textContent = '0';
        document.getElementById('stmt-final-bal-eq')?.classList.add('hidden');
        const subEl = document.getElementById('stmt-hero-party-sub'); if (subEl) subEl.textContent = 'اختر حساباً لعرض ملخصه';
        syncSmartFilterPills('ptstmt');
        tb.innerHTML = '<tr><td colspan="6" class="text-muted" style="text-align:center;">اختر حساباً لعرض كشف حسابه</td></tr>';
        if (feed) feed.innerHTML = '<div class="card text-muted text-sm" style="text-align:center;padding:16px;">اختر حساباً لعرض كشف حسابه</div>';
        return;
      }

      const dFrom = document.getElementById('stmt-from')?.value || '';
      const dTo = document.getElementById('stmt-to')?.value || '';
      const cacheKey = `${me?.store_id || 0}|${pid}|${dFrom}|${dTo}|${partyStmtDetailed ? 1 : 0}|${partyStmtShowCash ? 1 : 0}`;
      let data = null;

      if (!forceBypassCache && partyStmtCache.has(cacheKey)) {
        data = partyStmtCache.get(cacheKey);
      } else {
        tb.innerHTML = '<tr><td colspan="6" class="text-muted" style="text-align:center;">جاري تحميل كشف الحساب...</td></tr>';
        if (feed) feed.innerHTML = '<div class="text-muted text-sm" style="text-align:center;padding:14px;">جاري تحميل كشف الحساب...</div>';

        let res = await sb.rpc('rpc_get_party_statement', {
          p_party_id: pid,
          p_date_from: dFrom || null,
          p_date_to: dTo || null,
          p_include_details: partyStmtDetailed,
          p_include_cash_invoices: partyStmtShowCash,
          p_include_items: partyStmtDetailed
        });
        if (res.error && /rpc_get_party_statement|function|schema cache|p_include/i.test(res.error.message || '')) {
          res = await sb.rpc('rpc_get_party_statement', {
            p_party_id: pid,
            p_date_from: dFrom || null,
            p_date_to: dTo || null,
            p_include_details: partyStmtDetailed,
            p_include_cash_invoices: partyStmtShowCash
          });
        }
        if (res.error && /rpc_get_party_statement|function|schema cache|p_include/i.test(res.error.message || '')) {
          res = await sb.rpc('rpc_get_party_statement', {
            p_party_id: pid,
            p_date_from: dFrom || null,
            p_date_to: dTo || null
          });
        }
        if (res.error || !res.data) {
          toast('تعذّر تحميل كشف الحساب: ' + (res.error?.message || 'خطأ غير متوقع'), 'error');
          tb.innerHTML = '<tr><td colspan="6" class="text-muted" style="text-align:center;">تعذّر تحميل كشف الحساب</td></tr>';
          if (feed) feed.innerHTML = '<div class="text-muted text-sm" style="text-align:center;padding:14px;">تعذّر تحميل كشف الحساب</div>';
          return;
        }
        data = res.data;
        if (partyStmtCache.size > 30) partyStmtCache.clear();
        partyStmtCache.set(cacheKey, data);
      }

      const pCurr = data.currency || p.currency || 'SYP';
      const isCust = (data.party_type || p.party_type) === 'customer';
      const openingBal = Number(data.opening_balance ?? 0);
      const totDebit = Number(data.total_debit ?? 0);
      const totCredit = Number(data.total_credit ?? 0);
      const endingBal = Number(data.ending_balance ?? openingBal);
      const rpcRows = Array.isArray(data.rows) ? data.rows : [];

      const displayRows = [];
      if (Math.abs(openingBal) > 0.0005) {
        displayRows.push({
          isOpening: true,
          date: dFrom || '—',
          created_at: null,
          ref: 'رصيد',
          desc: 'رصيد مدوّر سابق للفترة',
          debit: (isCust && openingBal > 0) || (!isCust && openingBal < 0) ? Math.abs(openingBal) : 0,
          credit: (isCust && openingBal < 0) || (!isCust && openingBal > 0) ? Math.abs(openingBal) : 0,
          balance: openingBal,
          source_type: 'opening',
          sub_type: '',
          invoice_id: null,
          is_cash_invoice: false,
          cash_total: 0,
          invoice_currency: pCurr,
          invoice_details: null
        });
      }

      rpcRows.forEach(r => {
        displayRows.push({
          isOpening: false,
          date: String(r.entry_date ?? '').slice(0, 10),
          created_at: r.created_at || null,
          ref: r.doc_no || '—',
          desc: r.memo || 'حركة حساب',
          note: String(r.note || '').trim(),
          debit: Number(r.debit ?? 0),
          credit: Number(r.credit ?? 0),
          balance: Number(r.balance ?? 0),
          source_type: r.source_type || '',
          sub_type: r.sub_type || '',
          invoice_id: r.invoice_id ? Number(r.invoice_id) : null,
          inv_subtotal: r.inv_subtotal ?? null,
          inv_discount: r.inv_discount ?? null,
          inv_net_total: r.inv_net_total ?? null,
          inv_credit_amount: r.inv_credit_amount ?? null,
          is_cash_invoice: Boolean(r.is_cash_invoice),
          cash_total: Number(r.cash_total ?? 0),
          is_reversal: Boolean(r.is_reversal || String(r.source_type || '').toLowerCase() === 'reversal' || String(r.sub_type || '').toLowerCase() === 'reversal'),
          invoice_currency: r.invoice_currency || pCurr,
          invoice_details: r.invoice_details || null
        });
      });

      lastStatementRows = displayRows;
      const sideLabel = data.balance_classification || (Math.abs(endingBal) <= 0.005
        ? 'متوازن'
        : (isCust
            ? (endingBal > 0 ? 'لنا عنده' : 'دفعة مقدمة من الزبون')
            : (endingBal > 0 ? 'علينا للمورد' : 'سلفة / دفعة مقدمة لدى المورد')));

      lastPartyStmtSummary = { openBal: openingBal, totDebit, totCredit, endingBal, sideLabel, pCurr, isCust };
      renderPartyStatementView();
    }

    function renderPartyStatementView() {
      const tb = document.getElementById('stmt-tbody');
      const feed = document.getElementById('stmt-feed');
      if (!tb || !lastStatementParty) return;
      const s = lastPartyStmtSummary;
      const pCurr = s.pCurr || lastStatementParty.currency || 'SYP';
      const rate = getOfficialRate();
      const typeTag = lastStatementParty.party_type === 'customer' ? 'زبون' : 'مورد';

      const subEl = document.getElementById('stmt-hero-party-sub');
      if (subEl) subEl.textContent = `${lastStatementParty.name} • ${typeTag} (${pCurr})`;
      const openEl = document.getElementById('stmt-open-bal');
      if (openEl) openEl.innerHTML = fmtAmtHtml(s.openBal || 0, pCurr);
      document.getElementById('stmt-tot-debit').innerHTML = fmtAmtHtml(s.totDebit || 0, pCurr);
      document.getElementById('stmt-tot-credit').innerHTML = fmtAmtHtml(s.totCredit || 0, pCurr);
      document.getElementById('stmt-lbl-bal').textContent = `الرصيد النهائي (${s.sideLabel || 'متوازن'})`;
      document.getElementById('stmt-final-bal').innerHTML = fmtAmtHtml(Math.abs(s.endingBal || 0), pCurr);

      const eqEl = document.getElementById('stmt-final-bal-eq');
      if (eqEl) {
        if (pCurr === 'USD' && Math.abs(s.endingBal || 0) > 0.005) {
          eqEl.textContent = `≈ ${fmtSyp(roundSypByTier(Math.abs(s.endingBal) * rate, 'retail'), 0)}`;
          eqEl.classList.remove('hidden');
        } else {
          eqEl.classList.add('hidden');
        }
      }

      syncSmartFilterPills('ptstmt');
      const ptCounts = { all: 0, invoices: 0, vouchers: 0, returns: 0 };
      lastStatementRows.forEach(r => {
        if (r.isOpening) return;
        ptCounts.all++;
        const k = classifyPtStmtRowKind(r);
        if (ptCounts[k] != null) ptCounts[k]++;
      });
      const ptLbls = { all: 'الكل', invoices: '🧾 فواتير', vouchers: '💵 سندات قبض/دفع', returns: '↩️ مرتجعات/حسم' };
      document.querySelectorAll('#pt-stmt-type-chips .mov-chip').forEach(btn => {
        const k = btn.dataset.kind;
        const c = ptCounts[k] || 0;
        btn.textContent = k === 'all' ? `${ptLbls[k]} (${fmt(c, 0)})` : (c > 0 ? `${ptLbls[k]} (${fmt(c, 0)})` : ptLbls[k]);
        btn.classList.toggle('active', k === ptStmtTypeFilter);
      });

      const filteredRows = ptStmtTypeFilter === 'all'
        ? lastStatementRows
        : lastStatementRows.filter(r => !r.isOpening && classifyPtStmtRowKind(r) === ptStmtTypeFilter);
      const ordered = getSortedStatementRows(filteredRows);
      window.__ptStmtVisibleRows = ordered;

      if (!ordered.length) {
        tb.innerHTML = '<tr><td colspan="6" class="text-muted" style="text-align:center;">لا توجد حركات مسجّلة مطابقة</td></tr>';
        if (feed) feed.innerHTML = '<div class="card text-muted text-sm" style="text-align:center;padding:16px;">لا توجد حركات مطابقة للتصفية الحالية</div>';
        return;
      }

      const getExpandedReceiptHtml = (r) => {
        if (partyStmtDetailed && r.invoice_details && Array.isArray(r.invoice_details.items) && r.invoice_details.items.length) {
          return buildInvoiceMiniReceiptHtml(r.invoice_details, false);
        }
        if (!partyStmtDetailed && r.invoice_id && expandedStmtInvoiceIds.has(r.invoice_id)) {
          const cached = lazyInvoiceDetailsCache.get(r.invoice_id);
          if (!cached || cached.loading) {
            return '<div class="bank-mini-receipt text-muted" style="text-align:center;">⏳ جاري تحميل بنود الفاتورة...</div>';
          }
          return buildInvoiceMiniReceiptHtml(cached, false) || '<div class="bank-mini-receipt text-muted" style="text-align:center;">لا توجد بنود مسجّلة</div>';
        }
        return '';
      };

      const desktopParts = [];
      ordered.forEach((r, idx) => {
        const isRevRow = isPartyStmtReversalRow(r);
        const revBadge = isRevRow ? ' <span class="badge-rev-stmt">↩️ إلغاء عكسي</span>' : '';
        const cashTag = r.is_cash_invoice ? ` <span class="badge badge-info">💵 نقدية مسدّدة (${fmtCurrVal(r.cash_total, r.invoice_currency || pCurr)})</span>` : '';
        const isLazyOpen = Boolean(!partyStmtDetailed && !isRevRow && r.invoice_id && expandedStmtInvoiceIds.has(r.invoice_id));
        const canOpen = !r.isOpening && !isRevRow && (Boolean(r.invoice_id) || (r.ref && r.ref !== '—'));
        const lazyBtn = (!partyStmtDetailed && !isRevRow && r.invoice_id)
          ? `<button type="button" class="stmt-lazy-btn ${isLazyOpen ? 'is-open' : ''}" onclick="event.stopPropagation(); toggleLazyStmtInvoice(${r.invoice_id})">${isLazyOpen ? '▾ إخفاء البنود' : '▸ عرض البنود'}</button>`
          : '';
        const openDocBtn = canOpen
          ? `<button type="button" class="doc-open-chip" onclick="event.stopPropagation(); openPtStmtRowDoc(${idx})">📄 PDF</button>`
          : '';
        const inlineActs = (lazyBtn || openDocBtn) ? `<div class="flex items-center gap-1 flex-wrap mt-1">${lazyBtn}${openDocBtn}</div>` : '';
        desktopParts.push(`
          <tr class="${canOpen ? 'stmt-doc-row' : ''}" ${canOpen ? `onclick="openPtStmtRowDoc(${idx})"` : ''}>
            <td class="num text-xs">${formatDateTime24Html(r.date, r.created_at)}</td>
            <td class="num font-bold">${escapeHtml(r.ref)}</td>
            <td>${escapeHtml(r.desc)}${revBadge}${cashTag}${r.note ? `<div class="text-xs text-muted">${escapeHtml(r.note)}</div>` : ''}${inlineActs}</td>
            <td class="num" style="color:var(--danger);">${r.debit > 0.0005 ? fmtCurrVal(r.debit, pCurr) : '—'}</td>
            <td class="num" style="color:var(--pos-strong);">${r.credit > 0.0005 ? fmtCurrVal(r.credit, pCurr) : '—'}</td>
            <td class="num font-bold">${fmtCurrVal(r.balance, pCurr)}</td>
          </tr>
        `);
        const recHtml = getExpandedReceiptHtml(r);
        if (recHtml) {
          desktopParts.push(`<tr class="stmt-detail-subrow"><td colspan="6">${recHtml}</td></tr>`);
        }
      });
      tb.innerHTML = desktopParts.join('');

      if (feed) {
        feed.innerHTML = ordered.map((r, idx) => {
          const isRevRow = isPartyStmtReversalRow(r);
          const revBadge = isRevRow ? ' <span class="badge-rev-stmt">↩️ إلغاء عكسي</span>' : '';
          const isAmber = !r.isOpening && !r.is_cash_invoice && (
            isRevRow ||
            ['payment_discount', 'sale_return', 'purchase_return', 'bad_debt'].includes(r.sub_type)
          );
          const tone = (r.isOpening || r.is_cash_invoice) ? 'tone-sky' : (isAmber ? 'tone-amber' : (r.debit > 0.0005 ? 'tone-red' : 'tone-green'));
          const amtCls = (r.isOpening || r.is_cash_invoice) ? 'amt-sky' : (isAmber ? 'amt-amber' : (r.debit > 0.0005 ? 'amt-red' : 'amt-green'));
          let amtTxt = '';
          if (r.isOpening) amtTxt = fmtCurrVal(r.balance, pCurr);
          else if (r.is_cash_invoice) amtTxt = `💵 ${fmtCurrVal(r.cash_total, r.invoice_currency || pCurr)}`;
          else if (r.debit > 0.0005) amtTxt = `عليه ${fmtCurrVal(r.debit, pCurr)}`;
          else amtTxt = `له ${fmtCurrVal(r.credit, pCurr)}`;
          const canOpen = !r.isOpening && !isRevRow && (Boolean(r.invoice_id) || (r.ref && r.ref !== '—'));
          const isLazyOpen = Boolean(!partyStmtDetailed && !isRevRow && r.invoice_id && expandedStmtInvoiceIds.has(r.invoice_id));
          const lazyBtn = (!partyStmtDetailed && !isRevRow && r.invoice_id)
            ? `<button type="button" class="stmt-lazy-btn ${isLazyOpen ? 'is-open' : ''}" onclick="event.stopPropagation(); toggleLazyStmtInvoice(${r.invoice_id})">${isLazyOpen ? '▾ إخفاء البنود' : '▸ عرض البنود'}</button>`
            : '';
          const openDocBtn = canOpen
            ? `<button type="button" class="doc-open-chip" onclick="event.stopPropagation(); openPtStmtRowDoc(${idx})">📄 المستند</button>`
            : '';
          const miniHtml = isRevRow ? '' : getExpandedReceiptHtml(r);
          return `
            <div class="bank-card ${tone} ${canOpen ? 'is-clickable' : ''}" ${canOpen ? `onclick="openPtStmtRowDoc(${idx})"` : ''}>
              <div class="bank-card-top">
                <div class="bank-card-desc">${escapeHtml(r.desc)}${revBadge}${r.is_cash_invoice ? ' <span class="badge badge-info">نقدية مسدّدة</span>' : ''}${r.note ? `<div class="text-xs text-muted" style="font-weight:600;margin-top:2px;">${escapeHtml(r.note)}</div>` : ''}</div>
                <div class="bank-card-amt num ${amtCls}">${amtTxt}</div>
              </div>
              <div class="bank-card-mid">
                <div class="flex items-center gap-1 flex-wrap">
                  <span class="badge badge-gray num">${escapeHtml(r.ref)}</span>
                  ${formatDateTime24Html(r.date, r.created_at)}
                  ${lazyBtn}
                  ${openDocBtn}
                </div>
                <span class="bank-card-bal num">الرصيد: ${fmtCurrVal(r.balance, pCurr)}</span>
              </div>
              ${miniHtml}
            </div>
          `;
        }).join('');
      }
    }

    function formatFormalSupplierName(rawName) {
      const nm = String(rawName || '').trim();
      if (!nm) return 'السيد / المورّد';
      if (/^(?:السيد|السادة|سيد|سادة)(?:\s|\/|$)/.test(nm)) return nm;
      return `السيد / ${nm}`;
    }

    function fmtSupplierPdfAmount(val, curr) {
      const n = Math.abs(Number(val || 0));
      if (curr === 'USD') return `${fmt(n, 2)} دولار`;
      return `${fmt(Math.round(n), 0)} ل.س`;
    }

    function fmtSupplierPdfBalance(val, curr) {
      const n = Number(val || 0);
      if (Math.abs(n) <= 0.005) {
        return curr === 'USD' ? '0 دولار' : '0 ل.س';
      }
      const side = n > 0 ? 'له' : 'لنا';
      return `${fmtSupplierPdfAmount(n, curr)} ${side}`;
    }

    function fmtCustomerPdfBalance(val, curr) {
      const n = Number(val || 0);
      if (Math.abs(n) <= 0.005) {
        return curr === 'USD' ? '0 دولار' : '0 ل.س';
      }
      const side = n > 0 ? 'عليه' : 'له';
      return `${fmtSupplierPdfAmount(n, curr)} ${side}`;
    }

    function exportPartyStatementPdf() {
      if (!lastStatementParty) {
        toast('اختر حساباً لتصدير كشفه', 'error');
        return;
      }
      const isSupp = (lastStatementParty.party_type === 'supplier');
      const openBal = Number(lastPartyStmtSummary.openBal || 0);
      const movementsAsc = lastStatementRows.filter(r => !r.isOpening).slice();
      if (!movementsAsc.length && Math.abs(openBal) <= 0.0005) {
        toast('لا توجد حركات لتصديرها في كشف الحساب', 'error');
        return;
      }

      const pCurr = lastPartyStmtSummary.pCurr || lastStatementParty.currency || 'SYP';
      const dFrom = document.getElementById('stmt-from')?.value || '';
      const dTo = document.getElementById('stmt-to')?.value || '';
      const modeLbl = partyStmtDetailed ? 'تفصيلي بمواد الفواتير' : 'ملخص';
      const periodLine = ((dFrom || dTo) ? `الفترة: ${dFrom || 'البداية'} إلى ${dTo || 'اليوم'}` : 'الفترة: كامل السجل') + ` • ${modeLbl}`;

      const periodDebit = Number(lastPartyStmtSummary.totDebit || 0);
      const periodCredit = Number(lastPartyStmtSummary.totCredit || 0);
      const endingBal = Number(lastPartyStmtSummary.endingBal || 0);

      // كشف حساب المورّد (Editorial A4 — 5 أعمدة • ترتيب تصاعدي • رصيد مدوّر بالأعلى • مجموع بالأسفل • توقيعان)
      if (isSupp) {
        const formalName = formatFormalSupplierName(lastStatementParty.name);
        const openDebit = openBal < -0.0005 ? Math.abs(openBal) : 0;
        const openCredit = openBal > 0.0005 ? Math.abs(openBal) : 0;
        const grandDebit = openDebit + periodDebit;
        const grandCredit = openCredit + periodCredit;

        const rowsParts = [];
        rowsParts.push(`
          <tr class="row-opening">
            <td class="num">${escapeHtml(dFrom || '—')}</td>
            <td class="col-desc">رصيد مدوّر (سابق)</td>
            <td class="num">${openDebit > 0.0005 ? escapeHtml(fmtSupplierPdfAmount(openDebit, pCurr)) : '—'}</td>
            <td class="num">${openCredit > 0.0005 ? escapeHtml(fmtSupplierPdfAmount(openCredit, pCurr)) : '—'}</td>
            <td class="num">${escapeHtml(fmtSupplierPdfBalance(openBal, pCurr))}</td>
          </tr>
        `);

        movementsAsc.forEach(r => {
          const dateOnly = String(r.date || '').slice(0, 10) || '—';
          const revPdfTag = isPartyStmtReversalRow(r) ? ' <span style="font-size:10.5px;color:#92400e;font-weight:800;">[إلغاء عكسي]</span>' : '';
          const cashTag = r.is_cash_invoice ? ` <span style="font-size:10.5px;color:#0369a1;font-weight:700;">[نقدية مسدّدة: ${escapeHtml(fmtSupplierPdfAmount(r.cash_total, r.invoice_currency || pCurr))}]</span>` : '';
          const noteHtml = r.note ? `<div class="ps-pdf-note">${escapeHtml(r.note)}</div>` : '';
          rowsParts.push(`
            <tr>
              <td class="num">${escapeHtml(dateOnly)}</td>
              <td class="col-desc"><div>${escapeHtml(r.desc)}${revPdfTag}${cashTag}</div>${noteHtml}</td>
              <td class="num">${r.debit > 0.0005 ? escapeHtml(fmtSupplierPdfAmount(r.debit, pCurr)) : '—'}</td>
              <td class="num">${r.credit > 0.0005 ? escapeHtml(fmtSupplierPdfAmount(r.credit, pCurr)) : '—'}</td>
              <td class="num"><strong>${escapeHtml(fmtSupplierPdfBalance(r.balance, pCurr))}</strong></td>
            </tr>
          `);
          if (partyStmtDetailed && r.invoice_details && Array.isArray(r.invoice_details.items) && r.invoice_details.items.length) {
            rowsParts.push(`<tr class="ed-sub-detail"><td colspan="5">${buildInvoiceMiniReceiptHtml(r.invoice_details, true)}</td></tr>`);
          }
        });

        rowsParts.push(`
          <tr class="row-totals">
            <td colspan="2" class="col-desc">المجموع وصافي الرصيد النهائي</td>
            <td class="num">${escapeHtml(fmtSupplierPdfAmount(grandDebit, pCurr))}</td>
            <td class="num">${escapeHtml(fmtSupplierPdfAmount(grandCredit, pCurr))}</td>
            <td class="num">${escapeHtml(fmtSupplierPdfBalance(endingBal, pCurr))}</td>
          </tr>
        `);

        const sigsHtml = `
          <div class="pdf-supp-sigs">
            <div class="pdf-sig-box">
              <div>المحاسبة / الإدارة المالية</div>
              <div class="pdf-sig-line">التوقيع والختم</div>
            </div>
            <div class="pdf-sig-box">
              <div>مصادقة ${escapeHtml(formalName)}</div>
              <div class="pdf-sig-line">التوقيع والمطابقة</div>
            </div>
          </div>
        `;

        renderEditorialStatementPdf({
          title: partyStmtDetailed ? 'كشف حساب مورّد تفصيلي' : 'كشف حساب مورّد',
          metaLines: [periodLine],
          subjectLabel: 'حساب',
          subjectValue: `${formalName} (${pCurr === 'USD' ? 'دولار $' : 'ليرة سورية'})`,
          stripRight: `عدد الحركات: ${fmt(movementsAsc.length, 0)}`,
          kpis: [
            { label: 'رصيد مدوّر (سابق)', value: fmtSupplierPdfBalance(openBal, pCurr) },
            { label: 'مدين الفترة', value: fmtSupplierPdfAmount(periodDebit, pCurr) },
            { label: 'دائن الفترة', value: fmtSupplierPdfAmount(periodCredit, pCurr) },
            { label: 'صافي الرصيد النهائي', value: fmtSupplierPdfBalance(endingBal, pCurr), isFinal: true }
          ],
          headers: ['التاريخ', 'البيان', 'مدين', 'دائن', 'الرصيد'],
          descColIdx: 1,
          rowsHtml: rowsParts.join(''),
          afterTableHtml: sigsHtml,
          footerNote: 'يرجى مراجعة هذا الكشف ومطابقته مع سجلاتكم، وإشعارنا بأي ملاحظة.',
          preferFooterNote: true
        });
        return;
      }

      // كشف حساب الزبون (Editorial A4 — نفس المعيار المحاسبي النظيف للواتساب: 5 أعمدة • ترتيب تصاعدي • رصيد مدوّر بالأعلى • مجموع بالأسفل)
      const openDebit = openBal > 0.0005 ? Math.abs(openBal) : 0;
      const openCredit = openBal < -0.0005 ? Math.abs(openBal) : 0;
      const grandDebit = openDebit + periodDebit;
      const grandCredit = openCredit + periodCredit;

      const rowsParts = [];
      rowsParts.push(`
        <tr class="row-opening">
          <td class="num">${escapeHtml(dFrom || '—')}</td>
          <td class="col-desc">رصيد مدوّر (سابق)</td>
          <td class="num">${openDebit > 0.0005 ? escapeHtml(fmtSupplierPdfAmount(openDebit, pCurr)) : '—'}</td>
          <td class="num">${openCredit > 0.0005 ? escapeHtml(fmtSupplierPdfAmount(openCredit, pCurr)) : '—'}</td>
          <td class="num">${escapeHtml(fmtCustomerPdfBalance(openBal, pCurr))}</td>
        </tr>
      `);

      movementsAsc.forEach(r => {
        const dateOnly = String(r.date || '').slice(0, 10) || '—';
        const revPdfTag = isPartyStmtReversalRow(r) ? ' <span style="font-size:10.5px;color:#92400e;font-weight:800;">[إلغاء عكسي]</span>' : '';
        const cashTag = r.is_cash_invoice ? ` <span style="font-size:10.5px;color:#0369a1;font-weight:700;">[نقدية مسدّدة: ${escapeHtml(fmtSupplierPdfAmount(r.cash_total, r.invoice_currency || pCurr))}]</span>` : '';
        const noteHtml = r.note ? `<div class="ps-pdf-note">${escapeHtml(r.note)}</div>` : '';
        rowsParts.push(`
          <tr>
            <td class="num">${escapeHtml(dateOnly)}</td>
            <td class="col-desc"><div>${escapeHtml(r.desc)}${revPdfTag}${cashTag}</div>${noteHtml}</td>
            <td class="num">${r.debit > 0.0005 ? escapeHtml(fmtSupplierPdfAmount(r.debit, pCurr)) : '—'}</td>
            <td class="num">${r.credit > 0.0005 ? escapeHtml(fmtSupplierPdfAmount(r.credit, pCurr)) : '—'}</td>
            <td class="num"><strong>${escapeHtml(fmtCustomerPdfBalance(r.balance, pCurr))}</strong></td>
          </tr>
        `);
        if (partyStmtDetailed && r.invoice_details && Array.isArray(r.invoice_details.items) && r.invoice_details.items.length) {
          rowsParts.push(`<tr class="ed-sub-detail"><td colspan="5">${buildInvoiceMiniReceiptHtml(r.invoice_details, true)}</td></tr>`);
        }
      });

      rowsParts.push(`
        <tr class="row-totals">
          <td colspan="2" class="col-desc">المجموع وصافي الرصيد النهائي</td>
          <td class="num">${escapeHtml(fmtSupplierPdfAmount(grandDebit, pCurr))}</td>
          <td class="num">${escapeHtml(fmtSupplierPdfAmount(grandCredit, pCurr))}</td>
          <td class="num">${escapeHtml(fmtCustomerPdfBalance(endingBal, pCurr))}</td>
        </tr>
      `);

      renderEditorialStatementPdf({
        title: partyStmtDetailed ? 'كشف حساب زبون تفصيلي' : 'كشف حساب زبون',
        metaLines: [periodLine],
        subjectLabel: 'الزبون',
        subjectValue: `${lastStatementParty.name} (${pCurr === 'USD' ? 'دولار $' : 'ليرة سورية'})`,
        stripRight: `عدد الحركات: ${fmt(movementsAsc.length, 0)}`,
        kpis: [
          { label: 'رصيد مدوّر (سابق)', value: fmtCustomerPdfBalance(openBal, pCurr) },
          { label: 'عليه خلال الفترة', value: fmtSupplierPdfAmount(periodDebit, pCurr) },
          { label: 'له خلال الفترة', value: fmtSupplierPdfAmount(periodCredit, pCurr) },
          { label: 'صافي الرصيد النهائي', value: fmtCustomerPdfBalance(endingBal, pCurr), isFinal: true }
        ],
        headers: ['التاريخ', 'البيان', 'عليه', 'له', 'الرصيد'],
        descColIdx: 1,
        rowsHtml: rowsParts.join(''),
        footerNote: 'يرجى مراجعة هذا الكشف وإشعارنا بأي ملاحظة — شكراً لتعاملكم معنا.',
        preferFooterNote: true
      });
    }

    // ---------------- AUDIT, OPENING BALANCES & RECONCILIATION (الرقابة والتسويات) ----------------
    function showAuditHub(pushHist = false) {
      activeAuditSub = 'hub';
      document.getElementById('audit-hub')?.classList.remove('hidden');
      document.getElementById('audit-sub-opening')?.classList.add('hidden');
      document.getElementById('audit-sub-reconcile')?.classList.add('hidden');
      document.getElementById('audit-sub-logs')?.classList.add('hidden');
      document.getElementById('sub-screen-title').textContent = 'الرقابة والتسويات';
      if (pushHist) pushAppHistoryState({ sec: 'audit', sub: 'hub', title: 'الرقابة والتسويات' });
    }

    // ---------------- v72: SQUARE POS + ODOO AUDIT, OPENING & RECONCILE ENGINE ----------------
    let audOptOpen = {
      opncash: { date: false, notes: false },
      opnst: { date: false, reason: false },
      opnpt: { date: false, notes: false },
      dmg: { date: false }
    };

    function toggleAudOptDrawer(sec, key, forceOpen = null) {
      if (!audOptOpen[sec]) return;
      const next = (forceOpen === null) ? !audOptOpen[sec][key] : Boolean(forceOpen);
      audOptOpen[sec][key] = next;
      document.getElementById(`aud-${sec}-drawer-${key}`)?.classList.toggle('hidden', !next);
      syncAudOptChipsUI(sec);
      if (next) {
        const idMap = {
          opncash: { date: 'opn-cash-date', notes: 'opn-cash-notes' },
          opnst: { date: 'opn-st-date', reason: 'opn-st-reason' },
          opnpt: { date: 'opn-pt-date', notes: 'opn-pt-notes' },
          dmg: { date: 'dmg-date' }
        };
        const inpId = idMap[sec]?.[key];
        if (inpId) setTimeout(() => document.getElementById(inpId)?.focus(), 30);
      }
    }

    function syncAudOptChipsUI(sec) {
      const td = serverTodayStr || todayIso();
      const dateIdMap = { opncash: 'opn-cash-date', opnst: 'opn-st-date', opnpt: 'opn-pt-date', dmg: 'dmg-date' };
      const dtId = dateIdMap[sec];
      if (dtId) {
        const dtVal = document.getElementById(dtId)?.value || td;
        const isCust = Boolean(dtVal && dtVal !== td);
        const chip = document.getElementById(`aud-${sec}-chip-date`);
        if (chip) {
          chip.classList.toggle('is-open', Boolean(audOptOpen[sec]?.date));
          chip.classList.toggle('is-active', isCust);
          chip.textContent = isCust ? `📅 ${dtVal}` : '📅 التاريخ: اليوم';
        }
      }
      if (sec === 'opncash' || sec === 'opnpt') {
        const nVal = (document.getElementById(sec === 'opncash' ? 'opn-cash-notes' : 'opn-pt-notes')?.value || '').trim();
        const chip = document.getElementById(`aud-${sec}-chip-notes`);
        if (chip) {
          chip.classList.toggle('is-open', Boolean(audOptOpen[sec]?.notes));
          chip.classList.toggle('is-active', Boolean(nVal));
          chip.textContent = nVal ? '📝 ملاحظة ✓' : '+ ملاحظة / بيان';
        }
      } else if (sec === 'opnst') {
        const rVal = (document.getElementById('opn-st-reason')?.value || '').trim();
        const chip = document.getElementById('aud-opnst-chip-reason');
        if (chip) {
          chip.classList.toggle('is-open', Boolean(audOptOpen.opnst?.reason));
          chip.classList.toggle('is-active', Boolean(rVal));
          chip.textContent = rVal ? '📝 بيان ✓' : '+ البيان / الملاحظة';
        }
      }
    }

    function applyAudReasonPreset(inputId, wrapId, txt) {
      const el = document.getElementById(inputId);
      if (el) el.value = txt;
      document.querySelectorAll(`#${wrapId} .mov-chip`).forEach(btn => {
        btn.classList.toggle('active', btn.textContent.trim() === txt || txt.startsWith(btn.textContent.trim()));
      });
      if (inputId === 'rec-cash-reason') recalcCashReconcile();
      else if (inputId === 'rec-st-reason') renderRecStockImpactCard();
      else if (inputId === 'dmg-reason') renderDamageImpactCard();
    }

    function selectOpnCashCurrPill(curr) {
      const sel = document.getElementById('opn-cash-curr');
      if (sel) sel.value = curr === 'USD' ? 'USD' : 'SYP';
      updateOpeningCashHint();
    }

    function selectOpnStockCurrPill(curr) {
      const sel = document.getElementById('opn-st-curr');
      if (sel) sel.value = curr === 'USD' ? 'USD' : 'SYP';
      document.getElementById('btn-opn-st-syp')?.classList.toggle('active', (sel?.value || 'SYP') !== 'USD');
      document.getElementById('btn-opn-st-usd')?.classList.toggle('active', (sel?.value || 'SYP') === 'USD');
      const lbl = document.getElementById('opn-st-cost-lbl');
      if (lbl) lbl.textContent = (sel?.value === 'USD') ? 'تكلفة الوحدة ($)' : 'تكلفة الوحدة (ل.س)';
      updateOpeningStockPreview();
    }

    function selectOpnPartyFilter(flt) {
      const sel = document.getElementById('opn-pt-flt');
      if (sel) sel.value = ['all', 'customer', 'supplier'].includes(flt) ? flt : 'all';
      ['all', 'customer', 'supplier'].forEach(k => {
        document.getElementById('btn-opn-pt-flt-' + k)?.classList.toggle('active', k === (sel?.value || 'all'));
      });
      populateOpeningPartySelect();
    }

    function selectOpnPartySide(side) {
      const sel = document.getElementById('opn-pt-side');
      if (sel) sel.value = side === 'credit' ? 'credit' : 'debit';
      syncOpnPartySidePills();
      renderOpeningPartyImpactCard();
    }

    function syncOpnPartySidePills() {
      const side = document.getElementById('opn-pt-side')?.value || 'debit';
      document.getElementById('btn-opn-side-debit')?.classList.toggle('active', side !== 'credit');
      document.getElementById('btn-opn-side-credit')?.classList.toggle('active', side === 'credit');
    }

    function selectRecCashCurrPill(curr) {
      const sel = document.getElementById('rec-cash-curr');
      if (sel) sel.value = curr === 'USD' ? 'USD' : 'SYP';
      syncReconcileCashView();
    }

    function selectRecStockCostCurrPill(curr) {
      const sel = document.getElementById('rec-st-cost-curr');
      if (sel) sel.value = curr === 'USD' ? 'USD' : 'SYP';
      document.getElementById('btn-rec-st-syp')?.classList.toggle('active', (sel?.value || 'SYP') !== 'USD');
      document.getElementById('btn-rec-st-usd')?.classList.toggle('active', (sel?.value || 'SYP') === 'USD');
    }

    function openAuditSub(subKey, fromPop = false) {
      if (me?.role !== 'owner') return;
      activeAuditSub = subKey;
      document.getElementById('audit-hub')?.classList.add('hidden');
      document.getElementById('audit-sub-opening')?.classList.toggle('hidden', subKey !== 'opening');
      document.getElementById('audit-sub-reconcile')?.classList.toggle('hidden', subKey !== 'reconcile');
      document.getElementById('audit-sub-logs')?.classList.toggle('hidden', subKey !== 'logs');
      const titles = {
        opening: '🏦 رأس المال والأرصدة الافتتاحية',
        reconcile: '⚖️ التسويات الجردية',
        logs: '🔍 الرقابة والتدقيق'
      };
      const titleTxt = titles[subKey] || 'الرقابة والتسويات';
      document.getElementById('sub-screen-title').textContent = titleTxt;
      populateAuditSelectors();
      if (subKey === 'opening') {
        resetOpeningForms();
        setOpeningTab('cash');
      } else if (subKey === 'reconcile') {
        resetReconcileForms();
        setReconcileTab('cash');
      } else if (subKey === 'logs') {
        toggleSmartFilterBar('audlog', false);
        setAuditLogTab(activeAuditLogTab || 'prices');
        loadAuditLogs();
      }
      if (!fromPop) pushAppHistoryState({ sec: 'audit', sub: subKey, title: titleTxt });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function setOpeningTab(tab) {
      activeOpeningTab = tab;
      ['cash', 'stock', 'party'].forEach(k => {
        document.getElementById('opn-btn-' + k)?.classList.toggle('active', k === tab);
        document.getElementById('opn-tab-' + k)?.classList.toggle('hidden', k !== tab);
      });
      if (tab === 'cash') updateOpeningCashHint();
      if (tab === 'stock') { filterOpeningStockSelect(); renderOpeningStockCart(); }
      if (tab === 'party') populateOpeningPartySelect();
    }

    function setReconcileTab(tab) {
      activeReconcileTab = tab;
      ['cash', 'stock', 'damage'].forEach(k => {
        document.getElementById('rec-btn-' + k)?.classList.toggle('active', k === tab);
        document.getElementById('rec-tab-' + k)?.classList.toggle('hidden', k !== tab);
      });
      if (tab === 'cash') syncReconcileCashView();
      if (tab === 'stock') { filterRecStockSelect(); renderRecStockCart(); }
      if (tab === 'damage') { filterDamageSelect(); renderDamageCart(); }
    }

    function setAuditLogTab(tab) {
      activeAuditLogTab = tab;
      ['prices', 'vouchers', 'stock'].forEach(k => {
        document.getElementById('aud-btn-' + k)?.classList.toggle('active', k === tab);
        document.getElementById('aud-tab-' + k)?.classList.toggle('hidden', k !== tab);
      });
    }

    function populateAuditSelectors() {
      if (me?.role !== 'owner') return;
      updateOpeningCashHint();
      filterOpeningStockSelect();
      populateOpeningPartySelect();
      syncReconcileCashView();
      filterRecStockSelect();
      filterDamageSelect();
    }

    // --- 1A) Opening Cash ---
    function updateOpeningCashHint() {
      const curr = document.getElementById('opn-cash-curr')?.value || 'SYP';
      document.getElementById('btn-opn-cash-syp')?.classList.toggle('active', curr !== 'USD');
      document.getElementById('btn-opn-cash-usd')?.classList.toggle('active', curr === 'USD');
      const hint = document.getElementById('opn-cash-cur-hint');
      if (hint) {
        const curBal = curr === 'USD' ? Number(cashboxes.USD || 0) : Number(cashboxes.SYP || 0);
        hint.textContent = fmtCurrVal(curBal, curr);
      }
      renderOpeningCashImpactCard();
    }

    function renderOpeningCashImpactCard() {
      const curr = document.getElementById('opn-cash-curr')?.value || 'SYP';
      const amt = Math.max(0, parseNum(document.getElementById('opn-cash-amt')?.value));
      const curBal = curr === 'USD' ? Number(cashboxes.USD || 0) : Number(cashboxes.SYP || 0);
      const off = getOfficialRate();

      const heroVal = document.getElementById('aud-opncash-hero-val');
      const heroSub = document.getElementById('aud-opncash-hero-sub');
      const rowsEl = document.getElementById('aud-opncash-impact-rows');
      const mobVal = document.getElementById('aud-opncash-mob-val');
      const mobSub = document.getElementById('aud-opncash-mob-sub');
      const postBtn = document.getElementById('btn-post-opn-cash');
      const mobBtn = document.getElementById('btn-mob-post-opn-cash');
      if (!heroVal || !rowsEl) return;

      const txt = fmtCurrVal(amt, curr);
      heroVal.textContent = txt;
      if (mobVal) mobVal.textContent = txt;
      if (heroSub) {
        const sub = curr === 'USD' && amt > 0 ? `≈ ${fmtSyp(roundSypByStep(amt * off), 0)}` : '';
        heroSub.textContent = sub;
        heroSub.classList.toggle('hidden', !sub);
      }
      if (mobSub) mobSub.textContent = curr === 'USD' ? 'صندوق الدولار • زيادة رأس المال' : 'صندوق الليرة • زيادة رأس المال';

      rowsEl.innerHTML = buildCbImpactRowHtml(
        curr === 'USD' ? '💲 صندوق الدولار' : '💵 صندوق الليرة',
        fmtCurrVal(curBal, curr),
        fmtCurrVal(curBal + amt, curr),
        amt > 0 ? 'is-good' : ''
      );
      const blocked = amt <= 0;
      if (postBtn && !submitLocks.opn_cash) postBtn.disabled = blocked;
      if (mobBtn && !submitLocks.opn_cash) mobBtn.disabled = blocked;
      syncAudOptChipsUI('opncash');
    }

    async function postOpeningCash() {
      const curr = document.getElementById('opn-cash-curr')?.value || 'SYP';
      const amt = parseNum(document.getElementById('opn-cash-amt')?.value);
      const dt = document.getElementById('opn-cash-date')?.value || null;
      const notes = (document.getElementById('opn-cash-notes')?.value || '').trim();
      if (amt <= 0) { toast('أدخل المبلغ الافتتاحي أكبر من صفر', 'error'); return; }

      const btn = document.getElementById('btn-post-opn-cash');
      const runRes = await runIdempotentRpc('opn_cash', 'rpc_post_voucher', {
        p_voucher_type: 'opening_cash',
        p_currency: curr,
        p_amount: amt,
        p_account_id: null,
        p_party_id: null,
        p_target_currency: null,
        p_target_amount: null,
        p_deal_rate: null,
        p_notes: notes,
        p_voucher_date: dt,
        p_opening_side: null
      }, { label: 'الرصيد الافتتاحي للصندوق', btn });
      if (!runRes || runRes.locked || runRes.aborted) return;
      const data = runRes.data;
      if (!runRes.ok) { toast(runRes.error?.message || 'تعذّر ترحيل الرصيد الافتتاحي', 'error'); return; }
      toast(data?.idempotent_replay ? `تم تأكيد المستند مسبقاً (${data.doc_no}) ✓` : `تم ترحيل الرصيد الافتتاحي للصندوق (${data.doc_no}) ✓`, 'success');
      pendingOpnCashReqId = null;
      document.getElementById('opn-cash-amt').value = '';
      document.getElementById('opn-cash-notes').value = '';
      audOptOpen.opncash = { date: false, notes: false };
      document.getElementById('aud-opncash-drawer-date')?.classList.add('hidden');
      document.getElementById('aud-opncash-drawer-notes')?.classList.add('hidden');
      await refreshAfterTransaction({ items: false, invoices: false });
      updateOpeningCashHint();
    }

    // --- 1B) Opening Stock (Weighted Average Merge + Zero-Cost Protection) ---
    function filterOpeningStockSelect() {
      const inp = document.getElementById('opn-st-item');
      if (inp && inp.value && !itemsList.some(it => String(it.id) === String(inp.value))) inp.value = '';
      renderItemPicker('opn');
      onOpeningStockItemChosen();
    }

    function onOpeningStockItemChosen() {
      const id = Number(document.getElementById('opn-st-item')?.value || 0);
      const it = itemsList.find(x => x.id === id);
      const qtyEl = document.getElementById('opn-st-qty');
      if (!it) { document.getElementById('opn-st-hint')?.classList.add('hidden'); return; }
      const allowDec = itemAllowsDecimals(it);
      if (qtyEl) qtyEl.setAttribute('inputmode', allowDec ? 'decimal' : 'numeric');
      const currSel = document.getElementById('opn-st-curr');
      const rate = Math.max(1, Number(storeCfg.exchange_rate || 15000));
      if (Number(it.avg_cost_usd || 0) > 0 && !parseNum(document.getElementById('opn-st-cost')?.value)) {
        const c = currSel?.value || 'SYP';
        setFormattedNumInput('opn-st-cost', c === 'USD' ? Number(it.avg_cost_usd) : Math.round(Number(it.avg_cost_usd) * rate));
      }
      updateOpeningStockPreview();
    }

    function updateOpeningStockPreview() {
      const id = Number(document.getElementById('opn-st-item')?.value || 0);
      const it = itemsList.find(x => x.id === id);
      const hint = document.getElementById('opn-st-hint');
      if (!it || !hint) return;
      const rate = Math.max(1, Number(storeCfg.exchange_rate || 15000));
      const qty = parseNum(document.getElementById('opn-st-qty')?.value);
      const costVal = parseNum(document.getElementById('opn-st-cost')?.value);
      const costCurr = document.getElementById('opn-st-curr')?.value || 'SYP';
      const costUsd = costCurr === 'USD' ? costVal : (costVal / rate);
      const curQty = Number(it.stock_qty || 0);
      const curAvg = Number(it.avg_cost_usd || 0);
      let txt = `المتوفر: ${fmt(curQty, itemAllowsDecimals(it) ? 2 : 0)} • التكلفة الحالية: $${fmt(curAvg, 3)}`;
      if (qty > 0 && costUsd > 0 && curQty > 0) {
        const mergedAvg = ((curQty * curAvg) + (qty * costUsd)) / (curQty + qty);
        txt += ` ← التكلفة الجديدة: $${fmt(mergedAvg, 3)}`;
      }
      hint.textContent = txt;
      hint.classList.remove('hidden');
    }

    function addOpeningStockLine() {
      const id = Number(document.getElementById('opn-st-item')?.value || 0);
      const it = itemsList.find(x => x.id === id);
      const qty = parseNum(document.getElementById('opn-st-qty')?.value);
      const costVal = parseNum(document.getElementById('opn-st-cost')?.value);
      const costCurr = document.getElementById('opn-st-curr')?.value || 'SYP';
      const rate = Math.max(1, Number(storeCfg.exchange_rate || 15000));

      if (!it) { toast('اختر المادة أولاً', 'error'); return; }
      if (qty <= 0) { toast('أدخل الكمية الافتتاحية', 'error'); return; }
      if (!itemAllowsDecimals(it) && !Number.isInteger(qty)) {
        toast(`المادة "${it.name}" لا تقبل الكسور — أدخل عدداً صحيحاً`, 'error');
        return;
      }
      if (costVal <= 0) {
        toast('أدخل تكلفة الوحدة أكبر من صفر (إلزامي لبضاعة أول المدة)', 'error');
        document.getElementById('opn-st-cost')?.focus();
        return;
      }

      const costUsd = costCurr === 'USD' ? roundClean(costVal, 6) : roundClean(costVal / rate, 6);
      const lineObj = {
        item_id: it.id,
        name: it.name,
        unit_name: getUnitNameById(it.unit_id),
        allow_decimals: itemAllowsDecimals(it),
        qty,
        cost_curr: costCurr,
        cost_orig: costVal,
        cost_usd: costUsd,
        cost_syp: costCurr === 'SYP' ? costVal : 0,
        line_usd: roundClean(qty * costUsd, 4)
      };

      const exIdx = opnStockCart.findIndex(x => x.item_id === it.id);
      if (exIdx >= 0) opnStockCart[exIdx] = lineObj;
      else opnStockCart.push(lineObj);

      pendingOpnStockReqId = null;
      document.getElementById('opn-st-qty').value = '';
      document.getElementById('opn-st-cost').value = '';
      setItemPickerValue('opn', '', false);
      document.getElementById('opn-st-hint')?.classList.add('hidden');
      renderOpeningStockCart();
    }

    function removeOpeningStockLine(idx) {
      opnStockCart.splice(idx, 1);
      pendingOpnStockReqId = null;
      renderOpeningStockCart();
    }

    function renderOpeningStockCart() {
      const wrap = document.getElementById('opn-st-cart-wrap');
      const listEl = document.getElementById('opn-st-cart-list');
      const cntEl = document.getElementById('opn-st-cnt');
      const totEl = document.getElementById('opn-st-tot-lbl');
      const heroSub = document.getElementById('aud-opnst-hero-sub');
      const mobVal = document.getElementById('aud-opnst-mob-val');
      const mobSub = document.getElementById('aud-opnst-mob-sub');
      const postBtn = document.getElementById('btn-post-opn-stock');
      const mobBtn = document.getElementById('btn-mob-post-opn-stock');
      const prevBtn = document.getElementById('btn-prev-opn-stock');
      const mobPrev = document.getElementById('btn-mob-prev-opn-stock');
      const rate = Math.max(1, Number(storeCfg.exchange_rate || 15000));
      const smartCurr = getSmartReportCurrency();
      const totUsd = opnStockCart.reduce((acc, ln) => acc + Number(ln.line_usd || 0), 0);
      const totHtml = fmtReportMoneyHtml(totUsd, smartCurr, rate);
      const hasLines = opnStockCart.length > 0;

      if (cntEl) cntEl.textContent = `${fmt(opnStockCart.length, 0)} مادة`;
      if (totEl) totEl.innerHTML = totHtml;
      if (mobVal) mobVal.innerHTML = totHtml;
      if (heroSub) heroSub.textContent = hasLines ? `${fmt(opnStockCart.length, 0)} مادة جاهزة للاعتماد في رأس المال` : 'أضف مواد بضاعة أول المدة';
      if (mobSub) mobSub.textContent = `${fmt(opnStockCart.length, 0)} مادة • بضاعة أول المدة`;
      if (prevBtn) prevBtn.disabled = !hasLines;
      if (mobPrev) mobPrev.disabled = !hasLines;
      if (postBtn && !submitLocks.opn_stock) postBtn.disabled = !hasLines;
      if (mobBtn && !submitLocks.opn_stock) mobBtn.disabled = !hasLines;
      syncAudOptChipsUI('opnst');

      if (!wrap || !listEl) return;
      if (!hasLines) {
        wrap.classList.add('hidden');
        listEl.innerHTML = '';
        return;
      }
      wrap.classList.remove('hidden');
      listEl.innerHTML = opnStockCart.map((ln, idx) => {
        const qtyStr = fmt(ln.qty, ln.allow_decimals ? 2 : 0) + (ln.unit_name ? ` ${ln.unit_name}` : '');
        const cStr = ln.cost_curr === 'USD' ? `$${fmt(ln.cost_orig, 3)}` : fmtSyp(ln.cost_orig, 0);
        const lineDisp = ln.cost_curr === 'USD' ? `$${fmt(ln.line_usd, 2)}` : fmtSyp(Math.round(ln.qty * ln.cost_orig), 0);
        return `
          <div class="inv-cart-row">
            <div class="inv-cart-row-top">
              <div class="inv-cart-main">
                <div class="inv-cart-name">${idx + 1}. ${escapeHtml(ln.name)}</div>
                <div class="inv-cart-meta">${escapeHtml(qtyStr)} × <span class="num">${cStr}</span></div>
              </div>
              <div class="inv-cart-right">
                <span class="inv-cart-total num">${escapeHtml(lineDisp)}</span>
                <button type="button" class="inv-cart-ico-btn del" onclick="removeOpeningStockLine(${idx})" title="حذف">${UI_OUTLINE_ICONS.trash}</button>
              </div>
            </div>
          </div>
        `;
      }).join('');
    }

    async function postOpeningStock() {
      if (!opnStockCart.length) { toast('أضف مادة واحدة على الأقل إلى قائمة الافتتاحي', 'error'); return; }
      const dt = document.getElementById('opn-st-date')?.value || null;
      const reason = (document.getElementById('opn-st-reason')?.value || '').trim() || 'رصيد بضاعة أول المدة';
      const btn = document.getElementById('btn-post-opn-stock');
      const runRes = await runIdempotentRpc('opn_stock', 'rpc_post_stock_adjustment', {
        p_adj_type: 'in',
        p_impact_target: 'capital',
        p_reason: reason,
        p_items: opnStockCart.map(ln => ({
          item_id: ln.item_id,
          qty: ln.qty,
          cost_usd: ln.cost_curr === 'USD' ? ln.cost_orig : 0,
          cost_syp: ln.cost_curr === 'SYP' ? ln.cost_orig : 0
        })),
        p_adj_date: dt
      }, { label: 'بضاعة أول المدة', btn });
      if (!runRes || runRes.locked || runRes.aborted) return;
      const data = runRes.data;
      if (!runRes.ok) { toast(runRes.error?.message || 'تعذّر ترحيل بضاعة أول المدة', 'error'); return; }
      toast(data?.idempotent_replay ? `تم تأكيد بضاعة أول المدة مسبقاً (${data.doc_no}) ✓` : `تم ترحيل بضاعة أول المدة (${data.doc_no}) بنجاح ✓`, 'success');
      pendingOpnStockReqId = null;
      opnStockCart = [];
      document.getElementById('opn-st-reason').value = '';
      audOptOpen.opnst = { date: false, reason: false };
      document.getElementById('aud-opnst-drawer-date')?.classList.add('hidden');
      document.getElementById('aud-opnst-drawer-reason')?.classList.add('hidden');
      renderOpeningStockCart();
      await refreshAfterTransaction({ items: true, invoices: false });
    }

    // --- 1C) Opening Party (Customer / Supplier with direction debit/credit) ---
    function populateOpeningPartySelect() {
      const flt = document.getElementById('opn-pt-flt')?.value || 'all';
      ['all', 'customer', 'supplier'].forEach(k => {
        document.getElementById('btn-opn-pt-flt-' + k)?.classList.toggle('active', k === flt);
      });
      const sel = document.getElementById('opn-pt-sel');
      if (!sel) return;
      const prev = sel.value;
      const list = partiesList.filter(p => flt === 'all' || p.party_type === flt);
      sel.innerHTML = '<option value="">-- اختر الزبون أو المورد --</option>' + list.map(p => {
        const tag = p.party_type === 'customer' ? 'زبون' : 'مورد';
        return `<option value="${p.id}">${escapeHtml(p.name)} — ${tag} (${escapeHtml(p.currency)})</option>`;
      }).join('');
      if (prev && list.some(p => String(p.id) === prev)) sel.value = prev;
      onOpeningPartyChosen();
    }

    function onOpeningPartyChosen() {
      const pid = Number(document.getElementById('opn-pt-sel')?.value || 0);
      const p = partiesList.find(x => x.id === pid);
      const hint = document.getElementById('opn-pt-hint');
      const amtLbl = document.getElementById('opn-pt-amt-lbl');
      const currTag = document.getElementById('opn-pt-curr-tag');
      const sideSel = document.getElementById('opn-pt-side');
      const bDeb = document.getElementById('btn-opn-side-debit');
      const bCre = document.getElementById('btn-opn-side-credit');
      if (!p) {
        hint?.classList.add('hidden');
        if (amtLbl) amtLbl.textContent = 'المبلغ الافتتاحي';
        if (currTag) currTag.textContent = '';
        if (bDeb) bDeb.textContent = 'عليه لنا (مدين)';
        if (bCre) bCre.textContent = 'له علينا (دائن)';
        syncOpnPartySidePills();
        renderOpeningPartyImpactCard();
        return;
      }
      const isCust = p.party_type === 'customer';
      if (sideSel) {
        sideSel.innerHTML = isCust
          ? '<option value="debit">عليه لنا (ذمة على الزبون)</option><option value="credit">له عندنا (سلفة مدفوعة مقدماً)</option>'
          : '<option value="credit">له علينا (ذمة للمورد)</option><option value="debit">لنا عنده (سلفة مدفوعة للمورد)</option>';
        sideSel.value = isCust ? 'debit' : 'credit';
      }
      if (bDeb) bDeb.textContent = isCust ? 'عليه لنا (ذمة)' : 'لنا عنده (سلفة)';
      if (bCre) bCre.textContent = isCust ? 'له عندنا (سلفة)' : 'له علينا (ذمة)';
      syncOpnPartySidePills();
      if (amtLbl) amtLbl.textContent = `المبلغ الافتتاحي (${p.currency === 'USD' ? '$' : 'ل.س'})`;
      if (currTag) currTag.textContent = p.currency === 'USD' ? 'USD ($)' : 'SYP (ل.س)';
      if (hint) {
        const bal = getPartyBalanceVal(p);
        const sideTxt = isCust ? (bal >= 0 ? 'لنا عنده' : 'له عندنا') : (bal >= 0 ? 'علينا له' : 'لنا عنده');
        hint.textContent = `العملة المعتمدة: ${p.currency} • الرصيد الحالي: ${fmtCurrVal(Math.abs(bal), p.currency)} (${sideTxt})`;
        hint.classList.remove('hidden');
      }
      renderOpeningPartyImpactCard();
    }

    function renderOpeningPartyImpactCard() {
      const pid = Number(document.getElementById('opn-pt-sel')?.value || 0);
      const p = partiesList.find(x => x.id === pid);
      const side = document.getElementById('opn-pt-side')?.value || 'debit';
      const amt = Math.max(0, parseNum(document.getElementById('opn-pt-amt')?.value));
      const curr = p?.currency || 'SYP';
      const heroVal = document.getElementById('aud-opnpt-hero-val');
      const heroSub = document.getElementById('aud-opnpt-hero-sub');
      const rowsEl = document.getElementById('aud-opnpt-impact-rows');
      const mobVal = document.getElementById('aud-opnpt-mob-val');
      const mobSub = document.getElementById('aud-opnpt-mob-sub');
      const postBtn = document.getElementById('btn-post-opn-party');
      const mobBtn = document.getElementById('btn-mob-post-opn-party');
      if (!heroVal || !rowsEl) return;

      const txt = fmtCurrVal(amt, curr);
      heroVal.textContent = txt;
      if (mobVal) mobVal.textContent = txt;

      if (p) {
        const isCust = p.party_type === 'customer';
        const curBal = getPartyBalanceVal(p);
        const delta = isCust ? (side === 'debit' ? amt : -amt) : (side === 'credit' ? amt : -amt);
        const afterBal = curBal + delta;
        const fmtSide = (v) => {
          const tol = curr === 'USD' ? 0.01 : 0.5;
          if (Math.abs(v) <= tol) return fmtCurrVal(0, curr);
          const s = isCust ? (v > 0 ? 'عليه' : 'له') : (v > 0 ? 'له' : 'سلفة');
          return `${fmtCurrVal(Math.abs(v), curr)} (${s})`;
        };
        rowsEl.innerHTML = buildCbImpactRowHtml(
          `${isCust ? '👤' : '🚚'} ${p.name}`,
          fmtSide(curBal),
          fmtSide(afterBal),
          amt > 0 ? 'is-good' : ''
        );
        const sLbl = isCust ? (side === 'debit' ? 'ذمة على الزبون' : 'سلفة من الزبون') : (side === 'credit' ? 'ذمة للمورد' : 'سلفة لدى المورد');
        if (heroSub) { heroSub.textContent = sLbl; heroSub.classList.remove('hidden'); }
        if (mobSub) mobSub.textContent = `${p.name} • ${sLbl}`;
      } else {
        rowsEl.innerHTML = '<div class="cb-imp-row"><span class="cb-imp-title text-muted">اختر حساباً لعرض الأثر الفوري</span></div>';
        heroSub?.classList.add('hidden');
        if (mobSub) mobSub.textContent = 'اختر الحساب أولاً';
      }

      const blocked = !p || amt <= 0;
      if (postBtn && !submitLocks.opn_party) postBtn.disabled = blocked;
      if (mobBtn && !submitLocks.opn_party) mobBtn.disabled = blocked;
      syncAudOptChipsUI('opnpt');
    }

    async function postOpeningParty() {
      const pid = Number(document.getElementById('opn-pt-sel')?.value || 0);
      const p = partiesList.find(x => x.id === pid);
      const side = document.getElementById('opn-pt-side')?.value || 'debit';
      const amt = parseNum(document.getElementById('opn-pt-amt')?.value);
      const dt = document.getElementById('opn-pt-date')?.value || null;
      const notes = (document.getElementById('opn-pt-notes')?.value || '').trim();
      if (!p) { toast('اختر الزبون أو المورد أولاً', 'error'); return; }
      if (amt <= 0) { toast('أدخل قيمة الرصيد الافتتاحي أكبر من صفر', 'error'); return; }

      const btn = document.getElementById('btn-post-opn-party');
      const runRes = await runIdempotentRpc('opn_party', 'rpc_post_voucher', {
        p_voucher_type: 'opening_party',
        p_currency: p.currency,
        p_amount: amt,
        p_account_id: null,
        p_party_id: p.id,
        p_target_currency: null,
        p_target_amount: null,
        p_deal_rate: null,
        p_notes: notes,
        p_voucher_date: dt,
        p_opening_side: side
      }, { label: 'الرصيد الافتتاحي للحساب', btn });
      if (!runRes || runRes.locked || runRes.aborted) return;
      const data = runRes.data;
      if (!runRes.ok) { toast(runRes.error?.message || 'تعذّر ترحيل الرصيد الافتتاحي', 'error'); return; }
      toast(data?.idempotent_replay ? `تم تأكيد الرصيد مسبقاً (${data.doc_no}) ✓` : `تم ترحيل الرصيد الافتتاحي لـ "${p.name}" (${data.doc_no}) ✓`, 'success');
      pendingOpnPartyReqId = null;
      document.getElementById('opn-pt-amt').value = '';
      document.getElementById('opn-pt-notes').value = '';
      audOptOpen.opnpt = { date: false, notes: false };
      document.getElementById('aud-opnpt-drawer-date')?.classList.add('hidden');
      document.getElementById('aud-opnpt-drawer-notes')?.classList.add('hidden');
      await refreshAfterTransaction({ items: false, invoices: false });
      onOpeningPartyChosen();
    }

    // --- 2A) Cashbox Physical Reconciliation ---
    function syncReconcileCashView() {
      const curr = document.getElementById('rec-cash-curr')?.value || 'SYP';
      document.getElementById('btn-rec-cash-syp')?.classList.toggle('active', curr !== 'USD');
      document.getElementById('btn-rec-cash-usd')?.classList.toggle('active', curr === 'USD');
      recCashExpectedBook = curr === 'USD' ? Number(cashboxes.USD || 0) : Number(cashboxes.SYP || 0);
      const lbl = document.getElementById('rec-cash-book-lbl');
      if (lbl) lbl.textContent = fmtCurrVal(recCashExpectedBook, curr);
      recalcCashReconcile();
    }

    async function refreshReconcileCashBook() {
      const { data, error } = await sb.from('cashboxes').select('*').eq('store_id', me.store_id);
      if (!error && data) {
        cashboxes = { SYP: 0, USD: 0 };
        data.forEach(c => { cashboxes[c.currency] = Number(c.balance || 0); });
        document.getElementById('hdr-val-1').innerHTML = fmtSypHtml(cashboxes.SYP, 0);
        document.getElementById('hdr-val-2').innerHTML = fmtUsdHtml(cashboxes.USD, 3);
      }
      syncReconcileCashView();
      toast('تم تحديث الرصيد الدفتري للصندوق ✓', 'success');
    }

    function recalcCashReconcile() {
      const curr = document.getElementById('rec-cash-curr')?.value || 'SYP';
      const rawStr = (document.getElementById('rec-cash-actual')?.value || '').trim();
      const card = document.getElementById('rec-cash-impact-card');
      const lbl = document.getElementById('rec-cash-diff-lbl');
      const val = document.getElementById('rec-cash-diff-val');
      const subEl = document.getElementById('rec-cash-hero-sub');
      const rowsEl = document.getElementById('aud-reccash-impact-rows');
      const mobVal = document.getElementById('aud-reccash-mob-val');
      const mobSub = document.getElementById('aud-reccash-mob-sub');
      const postBtn = document.getElementById('btn-post-rec-cash');
      const mobBtn = document.getElementById('btn-mob-post-rec-cash');
      if (!lbl || !val || !rowsEl) return;

      if (rawStr === '') {
        card?.classList.remove('tone-in', 'tone-out', 'tone-match');
        card?.classList.add('tone-ex');
        lbl.textContent = 'نتيجة مطابقة الصندوق';
        val.textContent = 'أدخل الفعلي للمقارنة';
        subEl?.classList.add('hidden');
        rowsEl.innerHTML = buildCbImpactRowHtml(
          curr === 'USD' ? '💲 الدفتري الآن' : '💵 الدفتري الآن',
          fmtCurrVal(recCashExpectedBook, curr),
          '—'
        );
        if (mobVal) mobVal.textContent = fmtCurrVal(recCashExpectedBook, curr);
        if (mobSub) mobSub.textContent = 'أدخل المبلغ الفعلي في الدرج';
        if (postBtn && !submitLocks.rec_cash) postBtn.disabled = true;
        if (mobBtn && !submitLocks.rec_cash) mobBtn.disabled = true;
        return;
      }

      const actual = parseNum(rawStr);
      const diff = actual - recCashExpectedBook;
      const tol = curr === 'SYP' ? 0.5 : 0.005;
      card?.classList.remove('tone-in', 'tone-out', 'tone-ex', 'tone-match');

      let tone = '';
      if (Math.abs(diff) <= tol) {
        card?.classList.add('tone-match');
        lbl.textContent = '✅ الصندوق مطابق تماماً';
        val.textContent = fmtCurrVal(0, curr);
        if (subEl) { subEl.textContent = 'الفعلي يطابق الرصيد الدفتري بلا فرق'; subEl.classList.remove('hidden'); }
        if (mobVal) mobVal.textContent = '✅ مطابق (0)';
        if (mobSub) mobSub.textContent = `الفعلي: ${fmtCurrVal(actual, curr)}`;
        tone = 'is-good';
      } else if (diff > 0) {
        card?.classList.add('tone-in');
        lbl.textContent = '📈 زيادة (فائض) في الصندوق';
        val.textContent = '+' + fmtCurrVal(diff, curr);
        if (subEl) { subEl.textContent = 'سيُقيد الفرق كزيادة جرد صندوق'; subEl.classList.remove('hidden'); }
        if (mobVal) mobVal.textContent = '+' + fmtCurrVal(diff, curr);
        if (mobSub) mobSub.textContent = `زيادة جرد • الفعلي: ${fmtCurrVal(actual, curr)}`;
        tone = 'is-good';
      } else {
        card?.classList.add('tone-out');
        lbl.textContent = '📉 عجز (نقص) في الصندوق';
        val.textContent = '-' + fmtCurrVal(Math.abs(diff), curr);
        if (subEl) { subEl.textContent = 'سيُقيد الفرق كعجز جرد صندوق'; subEl.classList.remove('hidden'); }
        if (mobVal) mobVal.textContent = '-' + fmtCurrVal(Math.abs(diff), curr);
        if (mobSub) mobSub.textContent = `عجز جرد • الفعلي: ${fmtCurrVal(actual, curr)}`;
        tone = 'is-warn';
      }

      rowsEl.innerHTML = buildCbImpactRowHtml(
        curr === 'USD' ? '💲 صندوق الدولار' : '💵 صندوق الليرة',
        fmtCurrVal(recCashExpectedBook, curr),
        fmtCurrVal(actual, curr),
        tone
      );
      if (postBtn && !submitLocks.rec_cash) postBtn.disabled = false;
      if (mobBtn && !submitLocks.rec_cash) mobBtn.disabled = false;
    }

    async function postReconcileCashbox() {
      const curr = document.getElementById('rec-cash-curr')?.value || 'SYP';
      const rawStr = (document.getElementById('rec-cash-actual')?.value || '').trim();
      const reason = (document.getElementById('rec-cash-reason')?.value || '').trim();
      if (rawStr === '') { toast('أدخل الرصيد الفعلي المعدود في الدرج', 'error'); return; }
      const actual = parseNum(rawStr);
      if (!reason) { toast('يرجى اختيار أو كتابة سبب الجرد', 'error'); document.getElementById('rec-cash-reason')?.focus(); return; }

      const btn = document.getElementById('btn-post-rec-cash');
      const runRes = await runIdempotentRpc('rec_cash', 'rpc_reconcile_cashbox', {
        p_currency: curr,
        p_actual_balance: actual,
        p_expected_book_balance: recCashExpectedBook,
        p_reason: reason
      }, { label: 'تسوية جرد الصندوق', btn });
      if (!runRes || runRes.locked || runRes.aborted) return;
      const data = runRes.data;
      if (!runRes.ok) { toast(runRes.error?.message || 'تعذّر اعتماد تسوية الصندوق', 'error'); return; }
      toast(data?.idempotent_replay ? `تم تأكيد تسوية الصندوق مسبقاً (${data.doc_no}) ✓` : `تم اعتماد تسوية جرد الصندوق (${data.doc_no}) ✓`, 'success');
      pendingRecCashReqId = null;
      document.getElementById('rec-cash-actual').value = '';
      document.getElementById('rec-cash-reason').value = '';
      document.querySelectorAll('#rec-cash-reason-presets .mov-chip').forEach(b => b.classList.remove('active'));
      await refreshAfterTransaction({ items: false, invoices: false });
      syncReconcileCashView();
    }

    // --- 2B) Stock Physical Reconciliation ---
    async function refreshReconcileStockSnapshot() {
      const { data, error } = await sb.rpc('rpc_get_items_catalog');
      if (!error && data) {
        itemsList = data;
        if (recStockCart.length > 0) {
          let changedNames = [];
          recStockCart.forEach(ln => {
            const fresh = itemsList.find(x => x.id === ln.item_id);
            if (fresh && Math.abs(Number(fresh.stock_qty) - ln.expected_book_qty) > 0.0001) {
              changedNames.push(ln.name);
              ln.expected_book_qty = Number(fresh.stock_qty);
              ln.diff_qty = roundClean(ln.actual_qty - ln.expected_book_qty, 4);
            }
          });
          renderRecStockCart();
          if (changedNames.length) toast(`تنبيه: تغيّر الرصيد الدفتري لـ (${changedNames.join('، ')}) وتم تحديثه في القائمة`, 'info');
        }
        filterRecStockSelect();
        renderStoreItemsStock();
        toast('تم تحديث أرصدة المواد ✓', 'success');
      }
    }

    function filterRecStockSelect() {
      const inp = document.getElementById('rec-st-item');
      if (inp && inp.value && !itemsList.some(it => String(it.id) === String(inp.value))) inp.value = '';
      renderItemPicker('rec');
      onRecStockItemChosen();
    }

    function fmtQtyPrecise(val, allowDec = true) {
      const n = roundClean(Number(val || 0), 4);
      if (!Number.isFinite(n)) return '0';
      const hasFineDust = Math.abs(n - Math.round(n * 100) / 100) > 0.00005;
      const hasAnyFrac = Math.abs(n - Math.trunc(n)) > 0.00005;
      if (hasFineDust) return fmt(n, 4);
      if (hasAnyFrac) return fmt(n, 2);
      return fmt(n, allowDec ? 2 : 0);
    }

    function onRecStockItemChosen() {
      const id = Number(document.getElementById('rec-st-item')?.value || 0);
      const it = itemsList.find(x => x.id === id);
      const actInp = document.getElementById('rec-st-actual');
      if (!it) {
        document.getElementById('rec-st-book-lbl').textContent = '0';
        document.getElementById('rec-st-avg-lbl').textContent = fmtReportMoney(0, getSmartReportCurrency(), storeCfg.exchange_rate);
        document.getElementById('rec-st-diff-hint')?.classList.add('hidden');
        document.getElementById('rec-st-cost-wrap')?.classList.add('hidden');
        return;
      }
      const allowDec = itemAllowsDecimals(it);
      const uTxt = getUnitNameById(it.unit_id);
      if (actInp) actInp.setAttribute('inputmode', allowDec ? 'decimal' : 'numeric');
      document.getElementById('rec-st-book-lbl').textContent = `${fmtQtyPrecise(it.stock_qty, allowDec)}${uTxt ? ' ' + uTxt : ''}`;
      document.getElementById('rec-st-avg-lbl').textContent = fmtReportMoney(it.avg_cost_usd, getSmartReportCurrency(), storeCfg.exchange_rate);
      onRecStockActualInput();
    }

    function onRecStockActualInput() {
      const id = Number(document.getElementById('rec-st-item')?.value || 0);
      const it = itemsList.find(x => x.id === id);
      const rawStr = (document.getElementById('rec-st-actual')?.value || '').trim();
      const hint = document.getElementById('rec-st-diff-hint');
      const costWrap = document.getElementById('rec-st-cost-wrap');
      const costMsg = document.getElementById('rec-st-cost-msg');
      if (!it || !hint || !costWrap) return;

      if (rawStr === '') {
        hint.classList.add('hidden');
        costWrap.classList.add('hidden');
        return;
      }

      const actual = parseNum(rawStr);
      const book = Number(it.stock_qty || 0);
      const diff = roundClean(actual - book, 4);
      const allowDec = itemAllowsDecimals(it);
      hint.classList.remove('hidden');

      if (Math.abs(diff) <= 0.0001) {
        hint.textContent = '✅ مطابق للدفتري تماماً (لا يوجد فرق)';
        hint.style.color = 'var(--tone-green-ink2)';
        costWrap.classList.add('hidden');
      } else if (diff > 0) {
        hint.textContent = `📈 زيادة جرد: +${fmtQtyPrecise(diff, allowDec)}`;
        hint.style.color = 'var(--pos-strong)';
        costWrap.classList.remove('hidden');
        if (Number(it.avg_cost_usd || 0) <= 0) {
          costMsg.textContent = '⚠️ أدخل تكلفة الوحدة لهذه المادة:';
        } else {
          costMsg.textContent = `تكلفة الوحدة (اختياري — الحالية $${fmt(it.avg_cost_usd, 3)}):`;
        }
      } else {
        const shortQty = Math.abs(diff);
        const shortVal = shortQty * Number(it.avg_cost_usd || 0);
        hint.textContent = `📉 عجز جرد: -${fmtQtyPrecise(shortQty, allowDec)} (القيمة: $${fmt(shortVal, 2)})`;
        hint.style.color = 'var(--danger)';
        costWrap.classList.add('hidden');
      }
    }

    function addRecStockLine() {
      const id = Number(document.getElementById('rec-st-item')?.value || 0);
      const it = itemsList.find(x => x.id === id);
      const rawStr = (document.getElementById('rec-st-actual')?.value || '').trim();
      if (!it) { toast('اختر المادة أولاً', 'error'); return; }
      if (rawStr === '') { toast('أدخل الكمية الفعلية الموجودة على الرف', 'error'); return; }

      const actual = parseNum(rawStr);
      if (!itemAllowsDecimals(it) && !Number.isInteger(actual)) {
        toast(`المادة "${it.name}" لا تقبل الكسور — أدخل كمية صحيحة`, 'error');
        return;
      }

      const book = Number(it.stock_qty || 0);
      const diff = roundClean(actual - book, 4);
      if (Math.abs(diff) <= 0.0001) {
        toast('الكمية الفعلية مطابقة للدفترية — لا حاجة لتسوية هذه المادة', 'info');
        return;
      }

      const rate = Math.max(1, Number(storeCfg.exchange_rate || 15000));
      let costUsd = Number(it.avg_cost_usd || 0);
      let costCurr = 'USD';
      let costOrig = costUsd;
      if (diff > 0) {
        const enteredCost = parseNum(document.getElementById('rec-st-cost-val')?.value);
        const enteredCurr = document.getElementById('rec-st-cost-curr')?.value || 'SYP';
        if (enteredCost > 0) {
          costCurr = enteredCurr;
          costOrig = enteredCost;
          costUsd = enteredCurr === 'USD' ? enteredCost : roundClean(enteredCost / rate, 6);
        }
        if (costUsd <= 0) {
          toast('تكلفة المادة صفر — يجب إدخال تكلفة الوحدة لإضافة زيادة الجرد', 'error');
          document.getElementById('rec-st-cost-val')?.focus();
          return;
        }
      }

      const lineObj = {
        item_id: it.id,
        name: it.name,
        unit_name: getUnitNameById(it.unit_id),
        allow_decimals: itemAllowsDecimals(it),
        expected_book_qty: book,
        actual_qty: actual,
        diff_qty: diff,
        cost_curr: costCurr,
        cost_orig: costOrig,
        cost_usd: costUsd,
        line_usd: roundClean(Math.abs(diff) * costUsd, 4)
      };

      const exIdx = recStockCart.findIndex(x => x.item_id === it.id);
      if (exIdx >= 0) recStockCart[exIdx] = lineObj;
      else recStockCart.push(lineObj);

      pendingRecStockReqId = null;
      document.getElementById('rec-st-actual').value = '';
      document.getElementById('rec-st-cost-val').value = '';
      setItemPickerValue('rec', '', false);
      onRecStockItemChosen();
      renderRecStockCart();
    }

    function removeRecStockLine(idx) {
      recStockCart.splice(idx, 1);
      pendingRecStockReqId = null;
      renderRecStockCart();
    }

    function renderRecStockImpactCard() {
      let overUsd = 0, shortUsd = 0;
      recStockCart.forEach(ln => {
        if (ln.diff_qty > 0) overUsd += ln.line_usd;
        else shortUsd += ln.line_usd;
      });
      const smartCurr = getSmartReportCurrency();
      const recRate = Math.max(1, Number(storeCfg.exchange_rate || 15000));
      const overTxt = `+${fmtReportMoney(overUsd, smartCurr, recRate)}`;
      const shortTxt = `-${fmtReportMoney(shortUsd, smartCurr, recRate)}`;
      const cntTxt = `${fmt(recStockCart.length, 0)} مادة`;
      const hasLines = recStockCart.length > 0;

      const ovEl = document.getElementById('rec-st-over-lbl');
      const shEl = document.getElementById('rec-st-short-lbl');
      const hVal = document.getElementById('aud-recst-hero-val');
      const mVal = document.getElementById('aud-recst-mob-val');
      const mSub = document.getElementById('aud-recst-mob-sub');
      const postBtn = document.getElementById('btn-post-rec-stock');
      const mobBtn = document.getElementById('btn-mob-post-rec-stock');
      const prevBtn = document.getElementById('btn-prev-rec-stock');
      const mobPrev = document.getElementById('btn-mob-prev-rec-stock');

      if (ovEl) ovEl.textContent = overTxt;
      if (shEl) shEl.textContent = shortTxt;
      if (hVal) hVal.textContent = cntTxt;
      if (mVal) mVal.textContent = cntTxt;
      if (mSub) mSub.textContent = hasLines ? `زيادات ${overTxt} • عجوزات ${shortTxt}` : 'أضف المواد المختلفة عن الدفتري';
      if (prevBtn) prevBtn.disabled = !hasLines;
      if (mobPrev) mobPrev.disabled = !hasLines;
      if (postBtn && !submitLocks.rec_stock) postBtn.disabled = !hasLines;
      if (mobBtn && !submitLocks.rec_stock) mobBtn.disabled = !hasLines;
    }

    function renderRecStockCart() {
      const wrap = document.getElementById('rec-st-cart-wrap');
      const listEl = document.getElementById('rec-st-cart-list');
      renderRecStockImpactCard();
      if (!wrap || !listEl) return;
      if (!recStockCart.length) {
        wrap.classList.add('hidden');
        listEl.innerHTML = '';
        return;
      }
      wrap.classList.remove('hidden');
      const smartCurr = getSmartReportCurrency();
      const recRate = Math.max(1, Number(storeCfg.exchange_rate || 15000));
      listEl.innerHTML = recStockCart.map((ln, idx) => {
        const isOver = ln.diff_qty > 0;
        const diffBadge = isOver
          ? `<span class="badge badge-success num">+${fmtQtyPrecise(ln.diff_qty, ln.allow_decimals)}</span>`
          : `<span class="badge badge-danger num">-${fmtQtyPrecise(Math.abs(ln.diff_qty), ln.allow_decimals)}</span>`;
        return `
          <div class="inv-cart-row">
            <div class="inv-cart-row-top">
              <div class="inv-cart-main">
                <div class="inv-cart-name">${idx + 1}. ${escapeHtml(ln.name)} ${diffBadge}</div>
                <div class="inv-cart-meta">دفتري: ${fmtQtyPrecise(ln.expected_book_qty, ln.allow_decimals)} ⬅️ فعلي: ${fmtQtyPrecise(ln.actual_qty, ln.allow_decimals)}</div>
              </div>
              <div class="inv-cart-right">
                <span class="inv-cart-total num" style="color:${isOver ? 'var(--pos-strong)' : 'var(--danger)'};">${isOver ? '+' : '-'}${escapeHtml(fmtReportMoney(ln.line_usd, smartCurr, recRate))}</span>
                <button type="button" class="inv-cart-ico-btn del" onclick="removeRecStockLine(${idx})" title="حذف">${UI_OUTLINE_ICONS.trash}</button>
              </div>
            </div>
          </div>
        `;
      }).join('');
    }

    async function postReconcileStock() {
      if (!recStockCart.length) { toast('أضف مادة واحدة على الأقل إلى كشف الجرد', 'error'); return; }
      const reason = (document.getElementById('rec-st-reason')?.value || '').trim();
      if (!reason) { toast('يرجى اختيار أو كتابة سبب الجرد', 'error'); document.getElementById('rec-st-reason')?.focus(); return; }

      const btn = document.getElementById('btn-post-rec-stock');
      const runRes = await runIdempotentRpc('rec_stock', 'rpc_reconcile_stock', {
        p_reason: reason,
        p_items: recStockCart.map(ln => ({
          item_id: ln.item_id,
          actual_qty: ln.actual_qty,
          expected_book_qty: ln.expected_book_qty,
          cost_usd: ln.diff_qty > 0 && ln.cost_curr === 'USD' ? ln.cost_orig : 0,
          cost_syp: ln.diff_qty > 0 && ln.cost_curr === 'SYP' ? ln.cost_orig : 0
        }))
      }, { label: 'تسوية جرد المخزن', btn });
      if (!runRes || runRes.locked || runRes.aborted) return;
      const data = runRes.data;
      if (!runRes.ok) { toast(runRes.error?.message || 'تعذّر اعتماد جرد المخزن', 'error'); return; }
      toast(data?.idempotent_replay ? `تم تأكيد جرد المخزن مسبقاً (${data.doc_no}) ✓` : `تم اعتماد وترحيل جرد المخزن (${data.doc_no}) ✓`, 'success');
      pendingRecStockReqId = null;
      recStockCart = [];
      document.getElementById('rec-st-reason').value = '';
      document.querySelectorAll('#rec-st-reason-presets .mov-chip').forEach(b => b.classList.remove('active'));
      renderRecStockCart();
      await refreshAfterTransaction({ items: true, invoices: false });
    }

    // --- 2C) Direct Damaged Goods Out ---
    function filterDamageSelect() {
      const inp = document.getElementById('dmg-item');
      if (inp && inp.value && !itemsList.some(it => String(it.id) === String(inp.value))) inp.value = '';
      renderItemPicker('dmg');
      onDamageItemChosen();
    }

    function onDamageItemChosen() {
      const id = Number(document.getElementById('dmg-item')?.value || 0);
      const it = itemsList.find(x => x.id === id);
      const qtyEl = document.getElementById('dmg-qty');
      const hint = document.getElementById('dmg-item-hint');
      if (!it) { hint?.classList.add('hidden'); return; }
      const allowDec = itemAllowsDecimals(it);
      if (qtyEl) qtyEl.setAttribute('inputmode', allowDec ? 'decimal' : 'numeric');
      if (hint) {
        const uTxt = getUnitNameById(it.unit_id);
        hint.textContent = `المتوفر بالمخزن: ${fmt(it.stock_qty, allowDec ? 2 : 0)}${uTxt ? ' ' + uTxt : ''} • التكلفة: $${fmt(it.avg_cost_usd, 3)}`;
        hint.classList.remove('hidden');
      }
    }

    function addDamageLine() {
      const id = Number(document.getElementById('dmg-item')?.value || 0);
      const it = itemsList.find(x => x.id === id);
      const qty = parseNum(document.getElementById('dmg-qty')?.value);
      if (!it) { toast('اختر المادة أولاً', 'error'); return; }
      if (qty <= 0) { toast('أدخل الكمية التالفة', 'error'); return; }
      if (!itemAllowsDecimals(it) && !Number.isInteger(qty)) {
        toast(`المادة "${it.name}" لا تقبل الكسور — أدخل عدداً صحيحاً`, 'error');
        return;
      }
      if (qty > Number(it.stock_qty || 0) + 0.0001) {
        toast(`الكمية التالفة (${qty}) تتجاوز المتوفر بالمخزن (${fmt(it.stock_qty, 2)})`, 'error');
        return;
      }

      const costUsd = Number(it.avg_cost_usd || 0);
      const lineObj = {
        item_id: it.id,
        name: it.name,
        unit_name: getUnitNameById(it.unit_id),
        allow_decimals: itemAllowsDecimals(it),
        qty,
        cost_usd: costUsd,
        line_usd: roundClean(qty * costUsd, 4)
      };

      const exIdx = dmgStockCart.findIndex(x => x.item_id === it.id);
      if (exIdx >= 0) dmgStockCart[exIdx] = lineObj;
      else dmgStockCart.push(lineObj);

      pendingDmgStockReqId = null;
      document.getElementById('dmg-qty').value = '';
      setItemPickerValue('dmg', '', false);
      onDamageItemChosen();
      renderDamageCart();
    }

    function removeDamageLine(idx) {
      dmgStockCart.splice(idx, 1);
      pendingDmgStockReqId = null;
      renderDamageCart();
    }

    function renderDamageImpactCard() {
      const rate = Math.max(1, Number(storeCfg.exchange_rate || 15000));
      const smartCurr = getSmartReportCurrency();
      const totUsd = dmgStockCart.reduce((acc, ln) => acc + ln.line_usd, 0);
      const totHtml = fmtReportMoneyHtml(totUsd, smartCurr, rate);
      const hasLines = dmgStockCart.length > 0;

      const totEl = document.getElementById('dmg-tot-lbl');
      const hSub = document.getElementById('aud-dmg-hero-sub');
      const mVal = document.getElementById('aud-dmg-mob-val');
      const mSub = document.getElementById('aud-dmg-mob-sub');
      const postBtn = document.getElementById('btn-post-dmg');
      const mobBtn = document.getElementById('btn-mob-post-dmg');
      const prevBtn = document.getElementById('btn-prev-dmg');
      const mobPrev = document.getElementById('btn-mob-prev-dmg');

      if (totEl) totEl.innerHTML = totHtml;
      if (mVal) mVal.innerHTML = totHtml;
      if (hSub) hSub.textContent = hasLines ? `${fmt(dmgStockCart.length, 0)} مادة تالفة سيتم إخراجها كمصروف` : 'أضف المواد التالفة لإخراجها';
      if (mSub) mSub.textContent = `${fmt(dmgStockCart.length, 0)} مادة تالفة`;
      if (prevBtn) prevBtn.disabled = !hasLines;
      if (mobPrev) mobPrev.disabled = !hasLines;
      if (postBtn && !submitLocks.dmg_stock) postBtn.disabled = !hasLines;
      if (mobBtn && !submitLocks.dmg_stock) mobBtn.disabled = !hasLines;
      syncAudOptChipsUI('dmg');
    }

    function renderDamageCart() {
      const wrap = document.getElementById('dmg-cart-wrap');
      const listEl = document.getElementById('dmg-cart-list');
      const badge = document.getElementById('dmg-cnt-badge');
      const rate = Math.max(1, Number(storeCfg.exchange_rate || 15000));
      if (badge) badge.textContent = `${fmt(dmgStockCart.length, 0)} مادة`;
      renderDamageImpactCard();
      if (!wrap || !listEl) return;
      if (!dmgStockCart.length) {
        wrap.classList.add('hidden');
        listEl.innerHTML = '';
        return;
      }
      wrap.classList.remove('hidden');
      const smartCurr = getSmartReportCurrency();
      listEl.innerHTML = dmgStockCart.map((ln, idx) => {
        const qtyStr = fmt(ln.qty, ln.allow_decimals ? 2 : 0) + (ln.unit_name ? ` ${ln.unit_name}` : '');
        return `
          <div class="inv-cart-row">
            <div class="inv-cart-row-top">
              <div class="inv-cart-main">
                <div class="inv-cart-name">${idx + 1}. ${escapeHtml(ln.name)}</div>
                <div class="inv-cart-meta">تالف: ${escapeHtml(qtyStr)} × ${escapeHtml(fmtReportMoney(ln.cost_usd, smartCurr, rate))}</div>
              </div>
              <div class="inv-cart-right">
                <span class="inv-cart-total num" style="color:var(--danger);">-${escapeHtml(fmtReportMoney(ln.line_usd, smartCurr, rate))}</span>
                <button type="button" class="inv-cart-ico-btn del" onclick="removeDamageLine(${idx})" title="حذف">${UI_OUTLINE_ICONS.trash}</button>
              </div>
            </div>
          </div>
        `;
      }).join('');
    }

    async function postDamageStock() {
      if (!dmgStockCart.length) { toast('أضف مادة تالفة واحدة على الأقل', 'error'); return; }
      const dt = document.getElementById('dmg-date')?.value || null;
      const reason = (document.getElementById('dmg-reason')?.value || '').trim();
      if (!reason) { toast('يرجى اختيار أو كتابة سبب الإتلاف', 'error'); document.getElementById('dmg-reason')?.focus(); return; }

      const btn = document.getElementById('btn-post-dmg');
      const runRes = await runIdempotentRpc('dmg_stock', 'rpc_post_stock_adjustment', {
        p_adj_type: 'out',
        p_impact_target: 'expense',
        p_reason: reason,
        p_items: dmgStockCart.map(ln => ({ item_id: ln.item_id, qty: ln.qty })),
        p_adj_date: dt
      }, { label: 'سند إخراج تالف', btn });
      if (!runRes || runRes.locked || runRes.aborted) return;
      const data = runRes.data;
      if (!runRes.ok) { toast(runRes.error?.message || 'تعذّر ترحيل سند التالف', 'error'); return; }
      toast(data?.idempotent_replay ? `تم تأكيد سند التالف مسبقاً (${data.doc_no}) ✓` : `تم ترحيل إخراج التالف (${data.doc_no}) ✓`, 'success');
      pendingDmgStockReqId = null;
      dmgStockCart = [];
      document.getElementById('dmg-reason').value = '';
      document.querySelectorAll('#dmg-reason-presets .mov-chip').forEach(b => b.classList.remove('active'));
      audOptOpen.dmg.date = false;
      document.getElementById('aud-dmg-drawer-date')?.classList.add('hidden');
      renderDamageCart();
      await refreshAfterTransaction({ items: true, invoices: false });
    }

    // --- 3) Audit & Logs (Odoo Smart Filter + Square Mobile Feeds + Editorial A4 PDF) ---
    async function loadAuditLogs() {
      if (me?.role !== 'owner') return;
      syncSmartFilterPills('audlog');
      const f = document.getElementById('aud-from')?.value || null;
      const t = document.getElementById('aud-to')?.value || null;

      const [priceRes, adjRes] = await Promise.all([
        sb.rpc('rpc_get_sales_price_audit', { p_date_from: f, p_date_to: t, p_only_overrides: true }).then(r => r).catch(err => ({ data: { rows: [] }, error: err })),
        sb.rpc('rpc_list_opening_and_adjustments', { p_date_from: f, p_date_to: t, p_limit: 150 }).then(r => r).catch(err => ({ data: { vouchers: [], stock_adjustments: [] }, error: err }))
      ]);
      if (priceRes?.error) toast('تعذّر تحميل سجل تعديلات الأسعار: ' + (priceRes.error.message || ''), 'error');
      if (adjRes?.error) toast('تعذّر تحميل سجل الافتتاحي والتسويات: ' + (adjRes.error.message || ''), 'error');

      const audCurr = getSmartReportCurrency();
      const audRate = Math.max(1, Number(storeCfg.exchange_rate || 15000));

      // 1) Price overrides
      lastAuditPriceRows = priceRes?.data?.rows || [];
      document.getElementById('aud-ov-count').textContent = `${fmt(lastAuditPriceRows.length, 0)} تعديل`;
      document.getElementById('aud-price-tbody').innerHTML = lastAuditPriceRows.length ? lastAuditPriceRows.map(r => `
        <tr>
          <td class="num font-bold">${escapeHtml(r.doc_no)}</td>
          <td>${escapeHtml(r.employee_name)}</td>
          <td>${escapeHtml(r.item_name)}</td>
          <td class="num">${fmt(r.official_price, 2)}</td>
          <td class="num font-bold">${fmt(r.actual_price, 2)}</td>
          <td class="num">${escapeHtml(fmtReportMoney(r.diff_usd, audCurr, audRate))}</td>
        </tr>
      `).join('') : '<tr><td colspan="6" class="text-muted" style="text-align:center;">لا توجد تعديلات أسعار مسجّلة خلال الفترة</td></tr>';

      const pFeed = document.getElementById('aud-price-feed');
      if (pFeed) {
        pFeed.innerHTML = lastAuditPriceRows.length ? lastAuditPriceRows.map(r => {
          const dVal = Number(r.diff_usd || 0);
          const tone = dVal < -0.005 ? 'tone-red' : 'tone-green';
          const amtCls = dVal < -0.005 ? 'amt-red' : 'amt-green';
          return `
            <div class="bank-card ${tone}">
              <div class="bank-card-top">
                <div class="bank-card-desc">
                  <span>${escapeHtml(r.item_name)}</span>
                  <div class="text-xs text-muted" style="font-weight:600;margin-top:2px;">👤 ${escapeHtml(r.employee_name)} • رسمي: <span class="num">${fmt(r.official_price, 2)}</span> ⬅️ فعلي: <strong class="num">${fmt(r.actual_price, 2)}</strong></div>
                </div>
                <div class="bank-card-amt num ${amtCls}">${escapeHtml(fmtReportMoney(dVal, audCurr, audRate))}</div>
              </div>
              <div class="bank-card-mid">
                <span class="badge badge-gray num">${escapeHtml(r.doc_no)}</span>
                <span class="text-xs text-muted">تعديل سعر بيع</span>
              </div>
            </div>
          `;
        }).join('') : '<div class="card text-muted text-sm" style="text-align:center;padding:16px;">لا توجد تعديلات أسعار مسجّلة خلال الفترة</div>';
      }

      // 2) Opening & cash reconciliation vouchers
      lastAuditVouchers = adjRes?.data?.vouchers || [];
      document.getElementById('aud-vch-count').textContent = `${fmt(lastAuditVouchers.length, 0)} مستند`;
      const vTypeLabels = {
        opening_cash: '<span class="badge badge-info">افتتاحي صندوق</span>',
        opening_party: '<span class="badge badge-info">افتتاحي طرف</span>',
        owner_inject: '<span class="badge badge-success">زيادة رأس مال</span>',
        cash_overage: '<span class="badge badge-success">زيادة جرد صندوق</span>',
        cash_shortage: '<span class="badge badge-danger">عجز جرد صندوق</span>',
        bad_debt: '<span class="badge badge-danger">شطب دين</span>',
        bad_debt_recovery: '<span class="badge badge-success">تحصيل مشطوب</span>'
      };
      document.getElementById('aud-vch-tbody').innerHTML = lastAuditVouchers.length ? lastAuditVouchers.map(v => {
        const sideTag = v.voucher_type === 'opening_party' ? ` (${v.opening_side === 'debit' ? 'عليه' : 'له'})` : '';
        const desc = [v.party_name ? `${v.party_name}${sideTag}` : '', v.notes || ''].filter(Boolean).join(' — ') || '—';
        const actHtml = v.status !== 'posted'
          ? '<span class="badge badge-gray">ملغى</span>'
          : `<button type="button" class="btn-outline btn-sm" onclick="event.stopPropagation(); reverseAuditVoucher(${v.id}, '${escapeHtml(v.doc_no)}')">↩️ عكس</button>`;
        return `
          <tr class="stmt-doc-row" onclick="previewAuditVoucherPdf(${v.id})">
            <td class="num font-bold">${escapeHtml(v.doc_no)}</td>
            <td>${vTypeLabels[v.voucher_type] || escapeHtml(v.voucher_type)}</td>
            <td>${escapeHtml(desc)}</td>
            <td class="num font-bold">${fmtCurrVal(v.amount, v.currency)}</td>
            <td class="num text-xs">${formatDateTime24Html(v.voucher_date, v.created_at)}</td>
            <td class="flex gap-1" onclick="event.stopPropagation()">
              <button type="button" class="btn-pdf btn-sm" onclick="previewAuditVoucherPdf(${v.id})">${UI_OUTLINE_ICONS.eye}<span>PDF</span></button>
              ${actHtml}
            </td>
          </tr>
        `;
      }).join('') : '<tr><td colspan="6" class="text-muted" style="text-align:center;">لا توجد مستندات افتتاحي أو جرد صندوق</td></tr>';

      const vFeed = document.getElementById('aud-vch-feed');
      if (vFeed) {
        vFeed.innerHTML = lastAuditVouchers.length ? lastAuditVouchers.map(v => {
          const sideTag = v.voucher_type === 'opening_party' ? ` (${v.opening_side === 'debit' ? 'عليه' : 'له'})` : '';
          const desc = [v.party_name ? `${v.party_name}${sideTag}` : '', v.notes || ''].filter(Boolean).join(' — ') || 'مستند مالي';
          const isNeg = ['cash_shortage', 'bad_debt'].includes(v.voucher_type);
          const tone = v.status !== 'posted' ? 'tone-amber' : (isNeg ? 'tone-red' : 'tone-sky');
          const revBtn = v.status !== 'posted'
            ? '<span class="badge badge-gray">ملغى</span>'
            : `<button type="button" class="btn-outline btn-sm" style="min-height:28px;padding:2px 9px;font-size:11.5px;color:var(--danger);border-color:var(--tone-red-bd);" onclick="event.stopPropagation(); reverseAuditVoucher(${v.id}, '${escapeHtml(v.doc_no)}')">↩️ عكس</button>`;
          return `
            <div class="bank-card is-clickable ${tone}" onclick="previewAuditVoucherPdf(${v.id})">
              <div class="bank-card-top">
                <div class="bank-card-desc">
                  <span>${escapeHtml(desc)}</span>
                  <div class="flex items-center gap-1 flex-wrap" style="margin-top:3px;">
                    <span class="badge badge-gray num">${escapeHtml(v.doc_no)}</span>
                    ${vTypeLabels[v.voucher_type] || escapeHtml(v.voucher_type)}
                  </div>
                </div>
                <div class="bank-card-amt num">${escapeHtml(fmtCurrVal(v.amount, v.currency))}</div>
              </div>
              <div class="bank-card-mid">
                ${formatDateTime24Html(v.voucher_date, v.created_at)}
                <div class="flex items-center gap-1" onclick="event.stopPropagation()">
                  <button type="button" class="doc-open-chip" onclick="previewAuditVoucherPdf(${v.id})">📄 PDF</button>
                  ${revBtn}
                </div>
              </div>
            </div>
          `;
        }).join('') : '<div class="card text-muted text-sm" style="text-align:center;padding:16px;">لا توجد مستندات افتتاحي أو جرد صندوق</div>';
      }

      // 3) Stock adjustments
      lastAuditStockAdjs = adjRes?.data?.stock_adjustments || [];
      document.getElementById('aud-stk-count').textContent = `${fmt(lastAuditStockAdjs.length, 0)} مستند`;
      const makeSaBadge = (sa) => sa.impact_target === 'capital'
        ? '<span class="badge badge-info">افتتاحي مخزن</span>'
        : sa.adj_type === 'reconcile'
          ? '<span class="badge badge-warning">جرد فعلي</span>'
          : sa.adj_type === 'out'
            ? '<span class="badge badge-danger">تالف مخزن</span>'
            : '<span class="badge badge-success">زيادة مخزن</span>';

      document.getElementById('aud-stk-tbody').innerHTML = lastAuditStockAdjs.length ? lastAuditStockAdjs.map(sa => {
        const itemsCnt = Array.isArray(sa.items_snapshot) ? sa.items_snapshot.length : 0;
        const cancelBtn = sa.status !== 'posted'
          ? '<span class="badge badge-gray">ملغى</span>'
          : `<button type="button" class="btn-outline btn-sm" onclick="event.stopPropagation(); reverseAuditStockAdj(${sa.id}, '${escapeHtml(sa.doc_no)}')">↩️ عكس</button>`;
        return `
          <tr class="stmt-doc-row" onclick="previewStockAdjustmentPdf(${sa.id})" title="انقر لمعاينة المستند PDF">
            <td class="num font-bold">${escapeHtml(sa.doc_no)}</td>
            <td>${makeSaBadge(sa)}</td>
            <td>${escapeHtml(sa.reason || '—')} <span class="text-xs text-muted">(${fmt(itemsCnt, 0)} مادة)</span></td>
            <td class="num font-bold">${escapeHtml(fmtReportMoney(sa.total_usd, audCurr, audRate))}</td>
            <td class="num text-xs">${formatDateTime24Html(sa.adj_date, sa.created_at)}</td>
            <td class="flex gap-1" onclick="event.stopPropagation()">
              <button type="button" class="btn-pdf btn-sm" onclick="previewStockAdjustmentPdf(${sa.id})">${UI_OUTLINE_ICONS.eye}<span>معاينة</span></button>
              ${cancelBtn}
            </td>
          </tr>
        `;
      }).join('') : '<tr><td colspan="6" class="text-muted" style="text-align:center;">لا توجد تسويات مخزن مسجّلة</td></tr>';

      const sFeed = document.getElementById('aud-stock-feed');
      if (sFeed) {
        sFeed.innerHTML = lastAuditStockAdjs.length ? lastAuditStockAdjs.map(sa => {
          const itemsCnt = Array.isArray(sa.items_snapshot) ? sa.items_snapshot.length : 0;
          const tone = sa.status !== 'posted' ? 'tone-amber' : (sa.adj_type === 'out' ? 'tone-red' : 'tone-sky');
          const revBtn = sa.status !== 'posted'
            ? '<span class="badge badge-gray">ملغى</span>'
            : `<button type="button" class="btn-outline btn-sm" style="min-height:28px;padding:2px 9px;font-size:11.5px;color:var(--danger);border-color:var(--tone-red-bd);" onclick="event.stopPropagation(); reverseAuditStockAdj(${sa.id}, '${escapeHtml(sa.doc_no)}')">↩️ عكس</button>`;
          return `
            <div class="bank-card is-clickable ${tone}" onclick="previewStockAdjustmentPdf(${sa.id})">
              <div class="bank-card-top">
                <div class="bank-card-desc">
                  <span>${escapeHtml(sa.reason || 'تسوية مخزون')} <span class="text-xs text-muted">(${fmt(itemsCnt, 0)} مادة)</span></span>
                  <div class="flex items-center gap-1 flex-wrap" style="margin-top:3px;">
                    <span class="badge badge-gray num">${escapeHtml(sa.doc_no)}</span>
                    ${makeSaBadge(sa)}
                  </div>
                </div>
                <div class="bank-card-amt num">${escapeHtml(fmtReportMoney(sa.total_usd, audCurr, audRate))}</div>
              </div>
              <div class="bank-card-mid">
                ${formatDateTime24Html(sa.adj_date, sa.created_at)}
                <div class="flex items-center gap-1" onclick="event.stopPropagation()">
                  <button type="button" class="doc-open-chip" onclick="previewStockAdjustmentPdf(${sa.id})">📄 PDF</button>
                  ${revBtn}
                </div>
              </div>
            </div>
          `;
        }).join('') : '<div class="card text-muted text-sm" style="text-align:center;padding:16px;">لا توجد تسويات مخزن مسجّلة</div>';
      }
    }

    async function reverseAuditVoucher(vchId, docNo) {
      const vObj = (lastAuditVouchers || []).find(x => Number(x.id) === Number(vchId));
      const revInput = await skyPromptReversal(
        `إلغاء عكسي للمستند (${docNo}) — اكتب سبب الإلغاء:`,
        { title: '↩️ إلغاء عكسي لمستند', origDate: vObj?.voucher_date || '', okText: 'تنفيذ الإلغاء العكسي', tone: 'danger' }
      );
      if (!revInput || !revInput.reason) return;
      const revParams = { p_voucher_id: vchId, p_reason: revInput.reason };
      if (revInput.date) revParams.p_reversal_date = revInput.date;
      const revRes = await guardAccountingPost('rev_vch_' + vchId, 'إلغاء السند ' + (docNo || vchId), () =>
        sb.rpc('rpc_reverse_voucher', revParams)
      );
      if (revRes.locked || revRes.aborted) return;
      if (!revRes.ok) { toast(revRes.error?.message || 'تعذّر إلغاء السند', 'error'); return; }
      toast(`تم الإلغاء العكسي للمستند (${docNo}) ✓`, 'success');
      await refreshAfterTransaction({ items: false, invoices: false });
      await loadAuditLogs();
    }

    async function reverseAuditStockAdj(adjId, docNo) {
      const saObj = (lastAuditStockAdjs || []).find(x => Number(x.id) === Number(adjId));
      const revInput = await skyPromptReversal(
        `إلغاء عكسي لتسوية المخزون (${docNo}) — اكتب سبب الإلغاء:`,
        { title: '↩️ إلغاء عكسي لتسوية مخزون', origDate: saObj?.adj_date || '', okText: 'تنفيذ الإلغاء العكسي', tone: 'danger' }
      );
      if (!revInput || !revInput.reason) return;
      const revParams = { p_adjustment_id: adjId, p_reason: revInput.reason };
      if (revInput.date) revParams.p_reversal_date = revInput.date;
      const revRes = await guardAccountingPost('rev_stk_' + adjId, 'إلغاء التسوية ' + (docNo || adjId), () =>
        sb.rpc('rpc_reverse_stock_adjustment', revParams)
      );
      if (revRes.locked || revRes.aborted) return;
      if (!revRes.ok) { toast(revRes.error?.message || 'تعذّر إلغاء التسوية', 'error'); return; }
      toast(`تم الإلغاء العكسي لتسوية المخزون (${docNo}) واستعادة الأرصدة ✓`, 'success');
      await refreshAfterTransaction({ items: true, invoices: false });
      await loadAuditLogs();
    }

    function previewStockAdjustmentPdf(adjId) {
      const sa = lastAuditStockAdjs.find(x => Number(x.id) === Number(adjId));
      if (!sa) return;
      const typeLbl = sa.impact_target === 'capital' ? 'رصيد افتتاحي للمخزن'
        : sa.adj_type === 'reconcile' ? 'مستند جرد مخزون فعلي'
        : sa.adj_type === 'out' ? 'مستند إخراج تالف مخزون'
        : 'مستند تسوية زيادة مخزون';
      const saStatus = String(sa.status || 'posted').toLowerCase();
      const isDraftSa = saStatus === 'draft';
      const isRevSa = saStatus !== 'posted' && !isDraftSa;
      const statusTag = isDraftSa ? ' [مسودة]' : (isRevSa ? ' [ملغى]' : '');
      const audCurr = getSmartReportCurrency();
      const audRate = Math.max(1, Number(storeCfg.exchange_rate || 15000));
      const currTag = audCurr === 'SYP' ? 'ل.س' : '$';
      const lines = Array.isArray(sa.items_snapshot) ? sa.items_snapshot : [];
      const rowsHtml = lines.map((ln, idx) => {
        const dirTxt = ln.dir === 'out' ? 'نقص / إخراج (−)' : 'زيادة / إدخال (+)';
        const valUsd = Number(ln.qty || 0) * Number(ln.cost_usd || 0);
        const catName = getItemCategoryLabel(ln.item_id, ln.category_name);
        return `
          <tr>
            <td class="num" style="width:32px;">${idx + 1}</td>
            <td class="col-desc"><strong>${escapeHtml(ln.item_name || ('#' + ln.item_id))}</strong></td>
            <td>${escapeHtml(catName)}</td>
            <td>${escapeHtml(dirTxt)}</td>
            <td class="num">${fmt(ln.qty, 2)}</td>
            <td class="num">${escapeHtml(fmtReportMoney(ln.cost_usd, audCurr, audRate))}</td>
            <td class="num"><strong>${escapeHtml(fmtReportMoney(valUsd, audCurr, audRate))}</strong></td>
          </tr>
        `;
      }).join('') || '<tr><td colspan="7" style="text-align:center;">لا توجد بنود</td></tr>';

      renderEditorialStatementPdf({
        title: `${typeLbl}${statusTag}`,
        metaLines: [`الرقم: ${sa.doc_no || '—'}`, `التاريخ: ${sa.adj_date || '—'}`],
        subjectLabel: 'البيان',
        subjectValue: sa.reason || typeLbl,
        stripRight: `عدد المواد: ${fmt(lines.length, 0)}`,
        kpis: [
          { label: 'عدد المواد', value: `${fmt(lines.length, 0)} مادة` },
          { label: 'إجمالي القيمة بالتكلفة', value: fmtReportMoney(sa.total_usd, audCurr, audRate), isFinal: true }
        ],
        headers: ['#', 'المادة', 'الصنف', 'الحركة', 'الكمية', `التكلفة (${currTag})`, `القيمة (${currTag})`],
        descColIdx: 1,
        rowsHtml
      });
    }

    function exportPriceAuditPdf() {
      if (!lastAuditPriceRows.length) { toast('لا توجد تعديلات أسعار لتصديرها', 'error'); return; }
      const dFrom = document.getElementById('aud-from')?.value || '';
      const dTo = document.getElementById('aud-to')?.value || '';
      const periodLine = (dFrom || dTo) ? `الفترة: ${dFrom || 'البداية'} إلى ${dTo || 'اليوم'}` : 'الفترة: كامل السجل';
      const audCurr = getSmartReportCurrency();
      const audRate = Math.max(1, Number(storeCfg.exchange_rate || 15000));
      const currTag = audCurr === 'SYP' ? 'ل.س' : '$';
      const totDiff = lastAuditPriceRows.reduce((a, r) => a + Number(r.diff_usd || 0), 0);
      const rowsHtml = lastAuditPriceRows.map(r => `
        <tr>
          <td class="num"><strong>${escapeHtml(r.doc_no)}</strong></td>
          <td>${escapeHtml(r.employee_name)}</td>
          <td class="col-desc">${escapeHtml(r.item_name)}</td>
          <td class="num">${fmt(r.official_price, 2)}</td>
          <td class="num"><strong>${fmt(r.actual_price, 2)}</strong></td>
          <td class="num"><strong>${escapeHtml(fmtReportMoney(r.diff_usd, audCurr, audRate))}</strong></td>
        </tr>
      `).join('');

      renderEditorialStatementPdf({
        title: 'تقرير رقابة تعديلات أسعار البيع',
        metaLines: [periodLine],
        subjectLabel: 'النطاق',
        subjectValue: 'الفواتير التي جرى تعديل سعر البيع فيها عن السعر الرسمي',
        stripRight: `التعديلات: ${fmt(lastAuditPriceRows.length, 0)}`,
        kpis: [
          { label: 'عدد التعديلات', value: `${fmt(lastAuditPriceRows.length, 0)}` },
          { label: `صافي الفرق (${currTag})`, value: fmtReportMoney(totDiff, audCurr, audRate), isFinal: true }
        ],
        headers: ['الفاتورة', 'الموظف', 'المادة', 'الرسمي', 'الفعلي', `الفرق (${currTag})`],
        descColIdx: 2,
        rowsHtml
      });
    }

    function exportOpeningVouchersPdf() {
      if (!lastAuditVouchers.length) { toast('لا توجد مستندات لتصديرها', 'error'); return; }
      const dFrom = document.getElementById('aud-from')?.value || '';
      const dTo = document.getElementById('aud-to')?.value || '';
      const periodLine = (dFrom || dTo) ? `الفترة: ${dFrom || 'البداية'} إلى ${dTo || 'اليوم'}` : 'الفترة: كامل السجل';
      const tNames = { opening_cash: 'افتتاحي صندوق', opening_party: 'افتتاحي طرف', owner_inject: 'زيادة رأس مال', cash_overage: 'زيادة جرد صندوق', cash_shortage: 'عجز جرد صندوق', bad_debt: 'شطب دين', bad_debt_recovery: 'تحصيل مشطوب' };
      const rowsHtml = lastAuditVouchers.map(v => {
        const desc = [v.party_name || '', v.notes || ''].filter(Boolean).join(' — ') || '—';
        return `
          <tr>
            <td class="num">${escapeHtml(v.voucher_date)}</td>
            <td class="num"><strong>${escapeHtml(v.doc_no)}</strong></td>
            <td>${escapeHtml(tNames[v.voucher_type] || v.voucher_type)}</td>
            <td class="col-desc">${escapeHtml(desc)}</td>
            <td class="num"><strong>${escapeHtml(fmtCurrVal(v.amount, v.currency))}</strong></td>
            <td>${v.status === 'posted' ? 'مُرحّل' : 'ملغى'}</td>
          </tr>
        `;
      }).join('');

      renderEditorialStatementPdf({
        title: 'سجل الأرصدة الافتتاحية وجرد الصندوق',
        metaLines: [periodLine],
        subjectLabel: 'عدد المستندات',
        subjectValue: `${fmt(lastAuditVouchers.length, 0)} مستند`,
        headers: ['التاريخ', 'الرقم', 'النوع', 'البيان / الطرف', 'المبلغ', 'الحالة'],
        descColIdx: 3,
        rowsHtml
      });
    }

    function exportStockAdjustmentsListPdf() {
      if (!lastAuditStockAdjs.length) { toast('لا توجد تسويات مخزن لتصديرها', 'error'); return; }
      const dFrom = document.getElementById('aud-from')?.value || '';
      const dTo = document.getElementById('aud-to')?.value || '';
      const periodLine = (dFrom || dTo) ? `الفترة: ${dFrom || 'البداية'} إلى ${dTo || 'اليوم'}` : 'الفترة: كامل السجل';
      const audCurr = getSmartReportCurrency();
      const audRate = Math.max(1, Number(storeCfg.exchange_rate || 15000));
      const currTag = audCurr === 'SYP' ? 'ل.س' : '$';
      const rowsHtml = lastAuditStockAdjs.map(sa => {
        const tLbl = sa.impact_target === 'capital' ? 'افتتاحي / رأس مال' : sa.adj_type === 'reconcile' ? 'جرد فعلي' : sa.adj_type === 'out' ? 'تالف مخزن' : 'زيادة مخزن';
        return `
          <tr>
            <td class="num">${escapeHtml(sa.adj_date)}</td>
            <td class="num"><strong>${escapeHtml(sa.doc_no)}</strong></td>
            <td>${escapeHtml(tLbl)}</td>
            <td class="col-desc">${escapeHtml(sa.reason || '—')}</td>
            <td class="num"><strong>${escapeHtml(fmtReportMoney(sa.total_usd, audCurr, audRate))}</strong></td>
            <td>${sa.status === 'posted' ? 'مُرحّل' : 'ملغى'}</td>
          </tr>
        `;
      }).join('');

      renderEditorialStatementPdf({
        title: 'سجل افتتاحي وجرد وتالف المخزون',
        metaLines: [periodLine],
        subjectLabel: 'عدد المستندات',
        subjectValue: `${fmt(lastAuditStockAdjs.length, 0)} مستند`,
        headers: ['التاريخ', 'الرقم', 'النوع', 'البيان', `القيمة (${currTag})`, 'الحالة'],
        descColIdx: 3,
        rowsHtml
      });
    }

    // ---------------- UNIFIED BROWSER BACK & HISTORY NAVIGATION (مثل النعناعي) ----------------
    function initAppHistoryGuard() {
      if (navHistoryReady) return;
      navHistoryReady = true;
      try {
        history.replaceState({ app: 'sky', exitAnchor: true }, '');
        history.pushState({ app: 'sky', sec: 'home', sub: 'hub', title: 'الرئيسية' }, '');
      } catch {}
    }

    function pushAppHistoryState(stateObj, replaceOnly = false) {
      const payload = { app: 'sky', ...stateObj };
      try {
        if (replaceOnly) history.replaceState(payload, '');
        else history.pushState(payload, '');
      } catch {}
    }

    function syncBottomNavActive(secKey) {
      document.querySelectorAll('.bnav-btn').forEach(b => b.classList.remove('active'));
      if (secKey === 'home') {
        document.getElementById('bnav-home')?.classList.add('active');
        return;
      }
      const map = {
        invoices: 'bnav-1',
        cashbox: 'bnav-2',
        items: 'bnav-3',
        manage: 'bnav-4',
        parties: me?.role === 'owner' ? 'bnav-home' : 'bnav-4'
      };
      document.getElementById(map[secKey] || 'bnav-home')?.classList.add('active');
    }

    // ---------------- SUB-HUB SWITCHERS (الفواتير: مبيعات/مشتريات -> فاتورة/سجل) ----------------
    // ---------------- التصفير التلقائي لشاشات الإدخال + تنبيه الفاتورة غير المُرحّلة ----------------
    function hasUnsavedInvoiceWork() {
      if (activeStoreSec !== 'invoices' || activeInvoicesSub !== 'new') return false;
      if (invCart.length > 0) return true;
      if (readCurrentEntryLine() !== null) return true;
      return false;
    }

    async function confirmLeaveUnsavedInvoice() {
      if (!hasUnsavedInvoiceWork()) return true;
      if (invGuardPromptOpen) return false;
      invGuardPromptOpen = true;
      try {
        const isPurch = (activeInvoiceMode === 'purchases' && me?.role === 'owner');
        const lbl = isPurch ? 'فاتورة المشتريات' : 'فاتورة المبيعات';
        const cnt = invCart.length || 1;
        const ok = await skyConfirm(
          `لديك ${lbl} غير مُرحّلة (${fmt(cnt, 0)} ${cnt === 1 ? 'مادة' : 'مواد'}).\nهل تريد إفراغها والمغادرة؟`,
          { title: 'فاتورة غير مُرحّلة', okText: 'إفراغ والمغادرة', cancelText: 'البقاء بالفاتورة', tone: 'warn' }
        );
        if (ok) {
          resetInvoiceFormToModeDefault(true);
          return true;
        }
        return false;
      } finally {
        invGuardPromptOpen = false;
      }
    }

    function resetCashboxReceiptForm() {
      pendingRcpReqId = null;
      pendingRcpDiscReqId = null;
      rcpDealRateDirty = false;
      const kSel = document.getElementById('rcp-kind');
      if (kSel) kSel.value = 'receipt_customer';
      const pSel = document.getElementById('rcp-party-sel');
      if (pSel) pSel.value = '';
      const injCurr = document.getElementById('rcp-inject-curr');
      if (injCurr) { delete injCurr.dataset.touched; injCurr.value = getSmartReportCurrency(); }
      ['rcp-inject-amt', 'rcp-syp', 'rcp-usd', 'rcp-disc', 'rcp-notes'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = '';
      });
      cbOptOpen.rcp = { disc: false, notes: false };
      document.getElementById('rcp-disc-wrap')?.classList.add('hidden');
      document.getElementById('cb-rcp-drawer-notes')?.classList.add('hidden');
      document.getElementById('cb-rcp-last-bar')?.classList.add('hidden');
      syncCashboxDefaultRates();
      onCashboxPartyHint('rcp-party-sel', 'rcp-party-hint');
      onRcpKindSwitch();
    }

    function resetCashboxPaymentForm() {
      pendingPayReqId = null;
      pendingPayDiscReqId = null;
      payDealRateDirty = false;
      const kSel = document.getElementById('pay-kind');
      if (kSel) kSel.value = 'expense';
      const sSel = document.getElementById('pay-supp-sel');
      if (sSel) sSel.value = '';
      const eSel = document.getElementById('pay-exp-sel');
      if (eSel && eSel.options.length) eSel.selectedIndex = 0;
      ['pay-syp', 'pay-usd', 'pay-disc', 'pay-notes'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = '';
      });
      cbOptOpen.pay = { disc: false, notes: false };
      document.getElementById('pay-supp-disc-wrap')?.classList.add('hidden');
      document.getElementById('cb-pay-drawer-notes')?.classList.add('hidden');
      document.getElementById('cb-pay-last-bar')?.classList.add('hidden');
      syncCashboxDefaultRates();
      onCashboxPartyHint('pay-supp-sel', 'pay-supp-hint');
      onPayKindSwitch();
    }

    function resetCashboxExchangeForm() {
      pendingExReqId = null;
      exDealRateDirty = false;
      const dirSel = document.getElementById('ex-dir');
      if (dirSel) dirSel.value = 'SYP_TO_USD';
      ['ex-from-amt', 'ex-to-amt', 'ex-notes'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = '';
      });
      cbOptOpen.ex = { notes: false };
      document.getElementById('cb-ex-drawer-notes')?.classList.add('hidden');
      document.getElementById('cb-ex-last-bar')?.classList.add('hidden');
      syncCashboxDefaultRates();
      onExDirSwitch();
    }

    function resetAddPartyForm() {
      const tSel = document.getElementById('new-pt-type');
      if (tSel) tSel.value = 'customer';
      const cSel = document.getElementById('new-pt-curr');
      if (cSel) cSel.value = 'SYP';
      ['new-pt-name', 'new-pt-phone'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = '';
      });
    }

    function resetPaymentDiscountForm() {
      pendingDscReqId = null;
      const baseToday = serverTodayStr || todayIso();
      const flt = document.getElementById('dsc-pt-flt');
      if (flt) flt.value = 'all';
      populateDiscountPartySelect();
      const sel = document.getElementById('dsc-pt-sel');
      if (sel) sel.value = '';
      ['dsc-amt', 'dsc-notes'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = '';
      });
      const dtEl = document.getElementById('dsc-date');
      if (dtEl) dtEl.value = baseToday;
      stlOptOpen.dsc = { date: false, notes: false };
      document.getElementById('stl-dsc-drawer-date')?.classList.add('hidden');
      document.getElementById('stl-dsc-drawer-notes')?.classList.add('hidden');
      onDiscountPartyChosen();
    }

    function resetBadDebtForms(tabOnly = null) {
      const baseToday = serverTodayStr || todayIso();
      if (!tabOnly || tabOnly === 'writeoff') {
        pendingBadDebtReqId = null;
        const s1 = document.getElementById('bd-cust-sel');
        if (s1) s1.value = '';
        ['bd-amt', 'bd-reason'].forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
        const d1 = document.getElementById('bd-date');
        if (d1) d1.value = baseToday;
        document.getElementById('bd-cust-bar')?.classList.add('hidden');
        const lbl = document.getElementById('bd-amt-lbl');
        if (lbl) lbl.textContent = 'مبلغ الشطب';
      }
      if (!tabOnly || tabOnly === 'recover') {
        pendingBadDebtRecReqId = null;
        lastBadDebtRemInfo = null;
        const s2 = document.getElementById('bdr-cust-sel');
        if (s2) s2.value = '';
        const c2 = document.getElementById('bdr-curr');
        if (c2) c2.value = 'SYP';
        ['bdr-amt', 'bdr-notes'].forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
        const d2 = document.getElementById('bdr-date');
        if (d2) d2.value = baseToday;
        document.getElementById('bdr-cust-bar')?.classList.add('hidden');
        document.getElementById('btn-bdr-fill-rem')?.classList.add('hidden');
        stlOptOpen.bdr = { date: false, notes: false };
        document.getElementById('stl-bdr-drawer-date')?.classList.add('hidden');
        document.getElementById('stl-bdr-drawer-notes')?.classList.add('hidden');
        syncBdrCurrPills();
      }
      if (!tabOnly || tabOnly === 'writeoff') {
        stlOptOpen.bd = { date: false };
        document.getElementById('stl-bd-drawer-date')?.classList.add('hidden');
        document.querySelectorAll('#bd-reason-presets .mov-chip').forEach(b => b.classList.remove('active'));
      }
    }

    function resetItemCardScreenForms() {
      resetItemCardForm();
      ['new-cat-name', 'new-unit-name'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = '';
      });
    }

    function resetOpeningForms() {
      const baseToday = serverTodayStr || todayIso();
      pendingOpnCashReqId = null;
      pendingOpnStockReqId = null;
      pendingOpnPartyReqId = null;
      opnStockCart = [];

      const cCurr = document.getElementById('opn-cash-curr');
      if (cCurr) cCurr.value = 'SYP';
      ['opn-cash-amt', 'opn-cash-notes'].forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
      const cDt = document.getElementById('opn-cash-date');
      if (cDt) cDt.value = baseToday;
      audOptOpen.opncash = { date: false, notes: false };
      ['aud-opncash-drawer-date', 'aud-opncash-drawer-notes'].forEach(id => document.getElementById(id)?.classList.add('hidden'));
      updateOpeningCashHint();

      setItemPickerValue('opn', '', false);
      selectOpnStockCurrPill('SYP');
      ['opn-st-qty', 'opn-st-cost', 'opn-st-reason'].forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
      const stDt = document.getElementById('opn-st-date');
      if (stDt) stDt.value = baseToday;
      audOptOpen.opnst = { date: false, reason: false };
      ['aud-opnst-drawer-date', 'aud-opnst-drawer-reason'].forEach(id => document.getElementById(id)?.classList.add('hidden'));
      document.getElementById('opn-st-hint')?.classList.add('hidden');
      renderOpeningStockCart();

      const pFlt = document.getElementById('opn-pt-flt');
      if (pFlt) pFlt.value = 'all';
      populateOpeningPartySelect();
      const pSel = document.getElementById('opn-pt-sel');
      if (pSel) pSel.value = '';
      const pSide = document.getElementById('opn-pt-side');
      if (pSide) pSide.value = 'debit';
      ['opn-pt-amt', 'opn-pt-notes'].forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
      const pDt = document.getElementById('opn-pt-date');
      if (pDt) pDt.value = baseToday;
      audOptOpen.opnpt = { date: false, notes: false };
      ['aud-opnpt-drawer-date', 'aud-opnpt-drawer-notes'].forEach(id => document.getElementById(id)?.classList.add('hidden'));
      onOpeningPartyChosen();
    }

    function resetReconcileForms() {
      const baseToday = serverTodayStr || todayIso();
      pendingRecCashReqId = null;
      pendingRecStockReqId = null;
      pendingDmgStockReqId = null;
      recStockCart = [];
      dmgStockCart = [];

      const rcCurr = document.getElementById('rec-cash-curr');
      if (rcCurr) rcCurr.value = 'SYP';
      ['rec-cash-actual', 'rec-cash-reason'].forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
      document.querySelectorAll('#rec-cash-reason-presets .mov-chip').forEach(b => b.classList.remove('active'));
      syncReconcileCashView();

      setItemPickerValue('rec', '', false);
      selectRecStockCostCurrPill('SYP');
      ['rec-st-actual', 'rec-st-cost-val', 'rec-st-reason'].forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
      document.querySelectorAll('#rec-st-reason-presets .mov-chip').forEach(b => b.classList.remove('active'));
      document.getElementById('rec-st-diff-hint')?.classList.add('hidden');
      document.getElementById('rec-st-cost-wrap')?.classList.add('hidden');
      onRecStockItemChosen();
      renderRecStockCart();

      setItemPickerValue('dmg', '', false);
      ['dmg-qty', 'dmg-reason'].forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
      document.querySelectorAll('#dmg-reason-presets .mov-chip').forEach(b => b.classList.remove('active'));
      const dDt = document.getElementById('dmg-date');
      if (dDt) dDt.value = baseToday;
      audOptOpen.dmg = { date: false };
      document.getElementById('aud-dmg-drawer-date')?.classList.add('hidden');
      document.getElementById('dmg-item-hint')?.classList.add('hidden');
      renderDamageCart();
    }

    function resetManageTransientForms() {
      const baseToday = serverTodayStr || todayIso();
      ['emp-full-name', 'emp-username', 'emp-password', 'cls-notes'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = '';
      });
      const prev = document.getElementById('emp-user-preview');
      if (prev) prev.textContent = '';
      closeEmpPasswordReset();
      const clsDt = document.getElementById('cls-date');
      if (clsDt) clsDt.value = baseToday;
      document.getElementById('cls-preview-box')?.classList.add('hidden');
      document.getElementById('fx-preview-wrap')?.classList.add('hidden');
      pendingFxRevalReqId = null;
      pendingClosePeriodReqId = null;
      cancelRestoreStoreBackup();
    }

    function showInvoicesModeHub(pushHist = false) {
      // الموظف يذهب مباشرة إلى شاشة المبيعات بدون شاشة اختيار مبيعات/مشتريات
      if (me?.role !== 'owner') {
        openInvoicesMode('sales', true);
        return;
      }
      activeInvoicesSub = 'mode_hub';
      document.getElementById('invoices-mode-hub')?.classList.remove('hidden');
      document.getElementById('invoices-action-hub')?.classList.add('hidden');
      document.getElementById('invoices-sub-new')?.classList.add('hidden');
      document.getElementById('invoices-sub-log')?.classList.add('hidden');
      document.getElementById('sub-screen-title').textContent = 'الفواتير';
      if (pushHist) pushAppHistoryState({ sec: 'invoices', sub: 'mode_hub', mode: activeInvoiceMode, title: 'الفواتير' });
    }

    function showInvoicesHub(pushHist = false) {
      showInvoicesModeHub(pushHist);
    }

    function openInvoicesMode(mode, fromPop = false) {
      const effMode = (me?.role === 'owner' && mode === 'purchases') ? 'purchases' : 'sales';
      activeInvoiceMode = effMode;
      activeInvoicesSub = 'action_hub';
      const isPurch = (effMode === 'purchases');

      document.getElementById('invoices-mode-hub')?.classList.add('hidden');
      document.getElementById('invoices-action-hub')?.classList.remove('hidden');
      document.getElementById('invoices-sub-new')?.classList.add('hidden');
      document.getElementById('invoices-sub-log')?.classList.add('hidden');

      const invNewIcoEl = document.getElementById('inv-act-new-ico');
      if (invNewIcoEl) {
        invNewIcoEl.innerHTML = isPurch ? UI_DUO_ICONS.inv_new_purch : UI_DUO_ICONS.inv_new_sale;
        invNewIcoEl.className = 'tile-icon ' + (isPurch ? 'sb-indigo' : 'sb-sky');
      }
      document.getElementById('inv-act-new-title').textContent = isPurch ? 'فاتورة شراء جديدة' : 'فاتورة بيع جديدة';
      document.getElementById('inv-act-new-sub').textContent = isPurch
        ? 'شراء بضاعة • مرتجع شراء'
        : (me?.role === 'owner' ? 'بيع • مرتجع بيع • مسحوبات شخصية' : 'بيع • مرتجع بيع');
      document.getElementById('inv-act-log-title').textContent = isPurch ? 'سجل المشتريات' : 'سجل المبيعات';
      document.getElementById('inv-act-log-sub').textContent = isPurch
        ? 'استعراض فواتير الشراء ومرتجعاتها ومعاينة PDF'
        : 'استعراض فواتير البيع ومرتجعاتها ومعاينة PDF';

      const titleTxt = isPurch ? 'المشتريات' : 'المبيعات';
      document.getElementById('sub-screen-title').textContent = titleTxt;
      if (!fromPop) pushAppHistoryState({ sec: 'invoices', sub: 'action_hub', mode: effMode, title: titleTxt });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function openInvoicesSub(subKey, fromPop = false, forcedMode = null) {
      if (forcedMode) {
        activeInvoiceMode = (me?.role === 'owner' && forcedMode === 'purchases') ? 'purchases' : 'sales';
      }
      activeInvoicesSub = subKey;
      const isPurch = (activeInvoiceMode === 'purchases' && me?.role === 'owner');
      document.getElementById('invoices-mode-hub')?.classList.add('hidden');
      document.getElementById('invoices-action-hub')?.classList.add('hidden');
      document.getElementById('invoices-sub-new')?.classList.toggle('hidden', subKey !== 'new');
      document.getElementById('invoices-sub-log')?.classList.toggle('hidden', subKey !== 'log');
      const titleTxt = subKey === 'new'
        ? (isPurch ? 'فاتورة شراء جديدة' : 'فاتورة بيع جديدة')
        : (isPurch ? 'سجل المشتريات' : 'سجل المبيعات');
      document.getElementById('sub-screen-title').textContent = titleTxt;

      if (subKey === 'new') {
        document.getElementById('inv-last-posted-bar')?.classList.add('hidden');
        resetInvoiceFormToModeDefault(true);
      } else if (subKey === 'log') {
        invLogFilter = 'all';
        invLogStatusFilter = 'all';
        toggleSmartFilterBar('invlog', false);
        ['all', 'sale', 'sale_return', 'owner_draw', 'purchase', 'purchase_return'].forEach(k => {
          document.getElementById('inv-flt-' + k)?.classList.toggle('active', k === 'all');
        });
        loadInvoicesLog();
      }
      if (!fromPop) pushAppHistoryState({ sec: 'invoices', sub: subKey, mode: activeInvoiceMode, title: titleTxt });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function setCashboxReportTab(tab) {
      const next = (tab === 'expenses') ? 'expenses' : 'statement';
      activeCashboxSub = next;
      document.getElementById('cb-rep-tab-stmt')?.classList.toggle('active', next === 'statement');
      document.getElementById('cb-rep-tab-exp')?.classList.toggle('active', next === 'expenses');
      document.getElementById('cashbox-sub-statement')?.classList.toggle('hidden', next !== 'statement');
      document.getElementById('cashbox-sub-expenses')?.classList.toggle('hidden', next !== 'expenses');
      document.getElementById('sub-screen-title').textContent = next === 'expenses' ? 'كشف الصندوق • المصاريف' : 'كشف الصندوق';

      if (next === 'statement') {
        cbStmtTypeFilter = 'all';
        toggleSmartFilterBar('cbstmt', false);
        loadCashboxStatement();
      } else {
        toggleSmartFilterBar('cbexp', false);
        populateCashboxSelectors();
        if (!cbExpInitialized) {
          const td = serverTodayStr || todayIso();
          const fEl = document.getElementById('cb-exp-from');
          const tEl = document.getElementById('cb-exp-to');
          if (fEl && !fEl.value) fEl.value = td;
          if (tEl && !tEl.value) tEl.value = td;
          cbExpInitialized = true;
        }
        loadCashboxExpensesStatement();
      }
    }

    function showCashboxHub(pushHist = false) {
      activeCashboxSub = 'hub';
      document.getElementById('cashbox-hub')?.classList.remove('hidden');
      ['receipt', 'payment', 'exchange', 'reports'].forEach(k => {
        document.getElementById('cashbox-sub-' + k)?.classList.add('hidden');
      });
      document.getElementById('sub-screen-title').textContent = 'الصندوق';
      if (pushHist) pushAppHistoryState({ sec: 'cashbox', sub: 'hub', title: 'الصندوق' });
    }

    function openCashboxSub(subKey, fromPop = false) {
      const isRep = (subKey === 'statement' || subKey === 'expenses');
      activeCashboxSub = subKey;
      document.getElementById('cashbox-hub')?.classList.add('hidden');
      ['receipt', 'payment', 'exchange'].forEach(k => {
        document.getElementById('cashbox-sub-' + k)?.classList.toggle('hidden', k !== subKey);
      });
      document.getElementById('cashbox-sub-reports')?.classList.toggle('hidden', !isRep);
      const titles = { receipt: 'سند قبض', payment: 'سند دفع ومصاريف', exchange: 'تصريف عملة', statement: 'كشف الصندوق', expenses: 'كشف الصندوق • المصاريف' };
      const titleTxt = titles[subKey] || 'الصندوق';
      document.getElementById('sub-screen-title').textContent = titleTxt;
      if (isRep) {
        setCashboxReportTab(subKey);
      } else {
        populateCashboxSelectors();
        if (subKey === 'receipt') resetCashboxReceiptForm();
        else if (subKey === 'payment') resetCashboxPaymentForm();
        else if (subKey === 'exchange') resetCashboxExchangeForm();
      }
      if (!fromPop) pushAppHistoryState({ sec: 'cashbox', sub: subKey, title: titleTxt });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    const ITEMS_SUB_PANELS = ['stock', 'low_stock', 'ledger', 'cards', 'cards_cats', 'cards_units', 'cards_items_hub', 'cards_item_form', 'cards_item_dir', 'pricing_hub', 'pricing_bench', 'pricing_custom_list'];

    function showItemsHub(pushHist = false) {
      activeItemsSub = 'hub';
      document.getElementById('items-hub')?.classList.remove('hidden');
      ITEMS_SUB_PANELS.forEach(k => {
        document.getElementById('items-sub-' + k)?.classList.add('hidden');
      });
      updateLowStockAlertBadges();
      document.getElementById('sub-screen-title').textContent = 'المخزن والمواد';
      if (pushHist) pushAppHistoryState({ sec: 'items', sub: 'hub', title: 'المخزن والمواد' });
    }

    function openItemsSub(subKey, preselectItemId = null, fromPop = false) {
      if (typeof preselectItemId === 'boolean') {
        fromPop = preselectItemId;
        preselectItemId = null;
      }
      // الموظف يذهب مباشرةً إلى دليل المواد والأسعار (بدون شاشات إضافة الأصناف والوحدات الخاصة بالمالك)
      if (me?.role !== 'owner' && ['cards', 'cards_cats', 'cards_units', 'cards_items_hub', 'cards_item_form', 'pricing_hub', 'pricing_bench', 'pricing_custom_list'].includes(subKey)) {
        subKey = 'cards_item_dir';
      }
      if (!ITEMS_SUB_PANELS.includes(subKey)) subKey = 'cards';
      activeItemsSub = subKey;
      document.getElementById('items-hub')?.classList.add('hidden');
      ITEMS_SUB_PANELS.forEach(k => {
        document.getElementById('items-sub-' + k)?.classList.toggle('hidden', k !== subKey);
      });
      const titles = {
        stock: 'موجودات المخزن',
        low_stock: 'نواقص المخزن',
        ledger: 'حركة مادة',
        cards: 'بطاقات المواد والأصناف',
        cards_cats: 'الأصناف',
        cards_units: 'وحدات القياس',
        cards_items_hub: 'المواد',
        cards_item_form: preselectItemId ? 'تعديل بطاقة مادة' : 'إضافة مادة جديدة',
        cards_item_dir: 'دليل المواد والأسعار',
        pricing_hub: 'التسعير والنشرات',
        pricing_bench: 'تعديل الأسعار السريع',
        pricing_custom_list: 'نشرة أسعار مخصّصة'
      };
      const titleTxt = titles[subKey] || 'المخزن والمواد';
      document.getElementById('sub-screen-title').textContent = titleTxt;
      if (subKey === 'stock') {
        renderStoreItemsStock();
      } else if (subKey === 'low_stock') {
        if (me?.role === 'owner') {
          applyStoreRoute({ sec: 'cockpit', sub: 'low_stock', title: '⚠️ نواقص المخزن' });
          if (!fromPop) pushAppHistoryState({ sec: 'cockpit', sub: 'low_stock', title: '⚠️ نواقص المخزن' });
          return;
        }
      } else if (subKey === 'ledger') {
        filterLedgerItemSelect(preselectItemId);
        loadItemLedger();
      } else if (subKey === 'cards_cats') {
        const inp = document.getElementById('new-cat-name');
        if (inp) inp.value = '';
        renderCategoriesUI();
      } else if (subKey === 'cards_units') {
        const inp = document.getElementById('new-unit-name');
        if (inp) inp.value = '';
        renderUnitsUI();
      } else if (subKey === 'cards_item_form') {
        renderCategoriesUI();
        renderUnitsUI();
        applyBusinessTypeUIHints();
        resetItemCardForm();
        if (preselectItemId) {
          const it = itemsList.find(x => Number(x.id) === Number(preselectItemId));
          if (it) populateEditItemCardForm(it);
        }
      } else if (subKey === 'cards_item_dir') {
        renderCategoriesUI();
        renderItemCardsTable();
      } else if (subKey === 'pricing_bench') {
        renderCategoriesUI();
        loadLastPurchaseCosts();
        loadPricingSessionEdits();
        setPricingQuickFilter(pricingQuickFilter);
      } else if (subKey === 'pricing_custom_list') {
        renderCategoriesUI();
        loadPriceListSnapshots().then(() => {
          renderCustomPriceTemplateSelect();
          renderCustomPriceListScreen();
        });
      }
      if (!fromPop) pushAppHistoryState({ sec: 'items', sub: subKey, itemId: preselectItemId, title: titleTxt });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    let activeManageFinTab = 'rate';
    let activeManageDataTab = 'backup';

    function syncManageAccountBanner() {
      const nEl = document.getElementById('mng-acc-name');
      const sEl = document.getElementById('mng-acc-shop');
      if (nEl) nEl.textContent = me?.full_name || 'صاحب المحل';
      if (sEl) sEl.textContent = storeCfg?.shop_name || 'المحل';
      const isDark = document.body.classList.contains('theme-dark');
      const tBtn = document.getElementById('btn-mng-theme');
      if (tBtn) tBtn.textContent = isDark ? '☀️ نهاري' : '🌙 ليلي';
    }

    function toggleAddEmployeeDrawer(forceOpen = null) {
      const el = document.getElementById('emp-add-drawer');
      if (!el) return;
      const next = (forceOpen === null) ? el.classList.contains('hidden') : Boolean(forceOpen);
      el.classList.toggle('hidden', !next);
      if (next) setTimeout(() => document.getElementById('emp-full-name')?.focus(), 30);
    }

    function setManageFinanceTab(tab) {
      const next = ['rate', 'fx', 'closing'].includes(tab) ? tab : 'rate';
      activeManageFinTab = next;
      ['rate', 'fx', 'closing'].forEach(k => {
        document.getElementById('mng-fin-tab-' + k)?.classList.toggle('active', k === next);
        document.getElementById('manage-sub-' + k)?.classList.toggle('hidden', k !== next);
      });
      loadFxAndClosingsPanel();
    }

    function setManageDataTab(tab) {
      const next = tab === 'security' ? 'security' : 'backup';
      activeManageDataTab = next;
      document.getElementById('mng-data-tab-backup')?.classList.toggle('active', next === 'backup');
      document.getElementById('mng-data-tab-security')?.classList.toggle('active', next === 'security');
      document.getElementById('manage-sub-backup')?.classList.toggle('hidden', next !== 'backup');
      document.getElementById('manage-sub-security')?.classList.toggle('hidden', next !== 'security');
    }

    function showManageHub(pushHist = false) {
      if (me?.role !== 'owner') return;
      activeManageSub = 'hub';
      syncManageAccountBanner();
      document.getElementById('manage-hub-wrap')?.classList.remove('hidden');
      ['branding', 'staff', 'finance', 'data'].forEach(k => {
        document.getElementById('manage-sub-' + k)?.classList.add('hidden');
      });
      document.getElementById('sub-screen-title').textContent = 'الإدارة والإعدادات';
      if (pushHist) pushAppHistoryState({ sec: 'manage', sub: 'hub', title: 'الإدارة والإعدادات' });
    }

    function openManageSub(subKey, fromPop = false) {
      if (me?.role !== 'owner') return;
      let finSub = null;
      let dataSub = null;
      if (['rate', 'fx', 'closing'].includes(subKey)) { finSub = subKey; subKey = 'finance'; }
      else if (subKey === 'backup' || subKey === 'security') { dataSub = subKey; subKey = 'data'; }

      const valid = ['branding', 'staff', 'finance', 'data'];
      if (!valid.includes(subKey)) { showManageHub(!fromPop); return; }
      activeManageSub = subKey;
      document.getElementById('manage-hub-wrap')?.classList.add('hidden');
      valid.forEach(k => {
        document.getElementById('manage-sub-' + k)?.classList.toggle('hidden', k !== subKey);
      });
      const titles = {
        branding: 'هوية المحل والطباعة',
        staff: 'إدارة الموظفين',
        finance: 'الإعدادات المالية',
        data: 'البيانات والأمان'
      };
      const titleTxt = titles[subKey] || 'الإدارة والإعدادات';
      document.getElementById('sub-screen-title').textContent = titleTxt;
      resetManageTransientForms();
      if (subKey === 'staff') toggleAddEmployeeDrawer(false);
      else if (subKey === 'finance') setManageFinanceTab(finSub || activeManageFinTab || 'rate');
      else if (subKey === 'data') setManageDataTab(dataSub || activeManageDataTab || 'backup');
      if (!fromPop) pushAppHistoryState({ sec: 'manage', sub: subKey, title: titleTxt });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function applyStoreRoute(st) {
      if (!st || st.sec === 'home') {
        activeStoreSec = 'home';
        activeInvoicesSub = 'hub';
        activeCashboxSub = 'hub';
        activeItemsSub = 'hub';
        activePartiesSub = 'hub';
        activeAuditSub = 'hub';
        activeCockpitSub = 'hub';
        activeManageSub = 'hub';
        document.querySelectorAll('.store-panel').forEach(p => p.classList.add('hidden'));
        document.getElementById('sub-screen-bar').classList.add('hidden');
        document.getElementById('store-home-grid').classList.remove('hidden');
        if (typeof syncHomeSeasonBannerVisibility === 'function') syncHomeSeasonBannerVisibility();
        syncBottomNavActive('home');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const secKey = st.sec;
      const defaultTitles = {
        cockpit: 'التقارير',
        invoices: 'الفواتير',
        cashbox: 'الصندوق',
        items: 'المخزن والمواد',
        parties: me?.role === 'owner' ? 'الزبائن والموردون' : 'الزبائن',
        manage: 'الإدارة والإعدادات',
        audit: 'الرقابة والتسويات'
      };
      const titleText = st.title || defaultTitles[secKey] || 'القسم';

      activeStoreSec = secKey;
      document.getElementById('store-home-grid').classList.add('hidden');
      document.getElementById('home-season-banner')?.classList.add('hidden');
      document.querySelectorAll('.store-panel').forEach(p => p.classList.add('hidden'));
      document.getElementById('store-sec-' + secKey)?.classList.remove('hidden');
      document.getElementById('sub-screen-title').textContent = titleText;
      document.getElementById('sub-screen-bar').classList.remove('hidden');
      syncBottomNavActive(secKey);

      if (secKey === 'cockpit') {
        const sub = st.sub || 'hub';
        if (sub === 'hub') showCockpitHub(false);
        else openCockpitSub(sub, true);
      }
      if (secKey === 'manage' && me?.role === 'owner') {
        const sub = st.sub || 'hub';
        if (sub === 'hub') showManageHub(false);
        else openManageSub(sub, true);
      }
      if (secKey === 'invoices') {
        const sub = st.sub || 'mode_hub';
        const mode = st.mode || activeInvoiceMode || 'sales';
        if (sub === 'hub' || sub === 'mode_hub') showInvoicesModeHub(false);
        else if (sub === 'action_hub') openInvoicesMode(mode, true);
        else openInvoicesSub(sub, true, mode);
      }
      if (secKey === 'cashbox') {
        const sub = st.sub || 'hub';
        if (sub === 'hub') showCashboxHub(false);
        else openCashboxSub(sub, true);
      }
      if (secKey === 'items') {
        const sub = st.sub || 'hub';
        if (sub === 'hub') showItemsHub(false);
        else openItemsSub(sub, st.itemId ?? null, true);
      }
      if (secKey === 'parties') {
        const sub = st.sub || 'hub';
        if (sub === 'hub') showPartiesHub(false);
        else openPartiesSub(sub, st.partyId ?? null, true);
      }
      if (secKey === 'audit') {
        const sub = st.sub || 'hub';
        if (sub === 'hub') showAuditHub(false);
        else openAuditSub(sub, true);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    async function openStoreSection(secKey, titleText, replaceOnly = false) {
      if (!(await confirmLeaveUnsavedInvoice())) return;
      const hasHub = ['cockpit', 'invoices', 'cashbox', 'items', 'parties', 'audit', 'manage'].includes(secKey);
      const sameSec = (activeStoreSec === secKey && !hasHub);
      applyStoreRoute({ sec: secKey, sub: 'hub', title: titleText });
      pushAppHistoryState({ sec: secKey, sub: 'hub', title: titleText }, replaceOnly || sameSec);
    }

    async function storeGoHome() {
      if (activeStoreSec === 'home') return;
      if (!(await confirmLeaveUnsavedInvoice())) return;
      applyStoreRoute({ sec: 'home', sub: 'hub', title: 'الرئيسية' });
      pushAppHistoryState({ sec: 'home', sub: 'hub', title: 'الرئيسية' }, true);
    }

    async function navigateOneStepBack() {
      if (!me) return;
      if (me.role === 'super_admin') { supGoBack(); return; }
      if (!(await confirmLeaveUnsavedInvoice())) return;
      if (activeStoreSec !== 'home') {
        if (history.state && history.state.app === 'sky' && !history.state.exitAnchor && history.state.sec !== 'home') {
          history.back();
        } else if (activeStoreSec === 'invoices' && (activeInvoicesSub === 'new' || activeInvoicesSub === 'log')) {
          openInvoicesMode(activeInvoiceMode, true);
        } else if (activeStoreSec === 'invoices' && activeInvoicesSub === 'action_hub' && me?.role === 'owner') {
          showInvoicesModeHub(false);
        } else if (activeStoreSec === 'cashbox' && activeCashboxSub !== 'hub') {
          showCashboxHub(false);
        } else if (activeStoreSec === 'items' && activeItemsSub === 'cards_item_form') {
          if (itemEditReturnToDir) openItemsSub('cards_item_dir', null, true);
          else openItemsSub('cards_items_hub', null, true);
        } else if (activeStoreSec === 'items' && activeItemsSub === 'cards_item_dir') {
          if (me?.role === 'owner') openItemsSub('cards_items_hub', null, true);
          else showItemsHub(false);
        } else if (activeStoreSec === 'items' && ['pricing_bench', 'pricing_custom_list'].includes(activeItemsSub)) {
          openItemsSub('pricing_hub', null, true);
        } else if (activeStoreSec === 'items' && ['cards_cats', 'cards_units', 'cards_items_hub'].includes(activeItemsSub)) {
          openItemsSub('cards', null, true);
        } else if (activeStoreSec === 'items' && activeItemsSub !== 'hub') {
          showItemsHub(false);
        } else if (activeStoreSec === 'parties' && (activePartiesSub === 'add_new' || activePartiesSub === 'directory')) {
          openPartiesSub('add_hub', null, true);
        } else if (activeStoreSec === 'parties' && activePartiesSub !== 'hub') {
          showPartiesHub(false);
        } else if (activeStoreSec === 'cockpit' && activeCockpitSub !== 'hub') {
          showCockpitHub(false);
        } else if (activeStoreSec === 'audit' && activeAuditSub !== 'hub') {
          showAuditHub(false);
        } else if (activeStoreSec === 'manage' && activeManageSub !== 'hub') {
          showManageHub(false);
        } else {
          applyStoreRoute({ sec: 'home', sub: 'hub', title: 'الرئيسية' });
        }
      }
    }

    function storeGoBack() {
      navigateOneStepBack();
    }

    async function storeNavTap(key) {
      if (key === 'new_sale') {
        if (activeStoreSec === 'invoices' && activeInvoicesSub === 'new' && activeInvoiceMode === 'sales') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }
        if (!(await confirmLeaveUnsavedInvoice())) return;
        const isPeerSwitch = (activeStoreSec !== 'home');
        const routeState = { sec: 'invoices', sub: 'new', mode: 'sales', title: 'فاتورة بيع جديدة' };
        applyStoreRoute(routeState);
        pushAppHistoryState(routeState, isPeerSwitch);
        return;
      }
      const titles = {
        invoices: 'الفواتير',
        cashbox: 'الصندوق',
        items: 'المخزن والمواد',
        parties: me?.role === 'owner' ? 'الزبائن والموردون' : 'الزبائن',
        manage: 'الإدارة والإعدادات'
      };
      const isPeerSwitch = (activeStoreSec !== 'home');
      openStoreSection(key, titles[key] || 'القسم', isPeerSwitch);
    }

    window.addEventListener('popstate', (ev) => {
      if (skySelectClosingViaBack) {
        skySelectClosingViaBack = false;
        return;
      }
      if (skyItemSheetClosingViaBack) {
        skyItemSheetClosingViaBack = false;
        return;
      }
      if (isSkyItemSheetOpen()) {
        closeSkyItemSheet(true);
        return;
      }
      if (isSkySelectSheetOpen()) {
        closeSkySelectSheet(true);
        return;
      }
      if (!me) return;
      const st = ev.state;

      // حماية الفاتورة غير المُرحّلة (مبيعات أو مشتريات) عند ضغط زر الرجوع في الهاتف
      if (me.role !== 'super_admin' && hasUnsavedInvoiceWork()) {
        const isPurch = (activeInvoiceMode === 'purchases' && me?.role === 'owner');
        const curTitle = isPurch ? 'فاتورة شراء جديدة' : 'فاتورة بيع جديدة';
        pushAppHistoryState({ sec: 'invoices', sub: 'new', mode: activeInvoiceMode, title: curTitle }, false);
        confirmLeaveUnsavedInvoice().then(ok => {
          if (ok) history.back();
        });
        return;
      }

      // Guard against accidental single-tap exit from Home (or Super Admin dashboard)
      if (!st || st.exitAnchor) {
        if (me.role !== 'super_admin' && activeStoreSec !== 'home') {
          applyStoreRoute({ sec: 'home', sub: 'hub', title: 'الرئيسية' });
          pushAppHistoryState({ sec: 'home', sub: 'hub', title: 'الرئيسية' }, false);
          return;
        }
        const now = Date.now();
        if (now - lastBackExitTs < 2200) {
          // Second quick back press -> allow browser/PWA to exit cleanly
          history.back();
          return;
        }
        lastBackExitTs = now;
        pushAppHistoryState({ sec: 'home', sub: 'hub', title: 'الرئيسية' }, false);
        toast('اضغط زر الرجوع مرة أخرى للخروج من التطبيق', 'info');
        return;
      }

      if (st.app === 'sky' && me.role === 'super_admin') {
        if (String(st.sec || '').startsWith('sup_') && st.supSec) applySuperRoute({ sec: st.supSec });
        else applySuperRoute({ sec: 'hub' });
        return;
      }

      if (st.app === 'sky' && me.role !== 'super_admin') {
        applyStoreRoute(st);
      }
    });

    function initDraftAndIdempotencyWatchers() {
      const invIds = ['inv-type','inv-party-sel','inv-curr','inv-tier','inv-notes','inv-item-sel','inv-qty','inv-price','inv-total','inv-discount','inv-paid-syp','inv-paid-usd','inv-paid-usd-rate','inv-change-syp','inv-change-usd','inv-pexp-syp','inv-pexp-usd','inv-pexp-method','inv-ret-reason'];
      const rcpIds = ['rcp-kind','rcp-party-sel','rcp-syp','rcp-usd','rcp-deal-rate','rcp-disc','rcp-notes'];
      const payIds = ['pay-kind','pay-exp-sel','pay-supp-sel','pay-syp','pay-usd','pay-deal-rate','pay-disc','pay-notes'];
      const exIds = ['ex-dir','ex-from-amt','ex-to-amt','ex-deal-rate','ex-notes'];
      const onFormEdit = (ev) => {
        const id = ev.target?.id;
        if (!id) return;
        if (invIds.includes(id)) { pendingInvReqId = null; saveInvoiceDraft(); }
        else if (rcpIds.includes(id)) { pendingRcpReqId = null; pendingRcpDiscReqId = null; }
        else if (payIds.includes(id)) { pendingPayReqId = null; pendingPayDiscReqId = null; }
        else if (id.startsWith('dsc-')) { pendingDscReqId = null; }
        else if (id.startsWith('bd-')) { pendingBadDebtReqId = null; }
        else if (id.startsWith('bdr-')) { pendingBadDebtRecReqId = null; }
        else if (exIds.includes(id)) { pendingExReqId = null; }
        else if (id.startsWith('opn-cash-')) { pendingOpnCashReqId = null; }
        else if (id.startsWith('opn-st-')) { pendingOpnStockReqId = null; }
        else if (id.startsWith('opn-pt-')) { pendingOpnPartyReqId = null; }
        else if (id.startsWith('rec-cash-')) { pendingRecCashReqId = null; }
        else if (id.startsWith('rec-st-')) { pendingRecStockReqId = null; }
        else if (id.startsWith('dmg-')) { pendingDmgStockReqId = null; }
        else if (id.startsWith('cls-')) { pendingClosePeriodReqId = null; }
      };
      document.addEventListener('input', onFormEdit, true);
      document.addEventListener('change', onFormEdit, true);
    }

    function applyThemeMode(mode) {
      const isDark = (mode === 'dark');
      document.body.classList.toggle('theme-dark', isDark);
      const metaTheme = document.querySelector('meta[name="theme-color"]');
      if (metaTheme) metaTheme.setAttribute('content', isDark ? '#071324' : '#0284c7');
      const loginBtn = document.getElementById('btn-login-theme-toggle');
      if (loginBtn) {
        loginBtn.innerHTML = isDark ? UI_OUTLINE_ICONS.sun : UI_OUTLINE_ICONS.moon;
        loginBtn.title = isDark ? 'التبديل للوضع النهاري' : 'التبديل للوضع الليلي';
      }
      const menuBtn = document.getElementById('btn-theme-toggle');
      if (menuBtn) {
        const ico = isDark ? UI_OUTLINE_ICONS.sun : UI_OUTLINE_ICONS.moon;
        const lbl = isDark ? 'الوضع النهاري' : 'الوضع الليلي';
        menuBtn.innerHTML = `${ico}<span>${lbl}</span>`;
        menuBtn.title = isDark ? 'التبديل للوضع النهاري' : 'التبديل للوضع الليلي';
      }
      const mngBtn = document.getElementById('btn-mng-theme');
      if (mngBtn) mngBtn.textContent = isDark ? '☀️ نهاري' : '🌙 ليلي';
      const supBtn = document.getElementById('btn-sup-theme');
      if (supBtn) supBtn.textContent = isDark ? '☀️ نهاري' : '🌙 ليلي';
    }

    function toggleDarkMode() {
      const next = document.body.classList.contains('theme-dark') ? 'light' : 'dark';
      try { localStorage.setItem('sky_pos_theme', next); } catch {}
      applyThemeMode(next);
    }

    function initThemePreference() {
      let saved = 'light';
      try { saved = localStorage.getItem('sky_pos_theme') || 'light'; } catch {}
      applyThemeMode(saved);
    }

    // ---------------- CENTRAL ADMIN SEASONAL OCCASIONS ENGINE (v60) ----------------
    // • يُفعَّل مركزياً من شاشة مدير النظام (super_admin) عبر rpc_super_set_season_theme
    // • يُجلب تلقائياً لكل المحلات عبر rpc_get_season_theme وبصمة المزامنة الصامتة
    // • يظهر على الأيقونات الرئيسية والفرعية فقط دون الفواتير والكشوفات والطباعة
    const SKY_SEASON_STORAGE_KEY = 'sky_pos_season';
    const SKY_SEASON_META = {
      none: { label: 'عادي (بدون زينة)', greeting: '' },
      newyear: { label: 'رأس السنة وأعياد الميلاد', greeting: 'كل عام وأنتم بخير — أعياد ميلاد سعيدة' },
      ramadan: { label: 'رمضان المبارك', greeting: 'رمضان مبارك — تقبّل الله طاعاتكم' },
      eid: { label: 'العيد السعيد', greeting: 'عيد سعيد — كل عام وأنتم بخير' }
    };
    let currentSeasonTheme = 'none';

    function normalizeSeasonThemeKey(val) {
      const k = String(val || '').trim().toLowerCase();
      return (k === 'newyear' || k === 'ramadan' || k === 'eid') ? k : 'none';
    }

    function syncHomeSeasonBannerVisibility() {
      const banner = document.getElementById('home-season-banner');
      if (!banner) return;
      const onStoreHome = Boolean(me && me.role !== 'super_admin' && activeStoreSec === 'home');
      const show = onStoreHome && currentSeasonTheme !== 'none';
      banner.classList.toggle('hidden', !show);
    }

    function applySeasonTheme(val, { persist = false, notify = false } = {}) {
      const key = normalizeSeasonThemeKey(val);
      currentSeasonTheme = key;

      if (key === 'none') {
        document.body.removeAttribute('data-season');
      } else {
        document.body.setAttribute('data-season', key);
      }

      const txtEl = document.getElementById('home-season-banner-text');
      if (txtEl) txtEl.textContent = SKY_SEASON_META[key]?.greeting || '';

      const supSel = document.getElementById('sup-season-sel');
      if (supSel && supSel.value !== key) supSel.value = key;

      if (persist) {
        try {
          if (key === 'none') localStorage.removeItem(SKY_SEASON_STORAGE_KEY);
          else localStorage.setItem(SKY_SEASON_STORAGE_KEY, key);
        } catch {}
      }

      syncHomeSeasonBannerVisibility();

      if (notify) {
        toast(key === 'none'
          ? 'تم إيقاف المظهر الموسمي والعودة للشكل العادي لدى جميع المحلات ✓'
          : `تم تفعيل المظهر الموسمي (${SKY_SEASON_META[key].label}) لجميع المحلات ✓`, 'success');
      }
    }

    function onAdminSeasonPreview(val) {
      if (me?.role !== 'super_admin') return;
      applySeasonTheme(val, { persist: false, notify: false });
    }

    async function fetchCentralSeasonTheme() {
      if (!sb || !me || !navigator.onLine) return;
      try {
        const { data, error } = await sb.rpc('rpc_get_season_theme');
        if (!error && data && typeof data.season_theme === 'string') {
          applySeasonTheme(data.season_theme, { persist: true, notify: false });
        }
      } catch {}
    }

    async function superSaveSeasonTheme() {
      if (me?.role !== 'super_admin') {
        toast('هذه الصلاحية محصورة بمدير النظام فقط', 'error');
        return;
      }
      const sel = document.getElementById('sup-season-sel');
      const key = normalizeSeasonThemeKey(sel?.value || 'none');
      const btn = document.getElementById('btn-sup-save-season');
      if (btn) { btn.disabled = true; btn.textContent = '⏳ جاري التفعيل لجميع المحلات...'; }
      try {
        const { data, error } = await sb.rpc('rpc_super_set_season_theme', { p_season_theme: key });
        if (error) {
          toast(error.message || 'تعذّر حفظ المظهر الموسمي — تأكد من تنفيذ ملف season_theme.sql في Supabase', 'error');
          return;
        }
        applySeasonTheme(data?.season_theme || key, { persist: true, notify: true });
      } catch (err) {
        toast('تعذّر حفظ المظهر الموسمي: ' + (err?.message || err), 'error');
      } finally {
        if (btn) { btn.disabled = false; btn.textContent = '✨ اعتماد وتفعيل المظهر الموسمي لجميع المحلات'; }
      }
    }

    function initSeasonThemePreference() {
      let saved = 'none';
      try { saved = localStorage.getItem(SKY_SEASON_STORAGE_KEY) || 'none'; } catch {}
      applySeasonTheme(saved, { persist: false, notify: false });
    }

    // ---------------- UNIFIED SELECT BOTTOM SHEET (بديل موحّد للقوائم المنسدلة بلمسة السماوي) ----------------
    let skySelectTarget = null;
    let skySelectItemsCache = [];
    let skySelectHistoryPushed = false;
    let skySelectClosingViaBack = false;
    let skySelectLastTouchOpenTs = 0;

    function isSkySelectSheetOpen() {
      const el = document.getElementById('sky-select-sheet');
      return Boolean(el && !el.classList.contains('hidden'));
    }

    function getSelectSheetTitle(sel) {
      if (!sel) return 'اختر من القائمة';
      const explicit = sel.getAttribute('aria-label') || sel.dataset?.sheetTitle;
      if (explicit && explicit.trim()) return explicit.trim();
      if (sel.id) {
        const linked = document.querySelector(`label[for="${CSS.escape(sel.id)}"]`);
        if (linked && linked.textContent.trim()) return linked.textContent.trim();
      }
      const parent = sel.parentElement;
      if (parent) {
        const lbl = parent.querySelector(':scope > label');
        if (lbl && lbl.textContent.trim()) return lbl.textContent.trim();
      }
      return 'اختر من القائمة';
    }

    function isOptionVisibleForSheet(opt) {
      if (!opt) return false;
      if (opt.hidden) return false;
      if (opt.classList.contains('hidden')) return false;
      if (opt.classList.contains('owner-only') && document.body.classList.contains('role-employee')) return false;
      if (opt.style && opt.style.display === 'none') return false;
      return true;
    }

    function buildSkySelectModel(sel) {
      const entries = [];
      let visibleCount = 0;
      const pushOption = (opt, groupLabel) => {
        if (!isOptionVisibleForSheet(opt)) return;
        visibleCount++;
        const txt = (opt.textContent || '').trim();
        entries.push({
          kind: 'option',
          index: opt.index,
          value: opt.value,
          label: txt,
          norm: normalizeSearchArabic(txt),
          disabled: Boolean(opt.disabled || (opt.parentElement?.tagName === 'OPTGROUP' && opt.parentElement.disabled)),
          selected: opt.selected,
          group: groupLabel || ''
        });
      };
      Array.from(sel.children).forEach(child => {
        if (child.tagName === 'OPTGROUP') {
          if (child.hidden || child.classList.contains('hidden')) return;
          const gLabel = (child.label || '').trim();
          const groupOpts = [];
          Array.from(child.children).forEach(opt => {
            if (opt.tagName === 'OPTION' && isOptionVisibleForSheet(opt)) groupOpts.push(opt);
          });
          if (groupOpts.length) {
            entries.push({ kind: 'group', label: gLabel });
            groupOpts.forEach(opt => pushOption(opt, gLabel));
          }
        } else if (child.tagName === 'OPTION') {
          pushOption(child, '');
        }
      });
      return { entries, visibleCount };
    }

    function renderSkySelectOptions(query = '') {
      const listEl = document.getElementById('sky-sel-list');
      if (!listEl) return;
      const normQ = normalizeSearchArabic(query || '');
      const tokens = normQ ? normQ.split(' ').filter(Boolean) : [];
      const chkSvg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>';

      const htmlParts = [];
      let pendingGroupHtml = '';
      let matchedCount = 0;

      for (const item of skySelectItemsCache) {
        if (item.kind === 'group') {
          pendingGroupHtml = `<div class="sky-sel-grp">${escapeHtml(item.label)}</div>`;
          continue;
        }
        if (tokens.length && !tokens.every(tk => item.norm.includes(tk))) continue;
        if (pendingGroupHtml) {
          htmlParts.push(pendingGroupHtml);
          pendingGroupHtml = '';
        }
        matchedCount++;
        const cls = ['sky-sel-opt'];
        if (item.selected) cls.push('selected');
        if (item.disabled) cls.push('disabled');
        htmlParts.push(`
          <button type="button" class="${cls.join(' ')}" role="option" aria-selected="${item.selected ? 'true' : 'false'}" data-opt-index="${item.index}" ${item.disabled ? 'disabled' : ''}>
            <span class="sky-sel-opt-lbl">${escapeHtml(item.label)}</span>
            <span class="sky-sel-chk">${chkSvg}</span>
          </button>
        `);
      }

      listEl.innerHTML = matchedCount
        ? htmlParts.join('')
        : '<div class="sky-sel-empty">لا توجد نتائج مطابقة للبحث</div>';
    }

    function openSkySelectSheet(sel) {
      if (!sel || sel.disabled || sel.dataset?.nativeSelect === 'true') return;
      const sheet = document.getElementById('sky-select-sheet');
      const titleEl = document.getElementById('sky-sel-title');
      const searchWrap = document.getElementById('sky-sel-search-wrap');
      const searchInp = document.getElementById('sky-sel-search');
      if (!sheet || !titleEl || !searchWrap || !searchInp) return;

      const model = buildSkySelectModel(sel);
      if (model.visibleCount === 0) return;

      skySelectTarget = sel;
      skySelectItemsCache = model.entries;
      titleEl.textContent = getSelectSheetTitle(sel);

      const showSearch = model.visibleCount >= 8;
      searchInp.value = '';
      searchWrap.classList.toggle('hidden', !showSearch);

      renderSkySelectOptions('');
      sheet.classList.remove('hidden');

      if (!skySelectHistoryPushed) {
        try {
          history.pushState({ app: 'sky', selectSheet: true }, '');
          skySelectHistoryPushed = true;
        } catch {}
      }

      requestAnimationFrame(() => {
        const listEl = document.getElementById('sky-sel-list');
        const selBtn = listEl?.querySelector('.sky-sel-opt.selected');
        if (selBtn) {
          try { selBtn.scrollIntoView({ block: 'center', behavior: 'instant' }); }
          catch { try { selBtn.scrollIntoView({ block: 'center' }); } catch {} }
        } else if (listEl) {
          listEl.scrollTop = 0;
        }
      });
    }

    function closeSkySelectSheet(fromPopstate = false) {
      const sheet = document.getElementById('sky-select-sheet');
      if (!sheet) return;
      const wasOpen = !sheet.classList.contains('hidden');
      sheet.classList.add('hidden');
      skySelectTarget = null;
      skySelectItemsCache = [];
      const searchInp = document.getElementById('sky-sel-search');
      if (searchInp) searchInp.value = '';

      if (fromPopstate) {
        skySelectHistoryPushed = false;
      } else if (wasOpen && skySelectHistoryPushed) {
        skySelectHistoryPushed = false;
        skySelectClosingViaBack = true;
        try { history.back(); } catch { skySelectClosingViaBack = false; }
      }
    }

    function initUnifiedSelectBottomSheet() {
      const listEl = document.getElementById('sky-sel-list');
      const searchInp = document.getElementById('sky-sel-search');
      if (searchInp) {
        searchInp.addEventListener('input', () => {
          renderSkySelectOptions(searchInp.value);
        });
      }
      if (listEl) {
        listEl.addEventListener('click', (ev) => {
          const btn = ev.target.closest('.sky-sel-opt');
          if (!btn || btn.disabled || !skySelectTarget) return;
          const idx = Number(btn.getAttribute('data-opt-index'));
          const sel = skySelectTarget;
          const changed = (sel.selectedIndex !== idx);
          closeSkySelectSheet(false);
          if (Number.isInteger(idx) && idx >= 0 && idx < sel.options.length && changed) {
            sel.selectedIndex = idx;
            sel.dispatchEvent(new Event('input', { bubbles: true }));
            sel.dispatchEvent(new Event('change', { bubbles: true }));
          }
        });
      }

      // Touch handling: passive touchstart/touchmove so vertical scrolling NEVER stutters;
      // opens bottom sheet ONLY on steady tap (< 10px movement)
      let activeTouch = null;
      document.addEventListener('touchstart', (ev) => {
        if (ev.touches.length !== 1) { activeTouch = null; return; }
        const sel = ev.target?.tagName === 'SELECT' ? ev.target : null;
        if (!sel || sel.disabled || sel.dataset?.nativeSelect === 'true') { activeTouch = null; return; }
        const t = ev.touches[0];
        activeTouch = { el: sel, x: t.clientX, y: t.clientY, moved: false };
      }, { passive: true, capture: true });

      document.addEventListener('touchmove', (ev) => {
        if (!activeTouch || !ev.touches.length) return;
        const t = ev.touches[0];
        if (Math.hypot(t.clientX - activeTouch.x, t.clientY - activeTouch.y) >= 10) {
          activeTouch.moved = true;
        }
      }, { passive: true, capture: true });

      document.addEventListener('touchcancel', () => { activeTouch = null; }, { passive: true, capture: true });

      document.addEventListener('touchend', (ev) => {
        if (!activeTouch) return;
        const rec = activeTouch;
        activeTouch = null;
        if (rec.moved) return;
        const t = ev.changedTouches?.[0];
        if (t && Math.hypot(t.clientX - rec.x, t.clientY - rec.y) >= 10) return;
        if (rec.el && !rec.el.disabled) {
          ev.preventDefault();
          skySelectLastTouchOpenTs = Date.now();
          try { rec.el.blur(); } catch {}
          openSkySelectSheet(rec.el);
        }
      }, { passive: false, capture: true });

      // Desktop mouse click interception
      document.addEventListener('mousedown', (ev) => {
        if (ev.button !== 0) return;
        const sel = ev.target?.tagName === 'SELECT' ? ev.target : null;
        if (!sel || sel.disabled || sel.dataset?.nativeSelect === 'true') return;
        if (Date.now() - skySelectLastTouchOpenTs < 450) {
          ev.preventDefault();
          return;
        }
        ev.preventDefault();
        openSkySelectSheet(sel);
      }, true);

      document.addEventListener('click', (ev) => {
        const sel = ev.target?.tagName === 'SELECT' ? ev.target : null;
        if (!sel || sel.disabled || sel.dataset?.nativeSelect === 'true') return;
        if (Date.now() - skySelectLastTouchOpenTs < 450) {
          ev.preventDefault();
          ev.stopPropagation();
        }
      }, true);

      // Keyboard open & Esc close
      document.addEventListener('keydown', (ev) => {
        if (ev.key === 'Escape' && isSkyItemSheetOpen()) {
          ev.preventDefault();
          closeSkyItemSheet(false);
          return;
        }
        if (ev.key === 'Escape' && isSkySelectSheetOpen()) {
          ev.preventDefault();
          closeSkySelectSheet(false);
          return;
        }
        const sel = ev.target?.tagName === 'SELECT' ? ev.target : null;
        if (!sel || sel.disabled || sel.dataset?.nativeSelect === 'true') return;
        if (ev.key === 'Enter' || ev.key === ' ' || ev.key === 'ArrowDown' || ev.key === 'ArrowUp') {
          ev.preventDefault();
          openSkySelectSheet(sel);
        }
      }, true);
    }

    initFormattedNumberInputs();
    // ---------------- v78: GLOBAL NUMBER POLISH OBSERVER (SMALLER DECIMALS + THOUSAND COMMAS + NO-WRAP ل.س) ----------------
    const NUM_POLISH_SKIP_TAGS = new Set(['SCRIPT', 'STYLE', 'INPUT', 'TEXTAREA', 'SELECT', 'OPTION', 'SVG', 'CODE', 'PRE', 'NOSCRIPT']);
    const NUM_SYP_NOWRAP_RE = /(?:[+-]?(?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d{1,6})?\s*ل\.[\u2060]?س)/g;
    const NUM_DEC_POLISH_RE = /(^|[^\w.])((?:[+-]?\$|\$?[+-]?)(?:\d{1,3}(?:,\d{3})+|\d+))(\.\d{1,6})(?![\w.])/g;
    const NUM_GROUP_ONLY_RE = /(^|[^\d.,\-\/\w:])([+-]?\$?)([1-9]\d{3,})(?![\d,\-\/\w:])/g;
    let isGlobalNumPolishing = false;

    function formatUngroupedNumTextInNumEl(str) {
      if (!str || !/[1-9]\d{3}/.test(str)) return str;
      // تجنّب لمس التواريخ أو أرقام الهواتف أو أكواد الفواتير (مثل SL-1002 أو 2026-12-30 أو 0954...)
      if (/\d{4}[-\/]\d{2}[-\/]\d{2}/.test(str) || /\d{2}[-\/]\d{2}[-\/]\d{4}/.test(str)) return str;
      return str.replace(NUM_GROUP_ONLY_RE, (m, pre, signCur, digits) => {
        // تجنّب السنوات الصريحة بدون عملة إذا سبقتها كلمة سنة أو شهر
        if (digits.length === 4 && Number(digits) >= 1900 && Number(digits) <= 2100 && !signCur && /سنة|تاريخ|عام|كانون|شباط|آذار|نيسان|أيار|حزيران|تموز|آب|أيلول|تشرين/.test(str)) {
          return m;
        }
        return pre + signCur + digits.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
      });
    }

    function applyGlobalNumberPolishToRoot(root) {
      if (!root) return;
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
        acceptNode(node) {
          const v = node.nodeValue;
          if (!v || !/\d/.test(v)) return NodeFilter.FILTER_REJECT;
          const p = node.parentElement;
          if (!p || NUM_POLISH_SKIP_TAGS.has(p.tagName)) return NodeFilter.FILTER_REJECT;
          if (p.classList.contains('num-dec') || p.classList.contains('num-dec-sm') || p.classList.contains('num-bidi-iso')) {
            return NodeFilter.FILTER_REJECT;
          }
          if (p.closest && p.closest('svg, .num-dec, .num-dec-sm, .num-bidi-iso')) return NodeFilter.FILTER_REJECT;
          const hasDec = v.indexOf('.') !== -1;
          const hasSyp = v.indexOf('ل.') !== -1 && !(p.closest && p.closest('.amt-nowrap, .amt-nowrap-auto'));
          const inNumBox = Boolean(p.closest && p.closest('.num, .amt-num'));
          const hasBigUngrouped = inNumBox && /[1-9]\d{3}/.test(v);
          return (hasDec || hasSyp || hasBigUngrouped) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
        }
      });
      const targets = [];
      let n;
      while ((n = walker.nextNode())) targets.push(n);
      if (!targets.length) return;

      for (const textNode of targets) {
        if (!textNode.parentNode) continue;
        const p = textNode.parentElement;
        let str = textNode.nodeValue || '';
        const inLtrNum = Boolean(p && p.closest && p.closest('.num, .amt-num'));

        // 1) ضمان فاصل الآلاف داخل عناصر الأرقام الصريحة (.num / .amt-num)
        if (inLtrNum && /[1-9]\d{3}/.test(str)) {
          const grouped = formatUngroupedNumTextInNumEl(str);
          if (grouped !== str) {
            str = grouped;
            textNode.nodeValue = str;
          }
        }

        // 2) حماية "ل.س" من الانقسام بين سطرين في أي نص حر داخل الواجهة
        const alreadyNoWrap = Boolean(p && p.closest && p.closest('.amt-nowrap, .amt-nowrap-auto'));
        if (!alreadyNoWrap && str.indexOf('ل.') !== -1) {
          NUM_SYP_NOWRAP_RE.lastIndex = 0;
          let mSyp, lastSyp = 0, sypFrag = null;
          while ((mSyp = NUM_SYP_NOWRAP_RE.exec(str)) !== null) {
            if (!sypFrag) sypFrag = document.createDocumentFragment();
            if (mSyp.index > lastSyp) sypFrag.appendChild(document.createTextNode(str.slice(lastSyp, mSyp.index)));
            const nw = document.createElement('span');
            nw.className = 'amt-nowrap-auto';
            nw.textContent = mSyp[0].replace(/ل\.(?!\u2060)س/g, 'ل.\u2060س');
            sypFrag.appendChild(nw);
            lastSyp = mSyp.index + mSyp[0].length;
          }
          if (sypFrag && textNode.parentNode) {
            if (lastSyp < str.length) sypFrag.appendChild(document.createTextNode(str.slice(lastSyp)));
            const parentEl = textNode.parentElement;
            textNode.parentNode.replaceChild(sypFrag, textNode);
            // مرّر التصغير العشري على العناصر المُنشأة حديثاً إن احتوت على فاصلة عشرية
            if (str.indexOf('.') !== -1 && parentEl) {
              parentEl.querySelectorAll('.amt-nowrap-auto').forEach(el => applyGlobalNumberPolishToRoot(el));
            }
            continue;
          }
        }

        // 3) تصغير الأرقام بعد الفاصلة العشرية في جميع أنحاء البرنامج
        if (str.indexOf('.') === -1) continue;
        NUM_DEC_POLISH_RE.lastIndex = 0;
        let match, lastIdx = 0, frag = null;
        while ((match = NUM_DEC_POLISH_RE.exec(str)) !== null) {
          if (!frag) frag = document.createDocumentFragment();
          const prefix = match[1] || '';
          const intWithSign = match[2];
          const decWithDot = match[3];
          const beforeText = str.slice(lastIdx, match.index) + prefix;
          const decSpan = document.createElement('span');
          decSpan.className = 'num-dec';
          decSpan.textContent = decWithDot;

          if (inLtrNum) {
            if (beforeText + intWithSign) frag.appendChild(document.createTextNode(beforeText + intWithSign));
            frag.appendChild(decSpan);
          } else {
            if (beforeText) frag.appendChild(document.createTextNode(beforeText));
            const wrap = document.createElement('span');
            wrap.className = 'num-bidi-iso';
            wrap.appendChild(document.createTextNode(intWithSign));
            wrap.appendChild(decSpan);
            frag.appendChild(wrap);
          }
          lastIdx = match.index + match[0].length;
        }
        if (frag && textNode.parentNode) {
          if (lastIdx < str.length) frag.appendChild(document.createTextNode(str.slice(lastIdx)));
          textNode.parentNode.replaceChild(frag, textNode);
        }
      }
    }

    function initGlobalNumberPolishObserver() {
      if (typeof MutationObserver === 'undefined') return;
      const pendingRoots = new Set();
      let rafScheduled = false;
      const flush = () => {
        rafScheduled = false;
        if (!pendingRoots.size) return;
        const roots = Array.from(pendingRoots).filter(r => r && r.isConnected);
        const topRoots = roots.filter(r => {
          let cur = r.parentElement;
          while (cur) {
            if (pendingRoots.has(cur)) return false;
            cur = cur.parentElement;
          }
          return true;
        });
        pendingRoots.clear();
        isGlobalNumPolishing = true;
        try {
          for (const r of topRoots) applyGlobalNumberPolishToRoot(r);
        } finally {
          isGlobalNumPolishing = false;
        }
      };
      const schedule = (el) => {
        if (!el || el.nodeType !== 1 || NUM_POLISH_SKIP_TAGS.has(el.tagName)) return;
        if (el.classList?.contains('num-dec') || el.classList?.contains('num-dec-sm') || el.classList?.contains('num-bidi-iso')) return;
        pendingRoots.add(el);
        if (!rafScheduled) {
          rafScheduled = true;
          requestAnimationFrame(flush);
        }
      };

      isGlobalNumPolishing = true;
      try { applyGlobalNumberPolishToRoot(document.body); } finally { isGlobalNumPolishing = false; }

      new MutationObserver((muts) => {
        if (isGlobalNumPolishing) return;
        for (const m of muts) {
          if (m.type === 'characterData') {
            const v = m.target?.nodeValue || '';
            if (v.indexOf('.') !== -1 || /[1-9]\d{3}/.test(v)) schedule(m.target.parentElement);
          } else if (m.addedNodes && m.addedNodes.length) {
            for (const node of m.addedNodes) {
              if (node.nodeType === 1) {
                if (!node.classList?.contains('num-dec') && !node.classList?.contains('num-dec-sm') && !node.classList?.contains('num-bidi-iso')) {
                  schedule(node);
                }
              } else if (node.nodeType === 3) {
                const v = node.nodeValue || '';
                if (v.indexOf('.') !== -1 || /[1-9]\d{3}/.test(v)) schedule(m.target);
              }
            }
          }
        }
      }).observe(document.body, { childList: true, subtree: true, characterData: true });
    }

    initMobileTableObserver();
    initGlobalNumberPolishObserver();
    initDraftAndIdempotencyWatchers();
    initThemePreference();
    initSeasonThemePreference();

    // ---------------- v33: CLICKABLE EXCHANGE RATE CARD IN TOPBAR ----------------
    async function onHeaderRateCardTap() {
      if (!me || me.role !== 'owner') return;
      if (activeStoreSec === 'manage' && activeManageSub === 'rate') return;
      if (!(await confirmLeaveUnsavedInvoice())) return;
      const isPeer = (activeStoreSec !== 'home');
      const st = { sec: 'manage', sub: 'rate', title: 'سعر الصرف' };
      applyStoreRoute(st);
      pushAppHistoryState(st, isPeer);
    }

    // ---------------- v33: DRAFT PDF PREVIEW FOR OPENING / RECONCILE / DAMAGE STOCK ----------------
    function previewDraftStockAdjPdf(kind) {
      const rate = Math.max(1, Number(storeCfg.exchange_rate || 15000));
      let title = 'معاينة مسودة تسوية مخزنية';
      let dateVal = serverTodayStr || todayIso();
      let reason = '';
      let rows = [];
      let totalUsd = 0;

      if (kind === 'opening') {
        if (!opnStockCart.length) { toast('أضف مادة واحدة على الأقل لمعاينة المسودة', 'error'); return; }
        title = 'مسودة رصيد افتتاحي للمخزن [قبل الاعتماد]';
        dateVal = document.getElementById('opn-st-date')?.value || dateVal;
        reason = (document.getElementById('opn-st-reason')?.value || 'بضاعة أول المدة').trim();
        rows = opnStockCart.map((ln, idx) => {
          totalUsd += Number(ln.line_usd || 0);
          const uSyp = roundSypByStep(Number(ln.cost_usd || 0) * rate);
          const lSyp = Math.round(Number(ln.line_usd || 0) * rate);
          return `
            <tr>
              <td class="num" style="width:32px;">${idx + 1}</td>
              <td class="col-desc"><strong>${escapeHtml(ln.name)}</strong>${ln.unit_name ? ` <span style="color:#64748b;font-size:11px;">(${escapeHtml(ln.unit_name)})</span>` : ''}</td>
              <td>${escapeHtml(getItemCategoryLabel(ln.item_id))}</td>
              <td>إدخال افتتاحي (+)</td>
              <td class="num">${fmt(ln.qty, ln.allow_decimals ? 2 : 0)}</td>
              <td class="num">$${fmt(ln.cost_usd, 3)}<div style="font-size:10.5px;color:#475569;">${fmtSyp(uSyp, 0)}</div></td>
              <td class="num"><strong>$${fmt(ln.line_usd, 2)}</strong><div style="font-size:10.5px;color:#475569;">${fmtSyp(lSyp, 0)}</div></td>
            </tr>
          `;
        });
      } else if (kind === 'reconcile') {
        if (!recStockCart.length) { toast('أضف مادة واحدة على الأقل لكشف الجرد قبل المعاينة', 'error'); return; }
        title = 'مسودة جرد مخزون فعلي [قبل الاعتماد]';
        reason = (document.getElementById('rec-st-reason')?.value || 'جرد مخزن').trim();
        rows = recStockCart.map((ln, idx) => {
          const isOver = Number(ln.diff_qty || 0) > 0;
          const absDiff = Math.abs(Number(ln.diff_qty || 0));
          totalUsd += isOver ? Number(ln.line_usd || 0) : -Number(ln.line_usd || 0);
          const uSyp = roundSypByStep(Number(ln.cost_usd || 0) * rate);
          const lSyp = Math.round(Number(ln.line_usd || 0) * rate);
          const dec = ln.allow_decimals ? 2 : 0;
          return `
            <tr>
              <td class="num" style="width:32px;">${idx + 1}</td>
              <td class="col-desc"><strong>${escapeHtml(ln.name)}</strong><div style="font-size:10.5px;color:#64748b;">دفتري: ${fmt(ln.expected_book_qty, dec)} ← فعلي: ${fmt(ln.actual_qty, dec)}</div></td>
              <td>${escapeHtml(getItemCategoryLabel(ln.item_id))}</td>
              <td>${isOver ? 'زيادة جرد (+)' : 'عجز جرد (-)'}</td>
              <td class="num">${isOver ? '+' : '-'}${fmt(absDiff, dec)}</td>
              <td class="num">$${fmt(ln.cost_usd, 3)}<div style="font-size:10.5px;color:#475569;">${fmtSyp(uSyp, 0)}</div></td>
              <td class="num"><strong>${isOver ? '+' : '-'}$${fmt(ln.line_usd, 2)}</strong><div style="font-size:10.5px;color:#475569;">${fmtSyp(lSyp, 0)}</div></td>
            </tr>
          `;
        });
      } else if (kind === 'damage') {
        if (!dmgStockCart.length) { toast('أضف مادة تالفة واحدة على الأقل قبل المعاينة', 'error'); return; }
        title = 'مسودة إخراج بضاعة تالفة [قبل الاعتماد]';
        dateVal = document.getElementById('dmg-date')?.value || dateVal;
        reason = (document.getElementById('dmg-reason')?.value || 'إخراج تالف').trim();
        rows = dmgStockCart.map((ln, idx) => {
          totalUsd += Number(ln.line_usd || 0);
          const uSyp = roundSypByStep(Number(ln.cost_usd || 0) * rate);
          const lSyp = Math.round(Number(ln.line_usd || 0) * rate);
          return `
            <tr>
              <td class="num" style="width:32px;">${idx + 1}</td>
              <td class="col-desc"><strong>${escapeHtml(ln.name)}</strong>${ln.unit_name ? ` <span style="color:#64748b;font-size:11px;">(${escapeHtml(ln.unit_name)})</span>` : ''}</td>
              <td>${escapeHtml(getItemCategoryLabel(ln.item_id))}</td>
              <td>إخراج تالف (-)</td>
              <td class="num">${fmt(ln.qty, ln.allow_decimals ? 2 : 0)}</td>
              <td class="num">$${fmt(ln.cost_usd, 3)}<div style="font-size:10.5px;color:#475569;">${fmtSyp(uSyp, 0)}</div></td>
              <td class="num"><strong>$${fmt(ln.line_usd, 2)}</strong><div style="font-size:10.5px;color:#475569;">${fmtSyp(lSyp, 0)}</div></td>
            </tr>
          `;
        });
      } else {
        return;
      }

      const totSyp = Math.round(Math.abs(totalUsd) * rate);
      const signPrefix = (kind === 'reconcile' && totalUsd < 0) ? '-' : ((kind === 'reconcile' && totalUsd > 0) ? '+' : '');
      renderEditorialStatementPdf({
        title,
        metaLines: [`التاريخ: ${dateVal}`, `سعر الصرف: ${fmtSyp(rate, 0)}`],
        subjectLabel: 'البيان',
        subjectValue: reason || '—',
        stripRight: 'مسودة (قبل الترحيل)',
        kpis: [
          { label: 'عدد المواد', value: `${fmt(rows.length, 0)} مادة` },
          { label: kind === 'reconcile' ? 'صافي الأثر ($)' : 'الإجمالي ($)', value: `${signPrefix}$${fmt(Math.abs(totalUsd), 2)}` },
          { label: 'المعادل بالليرة', value: `${signPrefix}${fmtSyp(totSyp, 0)}`, isFinal: true }
        ],
        headers: ['#', 'المادة', 'الصنف', 'الحركة', 'الكمية', 'تكلفة الوحدة', 'الإجمالي'],
        descColIdx: 1,
        rowsHtml: rows.join('')
      });
    }

;
// --- Extracted Script Block #2 ---
    // ---------------- v36: 4-TIER PRICING WORKBENCH + UNIFIED SNAPSHOTS ----------------

    function getItemSafetyCost(it) {
      const rate = getPricingRate();
      const avgUsd = Math.max(0, Number(it?.avg_cost_usd || 0));
      const srvLast = Math.max(0, Number(it?.last_purchase_cost_usd || 0));
      const locLast = Math.max(0, Number(lastPurchaseCostMap?.[it?.id] || 0));
      const lastUsd = srvLast > 0 ? srvLast : locLast;
      const safeUsd = Math.max(avgUsd, lastUsd);
      return {
        avgUsd,
        avgSyp: avgUsd > 0 ? roundSypByTier(avgUsd * rate, 'retail') : 0,
        lastUsd,
        lastSyp: lastUsd > 0 ? roundSypByTier(lastUsd * rate, 'retail') : 0,
        lastDate: it?.last_purchase_date || '',
        safeUsd,
        safeSyp: safeUsd > 0 ? roundSypByTier(safeUsd * rate, 'retail') : 0,
        refSource: (lastUsd > avgUsd + 0.0001) ? 'last' : 'avg'
      };
    }

    function evaluatePricingMargin(retSyp, whSyp, safeSyp, tgtRetPct = null, tgtWhPct = null) {
      if (safeSyp <= 0) return { state: 'ok', tier: 'ok', marginPct: null, whMarginPct: null, label: 'بلا كلفة مسجّلة' };
      if (retSyp <= 0) return { state: 'loss', tier: 'risk', marginPct: -100, whMarginPct: null, label: '🔴 غير مسعّر' };

      const retMargin = ((retSyp - safeSyp) / safeSyp) * 100;
      const whMargin = whSyp > 0 ? ((whSyp - safeSyp) / safeSyp) * 100 : null;
      const minMargin = (whMargin !== null) ? Math.min(retMargin, whMargin) : retMargin;

      const hasTgtRet = (tgtRetPct !== null && tgtRetPct !== '' && Number(tgtRetPct) > 0);
      const hasTgtWh = (tgtWhPct !== null && tgtWhPct !== '' && Number(tgtWhPct) > 0);
      const tRet = hasTgtRet ? Number(tgtRetPct) : null;
      const tWh = hasTgtWh ? Number(tgtWhPct) : null;

      if (minMargin < 0) {
        return { state: 'loss', tier: 'risk', marginPct: retMargin, whMarginPct: whMargin, label: `🔴 أقل من التكلفة (${fmt(minMargin, 1)}%)` };
      }
      if ((hasTgtRet && retMargin < Math.max(2, tRet * 0.5)) || (hasTgtWh && whMargin !== null && whMargin < Math.max(1, tWh * 0.5))) {
        return { state: 'loss', tier: 'risk', marginPct: retMargin, whMarginPct: whMargin, label: `🔴 خطر — انخفاض حاد (${fmt(minMargin, 1)}%)` };
      }
      if (minMargin < 5 || (hasTgtRet && retMargin < tRet - 0.5) || (hasTgtWh && whMargin !== null && whMargin < tWh - 0.5)) {
        return { state: 'thin', tier: 'thin', marginPct: retMargin, whMarginPct: whMargin, label: `🟠 هامش ضيق (${fmt(minMargin, 1)}%)` };
      }
      if ((hasTgtRet && retMargin > tRet + 10) || (!hasTgtRet && retMargin > 35)) {
        return { state: 'high', tier: 'high', marginPct: retMargin, whMarginPct: whMargin, label: `🔵 فوق الحد (${fmt(retMargin, 1)}%)` };
      }
      return { state: 'ok', tier: 'ok', marginPct: retMargin, whMarginPct: whMargin, label: `🟢 هامش ${fmt(retMargin, 1)}%` };
    }

    async function refreshPricingCostsAndItems() {
      const btn = document.getElementById('btn-prb-refresh-costs');
      if (btn) { btn.disabled = true; btn.textContent = '⏳ جاري التحديث...'; }
      try {
        await refreshStoreData();
        markStalePricingDrafts();
        renderCategoriesUI();
        renderPricingWorkbench();
        const dCnt = Object.keys(pricingDraftEdits || {}).length;
        toast(dCnt > 0 ? `تم تحديث الأسعار والكلف مع الإبقاء على ${fmt(dCnt, 0)} تعديل غير محفوظ ✓` : 'تم تحديث الأسعار والكلف بنجاح ✓', 'success');
      } catch (err) {
        toast(err?.message || 'تعذّر تحديث الأسعار والكلف', 'error');
      } finally {
        if (btn) { btn.disabled = false; btn.textContent = '🔄 تحديث الأسعار والكلف'; }
      }
    }

    function upsertPricingDraft(itemId, it, fields) {
      const rate = getPricingRate();
      const ep = getItemEffectivePrices(it, rate);
      const origWhMode = ep.isWholesaleUsd ? 'USD' : 'SYP';
      const origWhVal = origWhMode === 'USD' ? ep.wholesaleUsd : Math.round(ep.wholesaleSyp);
      const prev = pricingDraftEdits[itemId];
      pricingDraftEdits[itemId] = {
        ...fields,
        origRetSyp: (prev && prev.origRetSyp !== undefined) ? prev.origRetSyp : Math.round(ep.retailSyp),
        origWhMode: (prev && prev.origWhMode !== undefined) ? prev.origWhMode : origWhMode,
        origWhVal: (prev && prev.origWhVal !== undefined) ? prev.origWhVal : origWhVal,
        _stale: false
      };
      const cur = getPricingWorkbenchCurrentValues(it);
      if (!cur.dirty) delete pricingDraftEdits[itemId];
      savePricingSessionToStorage();
      return cur;
    }

    function buildPrbStatusRightHtml(itemId, cur, isSessEdited) {
      if (cur.dirty) {
        const isStale = Boolean(pricingDraftEdits[itemId]?._stale);
        const staleHtml = isStale ? '<span class="prb-stale-pill" title="تغيّر سعر الصرف أو السعر الأصلي للمادة منذ آخر تعديل">⚠️ راجع الأصل</span>' : '';
        return `${staleHtml}<span class="prb-pending-pill"><span>✏️ معدّل</span><button type="button" class="prb-undo-btn" onclick="undoSinglePrbItem(${itemId})">↺ تراجع</button></span>`;
      }
      if (isSessEdited) {
        return `<span class="badge badge-info">✅ بالجلسة</span><button type="button" class="prb-undo-btn is-muted" onclick="removeItemFromPricingSession(${itemId})" title="إزالة من نشرة الجلسة فقط دون تغيير السعر المحفوظ">✕ من النشرة</button>`;
      }
      return '';
    }

    function syncPrbRestoredBannerUI(dirtyCount) {
      const bar = document.getElementById('prb-restored-banner');
      const txt = document.getElementById('prb-restored-txt');
      if (!bar) return;
      const upd = Number(pricingSessionMeta?.updatedAt || 0);
      const ageHrs = upd > 0 ? ((Date.now() - upd) / 3600000) : 0;
      const show = !pricingRestoredBannerDismissed && dirtyCount > 0 && ageHrs >= 48;
      bar.classList.toggle('hidden', !show);
      if (show && txt) {
        const days = Math.max(2, Math.floor(ageHrs / 24));
        txt.textContent = `⏳ لديك مسودة تسعير محفوظة تلقائياً (${fmt(dirtyCount, 0)} مادة) منذ ${fmt(days, 0)} أيام.`;
      }
    }

    function dismissPricingRestoredBanner() {
      pricingRestoredBannerDismissed = true;
      document.getElementById('prb-restored-banner')?.classList.add('hidden');
    }

    function setPricingQuickFilter(flt) {
      const valid = ['all', 'risk', 'thin', 'ok', 'high', 'edited'];
      pricingQuickFilter = valid.includes(flt) ? flt : 'all';
      valid.forEach(k => {
        document.getElementById('prb-flt-' + k)?.classList.toggle('active', k === pricingQuickFilter);
      });
      const sel = document.getElementById('prb-view-filter');
      if (sel && sel.value !== pricingQuickFilter) sel.value = pricingQuickFilter;
      document.getElementById('prb-box-shown')?.classList.toggle('active-flt', pricingQuickFilter === 'all');
      document.getElementById('prb-box-edited')?.classList.toggle('active-flt', pricingQuickFilter === 'edited');
      document.getElementById('prb-box-risk')?.classList.toggle('active-flt', pricingQuickFilter === 'risk' || pricingQuickFilter === 'thin');
      renderPricingWorkbench();
    }

    function clearPricingInvoiceFilter() {
      pricingInvFilter = null;
      renderPricingWorkbench();
    }

    function formatPriceDeltaHint(newVal, oldVal, isUsd = false) {
      const n = Number(newVal || 0);
      const o = Number(oldVal || 0);
      if (o <= 0 || Math.abs(n - o) < (isUsd ? 0.001 : 0.5)) return '';
      const pct = ((n - o) / o) * 100;
      const sign = pct > 0 ? '+' : '';
      const arrow = pct < 0 ? '↓' : '↑';
      const oldTxt = isUsd ? `$${fmt(o, 3)}` : fmt(Math.round(o), 0);
      return `${arrow} كان ${oldTxt} (${sign}${fmt(pct, 1)}%)`;
    }

    function getPricingWorkbenchCurrentValues(it) {
      const rate = Math.max(1, Number(storeCfg.exchange_rate || 15000));
      const ep = getItemEffectivePrices(it, rate);
      const draft = pricingDraftEdits[it.id];
      const whMode = (draft && draft.whMode) ? draft.whMode : (ep.isWholesaleUsd ? 'USD' : 'SYP');
      const retSyp = (draft && draft.retSyp !== undefined) ? draft.retSyp : Math.round(ep.retailSyp);
      let whUsd = 0;
      let whSyp = 0;
      if (whMode === 'USD') {
        whUsd = (draft && draft.whVal !== undefined) ? draft.whVal : ep.wholesaleUsd;
        whSyp = whUsd > 0 ? roundSypByTier(whUsd * rate, 'wholesale') : 0;
      } else {
        whSyp = (draft && draft.whVal !== undefined) ? Math.round(draft.whVal) : Math.round(ep.wholesaleSyp);
        whUsd = whSyp > 0 ? roundClean(whSyp / rate, 3) : 0;
      }
      const tgtRet = (draft && draft.tgtRet !== undefined)
        ? draft.tgtRet
        : (it.target_retail_margin_pct != null ? Number(it.target_retail_margin_pct) : null);
      const tgtWh = (draft && draft.tgtWh !== undefined)
        ? draft.tgtWh
        : (it.target_wholesale_margin_pct != null ? Number(it.target_wholesale_margin_pct) : null);

      const origWhMode = ep.isWholesaleUsd ? 'USD' : 'SYP';
      const origWhVal = origWhMode === 'USD' ? ep.wholesaleUsd : Math.round(ep.wholesaleSyp);
      const curWhVal = whMode === 'USD' ? whUsd : whSyp;
      const origTgtRet = it.target_retail_margin_pct != null ? Number(it.target_retail_margin_pct) : null;
      const origTgtWh = it.target_wholesale_margin_pct != null ? Number(it.target_wholesale_margin_pct) : null;

      const dirty = Boolean(
        draft && (
          whMode !== origWhMode ||
          Math.abs(retSyp - Math.round(ep.retailSyp)) > 0.5 ||
          Math.abs(curWhVal - origWhVal) > (whMode === 'USD' ? 0.0009 : 0.5) ||
          tgtRet !== origTgtRet ||
          tgtWh !== origTgtWh
        )
      );
      return { ep, whMode, retSyp, whSyp, whUsd, curWhVal, tgtRet, tgtWh, dirty };
    }

    function renderPricingWorkbench() {
      const listWrap = document.getElementById('prb-list');
      if (!listWrap) return;
      const rate = getPricingRate();

      const invBar = document.getElementById('prb-inv-filter-bar');
      const invTxt = document.getElementById('prb-inv-filter-txt');
      if (invBar && invTxt) {
        if (pricingInvFilter && pricingInvFilter.itemIds?.size) {
          invTxt.textContent = `🧾 عرض مواد فاتورة الشراء (${pricingInvFilter.docNo || 'الأخيرة'}) — ${fmt(pricingInvFilter.itemIds.size, 0)} مادة`;
          invBar.classList.remove('hidden');
        } else {
          invBar.classList.add('hidden');
        }
      }

      const sypWhItems = itemsList.filter(it => it.pricing_currency !== 'USD' && Number(it.wholesale_price_syp || 0) > 0);
      const usdWhItems = itemsList.filter(it => it.pricing_currency === 'USD');
      const usdBar = document.getElementById('prb-usd-lock-bar');
      const usdTxt = document.getElementById('prb-usd-lock-txt');
      const linkAllBtn = document.getElementById('btn-link-all-wh-usd');
      const lockAllBtn = document.getElementById('btn-lock-all-syp');
      if (usdBar && usdTxt) {
        if (sypWhItems.length > 0 || usdWhItems.length > 0) {
          usdTxt.textContent = `جملة $: ${fmt(usdWhItems.length, 0)} • جملة ل.س: ${fmt(sypWhItems.length, 0)}`;
          usdBar.classList.remove('hidden');
          linkAllBtn?.classList.toggle('hidden', sypWhItems.length === 0);
          lockAllBtn?.classList.toggle('hidden', usdWhItems.length === 0);
        } else {
          usdBar.classList.add('hidden');
        }
      }

      const q = normalizeSearchArabic(document.getElementById('prb-search')?.value || '');
      const tokens = q ? q.split(' ').filter(Boolean) : [];
      const catFlt = document.getElementById('prb-cat-filter')?.value || '';

      const basePool = itemsList.filter(it => {
        if (pricingInvFilter && pricingInvFilter.itemIds?.size && !pricingInvFilter.itemIds.has(Number(it.id))) return false;
        if (catFlt && String(it.category_id || '') !== catFlt) return false;
        if (tokens.length) {
          const hay = normalizeSearchArabic([
            it.name, it.barcode, it.specs, getCategoryNameById(it.category_id), getUnitNameById(it.unit_id)
          ].join(' '));
          if (!tokens.every(tk => hay.includes(tk))) return false;
        }
        return true;
      });

      const counts = { all: 0, risk: 0, thin: 0, ok: 0, high: 0, edited: 0 };
      const enriched = basePool.map(it => {
        const cur = getPricingWorkbenchCurrentValues(it);
        const cost = getItemSafetyCost(it);
        const evalM = evaluatePricingMargin(cur.retSyp, cur.whSyp, cost.safeSyp, cur.tgtRet, cur.tgtWh);
        const isSessEdited = Boolean(pricingSessionEdits[it.id]);
        counts.all++;
        if (evalM.tier === 'risk') counts.risk++;
        else if (evalM.tier === 'thin') counts.thin++;
        else if (evalM.tier === 'high') counts.high++;
        else counts.ok++;
        if (isSessEdited || cur.dirty) counts.edited++;
        return { it, cur, cost, evalM, isSessEdited };
      });

      const shown = enriched.filter(row => {
        if (pricingQuickFilter === 'risk') return row.evalM.tier === 'risk';
        if (pricingQuickFilter === 'thin') return row.evalM.tier === 'thin';
        if (pricingQuickFilter === 'ok') return row.evalM.tier === 'ok';
        if (pricingQuickFilter === 'high') return row.evalM.tier === 'high';
        if (pricingQuickFilter === 'edited') return row.isSessEdited || row.cur.dirty;
        return true;
      });

      shown.sort((a, b) => {
        const cA = (a.it.category_id && getCategoryNameById(a.it.category_id) !== '—') ? getCategoryNameById(a.it.category_id) : 'بدون صنف';
        const cB = (b.it.category_id && getCategoryNameById(b.it.category_id) !== '—') ? getCategoryNameById(b.it.category_id) : 'بدون صنف';
        if (cA !== cB) {
          if (cA === 'بدون صنف') return 1;
          if (cB === 'بدون صنف') return -1;
          return compareArabicNames(cA, cB);
        }
        return compareArabicNames(a.it.name, b.it.name);
      });

      const sessCount = Object.keys(pricingSessionEdits).length;
      const dirtyCount = Object.keys(pricingDraftEdits).filter(id => {
        const itObj = itemsList.find(x => String(x.id) === String(id));
        return itObj ? getPricingWorkbenchCurrentValues(itObj).dirty : false;
      }).length;

      document.getElementById('prb-stat-shown').textContent = fmt(shown.length, 0);
      document.getElementById('prb-stat-edited').textContent = fmt(sessCount, 0);
      document.getElementById('prb-stat-risk').textContent = fmt(counts.risk + counts.thin, 0);
      document.getElementById('prb-stat-rate').textContent = fmtSyp(rate, 0);
      ['all', 'risk', 'thin', 'ok', 'high', 'edited'].forEach(k => {
        const el = document.getElementById('prb-cnt-' + k);
        if (el) el.textContent = fmt(counts[k], 0);
      });

      syncPrbRestoredBannerUI(dirtyCount);
      const stickyBar = document.getElementById('prb-sticky-bar');
      const saveAllBtn = document.getElementById('btn-prb-save-all');
      const discardAllBtn = document.getElementById('btn-prb-discard-all');
      if (stickyBar && saveAllBtn) {
        if (dirtyCount > 0 || sessCount > 0) {
          stickyBar.classList.remove('hidden');
          saveAllBtn.textContent = dirtyCount > 0 ? `💾 حفظ التعديلات (${fmt(dirtyCount, 0)})` : `✓ تم الحفظ (${fmt(sessCount, 0)} بالجلسة)`;
          saveAllBtn.disabled = (dirtyCount === 0);
          discardAllBtn?.classList.toggle('hidden', dirtyCount === 0);
        } else {
          stickyBar.classList.add('hidden');
          discardAllBtn?.classList.add('hidden');
        }
      }

      if (!shown.length) {
        listWrap.innerHTML = '<div class="card text-muted text-sm" style="text-align:center;padding:22px;">لا توجد مواد مطابقة للتصفية الحالية</div>';
        return;
      }

      const catCounts = {};
      shown.forEach(r => {
        const cKey = (r.it.category_id && getCategoryNameById(r.it.category_id) !== '—') ? getCategoryNameById(r.it.category_id) : 'بدون صنف';
        catCounts[cKey] = (catCounts[cKey] || 0) + 1;
      });

      let lastCat = null;
      const htmlParts = [];
      shown.forEach(({ it, cur, cost, evalM, isSessEdited }) => {
        const cKey = (it.category_id && getCategoryNameById(it.category_id) !== '—') ? getCategoryNameById(it.category_id) : 'بدون صنف';
        if (cKey !== lastCat) {
          lastCat = cKey;
          htmlParts.push(`<div class="prb-cat-hdr"><span>🏷️ ${escapeHtml(cKey)}</span><span class="badge badge-info num">${fmt(catCounts[cKey], 0)} مادة</span></div>`);
        }

        const uName = getUnitNameById(it.unit_id);
        const cardCls = ['prb-card'];
        if (evalM.tier === 'risk') cardCls.push('prb-loss');
        else if (evalM.tier === 'thin') cardCls.push('prb-thin');
        else if (evalM.tier === 'high') cardCls.push('prb-high');
        if (isSessEdited || cur.dirty) cardCls.push('prb-edited');

        const marginBadgeCls = evalM.tier === 'risk' ? 'badge-danger'
          : (evalM.tier === 'thin' ? 'badge-warning'
          : (evalM.tier === 'high' ? 'badge-info' : 'badge-success'));

        const isWhUsd = (cur.whMode === 'USD');
        const retValStr = cur.retSyp > 0 ? formatNumInputStr(String(Math.round(cur.retSyp)), false) : '';
        const whValStr = cur.curWhVal > 0 ? formatNumInputStr(String(isWhUsd ? roundClean(cur.curWhVal, 3) : Math.round(cur.curWhVal)), isWhUsd) : '';
        const smCard = getItemSubUnitMeta(it);
        const effPieceSyp = smCard.enabled ? (smCard.customRetailSyp > 0 ? Math.round(smCard.customRetailSyp) : (cur.retSyp > 0 ? roundSypByTier(cur.retSyp / smCard.factor, 'retail') : 0)) : 0;
        const retEqHtml = smCard.enabled
          ? (effPieceSyp > 0 ? `للـ ${escapeHtml(smCard.name)}: ${fmtSypHtml(effPieceSyp, 0)}` : 'للقطعة: —')
          : (cur.retSyp > 0 ? `معادل: ${fmtUsdHtml(cur.retSyp / rate, 3)}` : 'معادل: —');
        const whEqHtml = isWhUsd
          ? (cur.whSyp > 0 ? `بالليرة: ${fmtSypHtml(cur.whSyp, 0)}` : 'بالليرة: —')
          : (cur.whSyp > 0 ? `معادل: ${fmtUsdHtml(cur.whSyp / rate, 3)}` : 'معادل: —');
        const lastDateBadge = (cost.lastUsd > 0 && cost.lastDate) ? `<span class="prb-cost-date num">${escapeHtml(formatShortDateDMY(cost.lastDate))}</span>` : '';

        const sessObj = pricingSessionEdits[it.id];
        const baseRet = cur.dirty ? Math.round(cur.ep.retailSyp) : (sessObj ? sessObj.old_ret : Math.round(cur.ep.retailSyp));
        const baseWh = cur.dirty
          ? (isWhUsd ? cur.ep.wholesaleUsd : Math.round(cur.ep.wholesaleSyp))
          : (sessObj ? (isWhUsd ? roundClean(sessObj.old_wh / rate, 3) : sessObj.old_wh) : (isWhUsd ? cur.ep.wholesaleUsd : Math.round(cur.ep.wholesaleSyp)));
        const retDeltaTxt = formatPriceDeltaHint(cur.retSyp, baseRet, false);
        const whDeltaTxt = formatPriceDeltaHint(cur.curWhVal, baseWh, isWhUsd);

        const sugRetSyp = (cost.safeUsd > 0 && cur.tgtRet != null) ? roundSypByTier(cost.safeUsd * (1 + cur.tgtRet / 100) * rate, 'retail') : 0;
        const sugWhUsd = (cost.safeUsd > 0 && cur.tgtWh != null) ? roundClean(cost.safeUsd * (1 + cur.tgtWh / 100), 3) : 0;
        const sugWhSyp = sugWhUsd > 0 ? roundSypByTier(sugWhUsd * rate, 'wholesale') : 0;
        const canUndo = cur.dirty || isSessEdited;

        htmlParts.push(`
          <div class="${cardCls.join(' ')}" id="prb-card-${it.id}">
            <div class="prb-card-top">
              <div class="prb-card-name">${escapeHtml(it.name)}${uName ? ` <span class="text-xs text-muted">(${escapeHtml(uName)})</span>` : ''}${(() => { const sm = getItemSubUnitMeta(it); return sm.enabled ? ` <span class="sub-unit-pill">🧩 ${fmt(sm.factor, 0)} ${escapeHtml(sm.name)}/${escapeHtml(uName || 'وحدة')}</span>` : ''; })()}</div>
              <div class="flex items-center gap-1" style="flex-shrink:0;" id="prb-act-${it.id}">
                <span class="badge ${marginBadgeCls}" id="prb-mgn-${it.id}">${escapeHtml(evalM.label)}</span>
                ${cur.dirty ? `<button type="button" class="btn-primary btn-sm" style="min-height:30px;padding:3px 9px;" onclick="saveSinglePrbItem(${it.id})">💾 حفظ</button>` : ''}
              </div>
            </div>

            <div class="prb-status-row" id="prb-strow-${it.id}">
              <button type="button" class="prb-mode-pill ${isWhUsd ? 'is-usd' : ''}" onclick="togglePrbItemWholesaleMode(${it.id})" title="تبديل نمط تسعير الجملة بين الدولار والليرة">
                ${isWhUsd ? '💲 جملة $ متغيّر ⇄' : '💵 جملة ل.س ثابتة ⇄'}
              </button>
              <div class="flex items-center gap-1 flex-wrap">
                ${buildPrbStatusRightHtml(it.id, cur, isSessEdited)}
              </div>
            </div>

            <div class="prb-cost-grid">
              <div class="prb-cost-box ${cost.refSource === 'avg' && cost.safeUsd > 0 ? 'active-ref' : ''}">
                <div class="prb-cost-lbl"><span>📊 المتوسط المرجّح</span></div>
                <div class="prb-cost-main">${cost.avgUsd > 0 ? fmtUsdHtml(cost.avgUsd, 3) : '—'}</div>
                <div class="prb-cost-sub">${cost.avgSyp > 0 ? fmtSypHtml(cost.avgSyp, 0) : 'لا توجد كلفة'}</div>
              </div>
              <div class="prb-cost-box ${cost.refSource === 'last' && cost.safeUsd > 0 ? 'active-ref' : ''}">
                <div class="prb-cost-lbl"><span>🧾 آخر شراء</span>${lastDateBadge}</div>
                <div class="prb-cost-main">${cost.lastUsd > 0 ? fmtUsdHtml(cost.lastUsd, 3) : 'لا توجد فاتورة شراء'}</div>
                <div class="prb-cost-sub">${cost.lastSyp > 0 ? fmtSypHtml(cost.lastSyp, 0) : '&nbsp;'}</div>
              </div>
            </div>

            <div class="prb-inputs-grid">
              <div class="prb-inp-box">
                <label>سعر المفرق (ل.س ثابت)</label>
                <input type="text" id="prb-ret-${it.id}" inputmode="numeric" dir="ltr" class="num-fmt" autocomplete="off" value="${escapeHtml(retValStr)}" placeholder="0" oninput="onPrbInput(${it.id})" />
                <div class="prb-inp-hints">
                  <div class="prb-field-eq" id="prb-req-${it.id}">${retEqHtml}</div>
                  <div class="prb-field-prev num" id="prb-rdlt-${it.id}">${escapeHtml(retDeltaTxt)}</div>
                </div>
              </div>
              <div class="prb-inp-box">
                <label id="prb-wh-lbl-${it.id}">${isWhUsd ? 'سعر الجملة ($ متغيّر)' : 'سعر الجملة (ل.س ثابت)'}</label>
                <input type="text" id="prb-wh-${it.id}" inputmode="${isWhUsd ? 'decimal' : 'numeric'}" dir="ltr" class="num-fmt" autocomplete="off" value="${escapeHtml(whValStr)}" placeholder="0" oninput="onPrbInput(${it.id})" />
                <div class="prb-inp-hints">
                  <div class="prb-field-eq" id="prb-weq-${it.id}">${whEqHtml}</div>
                  <div class="prb-field-prev num" id="prb-wdlt-${it.id}">${escapeHtml(whDeltaTxt)}</div>
                </div>
              </div>
            </div>

            <div class="prb-target-row">
              <div class="prb-tgt-box">
                <label style="font-size:11px;margin-bottom:0;">هدف المفرق %</label>
                <div class="prb-tgt-inline">
                  <input type="text" id="prb-tret-${it.id}" inputmode="decimal" dir="ltr" class="num-fmt" autocomplete="off" value="${cur.tgtRet != null ? escapeHtml(String(cur.tgtRet)) : ''}" placeholder="%" oninput="onPrbInput(${it.id})" />
                  <button type="button" id="prb-snap-ret-${it.id}" class="prb-snap-btn" ${sugRetSyp > 0 ? '' : 'disabled'} onclick="snapPrbItemToTarget(${it.id}, 'retail')" title="ضبط سعر المفرق على المقترح">${sugRetSyp > 0 ? `⚡ ${fmt(sugRetSyp, 0)}` : '⚡ مقترح'}</button>
                </div>
              </div>
              <div class="prb-tgt-box">
                <label style="font-size:11px;margin-bottom:0;">هدف الجملة %</label>
                <div class="prb-tgt-inline">
                  <input type="text" id="prb-twh-${it.id}" inputmode="decimal" dir="ltr" class="num-fmt" autocomplete="off" value="${cur.tgtWh != null ? escapeHtml(String(cur.tgtWh)) : ''}" placeholder="%" oninput="onPrbInput(${it.id})" />
                  <button type="button" id="prb-snap-wh-${it.id}" class="prb-snap-btn" ${sugWhUsd > 0 ? '' : 'disabled'} onclick="snapPrbItemToTarget(${it.id}, 'wholesale')" title="ضبط سعر الجملة على المقترح">${sugWhUsd > 0 ? (isWhUsd ? `⚡ $${fmt(sugWhUsd, 3)}` : `⚡ ${fmt(sugWhSyp, 0)}`) : '⚡ مقترح'}</button>
                </div>
              </div>
            </div>
          </div>
        `);
      });

      listWrap.innerHTML = htmlParts.join('');
    }

    function togglePrbItemWholesaleMode(itemId) {
      const it = itemsList.find(x => Number(x.id) === Number(itemId));
      if (!it) return;
      const rate = getPricingRate();
      const cur = getPricingWorkbenchCurrentValues(it);
      const nextMode = (cur.whMode === 'USD') ? 'SYP' : 'USD';
      const nextWhVal = nextMode === 'USD'
        ? (cur.whSyp > 0 ? roundClean(cur.whSyp / rate, 3) : 0)
        : (cur.whUsd > 0 ? roundSypByTier(cur.whUsd * rate, 'wholesale') : 0);
      upsertPricingDraft(itemId, it, {
        whMode: nextMode,
        retSyp: cur.retSyp,
        whVal: nextWhVal,
        tgtRet: cur.tgtRet,
        tgtWh: cur.tgtWh
      });
      renderPricingWorkbench();
    }

    function snapPrbItemToTarget(itemId, tier) {
      const it = itemsList.find(x => Number(x.id) === Number(itemId));
      if (!it) return;
      const rate = getPricingRate();
      const cost = getItemSafetyCost(it);
      if (cost.safeUsd <= 0) { toast('لا توجد كلفة مسجّلة لهذه المادة لحساب السعر المقترح', 'warning'); return; }
      const cur = getPricingWorkbenchCurrentValues(it);
      if (tier === 'retail') {
        if (cur.tgtRet == null || cur.tgtRet < 0) { toast('أدخل نسبة ربح المفرق المستهدفة % أولاً', 'info'); return; }
        const targetSyp = roundSypByTier(cost.safeUsd * (1 + cur.tgtRet / 100) * rate, 'retail');
        upsertPricingDraft(itemId, it, { whMode: cur.whMode, retSyp: targetSyp, whVal: cur.curWhVal, tgtRet: cur.tgtRet, tgtWh: cur.tgtWh });
      } else {
        if (cur.tgtWh == null || cur.tgtWh < 0) { toast('أدخل نسبة ربح الجملة المستهدفة % أولاً', 'info'); return; }
        const targetUsd = roundClean(cost.safeUsd * (1 + cur.tgtWh / 100), 3);
        const nextWhVal = (cur.whMode === 'USD') ? targetUsd : roundSypByTier(targetUsd * rate, 'wholesale');
        upsertPricingDraft(itemId, it, { whMode: cur.whMode, retSyp: cur.retSyp, whVal: nextWhVal, tgtRet: cur.tgtRet, tgtWh: cur.tgtWh });
      }
      renderPricingWorkbench();
    }

    function onPrbInput(itemId) {
      const it = itemsList.find(x => Number(x.id) === Number(itemId));
      if (!it) return;
      const rate = getPricingRate();
      const prevCur = getPricingWorkbenchCurrentValues(it);
      const whMode = prevCur.whMode;
      const isWhUsd = (whMode === 'USD');

      const retSyp = Math.max(0, Math.round(parseNum(document.getElementById(`prb-ret-${itemId}`)?.value)));
      const whRaw = Math.max(0, parseNum(document.getElementById(`prb-wh-${itemId}`)?.value));
      const whVal = isWhUsd ? roundClean(whRaw, 3) : Math.round(whRaw);
      const rawTR = (document.getElementById(`prb-tret-${itemId}`)?.value || '').trim();
      const rawTW = (document.getElementById(`prb-twh-${itemId}`)?.value || '').trim();
      const tgtRet = rawTR !== '' ? Math.max(0, Math.min(1000, parseNum(rawTR))) : null;
      const tgtWh = rawTW !== '' ? Math.max(0, Math.min(1000, parseNum(rawTW))) : null;

      const cur = upsertPricingDraft(itemId, it, { whMode, retSyp, whVal, tgtRet, tgtWh });

      const reqEl = document.getElementById(`prb-req-${itemId}`);
      const weqEl = document.getElementById(`prb-weq-${itemId}`);
      const smInp = getItemSubUnitMeta(it);
      const effPieceInp = smInp.enabled ? (smInp.customRetailSyp > 0 ? Math.round(smInp.customRetailSyp) : (cur.retSyp > 0 ? roundSypByTier(cur.retSyp / smInp.factor, 'retail') : 0)) : 0;
      if (reqEl) reqEl.innerHTML = smInp.enabled
        ? (effPieceInp > 0 ? `للـ ${escapeHtml(smInp.name)}: ${fmtSypHtml(effPieceInp, 0)}` : 'للقطعة: —')
        : (cur.retSyp > 0 ? `معادل: ${fmtUsdHtml(cur.retSyp / rate, 3)}` : 'معادل: —');
      if (weqEl) weqEl.innerHTML = isWhUsd
        ? (cur.whSyp > 0 ? `بالليرة: ${fmtSypHtml(cur.whSyp, 0)}` : 'بالليرة: —')
        : (cur.whSyp > 0 ? `معادل: ${fmtUsdHtml(cur.whSyp / rate, 3)}` : 'معادل: —');

      const sessObj = pricingSessionEdits[itemId];
      const baseRet = cur.dirty ? Math.round(cur.ep.retailSyp) : (sessObj ? sessObj.old_ret : Math.round(cur.ep.retailSyp));
      const baseWh = cur.dirty
        ? (isWhUsd ? cur.ep.wholesaleUsd : Math.round(cur.ep.wholesaleSyp))
        : (sessObj ? (isWhUsd ? roundClean(sessObj.old_wh / rate, 3) : sessObj.old_wh) : (isWhUsd ? cur.ep.wholesaleUsd : Math.round(cur.ep.wholesaleSyp)));
      const rdltEl = document.getElementById(`prb-rdlt-${itemId}`);
      const wdltEl = document.getElementById(`prb-wdlt-${itemId}`);
      if (rdltEl) rdltEl.textContent = formatPriceDeltaHint(cur.retSyp, baseRet, false);
      if (wdltEl) wdltEl.textContent = formatPriceDeltaHint(cur.curWhVal, baseWh, isWhUsd);

      const cost = getItemSafetyCost(it);
      const evalM = evaluatePricingMargin(cur.retSyp, cur.whSyp, cost.safeSyp, cur.tgtRet, cur.tgtWh);
      const marginBadgeCls = evalM.tier === 'risk' ? 'badge-danger'
        : (evalM.tier === 'thin' ? 'badge-warning'
        : (evalM.tier === 'high' ? 'badge-info' : 'badge-success'));

      const cardEl = document.getElementById(`prb-card-${itemId}`);
      const actEl = document.getElementById(`prb-act-${itemId}`);
      const stRowEl = document.getElementById(`prb-strow-${itemId}`);
      const isSessEdited = Boolean(sessObj);
      if (cardEl) {
        cardEl.classList.remove('prb-loss', 'prb-thin', 'prb-high', 'prb-edited');
        if (evalM.tier === 'risk') cardEl.classList.add('prb-loss');
        else if (evalM.tier === 'thin') cardEl.classList.add('prb-thin');
        else if (evalM.tier === 'high') cardEl.classList.add('prb-high');
        if (cur.dirty || isSessEdited) cardEl.classList.add('prb-edited');
      }
      if (actEl) {
        actEl.innerHTML = `<span class="badge ${marginBadgeCls}" id="prb-mgn-${itemId}">${escapeHtml(evalM.label)}</span>${cur.dirty ? `<button type="button" class="btn-primary btn-sm" style="min-height:30px;padding:3px 9px;" onclick="saveSinglePrbItem(${itemId})">💾 حفظ</button>` : ''}`;
      }
      if (stRowEl) {
        const rightHtml = buildPrbStatusRightHtml(itemId, cur, isSessEdited);
        stRowEl.innerHTML = `<button type="button" class="prb-mode-pill ${isWhUsd ? 'is-usd' : ''}" onclick="togglePrbItemWholesaleMode(${itemId})">${isWhUsd ? '💲 جملة $ متغيّر ⇄' : '💵 جملة ل.س ثابتة ⇄'}</button><div class="flex items-center gap-1 flex-wrap">${rightHtml}</div>`;
      }

      const snapRetBtn = document.getElementById(`prb-snap-ret-${itemId}`);
      const snapWhBtn = document.getElementById(`prb-snap-wh-${itemId}`);
      const sugRetSyp = (cost.safeUsd > 0 && cur.tgtRet != null) ? roundSypByTier(cost.safeUsd * (1 + cur.tgtRet / 100) * rate, 'retail') : 0;
      const sugWhUsd = (cost.safeUsd > 0 && cur.tgtWh != null) ? roundClean(cost.safeUsd * (1 + cur.tgtWh / 100), 3) : 0;
      const sugWhSyp = sugWhUsd > 0 ? roundSypByTier(sugWhUsd * rate, 'wholesale') : 0;
      if (snapRetBtn) {
        snapRetBtn.disabled = !(sugRetSyp > 0);
        snapRetBtn.textContent = sugRetSyp > 0 ? `⚡ ${fmt(sugRetSyp, 0)}` : '⚡ مقترح';
      }
      if (snapWhBtn) {
        snapWhBtn.disabled = !(sugWhUsd > 0);
        snapWhBtn.textContent = sugWhUsd > 0 ? (isWhUsd ? `⚡ $${fmt(sugWhUsd, 3)}` : `⚡ ${fmt(sugWhSyp, 0)}`) : '⚡ مقترح';
      }

      const dirtyCount = Object.keys(pricingDraftEdits).length;
      const sessCount = Object.keys(pricingSessionEdits).length;
      const stickyBar = document.getElementById('prb-sticky-bar');
      const saveAllBtn = document.getElementById('btn-prb-save-all');
      const discardAllBtn = document.getElementById('btn-prb-discard-all');
      if (stickyBar && saveAllBtn) {
        stickyBar.classList.toggle('hidden', dirtyCount === 0 && sessCount === 0);
        saveAllBtn.textContent = dirtyCount > 0 ? `💾 حفظ التعديلات (${fmt(dirtyCount, 0)})` : `✓ تم الحفظ (${fmt(sessCount, 0)} بالجلسة)`;
        saveAllBtn.disabled = (dirtyCount === 0);
        discardAllBtn?.classList.toggle('hidden', dirtyCount === 0);
      }
    }

    async function persistItemSplitPrices(it, draft) {
      const rate = getPricingRate();
      const oldEp = getItemEffectivePrices(it, rate);
      const whMode = (draft.whMode === 'USD') ? 'USD' : 'SYP';
      const newRetSyp = Math.max(0, Math.round(Number(draft.retSyp || 0)));
      const newWhUsd = whMode === 'USD' ? Math.max(0, roundClean(Number(draft.whVal || 0), 3)) : 0;
      const newWhSyp = whMode === 'SYP' ? Math.max(0, Math.round(Number(draft.whVal || 0))) : 0;
      const effWhSyp = whMode === 'USD' ? (newWhUsd > 0 ? roundSypByTier(newWhUsd * rate, 'wholesale') : 0) : newWhSyp;

      const payload = {
        pricing_currency: whMode,
        sale_price_syp: newRetSyp,
        sale_price_usd: 0,
        wholesale_price_usd: newWhUsd,
        wholesale_price_syp: newWhSyp,
        target_retail_margin_pct: draft.tgtRet != null ? draft.tgtRet : null,
        target_wholesale_margin_pct: draft.tgtWh != null ? draft.tgtWh : null
      };
      const { error } = await sb.from('items').update(payload).eq('id', it.id).eq('store_id', me.store_id);
      if (error) throw error;

      Object.assign(it, payload);

      const prevSess = pricingSessionEdits[it.id];
      pricingSessionEdits[it.id] = {
        item_id: it.id,
        name: it.name,
        category_id: it.category_id || null,
        cat_name: (it.category_id && getCategoryNameById(it.category_id) !== '—') ? getCategoryNameById(it.category_id) : 'بدون صنف',
        unit_name: getUnitNameById(it.unit_id),
        old_ret: prevSess ? prevSess.old_ret : Math.round(oldEp.retailSyp),
        new_ret: newRetSyp,
        old_wh: prevSess ? prevSess.old_wh : Math.round(oldEp.wholesaleSyp),
        new_wh: effWhSyp,
        old_wh_mode: prevSess ? (prevSess.old_wh_mode || (oldEp.isWholesaleUsd ? 'USD' : 'SYP')) : (oldEp.isWholesaleUsd ? 'USD' : 'SYP'),
        old_wh_usd: prevSess ? (prevSess.old_wh_usd ?? oldEp.wholesaleUsd) : oldEp.wholesaleUsd,
        new_wh_mode: whMode,
        new_wh_usd: newWhUsd
      };
      delete pricingDraftEdits[it.id];
      savePricingSessionEdits();
    }

    async function saveSinglePrbItem(itemId) {
      const it = itemsList.find(x => Number(x.id) === Number(itemId));
      const draft = pricingDraftEdits[itemId];
      if (!it || !draft) return;
      try {
        await persistItemSplitPrices(it, draft);
        toast(`تم تحديث سعر "${it.name}" ✓`, 'success');
        renderPricingWorkbench();
        renderItemCardsTable();
        renderStoreItemsStock();
        refreshAllItemPickers();
      } catch (err) {
        toast(err?.message || 'تعذّر حفظ السعر', 'error');
      }
    }

    function undoSinglePrbItem(itemId) {
      const it = itemsList.find(x => Number(x.id) === Number(itemId));
      if (!pricingDraftEdits[itemId]) return;
      delete pricingDraftEdits[itemId];
      savePricingSessionToStorage();
      toast(`تم التراجع عن التعديل غير المحفوظ لـ "${it?.name || 'المادة'}" ✓`, 'info');
      renderPricingWorkbench();
    }

    function removeItemFromPricingSession(itemId) {
      const sess = pricingSessionEdits[itemId];
      if (!sess) return;
      delete pricingSessionEdits[itemId];
      savePricingSessionToStorage();
      toast(`تمت إزالة "${sess.name || 'المادة'}" من قائمة النشرة فقط ✓`, 'info');
      renderPricingWorkbench();
    }

    async function discardAllPricingDrafts() {
      const cnt = Object.keys(pricingDraftEdits || {}).length;
      if (!cnt) { toast('لا توجد تعديلات غير محفوظة للتراجع عنها', 'info'); return; }
      const ok = await skyConfirm(
        `هل تريد التراجع عن جميع التعديلات غير المحفوظة (${fmt(cnt, 0)} مادة)؟
(لن تتأثر قائمة المواد المحفوظة مسبقاً في نشرة الجلسة)`,
        { title: 'تراجع عن المسودة', okText: 'نعم، تراجع عن الكل', cancelText: 'إبقاء', tone: 'warn' }
      );
      if (!ok) return;
      pricingDraftEdits = {};
      pricingRestoredBannerDismissed = false;
      savePricingSessionToStorage();
      toast('تم التراجع عن جميع التعديلات غير المحفوظة ✓', 'info');
      renderPricingWorkbench();
    }

    async function saveAllPricingWorkbenchChanges() {
      const ids = Object.keys(pricingDraftEdits);
      if (!ids.length) { toast('لا توجد تعديلات غير محفوظة', 'info'); return; }
      const btn = document.getElementById('btn-prb-save-all');
      if (btn) { btn.disabled = true; btn.textContent = 'جاري الحفظ...'; }
      let okCnt = 0;
      let errMsg = '';
      try {
        for (const idStr of ids) {
          const it = itemsList.find(x => String(x.id) === String(idStr));
          const draft = pricingDraftEdits[idStr];
          if (!it || !draft) continue;
          try {
            await persistItemSplitPrices(it, draft);
            okCnt++;
          } catch (err) {
            errMsg = err?.message || 'خطأ أثناء الحفظ';
          }
        }
      } finally {
        if (btn) btn.disabled = false;
      }
      if (errMsg) toast(`تم حفظ ${fmt(okCnt, 0)} مادة، وتعذّر بعضها: ${errMsg}`, 'error');
      else toast(`تم حفظ أسعار ${fmt(okCnt, 0)} مادة بنجاح ✓`, 'success');
      renderPricingWorkbench();
      renderItemCardsTable();
      renderStoreItemsStock();
      refreshAllItemPickers();
    }

    async function linkAllWholesaleToUsd() {
      const targets = itemsList.filter(it => it.pricing_currency !== 'USD' && Number(it.wholesale_price_syp || 0) > 0);
      if (!targets.length) { toast('لا توجد بطاقات جملة ثابتة بالليرة للربط بالدولار', 'info'); return; }
      const rate = getPricingRate();
      const ok = await skyConfirm(
        `سيتم ربط «سعر الجملة» لـ ${fmt(targets.length, 0)} مادة بالدولار (وفق صرف ${fmtSyp(rate, 0)}) بحيث يتحدّث تلقائياً مع الصرف، بينما يبقى «سعر المفرق» ثابتاً بالليرة السورية.
هل تريد المتابعة؟`,
        { title: '🔗 ربط جملة الكل بالدولار', okText: 'ربط الجملة بالدولار' }
      );
      if (!ok) return;
      const btn = document.getElementById('btn-link-all-wh-usd');
      if (btn) { btn.disabled = true; btn.textContent = 'جاري الربط...'; }
      let okCnt = 0;
      try {
        for (const it of targets) {
          const ep = getItemEffectivePrices(it, rate);
          const whUsd = roundClean(ep.wholesaleSyp / rate, 3);
          const payload = {
            pricing_currency: 'USD',
            sale_price_syp: Math.round(ep.retailSyp),
            sale_price_usd: 0,
            wholesale_price_usd: whUsd,
            wholesale_price_syp: 0
          };
          const { error } = await sb.from('items').update(payload).eq('id', it.id).eq('store_id', me.store_id);
          if (!error) { Object.assign(it, payload); okCnt++; }
        }
        toast(`تم ربط جملة ${fmt(okCnt, 0)} مادة بالدولار بنجاح ✓`, 'success');
      } finally {
        if (btn) { btn.disabled = false; btn.textContent = '🔗 ربط جملة الكل بالدولار ($)'; }
      }
      renderPricingWorkbench();
      renderItemCardsTable();
      renderStoreItemsStock();
      refreshAllItemPickers();
    }

    async function lockAllUsdItemsToSyp() {
      const usdItems = itemsList.filter(it => it.pricing_currency === 'USD');
      if (!usdItems.length) { toast('جميع المواد مثبّتة بالليرة مسبقاً', 'info'); return; }
      const rate = getPricingRate();
      const ok = await skyConfirm(
        `سيتم تحويل «سعر الجملة» لـ ${fmt(usdItems.length, 0)} مادة إلى ليرة سورية ثابتة (وفق صرف ${fmtSyp(rate, 0)}) بحيث لا يتغير تلقائياً مستقبلاً.
هل تريد المتابعة؟`,
        { title: '🔒 تثبيت الجملة بالليرة', okText: 'تثبيت الكل بالليرة' }
      );
      if (!ok) return;
      const btn = document.getElementById('btn-lock-all-syp');
      if (btn) { btn.disabled = true; btn.textContent = 'جاري التثبيت...'; }
      let okCnt = 0;
      try {
        for (const it of usdItems) {
          const ep = getItemEffectivePrices(it, rate);
          const payload = {
            pricing_currency: 'SYP',
            sale_price_syp: Math.round(ep.retailSyp),
            sale_price_usd: 0,
            wholesale_price_syp: Math.round(ep.wholesaleSyp),
            wholesale_price_usd: 0
          };
          const { error } = await sb.from('items').update(payload).eq('id', it.id).eq('store_id', me.store_id);
          if (!error) { Object.assign(it, payload); okCnt++; }
        }
        toast(`تم تثبيت ${fmt(okCnt, 0)} مادة على الليرة السورية بنجاح ✓`, 'success');
      } finally {
        if (btn) { btn.disabled = false; btn.textContent = '🔒 تثبيت جملة الكل بالليرة'; }
      }
      renderPricingWorkbench();
      renderItemCardsTable();
      renderStoreItemsStock();
      refreshAllItemPickers();
    }

    async function resetPricingSession() {
      const cnt = Object.keys(pricingSessionEdits).length + Object.keys(pricingDraftEdits).length;
      if (!cnt) { toast('قائمة الجلسة فارغة مسبقاً', 'info'); return; }
      const ok = await skyConfirm('هل تريد بدء جلسة تسعير جديدة وتصفير قائمة المواد المعدّلة للنشرات؟\n(لن تُلغى الأسعار المحفوظة في قاعدة البيانات)');
      if (!ok) return;
      pricingSessionEdits = {};
      pricingDraftEdits = {};
      pricingSessionMeta = { savedRate: 0, updatedAt: 0 };
      pricingRestoredBannerDismissed = false;
      savePricingSessionToStorage();
      toast('تم بدء جلسة تسعير جديدة وتصفير المسودة والنشرة ✓', 'info');
      renderPricingWorkbench();
    }

    function exportPricingSessionPdf(mode = 'internal') {
      const list = Object.values(pricingSessionEdits || {});
      if (!list.length) {
        toast('لا توجد تعديلات محفوظة في الجلسة الحالية لتصديرها — احفظ التعديلات أولاً', 'error');
        return;
      }
      list.sort((a, b) => {
        if (a.cat_name !== b.cat_name) {
          if (a.cat_name === 'بدون صنف') return 1;
          if (b.cat_name === 'بدون صنف') return -1;
          return compareArabicNames(a.cat_name, b.cat_name);
        }
        return compareArabicNames(a.name, b.name);
      });

      const isWholesaleOnly = (mode === 'wholesale');
      const filteredList = isWholesaleOnly ? list.filter(x => Number(x.new_wh || 0) > 0) : list;
      if (!filteredList.length) {
        toast('لا توجد أسعار جملة معدّلة (> 0) في هذه الجلسة', 'error');
        return;
      }

      const rate = getPricingRate();
      const rows = filteredList.map((r, idx) => {
        const catTxt = (r.cat_name && r.cat_name !== 'بدون صنف') ? r.cat_name : '—';
        const whUsdEq = r.new_wh > 0 ? `<div style="font-size:10.5px;color:#64748b;">≈ $${fmt(r.new_wh / rate, 2)}</div>` : '';
        if (isWholesaleOnly) {
          return `
            <tr>
              <td class="num" style="width:32px;">${idx + 1}</td>
              <td class="col-desc"><strong>${escapeHtml(r.name)}</strong></td>
              <td>${escapeHtml(catTxt)}</td>
              <td>${escapeHtml(r.unit_name || '—')}</td>
              <td class="num"><strong>${fmtSyp(r.new_wh, 0)}</strong>${whUsdEq}</td>
            </tr>
          `;
        }
        return `
          <tr>
            <td class="num" style="width:32px;">${idx + 1}</td>
            <td class="col-desc"><strong>${escapeHtml(r.name)}</strong></td>
            <td>${escapeHtml(catTxt)}</td>
            <td>${escapeHtml(r.unit_name || '—')}</td>
            <td class="num">${fmtSyp(r.old_ret, 0)} ← <strong>${fmtSyp(r.new_ret, 0)}</strong></td>
            <td class="num">${r.new_wh > 0 || r.old_wh > 0 ? `${fmtSyp(r.old_wh, 0)} ← <strong>${fmtSyp(r.new_wh, 0)}</strong>${whUsdEq}` : '—'}</td>
          </tr>
        `;
      });

      renderEditorialStatementPdf({
        title: isWholesaleOnly ? 'نشرة تعديلات أسعار الجملة (ل.س)' : 'نشرة تعديلات الأسعار الداخلية (للكاشير)',
        metaLines: [`التاريخ: ${serverTodayStr || todayIso()}`, `سعر الصرف: ${fmtSyp(rate, 0)}`],
        subjectLabel: 'النشرة',
        subjectValue: isWholesaleOnly ? 'الأسعار الجديدة المعتمدة بالليرة السورية' : 'مقارنة السعر القديم ← السعر الجديد (ل.س)',
        stripRight: `المواد المعدّلة: ${fmt(filteredList.length, 0)}`,
        kpis: [
          { label: 'عدد المواد المعدّلة', value: `${fmt(filteredList.length, 0)} مادة`, isFinal: true },
          { label: 'عملة النشرة', value: 'ليرة سورية (ل.س)' }
        ],
        headers: isWholesaleOnly
          ? ['#', 'المادة', 'الصنف', 'الوحدة', 'سعر الجملة الجديد']
          : ['#', 'المادة', 'الصنف', 'الوحدة', 'المفرق (قديم ← جديد)', 'الجملة (قديم ← جديد)'],
        descColIdx: 1,
        rowsHtml: rows.join('')
      });
    }

    // ---------------- UNIFIED PRICE LIST SNAPSHOTS (price_list_snapshots + localStorage) ----------------
    function getLocalPriceSnapKey() {
      return `sky_pos_price_snaps_${me?.store_id || '0'}`;
    }

    function persistLocalPriceSnapCache() {
      try {
        localStorage.setItem(getLocalPriceSnapKey(), JSON.stringify({
          retail_all: priceListSnapshotsCache.retail_all,
          wholesale: priceListSnapshotsCache.wholesale,
          pinned_order: priceListSnapshotsCache.pinned_order || [],
          custom_templates: priceListSnapshotsCache.custom_templates || []
        }));
      } catch {}
    }

    async function loadPriceListSnapshots(force = false) {
      if (!me?.store_id) return;
      if (!force && priceListSnapshotsCache.loadedStoreId === me.store_id) return;
      try {
        const raw = localStorage.getItem(getLocalPriceSnapKey());
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && typeof parsed === 'object') {
            priceListSnapshotsCache.retail_all = parsed.retail_all || null;
            priceListSnapshotsCache.wholesale = parsed.wholesale || null;
            priceListSnapshotsCache.pinned_order = Array.isArray(parsed.pinned_order) ? parsed.pinned_order.map(Number).filter(n => n > 0) : [];
            priceListSnapshotsCache.custom_templates = Array.isArray(parsed.custom_templates) ? parsed.custom_templates : [];
          }
        }
      } catch {}

      try {
        let res = await sb
          .from('price_list_snapshots')
          .select('list_type, snapshot, pinned_order, custom_templates, exchange_rate, updated_at')
          .eq('store_id', me.store_id);
        if (res.error && /custom_templates/i.test(String(res.error.message || ''))) {
          res = await sb
            .from('price_list_snapshots')
            .select('list_type, snapshot, pinned_order, exchange_rate, updated_at')
            .eq('store_id', me.store_id);
        }
        if (res.error && /pinned_order/i.test(String(res.error.message || ''))) {
          res = await sb
            .from('price_list_snapshots')
            .select('list_type, snapshot, exchange_rate, updated_at')
            .eq('store_id', me.store_id);
        }
        const { data, error } = res;
        if (!error && Array.isArray(data)) {
          let cloudPinned = null;
          let cloudTpls = null;
          data.forEach(row => {
            if (row.list_type === 'retail_all' || row.list_type === 'wholesale') {
              priceListSnapshotsCache[row.list_type] = {
                snapshot: row.snapshot || {},
                exchange_rate: Number(row.exchange_rate || 0),
                updated_at: row.updated_at || ''
              };
              if (Array.isArray(row.pinned_order) && (cloudPinned === null || row.pinned_order.length > cloudPinned.length)) {
                cloudPinned = row.pinned_order.map(Number).filter(n => Number.isFinite(n) && n > 0);
              }
              if (Array.isArray(row.custom_templates) && (cloudTpls === null || row.custom_templates.length > cloudTpls.length)) {
                cloudTpls = row.custom_templates;
              }
            }
          });
          if (cloudPinned !== null) priceListSnapshotsCache.pinned_order = cloudPinned;
          if (cloudTpls !== null) priceListSnapshotsCache.custom_templates = cloudTpls;
          priceListSnapshotsCache.loadedStoreId = me.store_id;
          persistLocalPriceSnapCache();
        }
      } catch {}
    }

    function getUnifiedRefPricesForItem(itemId) {
      const k = String(itemId);
      const retSnap = priceListSnapshotsCache.retail_all?.snapshot || {};
      const whSnap = priceListSnapshotsCache.wholesale?.snapshot || {};
      const rEntry = retSnap[k];
      const wEntry = whSnap[k];
      const refRet = (rEntry && typeof rEntry === 'object') ? Number(rEntry.ret || 0) : (typeof rEntry === 'number' ? rEntry : 0);
      // توحيد مرجع الجملة 100% بين النشرتين: نعتمد snapshot.wholesale كأولوية ثم retail_all.wh
      let refWh = 0;
      if (wEntry !== undefined && wEntry !== null) {
        refWh = (typeof wEntry === 'object') ? Number(wEntry.wh ?? wEntry.price ?? 0) : Number(wEntry || 0);
      } else if (rEntry && typeof rEntry === 'object' && rEntry.wh != null) {
        refWh = Number(rEntry.wh || 0);
      }
      return { refRet, refWh };
    }

    function formatPriceChangeArrow(curVal, refVal, forPdf = false) {
      const c = Math.round(Number(curVal || 0));
      const r = Math.round(Number(refVal || 0));
      if (r <= 0 || c <= 0 || Math.abs(c - r) < 1) return { dir: 'same', html: '' };
      if (c > r) {
        return {
          dir: 'up',
          html: forPdf
            ? `<span style="color:#15803d;font-weight:800;font-size:11px;margin-right:4px;">▲</span>`
            : `<span class="pl-arrow-up" title="ارتفع من ${fmt(r, 0)}">▲</span>`
        };
      }
      return {
        dir: 'down',
        html: forPdf
          ? `<span style="color:#dc2626;font-weight:800;font-size:11px;margin-right:4px;">▼</span>`
          : `<span class="pl-arrow-down" title="انخفض من ${fmt(r, 0)}">▼</span>`
      };
    }

    async function saveUnifiedPriceListSnapshot() {
      if (!itemsList.length) { toast('لا توجد مواد لاعتماد مرجعها', 'error'); return; }
      const rate = getPricingRate();
      const retSnap = {};
      const whSnap = {};
      itemsList.forEach(it => {
        const ep = getItemEffectivePrices(it, rate);
        const rSyp = Math.round(ep.retailSyp);
        const wSyp = Math.round(ep.wholesaleSyp);
        retSnap[String(it.id)] = { ret: rSyp, wh: wSyp };
        whSnap[String(it.id)] = { wh: wSyp, usd: ep.isWholesaleUsd ? ep.wholesaleUsd : 0 };
      });

      const btn = document.getElementById('btn-prb-save-ref');
      if (btn) { btn.disabled = true; btn.textContent = '⏳ جاري الاعتماد...'; }
      try {
        const [r1, r2] = await Promise.all([
          sb.rpc('rpc_save_price_list_snapshot', { p_list_type: 'retail_all', p_snapshot: retSnap, p_exchange_rate: rate }),
          sb.rpc('rpc_save_price_list_snapshot', { p_list_type: 'wholesale', p_snapshot: whSnap, p_exchange_rate: rate })
        ]);
        if (r1.error) throw r1.error;
        if (r2.error) throw r2.error;
        const nowIso = new Date().toISOString();
        const keepPinned = Array.isArray(priceListSnapshotsCache.pinned_order) ? priceListSnapshotsCache.pinned_order.slice() : [];
        const keepTpls = Array.isArray(priceListSnapshotsCache.custom_templates) ? priceListSnapshotsCache.custom_templates.slice() : [];
        priceListSnapshotsCache = {
          retail_all: { snapshot: retSnap, exchange_rate: rate, updated_at: nowIso },
          wholesale: { snapshot: whSnap, exchange_rate: rate, updated_at: nowIso },
          pinned_order: keepPinned,
          custom_templates: keepTpls,
          loadedStoreId: me.store_id
        };
        persistLocalPriceSnapCache();
        if (typeof broadcastStoreSync === 'function') broadcastStoreSync(['priceLists']);
        toast('تم اعتماد الأسعار الحالية كمرجع لحساب أسهم التغيّر (▲/▼) ✓', 'success');
        if (activeStoreSec === 'items' && activeItemsSub === 'pricing_custom_list') renderCustomPriceListScreen();
      } catch (err) {
        toast(err?.message || 'تعذّر حفظ المرجع الموحّد', 'error');
      } finally {
        if (btn) { btn.disabled = false; btn.textContent = '📌 اعتماد مرجع'; }
      }
    }

    function getPinnedOrderIds() {
      const raw = Array.isArray(priceListSnapshotsCache.pinned_order) ? priceListSnapshotsCache.pinned_order : [];
      const seen = new Set();
      const out = [];
      raw.forEach(x => {
        const id = Number(x);
        if (id > 0 && !seen.has(id) && itemsList.some(it => Number(it.id) === id)) {
          seen.add(id);
          out.push(id);
        }
      });
      return out;
    }

    // ---------------- NATIVE CUSTOM PRICE LIST & CLOUD TEMPLATES ENGINE (v61 — Clean Zero-Table UI) ----------------
    function getCustomPriceTemplates() {
      return Array.isArray(priceListSnapshotsCache.custom_templates) ? priceListSnapshotsCache.custom_templates : [];
    }

    function readCustomPriceListFilters() {
      return {
        currency: document.getElementById('cpl-curr')?.value || 'SYP',
        tier: document.getElementById('cpl-tier')?.value || 'wholesale',
        cat_id: cplSelectedCatId ? Number(cplSelectedCatId) : null,
        item_ids: cplSelectedItemIds.slice(),
        changed_only: Boolean(document.getElementById('cpl-changed-only')?.checked),
        show_arrows: document.getElementById('cpl-show-arrows') ? Boolean(document.getElementById('cpl-show-arrows').checked) : true,
        show_rate: Boolean(document.getElementById('cpl-show-rate')?.checked),
        use_pinned: true,
        custom_title: ''
      };
    }

    function renderCustomPriceTemplateSelect(selectedId = null) {
      const sel = document.getElementById('cpl-tpl-sel');
      if (!sel) return;
      const tpls = getCustomPriceTemplates();
      const keepVal = selectedId !== null ? String(selectedId) : sel.value;
      sel.innerHTML = '<option value="">📄 نشرة جديدة — اختر قالباً...</option>' + tpls.map(t => {
        const cntTxt = (Array.isArray(t.item_ids) && t.item_ids.length)
          ? ` (${fmt(t.item_ids.length, 0)})`
          : (t.cat_id ? ` (${getCategoryNameById(t.cat_id)})` : '');
        return `<option value="${escapeHtml(t.id)}">📋 ${escapeHtml(t.name)}${escapeHtml(cntTxt)}</option>`;
      }).join('');
      if (keepVal && tpls.some(t => String(t.id) === keepVal)) sel.value = keepVal;
      else sel.value = '';
      document.getElementById('btn-cpl-del-tpl')?.classList.toggle('hidden', !sel.value);
    }

    function onCustomPriceTemplateSelected() {
      const sel = document.getElementById('cpl-tpl-sel');
      const tplId = sel?.value || '';
      document.getElementById('btn-cpl-del-tpl')?.classList.toggle('hidden', !tplId);
      if (!tplId) {
        resetCustomPriceListFilters(false);
        return;
      }
      const tpl = getCustomPriceTemplates().find(t => String(t.id) === tplId);
      if (!tpl) return;
      const setVal = (id, v) => { const el = document.getElementById(id); if (el) el.value = v; };
      const setChk = (id, v) => { const el = document.getElementById(id); if (el) el.checked = Boolean(v); };
      setVal('cpl-curr', ['SYP', 'USD', 'BOTH'].includes(tpl.currency) ? tpl.currency : 'SYP');
      setVal('cpl-tier', ['retail', 'wholesale', 'both'].includes(tpl.tier) ? tpl.tier : 'wholesale');
      setChk('cpl-changed-only', tpl.changed_only);
      setChk('cpl-show-arrows', tpl.show_arrows !== false);
      setChk('cpl-show-rate', Boolean(tpl.show_rate));
      cplSelectedCatId = tpl.cat_id ? Number(tpl.cat_id) : null;
      const validSet = new Set(itemsList.map(it => Number(it.id)));
      cplSelectedItemIds = Array.isArray(tpl.item_ids)
        ? tpl.item_ids.map(Number).filter(id => validSet.has(id))
        : [];
      if (!cplSelectedItemIds.length && cplSelectedCatId) {
        cplSelectedItemIds = itemsList
          .filter(it => Number(it.category_id || 0) === cplSelectedCatId)
          .sort((a, b) => compareArabicNames(a.name, b.name))
          .map(it => Number(it.id));
        cplSelectedCatId = null;
      }
      renderCustomPriceListScreen();
    }

    function resetCustomPriceListFilters(clearSelect = true) {
      if (clearSelect) {
        const sel = document.getElementById('cpl-tpl-sel');
        if (sel) sel.value = '';
        document.getElementById('btn-cpl-del-tpl')?.classList.add('hidden');
      }
      const setVal = (id, v) => { const el = document.getElementById(id); if (el) el.value = v; };
      const setChk = (id, v) => { const el = document.getElementById(id); if (el) el.checked = Boolean(v); };
      setVal('cpl-curr', 'SYP');
      setVal('cpl-tier', 'wholesale');
      setChk('cpl-changed-only', false);
      setChk('cpl-show-arrows', true);
      setChk('cpl-show-rate', false);
      cplSelectedCatId = null;
      cplSelectedItemIds = [];
      renderCustomPriceListScreen();
    }

    // --- ورقة «تصفح» لانتقاء صنف أو مواد محدّدة وترتيبها ---
    function openCustomPriceBrowseModal() {
      cplBrowseCatFilter = cplSelectedCatId ? String(cplSelectedCatId) : '';
      const inp = document.getElementById('cpl-browse-search');
      if (inp) inp.value = '';
      renderCustomPriceBrowseModalBody();
      document.getElementById('cpl-browse-modal')?.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
    }

    function closeCustomPriceBrowseModal() {
      document.getElementById('cpl-browse-modal')?.classList.add('hidden');
      document.body.style.overflow = '';
      renderCustomPriceListScreen();
    }

    function setCustomPriceBrowseCat(catId) {
      cplBrowseCatFilter = catId ? String(catId) : '';
      renderCustomPriceBrowseModalBody();
    }

    function selectCurrentBrowseCategoryAsScope() {
      if (!cplBrowseCatFilter) return;
      const catIdNum = Number(cplBrowseCatFilter);
      const catItems = itemsList
        .filter(it => Number(it.category_id || 0) === catIdNum)
        .sort((a, b) => compareArabicNames(a.name, b.name))
        .map(it => Number(it.id));
      if (!catItems.length) {
        toast('لا توجد مواد في هذا الصنف حالياً', 'warning');
        return;
      }
      cplSelectedCatId = null;
      cplSelectedItemIds = catItems;
      closeCustomPriceBrowseModal();
      toast(`تمت إضافة ${fmt(catItems.length, 0)} مادة من صنف «${getCategoryNameById(catIdNum)}» — يمكنك ترتيبها أدناه ✓`, 'success');
    }

    function toggleCustomPriceBrowseItem(itemId) {
      const id = Number(itemId);
      if (!id) return;
      cplSelectedCatId = null;
      if (cplSelectedItemIds.includes(id)) {
        cplSelectedItemIds = cplSelectedItemIds.filter(x => x !== id);
      } else {
        cplSelectedItemIds.push(id);
      }
      renderCustomPriceBrowseModalBody();
    }

    function moveCustomPricePickedItem(idx, delta, inModal = true) {
      const target = idx + delta;
      if (idx < 0 || target < 0 || idx >= cplSelectedItemIds.length || target >= cplSelectedItemIds.length) return;
      const tmp = cplSelectedItemIds[idx];
      cplSelectedItemIds[idx] = cplSelectedItemIds[target];
      cplSelectedItemIds[target] = tmp;
      if (inModal) renderCustomPriceBrowseModalBody();
      else renderCustomPriceListScreen();
    }

    function removeCustomPricePickedItemInline(itemId) {
      cplSelectedItemIds = cplSelectedItemIds.filter(x => Number(x) !== Number(itemId));
      renderCustomPriceListScreen();
    }

    async function jumpCustomPricePickedItem(idx) {
      const total = cplSelectedItemIds.length;
      if (idx < 0 || idx >= total || total <= 1) return;
      const it = itemsList.find(x => Number(x.id) === Number(cplSelectedItemIds[idx]));
      const raw = await skyPrompt(
        `أدخل الترتيب الجديد للمادة «${it ? it.name : ''}» (من 1 إلى ${fmt(total, 0)}):`,
        String(idx + 1),
        { title: '🔢 قفز إلى ترتيب محدّد', placeholder: `1 - ${total}`, okText: 'نقل', tone: 'info' }
      );
      if (raw === null) return;
      const targetPos = Math.round(parseNum(raw));
      if (!Number.isFinite(targetPos) || targetPos < 1 || targetPos > total) {
        toast(`يرجى إدخال رقم صحيح بين 1 و ${fmt(total, 0)}`, 'error');
        return;
      }
      const targetIdx = targetPos - 1;
      if (targetIdx === idx) return;
      const [moved] = cplSelectedItemIds.splice(idx, 1);
      cplSelectedItemIds.splice(targetIdx, 0, moved);
      renderCustomPriceListScreen();
    }

    function clearCustomPriceSelectedItems(inModal = false) {
      cplSelectedItemIds = [];
      if (inModal) renderCustomPriceBrowseModalBody();
      else renderCustomPriceListScreen();
    }

    function resetCustomPriceScopeToAll() {
      cplSelectedItemIds = [];
      cplSelectedCatId = null;
      cplBrowseCatFilter = '';
      closeCustomPriceBrowseModal();
    }

    function renderCustomPriceBrowseModalBody() {
      const catsEl = document.getElementById('cpl-browse-cats');
      const catBar = document.getElementById('cpl-browse-cat-bar');
      const catLbl = document.getElementById('cpl-browse-cat-lbl');
      const pickedSec = document.getElementById('cpl-browse-picked-sec');
      const pickedCnt = document.getElementById('cpl-browse-picked-cnt');
      const pickedList = document.getElementById('cpl-browse-picked-list');
      const availCnt = document.getElementById('cpl-browse-avail-cnt');
      const availList = document.getElementById('cpl-browse-avail-list');
      const doneBtn = document.getElementById('btn-cpl-browse-done');
      if (!availList) return;

      if (catsEl) {
        if (categoriesList.length) {
          catsEl.classList.remove('hidden');
          catsEl.innerHTML = `<button type="button" class="ipk-cat-chip ${!cplBrowseCatFilter ? 'active' : ''}" onclick="setCustomPriceBrowseCat('')">الكل</button>` +
            categoriesList.map(c => `<button type="button" class="ipk-cat-chip ${String(cplBrowseCatFilter) === String(c.id) ? 'active' : ''}" onclick="setCustomPriceBrowseCat('${c.id}')">${escapeHtml(c.name)}</button>`).join('');
        } else {
          catsEl.classList.add('hidden');
          catsEl.innerHTML = '';
        }
      }

      if (catBar && catLbl) {
        if (cplBrowseCatFilter) {
          catLbl.textContent = `🏷️ الصنف: ${getCategoryNameById(cplBrowseCatFilter)}`;
          catBar.classList.remove('hidden');
        } else {
          catBar.classList.add('hidden');
        }
      }

      if (pickedSec && pickedList && pickedCnt) {
        pickedCnt.textContent = fmt(cplSelectedItemIds.length, 0);
        if (!cplSelectedItemIds.length) {
          pickedSec.classList.add('hidden');
          pickedList.innerHTML = '';
        } else {
          pickedSec.classList.remove('hidden');
          pickedList.innerHTML = cplSelectedItemIds.map((id, idx) => {
            const it = itemsList.find(x => Number(x.id) === Number(id));
            if (!it) return '';
            return `
              <div class="pl-pin-row">
                <span class="pl-pin-rank num">${idx + 1}</span>
                <span class="pl-pin-name">${escapeHtml(it.name)}</span>
                <div class="pl-pin-acts">
                  <button type="button" class="pl-pin-mini-btn" ${idx === 0 ? 'disabled' : ''} onclick="moveCustomPricePickedItem(${idx}, -1)" title="أعلى">▲</button>
                  <button type="button" class="pl-pin-mini-btn" ${idx === cplSelectedItemIds.length - 1 ? 'disabled' : ''} onclick="moveCustomPricePickedItem(${idx}, 1)" title="أسفل">▼</button>
                  <button type="button" class="pl-pin-mini-btn del" onclick="toggleCustomPriceBrowseItem(${id})" title="إزالة">✕</button>
                </div>
              </div>
            `;
          }).join('');
        }
      }

      const q = normalizeSearchArabic(document.getElementById('cpl-browse-search')?.value || '');
      const tokens = q ? q.split(' ').filter(Boolean) : [];
      const selSet = new Set(cplSelectedItemIds.map(Number));
      const rate = getPricingRate();
      const tier = document.getElementById('cpl-tier')?.value || 'wholesale';

      const filtered = itemsList.filter(it => {
        if (cplBrowseCatFilter && String(it.category_id || '') !== String(cplBrowseCatFilter)) return false;
        if (!tokens.length) return true;
        const hay = normalizeSearchArabic([it.name, it.barcode, it.specs, getCategoryNameById(it.category_id), getUnitNameById(it.unit_id)].join(' '));
        return tokens.every(tk => hay.includes(tk));
      }).sort((a, b) => compareArabicNames(a.name, b.name));

      if (availCnt) availCnt.textContent = `${fmt(filtered.length, 0)} مادة`;

      const cap = filtered.slice(0, 120);
      if (!cap.length) {
        availList.innerHTML = '<div class="ipk-empty" style="padding:12px;">لا توجد مواد مطابقة للبحث أو الصنف</div>';
      } else {
        availList.innerHTML = cap.map(it => {
          const picked = selSet.has(Number(it.id));
          const ep = getItemEffectivePrices(it, rate);
          const prVal = tier === 'retail' ? Math.round(ep.retailSyp) : (Math.round(ep.wholesaleSyp) || Math.round(ep.retailSyp));
          const cTxt = it.category_id ? getCategoryNameById(it.category_id) : '';
          return `
            <button type="button" class="cpl-pick-row ${picked ? 'is-picked' : ''}" onclick="toggleCustomPriceBrowseItem(${it.id})">
              <div class="ipk-row-main">
                <div class="ipk-row-name">${escapeHtml(it.name)}</div>
                ${cTxt && cTxt !== '—' ? `<div class="ipk-row-sub">${escapeHtml(cTxt)}${prVal > 0 ? ' • ' + escapeHtml(fmtSyp(prVal, 0)) : ''}</div>` : ''}
              </div>
              <span class="badge ${picked ? 'badge-success' : 'badge-gray'}">${picked ? '✓ مختارة' : '+ اختيار'}</span>
            </button>
          `;
        }).join('');
      }

      if (doneBtn) {
        doneBtn.textContent = cplSelectedItemIds.length
          ? `✓ اعتماد الاختيار (${fmt(cplSelectedItemIds.length, 0)} مادة)`
          : '✓ اعتماد الاختيار';
      }
    }

    async function persistCustomPriceTemplatesToCloud(nextList, selectIdAfter = '') {
      const btn = document.getElementById('btn-cpl-save-tpl');
      if (btn) btn.disabled = true;
      try {
        const { data, error } = await sb.rpc('rpc_save_price_list_custom_templates', { p_templates: nextList });
        if (error) throw error;
        const clean = Array.isArray(data?.custom_templates) ? data.custom_templates : nextList;
        priceListSnapshotsCache.custom_templates = clean;
        persistLocalPriceSnapCache();
        if (typeof broadcastStoreSync === 'function') broadcastStoreSync(['priceLists']);
        renderCustomPriceTemplateSelect(selectIdAfter);
        return true;
      } catch (err) {
        toast('تعذّر حفظ القالب السحابي: ' + (err?.message || err), 'error');
        return false;
      } finally {
        if (btn) btn.disabled = false;
      }
    }

    async function saveCustomPriceTemplate() {
      const tpls = getCustomPriceTemplates().slice();
      const curId = document.getElementById('cpl-tpl-sel')?.value || '';
      const existing = curId ? tpls.find(t => String(t.id) === curId) : null;
      const flt = readCustomPriceListFilters();

      let targetId = '';
      let targetName = '';
      if (existing) {
        const upd = await skyConfirm(
          `تحديث القالب المحفوظ «${existing.name}» بالإعدادات الحالية؟\n(اضغط «حفظ كقالب جديد» لإنشاء نسخة باسم جديد)`,
          { title: '💾 حفظ قالب النشرة', okText: 'تحديث الحالي', cancelText: 'حفظ كقالب جديد', tone: 'info' }
        );
        if (upd) {
          targetId = existing.id;
          targetName = existing.name;
        }
      }

      if (!targetId) {
        if (tpls.length >= 30) {
          toast('وصلت للحد الأقصى (30 قالباً محفوظاً لهذا المحل) — احذف قالباً قديماً أولاً.', 'warning');
          return;
        }
        const suggested = buildCustomPriceListTitle(flt).shortName;
        const raw = await skyPrompt('أدخل اسماً واضحاً للقالب السحابي:', suggested, {
          title: '💾 حفظ قالب نشرة جديد',
          placeholder: 'مثال: هيثم / أعلاف يومية / أسعار السكر والزيت',
          okText: 'حفظ سحابياً',
          tone: 'info'
        });
        if (raw === null) return;
        targetName = raw.trim().slice(0, 80);
        if (!targetName) { toast('يرجى إدخال اسم القالب', 'error'); return; }
        targetId = 'tpl_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 6);
      }

      const tplObj = {
        id: targetId,
        name: targetName,
        ...flt,
        updated_at: new Date().toISOString()
      };
      const idx = tpls.findIndex(t => String(t.id) === String(targetId));
      if (idx >= 0) tpls[idx] = tplObj;
      else tpls.unshift(tplObj);

      const ok = await persistCustomPriceTemplatesToCloud(tpls, targetId);
      if (ok) toast(`تم حفظ القالب «${targetName}» سحابياً ✓`, 'success');
    }

    async function deleteCustomPriceTemplate() {
      const curId = document.getElementById('cpl-tpl-sel')?.value || '';
      if (!curId) return;
      const tpls = getCustomPriceTemplates();
      const target = tpls.find(t => String(t.id) === curId);
      if (!target) return;
      const ok = await skyConfirm(`هل أنت متأكد من حذف القالب السحابي «${target.name}»؟`, {
        title: 'حذف قالب',
        okText: 'حذف',
        tone: 'danger'
      });
      if (!ok) return;
      const next = tpls.filter(t => String(t.id) !== curId);
      const saved = await persistCustomPriceTemplatesToCloud(next, '');
      if (saved) {
        toast(`تم حذف القالب «${target.name}» ✓`, 'success');
        resetCustomPriceListFilters(true);
      }
    }

    function buildCustomPriceListTitle(flt) {
      const tierTxt = flt.tier === 'wholesale'
        ? 'أسعار الجملة المعتمدة'
        : (flt.tier === 'retail' ? 'أسعار المفرق المعتمدة' : 'أسعار البيع المعتمدة (مفرق وجملة)');
      const currTxt = flt.currency === 'USD' ? '($)' : (flt.currency === 'BOTH' ? '(ل.س / $)' : '(ل.س)');
      const selTplId = document.getElementById('cpl-tpl-sel')?.value || '';
      const activeTpl = selTplId ? getCustomPriceTemplates().find(t => String(t.id) === selTplId) : null;
      const autoTitle = activeTpl ? `${activeTpl.name} — ${tierTxt} ${currTxt}` : `نشرة ${tierTxt} ${currTxt}`;
      const subParts = [];
      if (flt.item_ids.length) subParts.push(`مواد منتقاة (${fmt(flt.item_ids.length, 0)})`);
      else subParts.push('ترتيب أبجدي');
      if (flt.changed_only) subParts.push('المتغيّر سعرها فقط');
      return {
        title: autoTitle,
        shortName: `نشرة ${tierTxt}`,
        subtitle: subParts.join(' • ')
      };
    }

    function buildCustomPriceListData() {
      const flt = readCustomPriceListFilters();
      const rate = getPricingRate();
      const selSet = new Set(flt.item_ids.map(Number));
      const selRankMap = new Map(flt.item_ids.map((id, i) => [Number(id), i]));

      const rows = itemsList.map(it => {
        const ep = getItemEffectivePrices(it, rate);
        const { refRet, refWh } = getUnifiedRefPricesForItem(it.id);
        const retSyp = Math.round(ep.retailSyp);
        const whSyp = Math.round(ep.wholesaleSyp);
        const retUsd = ep.retailUsd;
        const whUsd = ep.wholesaleUsd;
        const retArr = formatPriceChangeArrow(retSyp, refRet, false);
        const whArr = formatPriceChangeArrow(whSyp, refWh, false);
        const retArrPdf = formatPriceChangeArrow(retSyp, refRet, true);
        const whArrPdf = formatPriceChangeArrow(whSyp, refWh, true);
        const hasChange = flt.tier === 'wholesale'
          ? (whArr.dir !== 'same')
          : (flt.tier === 'retail' ? (retArr.dir !== 'same') : (retArr.dir !== 'same' || whArr.dir !== 'same'));
        return {
          it,
          unitName: getUnitNameById(it.unit_id) || '—',
          retSyp, whSyp, retUsd, whUsd,
          retArr, whArr, retArrPdf, whArrPdf,
          hasChange,
          selRank: selRankMap.has(Number(it.id)) ? selRankMap.get(Number(it.id)) : 999999
        };
      }).filter(r => {
        const hasRelevantPrice = flt.tier === 'wholesale'
          ? (r.whSyp > 0 || r.whUsd > 0)
          : (flt.tier === 'retail' ? (r.retSyp > 0 || r.retUsd > 0) : (r.retSyp > 0 || r.whSyp > 0));
        if (!hasRelevantPrice) return false;
        if (selSet.size > 0) {
          if (!selSet.has(Number(r.it.id))) return false;
        } else if (flt.cat_id && String(r.it.category_id || '') !== String(flt.cat_id)) {
          return false;
        }
        if (flt.changed_only && !r.hasChange) return false;
        return true;
      });

      // الترتيب الافتراضي أبجدي مباشر (بدون تجميع بالتصنيفات)، وإذا انتقى المستخدم مواد فتُحفظ بترتيبه اليدوي الدقيق
      rows.sort((a, b) => {
        if (selSet.size > 0 && a.selRank !== b.selRank) return a.selRank - b.selRank;
        return compareArabicNames(a.it.name, b.it.name);
      });

      return { flt, rate, rows, meta: buildCustomPriceListTitle(flt) };
    }

    function formatCustomPriceCell(sypVal, usdVal, curr, arrowHtml, showArrows, forPdf = false) {
      const arr = showArrows ? (arrowHtml || '') : '';
      if (curr === 'USD') {
        return usdVal > 0 ? `$${fmt(usdVal, 2)}${arr}` : '—';
      }
      if (curr === 'BOTH') {
        if (sypVal <= 0 && usdVal <= 0) return '—';
        const subCls = forPdf ? 'style="font-size:10.5px;color:#475569;display:block;"' : 'class="pl-usd-sub"';
        return `${fmtSyp(sypVal, 0)}${arr}<span ${subCls}>≈ $${fmt(usdVal, 2)}</span>`;
      }
      return sypVal > 0 ? `${fmtSyp(sypVal, 0)}${arr}` : '—';
    }

    function formatCustomPriceInlineMeta(r, flt) {
      const parts = [];
      if (r.unitName && r.unitName !== '—') parts.push(escapeHtml(r.unitName));
      const fmtOne = (sypV, usdV, arrHtml) => {
        const arr = flt.show_arrows ? (arrHtml || '') : '';
        if (flt.currency === 'USD') return usdV > 0 ? `<span class="num">$${fmt(usdV, 2)}</span>${arr}` : '—';
        if (flt.currency === 'BOTH') {
          if (sypV <= 0 && usdV <= 0) return '—';
          return `<span class="num">${escapeHtml(fmtSyp(sypV, 0))}</span>${arr} <span class="num">($${fmt(usdV, 2)})</span>`;
        }
        return sypV > 0 ? `<span class="num">${escapeHtml(fmtSyp(sypV, 0))}</span>${arr}` : '—';
      };
      if (flt.tier === 'retail' || flt.tier === 'both') {
        parts.push(`مفرق: ${fmtOne(r.retSyp, r.retUsd, r.retArr.html)}`);
      }
      if (flt.tier === 'wholesale' || flt.tier === 'both') {
        parts.push(`جملة: ${fmtOne(r.whSyp, r.whUsd, r.whArr.html)}`);
      }
      return parts.join(' • ');
    }

    function renderCustomPricePickedCards(flt, rate) {
      const wrap = document.getElementById('cpl-picked-wrap');
      const listEl = document.getElementById('cpl-picked-list');
      const sumBox = document.getElementById('cpl-summary-box');
      if (!wrap || !listEl) return;

      if (!cplSelectedItemIds.length) {
        wrap.classList.add('hidden');
        listEl.innerHTML = '';
        sumBox?.classList.remove('hidden');
        return;
      }

      wrap.classList.remove('hidden');
      sumBox?.classList.add('hidden');

      const total = cplSelectedItemIds.length;
      listEl.innerHTML = cplSelectedItemIds.map((id, idx) => {
        const it = itemsList.find(x => Number(x.id) === Number(id));
        if (!it) return '';
        const ep = getItemEffectivePrices(it, rate);
        const { refRet, refWh } = getUnifiedRefPricesForItem(it.id);
        const rowObj = {
          unitName: getUnitNameById(it.unit_id) || '—',
          retSyp: Math.round(ep.retailSyp),
          whSyp: Math.round(ep.wholesaleSyp),
          retUsd: ep.retailUsd,
          whUsd: ep.wholesaleUsd,
          retArr: formatPriceChangeArrow(Math.round(ep.retailSyp), refRet, false),
          whArr: formatPriceChangeArrow(Math.round(ep.wholesaleSyp), refWh, false)
        };
        return `
          <div class="cpl-picked-card">
            <div class="cpl-picked-right">
              <button type="button" class="cpl-rank-btn num" onclick="jumpCustomPricePickedItem(${idx})" title="اضغط للقفز إلى ترتيب محدّد">${idx + 1}</button>
              <div class="cpl-picked-info">
                <div class="cpl-picked-name">${escapeHtml(it.name)}</div>
                <div class="cpl-picked-meta">${formatCustomPriceInlineMeta(rowObj, flt)}</div>
              </div>
            </div>
            <div class="cpl-picked-acts">
              <button type="button" class="cpl-act-btn" ${idx === 0 ? 'disabled' : ''} onclick="moveCustomPricePickedItem(${idx}, -1, false)" title="نقل للأعلى" aria-label="أعلى">▲</button>
              <button type="button" class="cpl-act-btn" ${idx === total - 1 ? 'disabled' : ''} onclick="moveCustomPricePickedItem(${idx}, 1, false)" title="نقل للأسفل" aria-label="أسفل">▼</button>
              <button type="button" class="cpl-act-btn del" onclick="removeCustomPricePickedItemInline(${it.id})" title="إزالة من النشرة" aria-label="إزالة">✕</button>
            </div>
          </div>
        `;
      }).join('');
    }

    function renderCustomPriceListScreen() {
      const cntBadge = document.getElementById('cpl-count-badge');
      const trigTxt = document.getElementById('cpl-browse-trigger-txt');
      const titlePrev = document.getElementById('cpl-auto-title-preview');
      const subPrev = document.getElementById('cpl-auto-sub-preview');
      const expBtn = document.getElementById('btn-cpl-export-pdf');
      if (!titlePrev) return;

      const { flt, rate, rows, meta } = buildCustomPriceListData();
      const cntStr = `${fmt(rows.length, 0)} مادة`;

      if (cntBadge) cntBadge.textContent = cntStr;
      if (titlePrev) titlePrev.textContent = `📄 ${meta.title} (${cntStr})`;

      if (trigTxt) {
        if (flt.item_ids.length) {
          trigTxt.textContent = `✅ تم انتقاء ${fmt(flt.item_ids.length, 0)} مادة — اضغط لإضافة أو تعديل...`;
          trigTxt.classList.add('has-sel');
        } else {
          trigTxt.textContent = '🔍 انتقاء مواد للنشرة أو البحث...';
          trigTxt.classList.remove('has-sel');
        }
      }

      if (subPrev) {
        subPrev.textContent = 'الترتيب الافتراضي أبجدي • اضغط «تصفح» أعلاه لانتقاء مواد محدّدة وترتيبها';
      }

      renderCustomPricePickedCards(flt, rate);

      if (expBtn) expBtn.disabled = rows.length === 0;
    }

    function exportCustomPriceListPdf() {
      const { flt, rate, rows, meta } = buildCustomPriceListData();
      if (!rows.length) {
        toast('لا توجد مواد في النشرة المخصّصة لتصديرها', 'error');
        return;
      }
      // الأعمدة النظيفة: الترقيم + اسم المادة + الوحدة + سعر المفرق + سعر الجملة (بدون صفوف تصنيفات)
      const headers = ['#', 'المادة', 'الوحدة'];
      if (flt.tier === 'retail' || flt.tier === 'both') headers.push('سعر المفرق');
      if (flt.tier === 'wholesale' || flt.tier === 'both') headers.push('سعر الجملة');

      const htmlRows = rows.map((r, idx) => {
        const tds = [
          `<td class="num" style="width:32px;">${idx + 1}</td>`,
          `<td class="col-desc"><strong>${escapeHtml(r.it.name)}</strong></td>`,
          `<td>${escapeHtml(r.unitName)}</td>`
        ];
        if (flt.tier === 'retail' || flt.tier === 'both') {
          tds.push(`<td class="num"><strong>${formatCustomPriceCell(r.retSyp, r.retUsd, flt.currency, r.retArrPdf.html, flt.show_arrows, true)}</strong></td>`);
        }
        if (flt.tier === 'wholesale' || flt.tier === 'both') {
          tds.push(`<td class="num"><strong>${formatCustomPriceCell(r.whSyp, r.whUsd, flt.currency, r.whArrPdf.html, flt.show_arrows, true)}</strong></td>`);
        }
        return `<tr>${tds.join('')}</tr>`;
      });

      const metaLines = [`التاريخ: ${serverTodayStr || todayIso()}`];
      if (flt.show_rate) metaLines.push(`سعر الصرف: ${fmtSyp(rate, 0)}`);

      renderEditorialStatementPdf({
        title: meta.title,
        metaLines,
        subjectLabel: 'النشرة',
        subjectValue: meta.subtitle,
        stripRight: `عدد المواد: ${fmt(rows.length, 0)}`,
        kpis: flt.show_rate ? [
          { label: 'عدد المواد', value: `${fmt(rows.length, 0)} مادة` },
          { label: 'سعر الصرف المعتمد', value: fmtSyp(rate, 0), isFinal: true }
        ] : [],
        headers,
        descColIdx: 1,
        rowsHtml: htmlRows.join('')
      });
    }

    // ---------------- v33: SMART POST-PURCHASE COST IMPACT CHECK ----------------
    async function handlePostPurchasePricingCheck(docNo, calc, linesToPost, prePurchAvgMap) {
      loadLastPurchaseCosts();
      const rate = Math.max(1, Number(storeCfg.exchange_rate || 15000));
      const discRatio = (calc.sub > 0 && calc.discount > 0) ? Math.min(1, calc.discount / calc.sub) : 0;
      const totalQty = linesToPost.reduce((acc, ln) => acc + Math.max(0, Number(ln.qty || 0)), 0);
      const totalNetUsd = calc.curr === 'USD' ? Math.max(0, calc.net) : Math.max(0, calc.net / rate);
      const pExpTotalUsd = Number(calc.pExpUsd || 0) + (Number(calc.pExpSyp || 0) / rate);
      const byQty = (calc.pExpMethod === 'qty');

      const purchasedIds = new Set();
      const affectedIds = new Set();

      linesToPost.forEach(ln => {
        const qty = Math.max(0, Number(ln.qty || 0));
        if (qty <= 0) return;
        const unitNetOrig = Number(ln.unit_price || 0) * (1 - discRatio);
        const unitNetUsd = calc.curr === 'USD' ? unitNetOrig : (unitNetOrig / rate);
        let expPerUnitUsd = 0;
        if (pExpTotalUsd > 0) {
          if (byQty && totalQty > 0) {
            expPerUnitUsd = pExpTotalUsd / totalQty;
          } else if (totalNetUsd > 0) {
            const lineShare = (unitNetUsd * qty) / totalNetUsd;
            expPerUnitUsd = (pExpTotalUsd * lineShare) / qty;
          }
        }
        const landedUnitUsd = roundClean(unitNetUsd + expPerUnitUsd, 4);
        if (landedUnitUsd > 0) {
          lastPurchaseCostMap[ln.item_id] = landedUnitUsd;
        }
        purchasedIds.add(Number(ln.item_id));

        const prevAvg = Number(prePurchAvgMap?.[ln.item_id] || 0);
        const costRose = (prevAvg > 0 && ((landedUnitUsd - prevAvg) / prevAvg) > 0.01);
        const itObj = itemsList.find(x => Number(x.id) === Number(ln.item_id));
        if (itObj) {
          const ep = getItemEffectivePrices(itObj);
          const safeUsd = Math.max(Number(itObj.avg_cost_usd || 0), landedUnitUsd);
          const safeSyp = safeUsd > 0 ? roundSypByStep(safeUsd * rate) : 0;
          const ev = evaluatePricingMargin(ep.retailSyp, ep.wholesaleSyp, safeSyp, itObj.target_retail_margin_pct, itObj.target_wholesale_margin_pct);
          if (costRose || ev.state === 'loss' || ev.state === 'thin') {
            affectedIds.add(Number(ln.item_id));
          }
        }
      });

      saveLastPurchaseCosts();

      if (affectedIds.size > 0) {
        const goReview = await skyConfirm(
          `تم ترحيل فاتورة الشراء (${docNo}) بنجاح.\nتأثرت كلفة أو هامش ربح (${fmt(affectedIds.size, 0)}) مادة في هذه الفاتورة (ارتفاع تكلفة > 1% أو هامش < 5%).\nهل تريد مراجعة وتحديث أسعارها الآن؟`,
          {
            title: '🏷️ تنبيه أثر التكلفة على الأسعار',
            okText: '🏷️ مراجعة الأسعار الآن',
            cancelText: 'لاحقاً',
            tone: 'warn'
          }
        );
        if (goReview) {
          pricingInvFilter = {
            docNo: docNo || 'فاتورة شراء',
            itemIds: purchasedIds,
            affectedIds
          };
          pricingQuickFilter = 'all';
          const st = { sec: 'items', sub: 'pricing_bench', title: 'تعديل الأسعار السريع' };
          applyStoreRoute(st);
          pushAppHistoryState(st, false);
        }
      }
    }

;
// --- Extracted Script Block #3 ---
    // ---------------- PART 1 (v34): WHATSAPP PDF/IMAGE SHARE + VOUCHER/PARTIES PDF + SELF PASSWORD + SESSION KEEP-ALIVE ----------------

    function loadSingleScriptWithTimeout(src, globalCheck, timeoutMs = 8000) {
      if (typeof globalCheck === 'function' && globalCheck()) return Promise.resolve();
      return new Promise((resolve, reject) => {
        let settled = false;
        const done = (ok, err) => {
          if (settled) return;
          settled = true;
          clearTimeout(timer);
          if (ok) resolve();
          else reject(err || new Error('تعذّر تحميل مكتبة التصدير'));
        };
        const sc = document.createElement('script');
        sc.src = src;
        sc.async = true;
        sc.crossOrigin = 'anonymous';
        sc.setAttribute('data-lazy-src', src);
        const timer = setTimeout(() => {
          try { sc.remove(); } catch {}
          done(false, new Error('انتهت مهلة تحميل مكتبة التصدير'));
        }, timeoutMs);
        sc.onload = () => {
          if (typeof globalCheck !== 'function' || globalCheck()) done(true);
          else { try { sc.remove(); } catch {} done(false, new Error('لم تُهيّأ مكتبة التصدير')); }
        };
        sc.onerror = () => {
          try { sc.remove(); } catch {}
          done(false, new Error('تعذّر تحميل مكتبة التصدير — تحقّق من الاتصال بالإنترنت'));
        };
        document.head.appendChild(sc);
      });
    }

    async function loadScriptWithFallback(urls, globalCheck, timeoutMs = 8000) {
      if (typeof globalCheck === 'function' && globalCheck()) return;
      const list = Array.isArray(urls) ? urls : [urls];
      let lastErr = null;
      for (const src of list) {
        try {
          await loadSingleScriptWithTimeout(src, globalCheck, timeoutMs);
          if (typeof globalCheck !== 'function' || globalCheck()) return;
        } catch (err) {
          lastErr = err;
        }
      }
      throw lastErr || new Error('تعذّر تحميل مكتبة التصدير — تحقّق من الاتصال بالإنترنت');
    }

    function loadExternalScriptOnce(src, globalCheck) {
      return loadScriptWithFallback([src], globalCheck, 8000);
    }

    async function ensurePdfShareLibs(needJsPdf = true) {
      await loadScriptWithFallback([
        'https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js',
        'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js',
        'https://unpkg.com/html2canvas@1.4.1/dist/html2canvas.min.js'
      ], () => typeof window.html2canvas === 'function', 8000);
      if (needJsPdf) {
        await loadScriptWithFallback([
          'https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js',
          'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js',
          'https://unpkg.com/jspdf@2.5.1/dist/jspdf.umd.min.js'
        ], () => Boolean(window.jspdf && window.jspdf.jsPDF), 8000);
      }
    }

    let pdfShareBusy = false;

    function setPdfPreviewActionLock(locked) {
      pdfShareBusy = Boolean(locked);
      const bar = document.getElementById('pdf-preview-bar');
      if (!bar) return;
      bar.querySelectorAll('button').forEach(b => {
        if (b.getAttribute('onclick') && b.getAttribute('onclick').includes('closePdfPreview')) return;
        b.disabled = pdfShareBusy;
      });
    }

    function recordExportPerfMetric(kind, ms) {
      try {
        const key = 'sky_pos_export_perf_v1';
        const raw = localStorage.getItem(key);
        const arr = raw ? JSON.parse(raw) : [];
        const list = Array.isArray(arr) ? arr : [];
        list.push({ kind, ms: Math.round(Number(ms || 0)), at: new Date().toISOString() });
        while (list.length > 20) list.shift();
        localStorage.setItem(key, JSON.stringify(list));
      } catch {}
    }

    function triggerBlobDownload(blob, filename) {
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
    }

    function shouldIgnoreForPdfCapture(el) {
      if (!el || el.nodeType !== 1) return false;
      if (el.id === 'pdf-preview-bar' || (el.classList && el.classList.contains('pdf-modal-bar'))) return true;
      if (el.id === 'toast-container' || el.id === 'sky-err-banner' || el.id === 'sky-dialog-modal' || el.id === 'self-pw-modal' || el.id === 'sky-select-sheet' || el.id === 'sky-item-sheet') return true;
      const modal = document.getElementById('pdf-preview-modal');
      if (modal && el.parentElement === document.body && el !== modal && el.tagName !== 'STYLE' && el.tagName !== 'LINK') return true;
      if (el.classList && el.classList.contains('hidden')) return true;
      return false;
    }

    function prepareClonedPdfSheet(clonedDoc) {
      const cModal = clonedDoc.getElementById('pdf-preview-modal');
      if (cModal) {
        cModal.style.position = 'static';
        cModal.style.overflow = 'visible';
        cModal.style.background = '#ffffff';
      }
      const cStage = clonedDoc.getElementById('pdf-stage');
      if (cStage) {
        cStage.style.overflow = 'visible';
        cStage.style.padding = '0';
      }
      const cShell = clonedDoc.getElementById('pdf-scale-shell');
      if (cShell) {
        cShell.style.width = '760px';
        cShell.style.height = 'auto';
        cShell.style.margin = '0';
      }
      const cSheet = clonedDoc.getElementById('pdf-print-sheet');
      if (cSheet) {
        cSheet.style.position = 'static';
        cSheet.style.top = '';
        cSheet.style.left = '';
        cSheet.style.transform = 'none';
        cSheet.style.width = '760px';
        cSheet.style.margin = '0';
        cSheet.style.boxShadow = 'none';
        cSheet.style.borderRadius = '0';
      }
    }

    function getPdfCaptureScale(naturalHeight, kind = 'image') {
      const h = Math.max(0, Number(naturalHeight || 0));
      if (kind === 'image') {
        if (h > 5500) return 1.0;
        if (h > 3800) return 1.2;
        if (h > 2500) return 1.4;
        return 1.65;
      }
      if (h > 5000) return 1.35;
      if (h > 3200) return 1.55;
      return 1.85;
    }

    function buildPdfSafeFileBase() {
      const safeBase = (document.querySelector('#pdf-print-sheet .pdf-doc-title')?.textContent || lastPdfExportTitle || 'report')
        .replace(/[^a-zA-Z0-9\u0600-\u06FF_-]+/g, '_')
        .replace(/^_+|_+$/g, '')
        .slice(0, 48) || 'report';
      const stamp = (serverTodayStr || todayIso());
      return `${safeBase}_${stamp}`;
    }

    async function capturePdfSheetCanvas(sheet, kind = 'image') {
      const naturalH = Math.max(sheet.offsetHeight || 0, sheet.scrollHeight || 0);
      const effScale = getPdfCaptureScale(naturalH, kind);
      return await window.html2canvas(sheet, {
        scale: effScale,
        useCORS: true,
        backgroundColor: '#ffffff',
        logging: false,
        windowWidth: 820,
        ignoreElements: shouldIgnoreForPdfCapture,
        onclone: prepareClonedPdfSheet
      });
    }

    async function renderPdfSheetToJpegPackage(sheet) {
      await ensurePdfShareLibs(false);
      const canvas = await capturePdfSheetCanvas(sheet, 'image');
      const mimeType = 'image/jpeg';
      const fileName = `${buildPdfSafeFileBase()}.jpg`;
      const blob = await new Promise((resolve) => canvas.toBlob(resolve, mimeType, 0.90));
      if (!blob) throw new Error('تعذّر إنشاء الصورة للمشاركة');
      const fileObj = new File([blob], fileName, { type: mimeType });
      return { fileObj, blob, fileName, mimeType };
    }

    function invalidatePdfImagePreRender() {
      pdfPreRenderToken++;
      if (pdfPreRenderTimer) {
        clearTimeout(pdfPreRenderTimer);
        pdfPreRenderTimer = null;
      }
      pdfPreRenderPromise = null;
      pdfCachedImageResult = null;
    }

    function schedulePdfImagePreRender() {
      const modal = document.getElementById('pdf-preview-modal');
      const sheet = document.getElementById('pdf-print-sheet');
      if (!modal || modal.classList.contains('hidden') || !sheet || !sheet.innerHTML.trim()) return;
      if (navigator.onLine) {
        ensurePdfShareLibs(false).catch(() => {});
      }
      const myToken = pdfPreRenderToken;
      pdfPreRenderTimer = setTimeout(() => {
        pdfPreRenderTimer = null;
        if (myToken !== pdfPreRenderToken) return;
        const mNow = document.getElementById('pdf-preview-modal');
        const sNow = document.getElementById('pdf-print-sheet');
        if (!mNow || mNow.classList.contains('hidden') || !sNow || !sNow.innerHTML.trim()) return;
        const txtSnap = sNow.textContent || '';
        if (txtSnap.includes('جاري التحميل')) return;
        const naturalH = Math.max(sNow.offsetHeight || 0, sNow.scrollHeight || 0);
        if (naturalH <= 0 || naturalH >= 3600) return;

        const job = (async () => {
          try {
            const pkg = await renderPdfSheetToJpegPackage(sNow);
            if (myToken !== pdfPreRenderToken) return null;
            pdfCachedImageResult = { token: myToken, ...pkg };
            return pdfCachedImageResult;
          } catch {
            return null;
          } finally {
            if (myToken === pdfPreRenderToken) pdfPreRenderPromise = null;
          }
        })();
        pdfPreRenderPromise = job;
      }, 220);
    }

    function scheduleHtml2CanvasBackgroundPreload() {
      if (html2canvasPreloadScheduled) return;
      html2canvasPreloadScheduled = true;
      setTimeout(() => {
        if (!navigator.onLine || typeof window.html2canvas === 'function') return;
        ensurePdfShareLibs(false).catch(() => {});
      }, 4500);
    }

    async function sharePdfPreviewViaWhatsApp(kind = 'pdf') {
      if (pdfShareBusy) return;
      const sheet = document.getElementById('pdf-print-sheet');
      if (!sheet || !sheet.innerHTML.trim()) {
        toast('لا يوجد مستند مفتوح للمشاركة', 'error');
        return;
      }
      const t0 = performance.now();
      const btnId = kind === 'image' ? 'btn-pdf-wa-img' : 'btn-pdf-wa-pdf';
      const btn = document.getElementById(btnId);
      const origHtml = btn ? btn.innerHTML : '';

      // المسار الفائق السرعة لوضع الصورة: استخدام النسخة المجهّزة استباقياً فوراً بلا أي انتظار
      if (kind === 'image' && pdfCachedImageResult && pdfCachedImageResult.token === pdfPreRenderToken && pdfCachedImageResult.fileObj) {
        setPdfPreviewActionLock(true);
        try {
          const cached = pdfCachedImageResult;
          recordExportPerfMetric('image_cached', performance.now() - t0);
          if (navigator.share && typeof navigator.canShare === 'function' && navigator.canShare({ files: [cached.fileObj] })) {
            try {
              await navigator.share({
                files: [cached.fileObj],
                title: storeCfg.shop_name || 'SMART SHOP POS'
              });
              toast('تمت المشاركة بنجاح ✓', 'success');
              return;
            } catch (shareErr) {
              if (shareErr?.name === 'AbortError') return;
            }
          }
          triggerBlobDownload(cached.blob, cached.fileName);
          toast('تم حفظ الصورة على جهازك — يمكنك إرسالها عبر واتساب ✓', 'success');
          return;
        } finally {
          setPdfPreviewActionLock(false);
        }
      }

      setPdfPreviewActionLock(true);
      if (btn) { btn.innerHTML = '<span>⏳ جاري التجهيز...</span>'; }

      try {
        let blob = null;
        let fileName = '';
        let mimeType = '';
        let fileObj = null;

        if (kind === 'image') {
          let pkg = null;
          if (pdfPreRenderPromise) {
            const awaited = await pdfPreRenderPromise;
            if (awaited && awaited.token === pdfPreRenderToken && awaited.fileObj) pkg = awaited;
          }
          if (!pkg) {
            const curTok = pdfPreRenderToken;
            pkg = await renderPdfSheetToJpegPackage(sheet);
            if (curTok === pdfPreRenderToken) {
              pdfCachedImageResult = { token: curTok, ...pkg };
            }
          }
          blob = pkg.blob;
          fileName = pkg.fileName;
          mimeType = pkg.mimeType;
          fileObj = pkg.fileObj;
        } else {
          await ensurePdfShareLibs(true);
          const canvas = await capturePdfSheetCanvas(sheet, 'pdf');
          mimeType = 'application/pdf';
          fileName = `${buildPdfSafeFileBase()}.pdf`;
          const { jsPDF } = window.jspdf;
          const pdf = new jsPDF({ orientation: 'p', unit: 'mm', format: 'a4', compress: true });
          const pageW = pdf.internal.pageSize.getWidth();
          const pageH = pdf.internal.pageSize.getHeight();
          const margin = 8;
          const usableW = pageW - (margin * 2);
          const usableH = pageH - (margin * 2);
          const imgW = usableW;
          const imgH = (canvas.height * imgW) / canvas.width;

          if (imgH <= usableH) {
            pdf.addImage(canvas.toDataURL('image/jpeg', 0.92), 'JPEG', margin, margin, imgW, imgH, undefined, 'FAST');
          } else {
            const pageCanvasH = Math.floor((usableH * canvas.width) / imgW);
            let yOffset = 0;
            let pageIdx = 0;
            while (yOffset < canvas.height) {
              const sliceH = Math.min(pageCanvasH, canvas.height - yOffset);
              const sliceCanvas = document.createElement('canvas');
              sliceCanvas.width = canvas.width;
              sliceCanvas.height = sliceH;
              const sCtx = sliceCanvas.getContext('2d');
              sCtx.fillStyle = '#ffffff';
              sCtx.fillRect(0, 0, sliceCanvas.width, sliceCanvas.height);
              sCtx.drawImage(canvas, 0, yOffset, canvas.width, sliceH, 0, 0, canvas.width, sliceH);
              const sliceImgH = (sliceH * imgW) / canvas.width;
              if (pageIdx > 0) pdf.addPage();
              pdf.addImage(sliceCanvas.toDataURL('image/jpeg', 0.92), 'JPEG', margin, margin, imgW, sliceImgH, undefined, 'FAST');
              yOffset += sliceH;
              pageIdx++;
            }
          }
          blob = pdf.output('blob');
          if (!blob) throw new Error('تعذّر إنشاء الملف للمشاركة');
          fileObj = new File([blob], fileName, { type: mimeType });
        }

        if (navigator.share && typeof navigator.canShare === 'function' && navigator.canShare({ files: [fileObj] })) {
          try {
            await navigator.share({
              files: [fileObj],
              title: storeCfg.shop_name || 'SMART SHOP POS'
            });
            recordExportPerfMetric(kind, performance.now() - t0);
            toast('تمت المشاركة بنجاح ✓', 'success');
            return;
          } catch (shareErr) {
            if (shareErr?.name === 'AbortError') return;
          }
        }

        recordExportPerfMetric(kind, performance.now() - t0);
        triggerBlobDownload(blob, fileName);
        toast(kind === 'image' ? 'تم حفظ الصورة على جهازك — يمكنك إرسالها عبر واتساب ✓' : 'تم تحميل ملف PDF على جهازك — يمكنك إرساله عبر واتساب ✓', 'success');
      } catch (err) {
        toast(err?.message || 'تعذّر تجهيز ملف المشاركة', 'error');
      } finally {
        setPdfPreviewActionLock(false);
        if (btn) { btn.innerHTML = origHtml; }
      }
    }

    function previewDraftVoucherPdf(mode) {
      const rate = getOfficialRate();
      const todayStr = serverTodayStr || todayIso();

      if (mode === 'receipt') {
        const k = document.getElementById('rcp-kind')?.value || 'receipt_customer';
        const notes = (document.getElementById('rcp-notes')?.value || '').trim();
        if (k === 'owner_inject') {
          const curr = document.getElementById('rcp-inject-curr')?.value || 'SYP';
          const amt = Math.max(0, parseNum(document.getElementById('rcp-inject-amt')?.value));
          if (amt <= 0) { toast('أدخل المبلغ أولاً للمعاينة', 'error'); return; }
          renderEditorialVoucherPdf({
            title: 'سند إيداع زيادة رأس المال',
            doc_no: 'مسودة (قبل الترحيل)',
            date: todayStr,
            status: 'draft',
            subjectLabel: 'البيان',
            subjectValue: 'إيداع نقدي من المالك في الصندوق',
            metaRight: `سعر الصرف: ${fmtSyp(rate, 0)}`,
            notes: notes || 'زيادة رأس مال المحل',
            lines: [{ desc: notes || 'زيادة رأس مال المحل', currency: curr, amountTxt: fmtCurrVal(amt, curr) }],
            totals: [{ label: 'المبلغ المودع', value: fmtCurrVal(amt, curr), cls: 'is-net' }]
          });
          return;
        }
        const syp = Math.max(0, parseNum(document.getElementById('rcp-syp')?.value));
        const usd = Math.max(0, parseNum(document.getElementById('rcp-usd')?.value));
        const disc = (k === 'receipt_customer' && me?.role === 'owner') ? Math.max(0, parseNum(document.getElementById('rcp-disc')?.value)) : 0;
        const dealRate = Math.max(1, parseNum(document.getElementById('rcp-deal-rate')?.value) || rate);
        if (syp <= 0 && usd <= 0 && disc <= 0) { toast('أدخل المبلغ أولاً لمعاينة السند', 'error'); return; }
        const pid = Number(document.getElementById('rcp-party-sel')?.value || 0);
        const p = partiesList.find(x => x.id === pid);
        const lines = [], totals = [];
        if (syp > 0) { lines.push({ desc: 'مقبوض نقداً بالليرة السورية', currency: 'SYP', amountTxt: fmtSyp(syp, 0) }); totals.push({ label: 'المقبوض (ل.س)', value: fmtSyp(syp, 0), cls: 'is-net' }); }
        if (usd > 0) { lines.push({ desc: 'مقبوض نقداً بالدولار الأمريكي', currency: 'USD', amountTxt: `$${fmt(usd, 2)}` }); totals.push({ label: 'المقبوض ($)', value: `$${fmt(usd, 2)}`, cls: 'is-net' }); }
        if (disc > 0 && p) { lines.push({ desc: 'حسم سداد / تصفية كسور', currency: p.currency, amountTxt: fmtCurrVal(disc, p.currency) }); totals.push({ label: 'حسم السداد', value: fmtCurrVal(disc, p.currency) }); }
        renderEditorialVoucherPdf({
          title: k === 'other_income' ? 'سند قبض إيرادات متنوعة' : 'سند قبض من زبون',
          doc_no: 'مسودة (قبل الترحيل)',
          date: todayStr,
          status: 'draft',
          subjectLabel: k === 'other_income' ? 'النوع' : 'الزبون',
          subjectValue: k === 'other_income' ? 'إيرادات متنوعة' : (p ? `${p.name} (حساب ${p.currency})` : 'غير محدد'),
          metaRight: `سعر الصرف: ${fmtSyp(dealRate, 0)}`,
          notes,
          lines,
          totals
        });
        return;
      }

      if (mode === 'payment') {
        const k = document.getElementById('pay-kind')?.value || 'expense';
        const syp = Math.max(0, parseNum(document.getElementById('pay-syp')?.value));
        const usd = Math.max(0, parseNum(document.getElementById('pay-usd')?.value));
        const disc = (k === 'payment_supplier' && me?.role === 'owner') ? Math.max(0, parseNum(document.getElementById('pay-disc')?.value)) : 0;
        const notes = (document.getElementById('pay-notes')?.value || '').trim();
        const dealRate = Math.max(1, parseNum(document.getElementById('pay-deal-rate')?.value) || rate);
        if (syp <= 0 && usd <= 0 && disc <= 0) { toast('أدخل المبلغ أولاً لمعاينة السند', 'error'); return; }
        let title = 'سند دفع مصروف', subjectLabel = 'بند المصروف', subjectValue = '';
        let p = null;
        if (k === 'payment_supplier') {
          const pid = Number(document.getElementById('pay-supp-sel')?.value || 0);
          p = partiesList.find(x => x.id === pid);
          title = 'سند دفع لمورد';
          subjectLabel = 'المورد';
          subjectValue = p ? `${p.name} (حساب ${p.currency})` : 'غير محدد';
        } else if (k === 'owner_draw') {
          title = 'سند سحب شخصي للمالك';
          subjectLabel = 'النوع';
          subjectValue = 'مسحوبات نقدية للمالك';
        } else {
          const expSel = document.getElementById('pay-exp-sel');
          subjectValue = expSel?.options?.[expSel.selectedIndex]?.textContent || 'مصروف';
        }
        const lines = [], totals = [];
        if (syp > 0) { lines.push({ desc: 'مدفوع نقداً بالليرة السورية', currency: 'SYP', amountTxt: fmtSyp(syp, 0) }); totals.push({ label: 'المدفوع (ل.س)', value: fmtSyp(syp, 0), cls: 'is-net' }); }
        if (usd > 0) { lines.push({ desc: 'مدفوع نقداً بالدولار الأمريكي', currency: 'USD', amountTxt: `$${fmt(usd, 2)}` }); totals.push({ label: 'المدفوع ($)', value: `$${fmt(usd, 2)}`, cls: 'is-net' }); }
        if (disc > 0 && p) { lines.push({ desc: 'حسم سداد من المورد', currency: p.currency, amountTxt: fmtCurrVal(disc, p.currency) }); totals.push({ label: 'حسم السداد', value: fmtCurrVal(disc, p.currency) }); }
        renderEditorialVoucherPdf({
          title,
          doc_no: 'مسودة (قبل الترحيل)',
          date: todayStr,
          status: 'draft',
          subjectLabel,
          subjectValue,
          metaRight: `سعر الصرف: ${fmtSyp(k === 'owner_draw' ? rate : dealRate, 0)}`,
          notes,
          lines,
          totals
        });
        return;
      }

      if (mode === 'exchange') {
        const dir = document.getElementById('ex-dir')?.value || 'SYP_TO_USD';
        const fromCurr = dir === 'USD_TO_SYP' ? 'USD' : 'SYP';
        const toCurr = dir === 'USD_TO_SYP' ? 'SYP' : 'USD';
        const fromAmt = parseNum(document.getElementById('ex-from-amt')?.value);
        const toAmt = parseNum(document.getElementById('ex-to-amt')?.value);
        const notes = (document.getElementById('ex-notes')?.value || '').trim();
        if (fromAmt <= 0 || toAmt <= 0) { toast('أدخل مبلغي التصريف أولاً للمعاينة', 'error'); return; }
        const impliedRate = dir === 'USD_TO_SYP' ? roundClean(toAmt / fromAmt, 2) : roundClean(fromAmt / toAmt, 2);
        renderEditorialVoucherPdf({
          title: 'سند تصريف عملة',
          doc_no: 'مسودة (قبل الترحيل)',
          date: todayStr,
          status: 'draft',
          subjectLabel: 'اتجاه التصريف',
          subjectValue: dir === 'SYP_TO_USD' ? 'دفع ليرة سورية ⬅️ شراء دولار أمريكي' : 'بيع دولار أمريكي ⬅️ قبض ليرة سورية',
          metaRight: `سعر التصريف: ${fmtSyp(impliedRate, 0)}`,
          notes,
          lines: [
            { desc: 'المبلغ الخارج من الصندوق', currency: fromCurr, amountTxt: fmtCurrVal(fromAmt, fromCurr) },
            { desc: 'المبلغ الداخل إلى الصندوق', currency: toCurr, amountTxt: fmtCurrVal(toAmt, toCurr) }
          ],
          totals: [
            { label: 'الخارج', value: fmtCurrVal(fromAmt, fromCurr) },
            { label: 'الداخل', value: fmtCurrVal(toAmt, toCurr), cls: 'is-net' },
            { label: 'سعر التصريف الفعلي', value: fmtSyp(impliedRate, 0) }
          ]
        });
      }
    }

    function previewAuditVoucherPdf(vchId) {
      const v = lastAuditVouchers.find(x => Number(x.id) === Number(vchId));
      if (!v) return;
      const vTypeLabels = {
        opening_cash: 'سند رصيد افتتاحي للصندوق',
        opening_party: 'سند رصيد افتتاحي لحساب',
        owner_inject: 'سند إيداع زيادة رأس المال',
        cash_overage: 'سند تسوية زيادة جرد صندوق',
        cash_shortage: 'سند تسوية عجز جرد صندوق',
        bad_debt: 'سند شطب دين غير محصّل',
        bad_debt_recovery: 'سند تحصيل دين مشطوب سابقاً'
      };
      const vStatus = String(v.status || 'posted').toLowerCase();
      const statusNorm = vStatus === 'draft' ? 'draft' : (vStatus !== 'posted' ? 'reversed' : 'posted');
      const sideTag = v.voucher_type === 'opening_party' ? (v.opening_side === 'debit' ? ' (عليه لنا)' : ' (له علينا)') : '';
      renderEditorialVoucherPdf({
        title: vTypeLabels[v.voucher_type] || 'سند مالي',
        doc_no: v.doc_no || '—',
        date: v.voucher_date || '—',
        status: statusNorm,
        subjectLabel: v.party_name ? 'الحساب' : 'النوع',
        subjectValue: v.party_name ? `${v.party_name}${sideTag}` : (vTypeLabels[v.voucher_type] || 'سند مالي'),
        metaRight: `سعر الصرف: ${fmtSyp(v.exchange_rate || getOfficialRate(), 0)}`,
        notes: v.notes || '',
        lines: [{ desc: v.notes || v.party_name || (vTypeLabels[v.voucher_type] || 'سند مالي'), currency: v.currency || '—', amountTxt: fmtCurrVal(v.amount, v.currency) }],
        totals: [{ label: 'قيمة السند', value: fmtCurrVal(v.amount, v.currency), cls: 'is-net' }]
      });
    }

    function exportPartiesDirectoryPdf() {
      const q = (document.getElementById('pt-dir-search')?.value || '').trim().toLowerCase();
      const list = getVisibleParties().filter(p => {
        if (partyDirFilter !== 'all' && p.party_type !== partyDirFilter) return false;
        if (partyDirStaleOnly) {
          const b = getPartyBalanceVal(p);
          const d = calcDaysSinceIsoDate(p.last_invoice_date);
          if (Math.abs(b) <= 0.005 || d === null || d < 14) return false;
        }
        if (q && !(p.name || '').toLowerCase().includes(q) && !(p.phone || '').toLowerCase().includes(q)) return false;
        return true;
      });
      if (!list.length) {
        toast('لا توجد حسابات في القائمة الحالية لتصديرها', 'error');
        return;
      }
      const rate = getOfficialRate();
      let custSyp = 0, custUsd = 0, suppSyp = 0, suppUsd = 0;
      const rowsHtml = list.map((p, idx) => {
        const bal = getPartyBalanceVal(p);
        if (p.party_type === 'customer') {
          if (p.currency === 'USD') custUsd += bal; else custSyp += bal;
        } else {
          if (p.currency === 'USD') suppUsd += bal; else suppSyp += bal;
        }
        const typeLbl = p.party_type === 'customer' ? 'زبون' : 'مورد';
        const sideTxt = Math.abs(bal) <= 0.005 ? 'متوازن'
          : (p.party_type === 'customer'
              ? (bal > 0 ? 'لنا عنده' : 'له عندنا')
              : (bal > 0 ? 'علينا له' : 'سلفة لدى المورد'));
        return `
          <tr>
            <td class="num" style="width:32px;">${idx + 1}</td>
            <td class="col-desc"><strong>${escapeHtml(p.name)}</strong></td>
            <td>${typeLbl}</td>
            <td class="num">${escapeHtml(p.phone || '—')}</td>
            <td>${escapeHtml(p.currency)}</td>
            <td class="num"><strong>${escapeHtml(fmtCurrVal(Math.abs(bal), p.currency))}</strong> (${sideTxt})</td>
            <td class="num">${escapeHtml(getPartyLastInvoiceBadge(p, true).pdfText)}</td>
          </tr>
        `;
      }).join('');

      const filterLbl = partyDirFilter === 'customer' ? 'الزبائن' : (partyDirFilter === 'supplier' ? 'الموردون' : 'الزبائن والموردون');
      const kpis = [
        { label: 'عدد الحسابات', value: `${fmt(list.length, 0)} حساب`, isFinal: true }
      ];
      if (partyDirFilter !== 'supplier') {
        kpis.push({ label: 'إجمالي الزبائن (ل.س)', value: fmtSyp(custSyp, 0) });
        if (Math.abs(custUsd) > 0.005) kpis.push({ label: 'إجمالي الزبائن ($)', value: `$${fmt(custUsd, 2)}` });
      }
      if (partyDirFilter !== 'customer' && me?.role === 'owner') {
        kpis.push({ label: 'إجمالي الموردين (ل.س)', value: fmtSyp(suppSyp, 0) });
        if (Math.abs(suppUsd) > 0.005) kpis.push({ label: 'إجمالي الموردين ($)', value: `$${fmt(suppUsd, 2)}` });
      }

      renderEditorialStatementPdf({
        title: `دليل ${filterLbl} والأرصدة`,
        metaLines: [`التاريخ: ${serverTodayStr || todayIso()}`, `سعر الصرف: ${fmtSyp(rate, 0)}`],
        subjectLabel: 'التصنيف',
        subjectValue: filterLbl + (partyDirStaleOnly ? ' (المتأخرون عن السداد فقط)' : ''),
        stripRight: `الحسابات: ${fmt(list.length, 0)}`,
        kpis,
        headers: ['#', 'الاسم', 'النوع', 'الهاتف', 'العملة', 'الرصيد الحالي', 'آخر فاتورة'],
        descColIdx: 1,
        rowsHtml
      });
    }

    function openSelfPasswordModal() {
      if (!me) return;
      ['self-pw-new', 'self-pw-confirm'].forEach(id => {
        const el = document.getElementById(id);
        if (el) { el.value = ''; el.type = 'password'; }
      });
      document.getElementById('self-pw-modal')?.classList.remove('hidden');
      setTimeout(() => document.getElementById('self-pw-new')?.focus(), 40);
    }

    function closeSelfPasswordModal() {
      document.getElementById('self-pw-modal')?.classList.add('hidden');
    }

    async function saveSelfPasswordChange() {
      const pw1 = normalizeDigits(document.getElementById('self-pw-new')?.value || '').trim();
      const pw2 = normalizeDigits(document.getElementById('self-pw-confirm')?.value || '').trim();
      if (pw1.length < 6) {
        toast('كلمة المرور الجديدة يجب أن تكون 6 أحرف على الأقل', 'error');
        return;
      }
      if (pw1 !== pw2) {
        toast('تأكيد كلمة المرور غير مطابق لكلمة المرور الجديدة', 'error');
        return;
      }
      const btn = document.getElementById('btn-self-pw-save');
      if (btn) { btn.disabled = true; btn.textContent = 'جاري الحفظ...'; }
      try {
        const { error } = await sb.auth.updateUser({ password: pw1 });
        if (error) {
          toast(error.message, 'error');
          return;
        }
        toast('تم تغيير كلمة المرور بنجاح ✓', 'success');
        closeSelfPasswordModal();
      } catch (err) {
        toast(err?.message || 'تعذّر تغيير كلمة المرور', 'error');
      } finally {
        if (btn) { btn.disabled = false; btn.textContent = '💾 حفظ كلمة المرور'; }
      }
    }

    // ---------------- SILENT HYBRID REALTIME SYNC ENGINE (v146 + v147 + v150) ----------------
    // • قناة Broadcast معزولة لكل متجر: pos_sky_sync_store_${storeId} (Zero-Data: أسماء المجالات فقط)
    // • نبضة احتياطية تكيّفية عبر rpc_get_sync_stamps(): كل 60 ثانية عند ⚡ أو 25 ثانية عند انقطاع WebSocket
    // • صامت تماماً (بدون رسائل toast مزعجة أثناء العمل) + حماية المسودات المفتوحة + تنبيه الكشف المفتوح
    // (Realtime state variables hoisted near updateConn to prevent TDZ)

    function isUserEditingUnsavedForm() {
      if (hasUnsavedInvoiceWork()) return true;
      if (Object.keys(pricingDraftEdits || {}).length > 0 && activeStoreSec === 'items' && activeItemsSub === 'pricing_bench') return true;
      if (activeStoreSec === 'audit' && activeAuditSub === 'opening' && opnStockCart.length > 0) return true;
      if (activeStoreSec === 'audit' && activeAuditSub === 'reconcile' && (recStockCart.length > 0 || dmgStockCart.length > 0)) return true;
      if (activeStoreSec === 'items' && activeItemsSub === 'cards_item_form') {
        if ((document.getElementById('new-it-name')?.value || '').trim()) return true;
      }
      if (activeStoreSec === 'cashbox') {
        const hasCbInput = ['rcp-syp', 'rcp-usd', 'rcp-inject-amt', 'pay-syp', 'pay-usd', 'ex-from-amt', 'ex-to-amt']
          .some(id => parseNum(document.getElementById(id)?.value) > 0);
        if (hasCbInput) return true;
      }
      const dlg = document.getElementById('sky-dialog-modal');
      if (dlg && !dlg.classList.contains('hidden')) return true;
      if (typeof isSkyItemSheetOpen === 'function' && isSkyItemSheetOpen()) return true;
      return false;
    }

    function canRunSilentSync() {
      if (!sb || !me || me.role === 'super_admin' || !me.store_id) return false;
      if (!navigator.onLine) return false;
      if (document.visibilityState === 'hidden') return false;
      if (skySyncInFlight || invPostingInProgress) return false;
      if (Object.values(submitLocks || {}).some(Boolean)) return false;
      return true;
    }

    function broadcastStoreSync(domains = []) {
      if (!skyRealtimeChannel || !skyRealtimeConnected || !me?.store_id) return;
      const clean = Array.from(new Set((Array.isArray(domains) ? domains : [domains]).filter(Boolean)));
      if (!clean.length) return;
      try {
        skyRealtimeChannel.send({
          type: 'broadcast',
          event: 'sync',
          payload: {
            domains: clean,
            sender: skySyncClientId,
            ts: Date.now()
          }
        });
      } catch {}
    }

    let skySyncRetryTimer = null;
    let skySyncRetryCount = 0;

    function mergeCommittedSyncStamps(candidateStamps, succeededSet) {
      if (!candidateStamps || typeof candidateStamps !== 'object') return;
      if (!skySyncLastStamps) skySyncLastStamps = {};
      Object.keys(candidateStamps).forEach(k => {
        if (succeededSet.has(k)) {
          skySyncLastStamps[k] = candidateStamps[k];
        }
      });
    }

    function scheduleSilentDomainRefresh(domains = []) {
      (Array.isArray(domains) ? domains : [domains]).forEach(d => {
        if (d) skySyncPendingDomains.add(d);
      });
      if (!skySyncPendingDomains.size) return;
      if (skySyncInFlight) return;
      if (skySyncDebounceTimer) clearTimeout(skySyncDebounceTimer);
      skySyncDebounceTimer = setTimeout(() => {
        skySyncDebounceTimer = null;
        if (skySyncInFlight || !skySyncPendingDomains.size) return;
        const batch = Array.from(skySyncPendingDomains);
        skySyncPendingDomains.clear();
        applySilentDomainSync(batch, null);
      }, 2200);
    }

    async function applySilentDomainSync(domains = [], candidateStamps = null) {
      if (!canRunSilentSync() || !domains.length) return;
      skySyncInFlight = true;
      setConnIndicatorState('syncing');
      const dSet = new Set(domains);
      const editingForm = isUserEditingUnsavedForm();
      const safeReq = (p) => Promise.resolve(p).catch(err => ({ data: null, error: err }));
      const okDomains = new Set();
      const failedDomains = new Set();

      try {
        const needSettings = dSet.has('settings');
        const needCash = dSet.has('cash') || dSet.has('cashboxes') || dSet.has('invoices') || dSet.has('vouchers');
        const needItems = dSet.has('items') || dSet.has('stock');
        const needCats = dSet.has('categories_units');
        const needParties = dSet.has('parties') || dSet.has('invoices') || dSet.has('vouchers');
        const needInvoices = dSet.has('invoices');
        const needPriceLists = dSet.has('priceLists') || dSet.has('price_lists');
        const needSeason = dSet.has('season');

        const [ssRes, cbRes, itRes, ptRes, pbRes, pliRes, catRes, unitRes, invRes] = await Promise.all([
          needSettings ? safeReq(sb.from('store_settings').select('*').eq('store_id', me.store_id).maybeSingle()) : Promise.resolve(null),
          needCash ? safeReq(sb.from('cashboxes').select('*').eq('store_id', me.store_id)) : Promise.resolve(null),
          needItems ? safeReq(sb.rpc('rpc_get_items_catalog')) : Promise.resolve(null),
          needParties ? safeReq(fetchAllRows('parties', me.store_id, 'name', true)) : Promise.resolve(null),
          needParties ? safeReq(sb.rpc('rpc_get_party_balances')) : Promise.resolve(null),
          needParties ? safeReq(sb.rpc('rpc_get_party_last_invoices')) : Promise.resolve(null),
          needCats ? safeReq(sb.from('categories').select('*').eq('store_id', me.store_id).order('name')) : Promise.resolve(null),
          needCats ? safeReq(sb.from('units').select('*').eq('store_id', me.store_id).order('name')) : Promise.resolve(null),
          (needInvoices && activeStoreSec === 'invoices' && activeInvoicesSub === 'log')
            ? safeReq((() => { const df = document.getElementById('inv-log-from')?.value || serverTodayStr || todayIso(); const dt = document.getElementById('inv-log-to')?.value || serverTodayStr || todayIso(); let q = sb.from('invoices').select('*').eq('store_id', me.store_id); if (df) q = q.gte('invoice_date', df); if (dt) q = q.lte('invoice_date', dt); return q.order('invoice_date', { ascending: false }).order('id', { ascending: false }).limit(120); })())
            : Promise.resolve(null)
        ]);

        if (needSettings) {
          if (ssRes && !ssRes.error && ssRes.data) {
            okDomains.add('settings');
            storeCfg = ssRes.data;
            syncSmartCurrenciesFromStorePolicy();
            document.getElementById('hdr-title').textContent = storeCfg.shop_name || 'SMART SHOP POS';
            renderHeaderRateCard();
            if (!editingForm) {
              const rateInp = document.getElementById('st-rate-inp');
              if (rateInp && document.activeElement !== rateInp) setFormattedNumInput(rateInp, storeCfg.exchange_rate);
              const prInp = document.getElementById('st-pricing-rate-inp');
              if (prInp && document.activeElement !== prInp) {
                if (Number(storeCfg.pricing_exchange_rate || 0) > 0) setFormattedNumInput(prInp, storeCfg.pricing_exchange_rate);
                else prInp.value = '';
              }
            }
          } else failedDomains.add('settings');
        }

        if (needCash) {
          if (cbRes && !cbRes.error && Array.isArray(cbRes.data)) {
            okDomains.add('cashboxes');
            okDomains.add('cash');
            okDomains.add('vouchers');
            cashboxes = { SYP: 0, USD: 0 };
            cbRes.data.forEach(c => { cashboxes[c.currency] = Number(c.balance || 0); });
            document.getElementById('hdr-val-1').innerHTML = fmtSypHtml(cashboxes.SYP, 0);
            document.getElementById('hdr-val-2').innerHTML = fmtUsdHtml(cashboxes.USD, 3);
            if (activeStoreSec === 'cashbox' && activeCashboxSub === 'statement') loadCashboxStatement();
          } else failedDomains.add('cashboxes');
        }

        if (needItems) {
          if (itRes && !itRes.error && Array.isArray(itRes.data)) {
            okDomains.add('items');
            okDomains.add('stock');
            itemsList = await mergeItemsExtraMeta(itRes.data);
            updateLowStockAlertBadges();
            renderStoreItemsStock();
            renderItemCardsTable();
            if (!editingForm) {
              refreshAllItemPickers();
              if (activeStoreSec === 'items' && activeItemsSub === 'pricing_bench') renderPricingWorkbench();
              else if (activeStoreSec === 'items' && activeItemsSub === 'pricing_custom_list') renderCustomPriceListScreen();
            }
          } else failedDomains.add('items');
        }

        if (needCats) {
          const catOk = catRes && !catRes.error && Array.isArray(catRes.data);
          const unitOk = unitRes && !unitRes.error && Array.isArray(unitRes.data);
          if (catOk) { categoriesList = catRes.data; renderCategoriesUI(); }
          if (unitOk) { unitsList = unitRes.data; renderUnitsUI(); }
          if (catOk && unitOk) okDomains.add('categories_units');
          else failedDomains.add('categories_units');
        }

        if (needParties) {
          const pbOk = pbRes && !pbRes.error && Array.isArray(pbRes.data);
          const ptOk = ptRes && !ptRes.error && Array.isArray(ptRes.data);
          const pliOk = pliRes && !pliRes.error && Array.isArray(pliRes.data);
          const balMap = {};
          if (pbOk) pbRes.data.forEach(b => { balMap[b.party_id] = b; });
          const lastInvMap = {};
          if (pliOk) pliRes.data.forEach(row => { if (row?.party_id) lastInvMap[row.party_id] = row.last_invoice_date || null; });
          if (ptOk) {
            const prevMap = new Map(partiesList.map(p => [p.id, p]));
            partiesList = ptRes.data.map(p => ({
              ...p,
              balance: pbOk ? (balMap[p.id]?.balance ?? 0) : (prevMap.get(p.id)?.balance ?? 0),
              balance_usd: pbOk ? (balMap[p.id]?.balance_usd ?? 0) : (prevMap.get(p.id)?.balance_usd ?? 0),
              last_invoice_date: pliOk ? (lastInvMap[p.id] || null) : (prevMap.get(p.id)?.last_invoice_date || null)
            }));
          } else if (pbOk) {
            partiesList = partiesList.map(p => ({
              ...p,
              balance: balMap[p.id]?.balance ?? 0,
              balance_usd: balMap[p.id]?.balance_usd ?? 0,
              last_invoice_date: pliOk ? (lastInvMap[p.id] || null) : (p.last_invoice_date || null)
            }));
          }
          if (ptOk && pbOk) {
            okDomains.add('parties');
            invalidatePartyStatementCache();
            renderPartiesDirectory();
            if (!editingForm) {
              populateStatementPartySelect();
              populateCashboxSelectors();
            }
            if (activeStoreSec === 'parties' && activePartiesSub === 'statement' && lastStatementParty) {
              document.getElementById('rep-ps-stale-banner')?.classList.remove('hidden');
            }
          } else failedDomains.add('parties');
        }

        if (needInvoices) {
          if (activeStoreSec === 'invoices' && activeInvoicesSub === 'log') {
            if (invRes && !invRes.error && Array.isArray(invRes.data)) {
              okDomains.add('invoices');
              invoicesList = invRes.data;
              renderInvoicesLog();
            } else failedDomains.add('invoices');
          } else if (okDomains.has('cashboxes') && okDomains.has('parties')) {
            okDomains.add('invoices');
          }
        }

        if (needPriceLists && typeof loadPriceListSnapshots === 'function') {
          try {
            await loadPriceListSnapshots(true);
            okDomains.add('price_lists');
            okDomains.add('priceLists');
            if (!editingForm && activeStoreSec === 'items' && activeItemsSub === 'pricing_custom_list') {
              renderCustomPriceTemplateSelect();
              renderCustomPriceListScreen();
            }
          } catch {
            failedDomains.add('price_lists');
          }
        }

        if (needSeason && typeof fetchCentralSeasonTheme === 'function') {
          try {
            await fetchCentralSeasonTheme();
            okDomains.add('season');
          } catch {
            failedDomains.add('season');
          }
        }

        if (candidateStamps) {
          mergeCommittedSyncStamps(candidateStamps, okDomains);
        }

        if (failedDomains.size > 0) {
          failedDomains.forEach(d => skySyncPendingDomains.add(d));
          setConnIndicatorState('stale');
          if (skySyncRetryCount < 3) {
            skySyncRetryCount++;
            if (skySyncRetryTimer) clearTimeout(skySyncRetryTimer);
            skySyncRetryTimer = setTimeout(() => {
              skySyncRetryTimer = null;
              if (skySyncPendingDomains.size && !skySyncInFlight) {
                const retryBatch = Array.from(skySyncPendingDomains);
                skySyncPendingDomains.clear();
                applySilentDomainSync(retryBatch, null);
              }
            }, 5000 * skySyncRetryCount);
          }
        } else {
          skySyncRetryCount = 0;
          setConnIndicatorState(skyRealtimeConnected ? 'live' : 'online');
        }
      } catch {
        domains.forEach(d => skySyncPendingDomains.add(d));
        setConnIndicatorState('stale');
      } finally {
        skySyncInFlight = false;
        if (skySyncPendingDomains.size > 0 && !skySyncRetryTimer && failedDomains.size === 0) {
          scheduleSilentDomainRefresh([]);
        }
      }
    }

    async function checkSyncStampsNow(reason = 'heartbeat') {
      if (!canRunSilentSync()) return;
      try {
        const { data, error } = await sb.rpc('rpc_get_sync_stamps');
        if (error || !data || typeof data !== 'object') return;
        if (!skySyncLastStamps) {
          skySyncLastStamps = { ...data };
          return;
        }
        const changed = [];
        Object.keys(data).forEach(k => {
          if (String(data[k] ?? '') !== String(skySyncLastStamps[k] ?? '')) {
            changed.push(k);
          }
        });
        if (changed.length > 0) {
          await applySilentDomainSync(changed, data);
        }
      } catch {}
    }

    function scheduleAdaptiveSyncHeartbeat() {
      if (skySyncHeartbeatTimer) { clearTimeout(skySyncHeartbeatTimer); skySyncHeartbeatTimer = null; }
      const baseMs = skyRealtimeConnected ? 60000 : 25000;
      const spreadMs = skyRealtimeConnected ? 8000 : 4000;
      const jitterMs = Math.round((Math.random() * 2 - 1) * spreadMs);
      const nextMs = Math.max(12000, baseMs + jitterMs);
      skySyncHeartbeatTimer = setTimeout(async () => {
        skySyncHeartbeatTimer = null;
        if (!me || me.role === 'super_admin' || !me.store_id) return;
        await checkSyncStampsNow('heartbeat');
        if (me && me.role !== 'super_admin' && me.store_id) {
          scheduleAdaptiveSyncHeartbeat();
        }
      }, nextMs);
    }

    // Jitter قصير (1 إلى 4 ثوانٍ عشوائياً) عند عودة الإنترنت أو الواجهة لمنع تدافع الثانية الأولى
    function scheduleWakeSyncCheck(reason = 'online') {
      if (!me || me.role === 'super_admin' || !me.store_id) return;
      if (skySyncWakeTimer) { clearTimeout(skySyncWakeTimer); skySyncWakeTimer = null; }
      const delayMs = 1000 + Math.floor(Math.random() * 3001);
      skySyncWakeTimer = setTimeout(() => {
        skySyncWakeTimer = null;
        if (!me || me.role === 'super_admin' || !me.store_id) return;
        checkSyncStampsNow(reason);
      }, delayMs);
    }

    function stopHybridRealtimeSync() {
      skyRealtimeConnected = false;
      if (skySyncDebounceTimer) { clearTimeout(skySyncDebounceTimer); skySyncDebounceTimer = null; }
      if (skySyncHeartbeatTimer) { clearTimeout(skySyncHeartbeatTimer); skySyncHeartbeatTimer = null; }
      if (skySyncWakeTimer) { clearTimeout(skySyncWakeTimer); skySyncWakeTimer = null; }
      skySyncPendingDomains.clear();
      skySyncLastStamps = null;
      if (skyRealtimeChannel && sb) {
        try { sb.removeChannel(skyRealtimeChannel); } catch {}
      }
      skyRealtimeChannel = null;
    }

    function startHybridRealtimeSync() {
      if (!sb || !me || me.role === 'super_admin' || !me.store_id) return;
      stopHybridRealtimeSync();

      // حفظ البصمة المرجعية الأولى فور التشغيل
      checkSyncStampsNow('boot');

      try {
        const chanName = `pos_sky_sync_store_${me.store_id}`;
        skyRealtimeChannel = sb.channel(chanName, {
          config: { broadcast: { self: false, ack: false } }
        })
        .on('broadcast', { event: 'sync' }, (msg) => {
          const pl = msg?.payload;
          if (!pl || pl.sender === skySyncClientId) return;
          const doms = Array.isArray(pl.domains) ? pl.domains : [];
          if (doms.length) scheduleSilentDomainRefresh(doms);
        })
        .subscribe((status) => {
          if (status === 'SUBSCRIBED') {
            skyRealtimeConnected = true;
            setConnIndicatorState('live');
            scheduleAdaptiveSyncHeartbeat();
          } else if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT' || status === 'CLOSED') {
            skyRealtimeConnected = false;
            setConnIndicatorState(navigator.onLine ? 'online' : 'offline');
            scheduleAdaptiveSyncHeartbeat();
          }
        });
      } catch {
        skyRealtimeConnected = false;
      }

      scheduleAdaptiveSyncHeartbeat();

      if (!skySyncHooksBound) {
        skySyncHooksBound = true;
        document.addEventListener('visibilitychange', () => {
          if (document.visibilityState === 'visible' && me && me.role !== 'super_admin') {
            scheduleWakeSyncCheck('visibility');
          }
        });
      }
    }

    function initSessionKeepAlive() {
      if (sessionKeepAliveTimer) return;
      const silentKeepAlive = async () => {
        if (!sb || !me || !navigator.onLine) return;
        try {
          const { data } = await sb.auth.getSession();
          const sess = data?.session;
          if (!sess?.expires_at) return;
          const remSec = sess.expires_at - Math.floor(Date.now() / 1000);
          if (remSec < 900) {
            await sb.auth.refreshSession();
          }
        } catch (err) {
          if (!isTransientNetworkError(err)) {
            try { console.warn('[SessionKeepAlive]', err); } catch {}
          }
        }
      };
      sessionKeepAliveTimer = setInterval(silentKeepAlive, 12 * 60 * 1000);
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') silentKeepAlive();
      });
    }

;
// --- Extracted Script Block #4 ---
    if (typeof initUnifiedSelectBottomSheet === 'function') initUnifiedSelectBottomSheet();
    if (typeof initSkyItemSheetUX === 'function') initSkyItemSheetUX();
    if (typeof initNumberWheelGuard === 'function') initNumberWheelGuard();
    // إخفاء شريط الترحيل الملتصق تلقائياً أثناء الكتابة على كيبورد الموبايل لمنع القفز أو التداخل
    (function initInvMobileKeyboardGuard() {
      const isTextField = (el) => el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') && !['checkbox', 'radio', 'hidden', 'button', 'submit', 'file'].includes(el.type);
      const isInteractive = (el) => el && el.closest && Boolean(el.closest('input, textarea, select, button, a, label, [role="button"], .sky-sel-panel, .sky-ipk-panel, .bank-card.is-clickable, .itm-row-card'));
      let baseH = window.visualViewport ? window.visualViewport.height : window.innerHeight;

      const recalibrateBase = () => {
        if (!isTextField(document.activeElement)) {
          baseH = window.visualViewport ? window.visualViewport.height : window.innerHeight;
          document.body.classList.remove('inv-kb-open');
        }
      };

      document.addEventListener('focusin', (ev) => {
        if (window.innerWidth < 960 && isTextField(ev.target)) {
          document.body.classList.add('inv-kb-open');
        }
      });
      document.addEventListener('focusout', () => {
        setTimeout(() => {
          if (!isTextField(document.activeElement)) recalibrateBase();
        }, 130);
      });
      if (window.visualViewport) {
        window.visualViewport.addEventListener('resize', () => {
          const curH = window.visualViewport.height;
          if (curH > baseH) baseH = curH;
          if (baseH - curH < 90 && !isTextField(document.activeElement)) {
            document.body.classList.remove('inv-kb-open');
          }
        });
      }
      window.addEventListener('orientationchange', () => setTimeout(recalibrateBase, 300));

      document.addEventListener('keydown', (ev) => {
        if (ev.key !== 'Enter') return;
        const t = ev.target;
        if (!isTextField(t) || t.tagName === 'TEXTAREA') return;
        if (t.hasAttribute('onkeydown') || ['login-email', 'login-pass', 'inv-qty', 'inv-price', 'inv-total', 'inv-discount'].includes(t.id)) return;
        t.blur();
      });

      document.addEventListener('touchstart', (ev) => {
        if (window.innerWidth >= 960) return;
        const act = document.activeElement;
        if (!isTextField(act)) return;
        if (!isInteractive(ev.target)) act.blur();
      }, { passive: true });

      ['rcp-syp', 'rcp-usd', 'rcp-inject-amt', 'rcp-disc', 'rcp-notes',
       'pay-syp', 'pay-usd', 'pay-disc', 'pay-notes',
       'ex-from-amt', 'ex-to-amt', 'ex-deal-rate', 'ex-notes',
       'dsc-amt', 'dsc-notes', 'bd-amt', 'bd-reason', 'bdr-amt', 'bdr-notes',
       'opn-cash-amt', 'opn-pt-amt', 'rec-cash-actual', 'rec-st-actual', 'dmg-qty'].forEach(id => {
        const el = document.getElementById(id);
        if (el && !el.getAttribute('enterkeyhint')) el.setAttribute('enterkeyhint', 'done');
      });
    })();

    try {
      const _cu = new URL(window.location.href);
      if (_cu.searchParams.has('_v') || _cu.searchParams.has('_t')) {
        _cu.searchParams.delete('_v');
        _cu.searchParams.delete('_t');
        history.replaceState(null, '', _cu.pathname + (_cu.search || '') + (_cu.hash || ''));
      }
    } catch {}

    // v80: حارس صارم لتطابق إصدار الصفحة المخزّنة مع app.js (يكتشف حتى صفحات HTML القديمة بلا وسم إصدار)
    function checkStrictHtmlVersionAlignment() {
      const htmlVer = Number(window.__appHtmlVersion || 0);
      const guardVer = Number(window.__appGuardVersion || 0);
      if (htmlVer !== APP_VERSION_NUM || guardVer < APP_GUARD_VERSION) {
        if (typeof window.__hideBootSplash === 'function') window.__hideBootSplash();
        const detail = htmlVer > 0
          ? `إصدار الصفحة المخزّنة (v${htmlVer}) لا يطابق الكود البرمجي (v${APP_VERSION_NUM}).`
          : `الصفحة المفتوحة من نسخة قديمة مخزّنة في المتصفح ولا تطابق الإصدار الحالي (v${APP_VERSION_NUM}).`;
        showVersionMismatchLockModal(detail);
        return false;
      }
      return true;
    }

    const __htmlVerAligned = checkStrictHtmlVersionAlignment();

    if (__htmlVerAligned) {
      if (typeof initSessionKeepAlive === 'function') initSessionKeepAlive();
      if (typeof syncAppVersionUi === 'function') syncAppVersionUi();
      if (typeof scheduleHtml2CanvasBackgroundPreload === 'function') scheduleHtml2CanvasBackgroundPreload();
    }

    // Auto-login if saved
    (async function autoBoot() {
      if (!checkStrictHtmlVersionAlignment()) return;
      try {
        localStorage.removeItem('sky_pos_pass');
        const su = localStorage.getItem('sky_pos_user');
        if (su) document.getElementById('login-email').value = su;
        if (!initClient()) {
          await ensureSupabaseSdkLoaded();
        }
        if (initClient()) {
          const { data: { session } } = await sb.auth.getSession();
          if (session?.user) {
            await enterApp(session.user);
            return;
          }
          if (typeof fetchPublicSupportPhone === 'function') fetchPublicSupportPhone();
        }
      } catch {}
      if (typeof window.__hideBootSplash === 'function') window.__hideBootSplash();
    })();
