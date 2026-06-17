import { injectQuery as __vite__injectQuery } from "/@vite/client";import { createHotContext as __vite__createHotContext } from "/@vite/client";import.meta.hot = __vite__createHotContext("/chunk-KQ5IWKAV.js");import {
  formatCurrency
} from "/chunk-B4UNISLR.js";
import {
  FormDialogShell
} from "/chunk-JUIXI2YY.js";
import {
  LanguageService
} from "/chunk-K7XFENAV.js";
import {
  ApiService
} from "/chunk-UTHUK5UV.js";
import "/chunk-Y5RQAIA6.js";

// src/app/features/treasury/treasury.ts
import { DatePipe as DatePipe2 } from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_common.js?v=94389364";
import { Component as Component6, computed, inject as inject6, signal as signal5 } from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_core.js?v=94389364";
import { FormsModule as FormsModule5 } from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_forms.js?v=94389364";
import { MatButtonModule as MatButtonModule5 } from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_material_button.js?v=94389364";
import { MatDialog, MatDialogModule } from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_material_dialog.js?v=94389364";
import { MatIconModule } from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_material_icon.js?v=94389364";
import { MatMenuModule } from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_material_menu.js?v=94389364";
import { MatOptionModule } from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_material_core.js?v=94389364";
import { MatProgressBarModule } from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_material_progress-bar.js?v=94389364";
import { MatSelectModule } from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_material_select.js?v=94389364";
import { MatSnackBar, MatSnackBarModule } from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_material_snack-bar.js?v=94389364";
import { MatTooltipModule } from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_material_tooltip.js?v=94389364";
import { TranslatePipe as TranslatePipe6, TranslateService } from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@ngx-translate_core.js?v=94389364";
import { forkJoin, of } from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/rxjs.js?v=94389364";
import { catchError, finalize as finalize5, switchMap, tap as tap2 } from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/rxjs_operators.js?v=140736fe";

// src/app/features/treasury/components/treasury-deposit-dialog/treasury-deposit-dialog.ts
import { Component, inject as inject2, signal } from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_core.js?v=94389364";
import { FormsModule } from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_forms.js?v=94389364";
import { MatButtonModule } from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_material_button.js?v=94389364";
import { MAT_DIALOG_DATA, MatDialogRef } from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_material_dialog.js?v=94389364";
import { MatFormFieldModule } from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_material_form-field.js?v=94389364";
import { MatInputModule } from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_material_input.js?v=94389364";
import { MatProgressSpinnerModule } from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_material_progress-spinner.js?v=94389364";
import { TranslatePipe } from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@ngx-translate_core.js?v=94389364";
import { finalize } from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/rxjs.js?v=94389364";

// src/app/features/treasury/services/treasury.service.ts
import { Injectable, inject } from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_core.js?v=94389364";
import { map, tap } from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/rxjs.js?v=94389364";

// src/app/features/treasury/utils/treasury-api.util.ts
function readNumber(value, fallback = 0) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}
function readString(value, fallback = "") {
  return typeof value === "string" ? value : fallback;
}
function readOptionalString(value) {
  if (value == null) {
    return null;
  }
  return typeof value === "string" ? value : null;
}
function normalizeTreasuryTransaction(raw) {
  const row = raw ?? {};
  return {
    treasuryTransactionId: readNumber(row["treasuryTransactionId"] ?? row["TreasuryTransactionId"]),
    transactionType: readString(row["transactionType"] ?? row["TransactionType"], "ManualDeposit"),
    referenceNumber: readString(row["referenceNumber"] ?? row["ReferenceNumber"]),
    description: readString(row["description"] ?? row["Description"]),
    incomingAmount: readNumber(row["incomingAmount"] ?? row["IncomingAmount"]),
    outgoingAmount: readNumber(row["outgoingAmount"] ?? row["OutgoingAmount"]),
    balanceAfterTransaction: readNumber(row["balanceAfterTransaction"] ?? row["BalanceAfterTransaction"]),
    transactionDate: readString(row["transactionDate"] ?? row["TransactionDate"]),
    createdAt: readString(row["createdAt"] ?? row["CreatedAt"]),
    createdByUserId: readNumber(row["createdByUserId"] ?? row["CreatedByUserId"]),
    createdByUserName: readString(row["createdByUserName"] ?? row["CreatedByUserName"]),
    notes: readOptionalString(row["notes"] ?? row["Notes"])
  };
}
function normalizeTreasurySummary(raw) {
  const row = raw ?? {};
  return {
    currentBalance: readNumber(row["currentBalance"] ?? row["CurrentBalance"]),
    todayIncome: readNumber(row["todayIncome"] ?? row["TodayIncome"]),
    todayExpenses: readNumber(row["todayExpenses"] ?? row["TodayExpenses"]),
    totalIncome: readNumber(row["totalIncome"] ?? row["TotalIncome"]),
    totalExpenses: readNumber(row["totalExpenses"] ?? row["TotalExpenses"]),
    transactionsCount: readNumber(row["transactionsCount"] ?? row["TransactionsCount"]),
    hasOpeningBalance: Boolean(row["hasOpeningBalance"] ?? row["HasOpeningBalance"])
  };
}
function normalizeTreasuryPinStatus(raw) {
  const row = raw ?? {};
  return {
    hasPin: Boolean(row["hasPin"] ?? row["HasPin"])
  };
}
function buildTreasuryQueryParams(filter) {
  const params = {};
  if (filter.dateFrom) {
    params["dateFrom"] = filter.dateFrom;
  }
  if (filter.dateTo) {
    params["dateTo"] = filter.dateTo;
  }
  if (filter.transactionType && filter.transactionType !== "ALL") {
    params["transactionType"] = filter.transactionType;
  }
  if (filter.search?.trim()) {
    params["search"] = filter.search.trim();
  }
  return params;
}
function treasuryTypeLabelKey(type) {
  return `TREASURY.TYPES.${type.toUpperCase()}`;
}
function toCreateDepositPayload(request) {
  return {
    amount: request.amount,
    transactionDate: request.transactionDate || null,
    description: request.description,
    notes: request.notes || null
  };
}
function toCreateWithdrawalPayload(request) {
  return {
    amount: request.amount,
    transactionDate: request.transactionDate || null,
    reason: request.reason,
    notes: request.notes || null
  };
}
function toOpeningBalancePayload(request) {
  return {
    amount: request.amount,
    transactionDate: request.transactionDate || null,
    notes: request.notes || null
  };
}
function exportTreasuryCsv(transactions, summary, language) {
  const locale = language === "ar" ? "ar-EG" : "en-US";
  const headers = language === "ar" ? ["\u0627\u0644\u062A\u0627\u0631\u064A\u062E", "\u0627\u0644\u0646\u0648\u0639", "\u0627\u0644\u0645\u0631\u062C\u0639", "\u0627\u0644\u0648\u0635\u0641", "\u0648\u0627\u0631\u062F", "\u0635\u0627\u062F\u0631", "\u0627\u0644\u0631\u0635\u064A\u062F", "\u0628\u0648\u0627\u0633\u0637\u0629"] : ["Date", "Type", "Reference", "Description", "Incoming", "Outgoing", "Balance", "Created By"];
  const rows = transactions.map((transaction) => [
    new Date(transaction.transactionDate).toLocaleDateString(locale),
    transaction.transactionType,
    transaction.referenceNumber,
    transaction.description,
    transaction.incomingAmount.toFixed(2),
    transaction.outgoingAmount.toFixed(2),
    transaction.balanceAfterTransaction.toFixed(2),
    transaction.createdByUserName
  ]);
  const totalsRow = language === "ar" ? ["", "\u0627\u0644\u0625\u062C\u0645\u0627\u0644\u064A", "", "", summary.totalIncome.toFixed(2), summary.totalExpenses.toFixed(2), summary.currentBalance.toFixed(2), ""] : ["", "Totals", "", "", summary.totalIncome.toFixed(2), summary.totalExpenses.toFixed(2), summary.currentBalance.toFixed(2), ""];
  const csv = [headers, ...rows, totalsRow].map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(",")).join("\n");
  const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `treasury-statement-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.csv`;
  anchor.click();
  URL.revokeObjectURL(url);
}

// src/app/features/treasury/services/treasury.service.ts
import * as i0 from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_core.js?v=94389364";
var TreasuryService = class _TreasuryService {
  api = inject(ApiService);
  getPinStatus() {
    console.log("[TREASURY-DEBUG] TreasuryService.getPinStatus enter");
    return this.api.get("treasury/pin-status").pipe(tap((response) => console.log("[TREASURY-DEBUG] TreasuryService.getPinStatus raw", response)), map((response) => {
      const data = normalizeTreasuryPinStatus(this.unwrap(response, "getPinStatus"));
      console.log("[TREASURY-DEBUG] TreasuryService.getPinStatus normalized", data);
      return data;
    }));
  }
  verifyPin(pin) {
    return this.api.post("treasury/verify-pin", { pin }).pipe(map(() => void 0));
  }
  setPin(pin) {
    return this.api.post("treasury/set-pin", { pin }).pipe(map(() => void 0));
  }
  getSummary() {
    console.log("[TREASURY-DEBUG] TreasuryService.getSummary enter");
    return this.api.get("treasury/summary").pipe(tap((response) => console.log("[TREASURY-DEBUG] TreasuryService.getSummary raw", response)), map((response) => {
      const data = normalizeTreasurySummary(this.unwrap(response, "getSummary"));
      console.log("[TREASURY-DEBUG] TreasuryService.getSummary normalized", data);
      return data;
    }));
  }
  getTransactions(filter = {}) {
    const query = new URLSearchParams(buildTreasuryQueryParams(filter)).toString();
    const path = query ? `treasury/transactions?${query}` : "treasury/transactions";
    console.log("[TREASURY-DEBUG] TreasuryService.getTransactions enter", { path, filter });
    return this.api.get(path).pipe(tap((response) => console.log("[TREASURY-DEBUG] TreasuryService.getTransactions raw", response)), map((response) => {
      const rows = this.unwrap(response, "getTransactions");
      const data = Array.isArray(rows) ? rows.map(normalizeTreasuryTransaction) : [];
      console.log("[TREASURY-DEBUG] TreasuryService.getTransactions normalized count", data.length);
      return data;
    }));
  }
  createDeposit(request) {
    return this.api.post("treasury/deposit", toCreateDepositPayload(request)).pipe(map((response) => normalizeTreasuryTransaction(this.unwrap(response, "createDeposit"))));
  }
  createWithdrawal(request) {
    return this.api.post("treasury/withdraw", toCreateWithdrawalPayload(request)).pipe(map((response) => normalizeTreasuryTransaction(this.unwrap(response, "createWithdrawal"))));
  }
  setOpeningBalance(request) {
    return this.api.post("treasury/opening-balance", toOpeningBalancePayload(request)).pipe(map((response) => normalizeTreasuryTransaction(this.unwrap(response, "setOpeningBalance"))));
  }
  unwrap(response, caller) {
    console.log("[TREASURY-DEBUG] TreasuryService.unwrap", { caller, success: response.success, message: response.message });
    if (!response.success || response.data == null) {
      const error = new Error(response.message || "Treasury request failed.");
      console.error("[TREASURY-DEBUG] TreasuryService.unwrap throw", { caller, error });
      throw error;
    }
    return response.data;
  }
  static \u0275fac = function TreasuryService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TreasuryService)();
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({ token: _TreasuryService, factory: _TreasuryService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(TreasuryService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

// src/app/features/treasury/components/treasury-deposit-dialog/treasury-deposit-dialog.ts
import * as i02 from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_core.js?v=94389364";
import * as i1 from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_forms.js?v=94389364";
import * as i2 from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_cdk_bidi.js?v=94389364";
import * as i3 from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_material_button.js?v=94389364";
import * as i4 from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_material_form-field.js?v=94389364";
import * as i5 from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_material_input.js?v=94389364";
import * as i6 from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_cdk_text-field.js?v=94389364";
import * as i7 from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_material_progress-spinner.js?v=94389364";
function TreasuryDepositDialog_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "p", 7);
    i02.\u0275\u0275text(1);
    i02.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275advance();
    i02.\u0275\u0275textInterpolate(ctx_r0.errorMessage());
  }
}
function TreasuryDepositDialog_Conditional_30_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275element(0, "mat-spinner", 11);
  }
}
function TreasuryDepositDialog_Conditional_31_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275text(0);
    i02.\u0275\u0275pipe(1, "translate");
  }
  if (rf & 2) {
    i02.\u0275\u0275textInterpolate1(" ", i02.\u0275\u0275pipeBind1(1, 1, "TREASURY.DEPOSIT.SUBMIT"), " ");
  }
}
var TreasuryDepositDialog = class _TreasuryDepositDialog {
  dialogRef = inject2(MatDialogRef);
  treasuryService = inject2(TreasuryService);
  data = inject2(MAT_DIALOG_DATA);
  amount = signal(null, ...ngDevMode ? [{ debugName: "amount" }] : []);
  transactionDate = signal((/* @__PURE__ */ new Date()).toISOString().slice(0, 10), ...ngDevMode ? [{ debugName: "transactionDate" }] : []);
  description = signal("", ...ngDevMode ? [{ debugName: "description" }] : []);
  notes = signal("", ...ngDevMode ? [{ debugName: "notes" }] : []);
  submitting = signal(false, ...ngDevMode ? [{ debugName: "submitting" }] : []);
  errorMessage = signal("", ...ngDevMode ? [{ debugName: "errorMessage" }] : []);
  close() {
    this.dialogRef.close({ saved: false });
  }
  submit() {
    const amount = this.amount();
    if (this.submitting() || amount == null || amount <= 0 || !this.description().trim()) {
      return;
    }
    this.submitting.set(true);
    this.errorMessage.set("");
    this.treasuryService.createDeposit({
      amount,
      transactionDate: this.transactionDate(),
      description: this.description().trim(),
      notes: this.notes().trim() || void 0
    }).pipe(finalize(() => this.submitting.set(false))).subscribe({
      next: () => this.dialogRef.close({ saved: true }),
      error: (error) => this.errorMessage.set(error.message)
    });
  }
  static \u0275fac = function TreasuryDepositDialog_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TreasuryDepositDialog)();
  };
  static \u0275cmp = /* @__PURE__ */ i02.\u0275\u0275defineComponent({ type: _TreasuryDepositDialog, selectors: [["app-treasury-deposit-dialog"]], decls: 32, vars: 28, consts: [[3, "closed", "title", "subtitle"], [1, "treasury-form-dialog", 3, "ngSubmit"], ["appearance", "outline", 1, "treasury-form-dialog__field"], ["matInput", "", "type", "number", "min", "0.01", "step", "0.01", "name", "amount", "required", "", 3, "ngModelChange", "ngModel"], ["matInput", "", "type", "date", "name", "date", "required", "", 3, "ngModelChange", "ngModel"], ["matInput", "", "name", "description", "required", "", 3, "ngModelChange", "ngModel"], ["matInput", "", "rows", "3", "name", "notes", 3, "ngModelChange", "ngModel"], [1, "treasury-form-dialog__error"], [1, "treasury-form-dialog__actions"], ["type", "button", "mat-stroked-button", "", 3, "click"], ["type", "submit", "mat-flat-button", "", "color", "primary", 3, "disabled"], ["diameter", "18"]], template: function TreasuryDepositDialog_Template(rf, ctx) {
    if (rf & 1) {
      i02.\u0275\u0275elementStart(0, "provall-form-dialog-shell", 0);
      i02.\u0275\u0275pipe(1, "translate");
      i02.\u0275\u0275pipe(2, "translate");
      i02.\u0275\u0275listener("closed", function TreasuryDepositDialog_Template_provall_form_dialog_shell_closed_0_listener() {
        return ctx.close();
      });
      i02.\u0275\u0275elementStart(3, "form", 1);
      i02.\u0275\u0275listener("ngSubmit", function TreasuryDepositDialog_Template_form_ngSubmit_3_listener() {
        return ctx.submit();
      });
      i02.\u0275\u0275elementStart(4, "mat-form-field", 2)(5, "mat-label");
      i02.\u0275\u0275text(6);
      i02.\u0275\u0275pipe(7, "translate");
      i02.\u0275\u0275elementEnd();
      i02.\u0275\u0275elementStart(8, "input", 3);
      i02.\u0275\u0275listener("ngModelChange", function TreasuryDepositDialog_Template_input_ngModelChange_8_listener($event) {
        return ctx.amount.set($event === "" ? null : +$event);
      });
      i02.\u0275\u0275elementEnd()();
      i02.\u0275\u0275elementStart(9, "mat-form-field", 2)(10, "mat-label");
      i02.\u0275\u0275text(11);
      i02.\u0275\u0275pipe(12, "translate");
      i02.\u0275\u0275elementEnd();
      i02.\u0275\u0275elementStart(13, "input", 4);
      i02.\u0275\u0275listener("ngModelChange", function TreasuryDepositDialog_Template_input_ngModelChange_13_listener($event) {
        return ctx.transactionDate.set($event);
      });
      i02.\u0275\u0275elementEnd()();
      i02.\u0275\u0275elementStart(14, "mat-form-field", 2)(15, "mat-label");
      i02.\u0275\u0275text(16);
      i02.\u0275\u0275pipe(17, "translate");
      i02.\u0275\u0275elementEnd();
      i02.\u0275\u0275elementStart(18, "input", 5);
      i02.\u0275\u0275listener("ngModelChange", function TreasuryDepositDialog_Template_input_ngModelChange_18_listener($event) {
        return ctx.description.set($event);
      });
      i02.\u0275\u0275elementEnd()();
      i02.\u0275\u0275elementStart(19, "mat-form-field", 2)(20, "mat-label");
      i02.\u0275\u0275text(21);
      i02.\u0275\u0275pipe(22, "translate");
      i02.\u0275\u0275elementEnd();
      i02.\u0275\u0275elementStart(23, "textarea", 6);
      i02.\u0275\u0275listener("ngModelChange", function TreasuryDepositDialog_Template_textarea_ngModelChange_23_listener($event) {
        return ctx.notes.set($event);
      });
      i02.\u0275\u0275elementEnd()();
      i02.\u0275\u0275conditionalCreate(24, TreasuryDepositDialog_Conditional_24_Template, 2, 1, "p", 7);
      i02.\u0275\u0275elementStart(25, "div", 8)(26, "button", 9);
      i02.\u0275\u0275listener("click", function TreasuryDepositDialog_Template_button_click_26_listener() {
        return ctx.close();
      });
      i02.\u0275\u0275text(27);
      i02.\u0275\u0275pipe(28, "translate");
      i02.\u0275\u0275elementEnd();
      i02.\u0275\u0275elementStart(29, "button", 10);
      i02.\u0275\u0275conditionalCreate(30, TreasuryDepositDialog_Conditional_30_Template, 1, 0, "mat-spinner", 11)(31, TreasuryDepositDialog_Conditional_31_Template, 2, 3);
      i02.\u0275\u0275elementEnd()()()();
    }
    if (rf & 2) {
      i02.\u0275\u0275property("title", i02.\u0275\u0275pipeBind1(1, 14, "TREASURY.DEPOSIT.TITLE"))("subtitle", i02.\u0275\u0275pipeBind1(2, 16, "TREASURY.DEPOSIT.SUBTITLE"));
      i02.\u0275\u0275advance(6);
      i02.\u0275\u0275textInterpolate(i02.\u0275\u0275pipeBind1(7, 18, "TREASURY.FORM.AMOUNT"));
      i02.\u0275\u0275advance(2);
      i02.\u0275\u0275property("ngModel", ctx.amount());
      i02.\u0275\u0275advance(3);
      i02.\u0275\u0275textInterpolate(i02.\u0275\u0275pipeBind1(12, 20, "TREASURY.FORM.DATE"));
      i02.\u0275\u0275advance(2);
      i02.\u0275\u0275property("ngModel", ctx.transactionDate());
      i02.\u0275\u0275advance(3);
      i02.\u0275\u0275textInterpolate(i02.\u0275\u0275pipeBind1(17, 22, "TREASURY.FORM.DESCRIPTION"));
      i02.\u0275\u0275advance(2);
      i02.\u0275\u0275property("ngModel", ctx.description());
      i02.\u0275\u0275advance(3);
      i02.\u0275\u0275textInterpolate(i02.\u0275\u0275pipeBind1(22, 24, "TREASURY.FORM.NOTES"));
      i02.\u0275\u0275advance(2);
      i02.\u0275\u0275property("ngModel", ctx.notes());
      i02.\u0275\u0275advance();
      i02.\u0275\u0275conditional(ctx.errorMessage() ? 24 : -1);
      i02.\u0275\u0275advance(3);
      i02.\u0275\u0275textInterpolate(i02.\u0275\u0275pipeBind1(28, 26, "TREASURY.ACTIONS.CANCEL"));
      i02.\u0275\u0275advance(2);
      i02.\u0275\u0275property("disabled", ctx.submitting());
      i02.\u0275\u0275advance();
      i02.\u0275\u0275conditional(ctx.submitting() ? 30 : 31);
    }
  }, dependencies: [
    FormsModule,
    i1.\u0275NgNoValidate,
    i1.NgSelectOption,
    i1.\u0275NgSelectMultipleOption,
    i1.DefaultValueAccessor,
    i1.NumberValueAccessor,
    i1.RangeValueAccessor,
    i1.CheckboxControlValueAccessor,
    i1.SelectControlValueAccessor,
    i1.SelectMultipleControlValueAccessor,
    i1.RadioControlValueAccessor,
    i1.NgControlStatus,
    i1.NgControlStatusGroup,
    i1.RequiredValidator,
    i1.MinLengthValidator,
    i1.MaxLengthValidator,
    i1.PatternValidator,
    i1.CheckboxRequiredValidator,
    i1.EmailValidator,
    i1.MinValidator,
    i1.MaxValidator,
    i1.NgModel,
    i1.NgModelGroup,
    i1.NgForm,
    MatButtonModule,
    i2.Dir,
    i3.MatButton,
    i3.MatMiniFabButton,
    i3.MatIconButton,
    i3.MatFabButton,
    MatFormFieldModule,
    i4.MatFormField,
    i4.MatLabel,
    i4.MatHint,
    i4.MatError,
    i4.MatPrefix,
    i4.MatSuffix,
    MatInputModule,
    i5.MatInput,
    i6.CdkAutofill,
    i6.CdkTextareaAutosize,
    MatProgressSpinnerModule,
    i7.MatProgressSpinner,
    FormDialogShell,
    TranslatePipe
  ], styles: ["\n\n.treasury-form-dialog[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 0.75rem;\n  padding: 0 1.5rem 1.5rem;\n}\n.treasury-form-dialog__field[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.treasury-form-dialog__error[_ngcontent-%COMP%] {\n  margin: 0;\n  color: var(--provall-danger, #b42318);\n  font-size: var(--provall-font-label);\n}\n.treasury-form-dialog__actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: 0.5rem;\n  margin-top: 0.5rem;\n}\n/*# sourceMappingURL=treasury-deposit-dialog.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i02.\u0275setClassMetadata(TreasuryDepositDialog, [{
    type: Component,
    args: [{ selector: "app-treasury-deposit-dialog", imports: [
      FormsModule,
      MatButtonModule,
      MatFormFieldModule,
      MatInputModule,
      MatProgressSpinnerModule,
      TranslatePipe,
      FormDialogShell
    ], template: `<provall-form-dialog-shell
  [title]="'TREASURY.DEPOSIT.TITLE' | translate"
  [subtitle]="'TREASURY.DEPOSIT.SUBTITLE' | translate"
  (closed)="close()"
>
  <form class="treasury-form-dialog" (ngSubmit)="submit()">
    <mat-form-field appearance="outline" class="treasury-form-dialog__field">
      <mat-label>{{ 'TREASURY.FORM.AMOUNT' | translate }}</mat-label>
      <input
        matInput
        type="number"
        min="0.01"
        step="0.01"
        [ngModel]="amount()"
        (ngModelChange)="amount.set($event === '' ? null : +$event)"
        name="amount"
        required
      />
    </mat-form-field>

    <mat-form-field appearance="outline" class="treasury-form-dialog__field">
      <mat-label>{{ 'TREASURY.FORM.DATE' | translate }}</mat-label>
      <input matInput type="date" [ngModel]="transactionDate()" (ngModelChange)="transactionDate.set($event)" name="date" required />
    </mat-form-field>

    <mat-form-field appearance="outline" class="treasury-form-dialog__field">
      <mat-label>{{ 'TREASURY.FORM.DESCRIPTION' | translate }}</mat-label>
      <input matInput [ngModel]="description()" (ngModelChange)="description.set($event)" name="description" required />
    </mat-form-field>

    <mat-form-field appearance="outline" class="treasury-form-dialog__field">
      <mat-label>{{ 'TREASURY.FORM.NOTES' | translate }}</mat-label>
      <textarea matInput rows="3" [ngModel]="notes()" (ngModelChange)="notes.set($event)" name="notes"></textarea>
    </mat-form-field>

    @if (errorMessage()) {
      <p class="treasury-form-dialog__error">{{ errorMessage() }}</p>
    }

    <div class="treasury-form-dialog__actions">
      <button type="button" mat-stroked-button (click)="close()">{{ 'TREASURY.ACTIONS.CANCEL' | translate }}</button>
      <button type="submit" mat-flat-button color="primary" [disabled]="submitting()">
        @if (submitting()) { <mat-spinner diameter="18"></mat-spinner> } @else { {{ 'TREASURY.DEPOSIT.SUBMIT' | translate }} }
      </button>
    </div>
  </form>
</provall-form-dialog-shell>
`, styles: ["/* src/app/features/treasury/components/treasury-deposit-dialog/treasury-deposit-dialog.scss */\n.treasury-form-dialog {\n  display: grid;\n  gap: 0.75rem;\n  padding: 0 1.5rem 1.5rem;\n}\n.treasury-form-dialog__field {\n  width: 100%;\n}\n.treasury-form-dialog__error {\n  margin: 0;\n  color: var(--provall-danger, #b42318);\n  font-size: var(--provall-font-label);\n}\n.treasury-form-dialog__actions {\n  display: flex;\n  justify-content: flex-end;\n  gap: 0.5rem;\n  margin-top: 0.5rem;\n}\n/*# sourceMappingURL=treasury-deposit-dialog.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i02.\u0275setClassDebugInfo(TreasuryDepositDialog, { className: "TreasuryDepositDialog", filePath: "src/app/features/treasury/components/treasury-deposit-dialog/treasury-deposit-dialog.ts", lineNumber: 32 });
})();
(() => {
  const id = "src%2Fapp%2Ffeatures%2Ftreasury%2Fcomponents%2Ftreasury-deposit-dialog%2Ftreasury-deposit-dialog.ts%40TreasuryDepositDialog";
  function TreasuryDepositDialog_HmrLoad(t) {
    import(
      /* @vite-ignore */
      __vite__injectQuery(i02.\u0275\u0275getReplaceMetadataURL(id, t, import.meta.url), 'import')
    ).then((m) => m.default && i02.\u0275\u0275replaceMetadata(TreasuryDepositDialog, m.default, [i02, i1, i2, i3, i4, i5, i6, i7], [FormsModule, MatButtonModule, MatFormFieldModule, MatInputModule, MatProgressSpinnerModule, FormDialogShell, TranslatePipe, Component], import.meta, id));
  }
  (typeof ngDevMode === "undefined" || ngDevMode) && TreasuryDepositDialog_HmrLoad(Date.now());
  (typeof ngDevMode === "undefined" || ngDevMode) && (import.meta.hot && import.meta.hot.on("angular:component-update", (d) => d.id === id && TreasuryDepositDialog_HmrLoad(d.timestamp)));
})();

// src/app/features/treasury/components/treasury-opening-balance-dialog/treasury-opening-balance-dialog.ts
import { Component as Component2, inject as inject3, signal as signal2 } from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_core.js?v=94389364";
import { FormsModule as FormsModule2 } from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_forms.js?v=94389364";
import { MatButtonModule as MatButtonModule2 } from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_material_button.js?v=94389364";
import { MAT_DIALOG_DATA as MAT_DIALOG_DATA2, MatDialogRef as MatDialogRef2 } from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_material_dialog.js?v=94389364";
import { MatFormFieldModule as MatFormFieldModule2 } from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_material_form-field.js?v=94389364";
import { MatInputModule as MatInputModule2 } from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_material_input.js?v=94389364";
import { MatProgressSpinnerModule as MatProgressSpinnerModule2 } from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_material_progress-spinner.js?v=94389364";
import { TranslatePipe as TranslatePipe2 } from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@ngx-translate_core.js?v=94389364";
import { finalize as finalize2 } from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/rxjs.js?v=94389364";
import * as i03 from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_core.js?v=94389364";
import * as i12 from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_forms.js?v=94389364";
import * as i22 from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_cdk_bidi.js?v=94389364";
import * as i32 from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_material_button.js?v=94389364";
import * as i42 from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_material_form-field.js?v=94389364";
import * as i52 from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_material_input.js?v=94389364";
import * as i62 from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_cdk_text-field.js?v=94389364";
import * as i72 from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_material_progress-spinner.js?v=94389364";
function TreasuryOpeningBalanceDialog_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    i03.\u0275\u0275elementStart(0, "p", 6);
    i03.\u0275\u0275text(1);
    i03.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = i03.\u0275\u0275nextContext();
    i03.\u0275\u0275advance();
    i03.\u0275\u0275textInterpolate(ctx_r0.errorMessage());
  }
}
function TreasuryOpeningBalanceDialog_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    i03.\u0275\u0275element(0, "mat-spinner", 10);
  }
}
function TreasuryOpeningBalanceDialog_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    i03.\u0275\u0275text(0);
    i03.\u0275\u0275pipe(1, "translate");
  }
  if (rf & 2) {
    i03.\u0275\u0275textInterpolate1(" ", i03.\u0275\u0275pipeBind1(1, 1, "TREASURY.OPENING.SUBMIT"), " ");
  }
}
var TreasuryOpeningBalanceDialog = class _TreasuryOpeningBalanceDialog {
  dialogRef = inject3(MatDialogRef2);
  treasuryService = inject3(TreasuryService);
  data = inject3(MAT_DIALOG_DATA2);
  amount = signal2(null, ...ngDevMode ? [{ debugName: "amount" }] : []);
  transactionDate = signal2((/* @__PURE__ */ new Date()).toISOString().slice(0, 10), ...ngDevMode ? [{ debugName: "transactionDate" }] : []);
  notes = signal2("", ...ngDevMode ? [{ debugName: "notes" }] : []);
  submitting = signal2(false, ...ngDevMode ? [{ debugName: "submitting" }] : []);
  errorMessage = signal2("", ...ngDevMode ? [{ debugName: "errorMessage" }] : []);
  close() {
    this.dialogRef.close({ saved: false });
  }
  submit() {
    const amount = this.amount();
    if (this.submitting() || amount == null || amount < 0) {
      return;
    }
    this.submitting.set(true);
    this.errorMessage.set("");
    this.treasuryService.setOpeningBalance({
      amount,
      transactionDate: this.transactionDate(),
      notes: this.notes().trim() || void 0
    }).pipe(finalize2(() => this.submitting.set(false))).subscribe({
      next: () => this.dialogRef.close({ saved: true }),
      error: (error) => this.errorMessage.set(error.message)
    });
  }
  static \u0275fac = function TreasuryOpeningBalanceDialog_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TreasuryOpeningBalanceDialog)();
  };
  static \u0275cmp = /* @__PURE__ */ i03.\u0275\u0275defineComponent({ type: _TreasuryOpeningBalanceDialog, selectors: [["app-treasury-opening-balance-dialog"]], decls: 27, vars: 24, consts: [[3, "closed", "title", "subtitle"], [1, "treasury-form-dialog", 3, "ngSubmit"], ["appearance", "outline", 1, "treasury-form-dialog__field"], ["matInput", "", "type", "number", "min", "0", "step", "0.01", "name", "amount", "required", "", 3, "ngModelChange", "ngModel"], ["matInput", "", "type", "date", "name", "date", "required", "", 3, "ngModelChange", "ngModel"], ["matInput", "", "rows", "3", "name", "notes", 3, "ngModelChange", "ngModel"], [1, "treasury-form-dialog__error"], [1, "treasury-form-dialog__actions"], ["type", "button", "mat-stroked-button", "", 3, "click"], ["type", "submit", "mat-flat-button", "", "color", "primary", 3, "disabled"], ["diameter", "18"]], template: function TreasuryOpeningBalanceDialog_Template(rf, ctx) {
    if (rf & 1) {
      i03.\u0275\u0275elementStart(0, "provall-form-dialog-shell", 0);
      i03.\u0275\u0275pipe(1, "translate");
      i03.\u0275\u0275pipe(2, "translate");
      i03.\u0275\u0275listener("closed", function TreasuryOpeningBalanceDialog_Template_provall_form_dialog_shell_closed_0_listener() {
        return ctx.close();
      });
      i03.\u0275\u0275elementStart(3, "form", 1);
      i03.\u0275\u0275listener("ngSubmit", function TreasuryOpeningBalanceDialog_Template_form_ngSubmit_3_listener() {
        return ctx.submit();
      });
      i03.\u0275\u0275elementStart(4, "mat-form-field", 2)(5, "mat-label");
      i03.\u0275\u0275text(6);
      i03.\u0275\u0275pipe(7, "translate");
      i03.\u0275\u0275elementEnd();
      i03.\u0275\u0275elementStart(8, "input", 3);
      i03.\u0275\u0275listener("ngModelChange", function TreasuryOpeningBalanceDialog_Template_input_ngModelChange_8_listener($event) {
        return ctx.amount.set($event === "" ? null : +$event);
      });
      i03.\u0275\u0275elementEnd()();
      i03.\u0275\u0275elementStart(9, "mat-form-field", 2)(10, "mat-label");
      i03.\u0275\u0275text(11);
      i03.\u0275\u0275pipe(12, "translate");
      i03.\u0275\u0275elementEnd();
      i03.\u0275\u0275elementStart(13, "input", 4);
      i03.\u0275\u0275listener("ngModelChange", function TreasuryOpeningBalanceDialog_Template_input_ngModelChange_13_listener($event) {
        return ctx.transactionDate.set($event);
      });
      i03.\u0275\u0275elementEnd()();
      i03.\u0275\u0275elementStart(14, "mat-form-field", 2)(15, "mat-label");
      i03.\u0275\u0275text(16);
      i03.\u0275\u0275pipe(17, "translate");
      i03.\u0275\u0275elementEnd();
      i03.\u0275\u0275elementStart(18, "textarea", 5);
      i03.\u0275\u0275listener("ngModelChange", function TreasuryOpeningBalanceDialog_Template_textarea_ngModelChange_18_listener($event) {
        return ctx.notes.set($event);
      });
      i03.\u0275\u0275elementEnd()();
      i03.\u0275\u0275conditionalCreate(19, TreasuryOpeningBalanceDialog_Conditional_19_Template, 2, 1, "p", 6);
      i03.\u0275\u0275elementStart(20, "div", 7)(21, "button", 8);
      i03.\u0275\u0275listener("click", function TreasuryOpeningBalanceDialog_Template_button_click_21_listener() {
        return ctx.close();
      });
      i03.\u0275\u0275text(22);
      i03.\u0275\u0275pipe(23, "translate");
      i03.\u0275\u0275elementEnd();
      i03.\u0275\u0275elementStart(24, "button", 9);
      i03.\u0275\u0275conditionalCreate(25, TreasuryOpeningBalanceDialog_Conditional_25_Template, 1, 0, "mat-spinner", 10)(26, TreasuryOpeningBalanceDialog_Conditional_26_Template, 2, 3);
      i03.\u0275\u0275elementEnd()()()();
    }
    if (rf & 2) {
      i03.\u0275\u0275property("title", i03.\u0275\u0275pipeBind1(1, 12, "TREASURY.OPENING.TITLE"))("subtitle", i03.\u0275\u0275pipeBind1(2, 14, "TREASURY.OPENING.SUBTITLE"));
      i03.\u0275\u0275advance(6);
      i03.\u0275\u0275textInterpolate(i03.\u0275\u0275pipeBind1(7, 16, "TREASURY.FORM.OPENING_BALANCE"));
      i03.\u0275\u0275advance(2);
      i03.\u0275\u0275property("ngModel", ctx.amount());
      i03.\u0275\u0275advance(3);
      i03.\u0275\u0275textInterpolate(i03.\u0275\u0275pipeBind1(12, 18, "TREASURY.FORM.DATE"));
      i03.\u0275\u0275advance(2);
      i03.\u0275\u0275property("ngModel", ctx.transactionDate());
      i03.\u0275\u0275advance(3);
      i03.\u0275\u0275textInterpolate(i03.\u0275\u0275pipeBind1(17, 20, "TREASURY.FORM.NOTES"));
      i03.\u0275\u0275advance(2);
      i03.\u0275\u0275property("ngModel", ctx.notes());
      i03.\u0275\u0275advance();
      i03.\u0275\u0275conditional(ctx.errorMessage() ? 19 : -1);
      i03.\u0275\u0275advance(3);
      i03.\u0275\u0275textInterpolate(i03.\u0275\u0275pipeBind1(23, 22, "TREASURY.ACTIONS.CANCEL"));
      i03.\u0275\u0275advance(2);
      i03.\u0275\u0275property("disabled", ctx.submitting());
      i03.\u0275\u0275advance();
      i03.\u0275\u0275conditional(ctx.submitting() ? 25 : 26);
    }
  }, dependencies: [
    FormsModule2,
    i12.\u0275NgNoValidate,
    i12.NgSelectOption,
    i12.\u0275NgSelectMultipleOption,
    i12.DefaultValueAccessor,
    i12.NumberValueAccessor,
    i12.RangeValueAccessor,
    i12.CheckboxControlValueAccessor,
    i12.SelectControlValueAccessor,
    i12.SelectMultipleControlValueAccessor,
    i12.RadioControlValueAccessor,
    i12.NgControlStatus,
    i12.NgControlStatusGroup,
    i12.RequiredValidator,
    i12.MinLengthValidator,
    i12.MaxLengthValidator,
    i12.PatternValidator,
    i12.CheckboxRequiredValidator,
    i12.EmailValidator,
    i12.MinValidator,
    i12.MaxValidator,
    i12.NgModel,
    i12.NgModelGroup,
    i12.NgForm,
    MatButtonModule2,
    i22.Dir,
    i32.MatButton,
    i32.MatMiniFabButton,
    i32.MatIconButton,
    i32.MatFabButton,
    MatFormFieldModule2,
    i42.MatFormField,
    i42.MatLabel,
    i42.MatHint,
    i42.MatError,
    i42.MatPrefix,
    i42.MatSuffix,
    MatInputModule2,
    i52.MatInput,
    i62.CdkAutofill,
    i62.CdkTextareaAutosize,
    MatProgressSpinnerModule2,
    i72.MatProgressSpinner,
    FormDialogShell,
    TranslatePipe2
  ], styles: ["\n\n.treasury-form-dialog[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 0.75rem;\n  padding: 0 1.5rem 1.5rem;\n}\n.treasury-form-dialog__field[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.treasury-form-dialog__error[_ngcontent-%COMP%] {\n  margin: 0;\n  color: var(--provall-danger, #b42318);\n  font-size: var(--provall-font-label);\n}\n.treasury-form-dialog__actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: 0.5rem;\n  margin-top: 0.5rem;\n}\n/*# sourceMappingURL=treasury-opening-balance-dialog.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i03.\u0275setClassMetadata(TreasuryOpeningBalanceDialog, [{
    type: Component2,
    args: [{ selector: "app-treasury-opening-balance-dialog", imports: [
      FormsModule2,
      MatButtonModule2,
      MatFormFieldModule2,
      MatInputModule2,
      MatProgressSpinnerModule2,
      TranslatePipe2,
      FormDialogShell
    ], template: `<provall-form-dialog-shell
  [title]="'TREASURY.OPENING.TITLE' | translate"
  [subtitle]="'TREASURY.OPENING.SUBTITLE' | translate"
  (closed)="close()"
>
  <form class="treasury-form-dialog" (ngSubmit)="submit()">
    <mat-form-field appearance="outline" class="treasury-form-dialog__field">
      <mat-label>{{ 'TREASURY.FORM.OPENING_BALANCE' | translate }}</mat-label>
      <input
        matInput
        type="number"
        min="0"
        step="0.01"
        [ngModel]="amount()"
        (ngModelChange)="amount.set($event === '' ? null : +$event)"
        name="amount"
        required
      />
    </mat-form-field>

    <mat-form-field appearance="outline" class="treasury-form-dialog__field">
      <mat-label>{{ 'TREASURY.FORM.DATE' | translate }}</mat-label>
      <input matInput type="date" [ngModel]="transactionDate()" (ngModelChange)="transactionDate.set($event)" name="date" required />
    </mat-form-field>

    <mat-form-field appearance="outline" class="treasury-form-dialog__field">
      <mat-label>{{ 'TREASURY.FORM.NOTES' | translate }}</mat-label>
      <textarea matInput rows="3" [ngModel]="notes()" (ngModelChange)="notes.set($event)" name="notes"></textarea>
    </mat-form-field>

    @if (errorMessage()) {
      <p class="treasury-form-dialog__error">{{ errorMessage() }}</p>
    }

    <div class="treasury-form-dialog__actions">
      <button type="button" mat-stroked-button (click)="close()">{{ 'TREASURY.ACTIONS.CANCEL' | translate }}</button>
      <button type="submit" mat-flat-button color="primary" [disabled]="submitting()">
        @if (submitting()) { <mat-spinner diameter="18"></mat-spinner> } @else { {{ 'TREASURY.OPENING.SUBMIT' | translate }} }
      </button>
    </div>
  </form>
</provall-form-dialog-shell>
`, styles: ["/* src/app/features/treasury/components/treasury-opening-balance-dialog/treasury-opening-balance-dialog.scss */\n.treasury-form-dialog {\n  display: grid;\n  gap: 0.75rem;\n  padding: 0 1.5rem 1.5rem;\n}\n.treasury-form-dialog__field {\n  width: 100%;\n}\n.treasury-form-dialog__error {\n  margin: 0;\n  color: var(--provall-danger, #b42318);\n  font-size: var(--provall-font-label);\n}\n.treasury-form-dialog__actions {\n  display: flex;\n  justify-content: flex-end;\n  gap: 0.5rem;\n  margin-top: 0.5rem;\n}\n/*# sourceMappingURL=treasury-opening-balance-dialog.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i03.\u0275setClassDebugInfo(TreasuryOpeningBalanceDialog, { className: "TreasuryOpeningBalanceDialog", filePath: "src/app/features/treasury/components/treasury-opening-balance-dialog/treasury-opening-balance-dialog.ts", lineNumber: 32 });
})();
(() => {
  const id = "src%2Fapp%2Ffeatures%2Ftreasury%2Fcomponents%2Ftreasury-opening-balance-dialog%2Ftreasury-opening-balance-dialog.ts%40TreasuryOpeningBalanceDialog";
  function TreasuryOpeningBalanceDialog_HmrLoad(t) {
    import(
      /* @vite-ignore */
      __vite__injectQuery(i03.\u0275\u0275getReplaceMetadataURL(id, t, import.meta.url), 'import')
    ).then((m) => m.default && i03.\u0275\u0275replaceMetadata(TreasuryOpeningBalanceDialog, m.default, [i03, i12, i22, i32, i42, i52, i62, i72], [FormsModule2, MatButtonModule2, MatFormFieldModule2, MatInputModule2, MatProgressSpinnerModule2, FormDialogShell, TranslatePipe2, Component2], import.meta, id));
  }
  (typeof ngDevMode === "undefined" || ngDevMode) && TreasuryOpeningBalanceDialog_HmrLoad(Date.now());
  (typeof ngDevMode === "undefined" || ngDevMode) && (import.meta.hot && import.meta.hot.on("angular:component-update", (d) => d.id === id && TreasuryOpeningBalanceDialog_HmrLoad(d.timestamp)));
})();

// src/app/features/treasury/components/treasury-pin-dialog/treasury-pin-dialog.ts
import { Component as Component3, inject as inject4, signal as signal3 } from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_core.js?v=94389364";
import { FormsModule as FormsModule3 } from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_forms.js?v=94389364";
import { MatButtonModule as MatButtonModule3 } from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_material_button.js?v=94389364";
import { MAT_DIALOG_DATA as MAT_DIALOG_DATA3, MatDialogRef as MatDialogRef3 } from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_material_dialog.js?v=94389364";
import { MatFormFieldModule as MatFormFieldModule3 } from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_material_form-field.js?v=94389364";
import { MatInputModule as MatInputModule3 } from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_material_input.js?v=94389364";
import { MatProgressSpinnerModule as MatProgressSpinnerModule3 } from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_material_progress-spinner.js?v=94389364";
import { TranslatePipe as TranslatePipe3 } from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@ngx-translate_core.js?v=94389364";
import { finalize as finalize3 } from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/rxjs.js?v=94389364";
import * as i04 from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_core.js?v=94389364";
import * as i13 from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_forms.js?v=94389364";
import * as i23 from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_cdk_bidi.js?v=94389364";
import * as i33 from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_material_button.js?v=94389364";
import * as i43 from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_material_form-field.js?v=94389364";
import * as i53 from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_material_input.js?v=94389364";
import * as i63 from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_cdk_text-field.js?v=94389364";
import * as i73 from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_material_progress-spinner.js?v=94389364";
function TreasuryPinDialog_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = i04.\u0275\u0275getCurrentView();
    i04.\u0275\u0275elementStart(0, "mat-form-field", 2)(1, "mat-label");
    i04.\u0275\u0275text(2);
    i04.\u0275\u0275pipe(3, "translate");
    i04.\u0275\u0275elementEnd();
    i04.\u0275\u0275elementStart(4, "input", 8);
    i04.\u0275\u0275listener("ngModelChange", function TreasuryPinDialog_Conditional_4_Template_input_ngModelChange_4_listener($event) {
      i04.\u0275\u0275restoreView(_r1);
      const ctx_r1 = i04.\u0275\u0275nextContext();
      return i04.\u0275\u0275resetView(ctx_r1.pin.set($event));
    });
    i04.\u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = i04.\u0275\u0275nextContext();
    i04.\u0275\u0275advance(2);
    i04.\u0275\u0275textInterpolate(i04.\u0275\u0275pipeBind1(3, 2, "TREASURY.PIN.PIN"));
    i04.\u0275\u0275advance(2);
    i04.\u0275\u0275property("ngModel", ctx_r1.pin());
  }
}
function TreasuryPinDialog_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = i04.\u0275\u0275getCurrentView();
    i04.\u0275\u0275elementStart(0, "mat-form-field", 2)(1, "mat-label");
    i04.\u0275\u0275text(2);
    i04.\u0275\u0275pipe(3, "translate");
    i04.\u0275\u0275elementEnd();
    i04.\u0275\u0275elementStart(4, "input", 9);
    i04.\u0275\u0275listener("ngModelChange", function TreasuryPinDialog_Conditional_5_Template_input_ngModelChange_4_listener($event) {
      i04.\u0275\u0275restoreView(_r3);
      const ctx_r1 = i04.\u0275\u0275nextContext();
      return i04.\u0275\u0275resetView(ctx_r1.newPin.set($event));
    });
    i04.\u0275\u0275elementEnd()();
    i04.\u0275\u0275elementStart(5, "mat-form-field", 2)(6, "mat-label");
    i04.\u0275\u0275text(7);
    i04.\u0275\u0275pipe(8, "translate");
    i04.\u0275\u0275elementEnd();
    i04.\u0275\u0275elementStart(9, "input", 10);
    i04.\u0275\u0275listener("ngModelChange", function TreasuryPinDialog_Conditional_5_Template_input_ngModelChange_9_listener($event) {
      i04.\u0275\u0275restoreView(_r3);
      const ctx_r1 = i04.\u0275\u0275nextContext();
      return i04.\u0275\u0275resetView(ctx_r1.confirmPin.set($event));
    });
    i04.\u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = i04.\u0275\u0275nextContext();
    i04.\u0275\u0275advance(2);
    i04.\u0275\u0275textInterpolate(i04.\u0275\u0275pipeBind1(3, 4, "TREASURY.PIN.NEW_PIN"));
    i04.\u0275\u0275advance(2);
    i04.\u0275\u0275property("ngModel", ctx_r1.newPin());
    i04.\u0275\u0275advance(3);
    i04.\u0275\u0275textInterpolate(i04.\u0275\u0275pipeBind1(8, 6, "TREASURY.PIN.CONFIRM_PIN"));
    i04.\u0275\u0275advance(2);
    i04.\u0275\u0275property("ngModel", ctx_r1.confirmPin());
  }
}
function TreasuryPinDialog_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    i04.\u0275\u0275elementStart(0, "p", 3);
    i04.\u0275\u0275text(1);
    i04.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = i04.\u0275\u0275nextContext();
    i04.\u0275\u0275advance();
    i04.\u0275\u0275textInterpolate(ctx_r1.errorMessage());
  }
}
function TreasuryPinDialog_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    i04.\u0275\u0275element(0, "mat-spinner", 7);
  }
}
function TreasuryPinDialog_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    i04.\u0275\u0275text(0);
    i04.\u0275\u0275pipe(1, "translate");
  }
  if (rf & 2) {
    i04.\u0275\u0275textInterpolate1(" ", i04.\u0275\u0275pipeBind1(1, 1, "TREASURY.PIN.SUBMIT"), " ");
  }
}
var TreasuryPinDialog = class _TreasuryPinDialog {
  dialogRef = inject4(MatDialogRef3);
  treasuryService = inject4(TreasuryService);
  data = inject4(MAT_DIALOG_DATA3);
  pin = signal3("", ...ngDevMode ? [{ debugName: "pin" }] : []);
  newPin = signal3("", ...ngDevMode ? [{ debugName: "newPin" }] : []);
  confirmPin = signal3("", ...ngDevMode ? [{ debugName: "confirmPin" }] : []);
  submitting = signal3(false, ...ngDevMode ? [{ debugName: "submitting" }] : []);
  errorMessage = signal3("", ...ngDevMode ? [{ debugName: "errorMessage" }] : []);
  close() {
    this.dialogRef.close(false);
  }
  submit() {
    if (this.submitting()) {
      return;
    }
    this.errorMessage.set("");
    this.submitting.set(true);
    const request$ = this.data.hasPin ? this.treasuryService.verifyPin(this.pin()) : this.treasuryService.setPin(this.newPin());
    request$.pipe(finalize3(() => this.submitting.set(false))).subscribe({
      next: () => this.dialogRef.close(true),
      error: (error) => this.errorMessage.set(error.message)
    });
  }
  canSubmit() {
    if (this.data.hasPin) {
      return this.pin().trim().length >= 4;
    }
    return this.newPin().trim().length >= 4 && this.newPin() === this.confirmPin();
  }
  static \u0275fac = function TreasuryPinDialog_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TreasuryPinDialog)();
  };
  static \u0275cmp = /* @__PURE__ */ i04.\u0275\u0275defineComponent({ type: _TreasuryPinDialog, selectors: [["app-treasury-pin-dialog"]], decls: 14, vars: 13, consts: [[3, "closed", "title", "subtitle"], [1, "treasury-pin-dialog", 3, "ngSubmit"], ["appearance", "outline", 1, "treasury-pin-dialog__field"], [1, "treasury-pin-dialog__error"], [1, "treasury-pin-dialog__actions"], ["type", "button", "mat-stroked-button", "", 3, "click"], ["type", "submit", "mat-flat-button", "", "color", "primary", 3, "disabled"], ["diameter", "18"], ["matInput", "", "type", "password", "inputmode", "numeric", "maxlength", "8", "name", "pin", "required", "", 3, "ngModelChange", "ngModel"], ["matInput", "", "type", "password", "inputmode", "numeric", "maxlength", "8", "name", "newPin", "required", "", 3, "ngModelChange", "ngModel"], ["matInput", "", "type", "password", "inputmode", "numeric", "maxlength", "8", "name", "confirmPin", "required", "", 3, "ngModelChange", "ngModel"]], template: function TreasuryPinDialog_Template(rf, ctx) {
    if (rf & 1) {
      i04.\u0275\u0275elementStart(0, "provall-form-dialog-shell", 0);
      i04.\u0275\u0275pipe(1, "translate");
      i04.\u0275\u0275pipe(2, "translate");
      i04.\u0275\u0275listener("closed", function TreasuryPinDialog_Template_provall_form_dialog_shell_closed_0_listener() {
        return ctx.close();
      });
      i04.\u0275\u0275elementStart(3, "form", 1);
      i04.\u0275\u0275listener("ngSubmit", function TreasuryPinDialog_Template_form_ngSubmit_3_listener() {
        return ctx.submit();
      });
      i04.\u0275\u0275conditionalCreate(4, TreasuryPinDialog_Conditional_4_Template, 5, 4, "mat-form-field", 2)(5, TreasuryPinDialog_Conditional_5_Template, 10, 8);
      i04.\u0275\u0275conditionalCreate(6, TreasuryPinDialog_Conditional_6_Template, 2, 1, "p", 3);
      i04.\u0275\u0275elementStart(7, "div", 4)(8, "button", 5);
      i04.\u0275\u0275listener("click", function TreasuryPinDialog_Template_button_click_8_listener() {
        return ctx.close();
      });
      i04.\u0275\u0275text(9);
      i04.\u0275\u0275pipe(10, "translate");
      i04.\u0275\u0275elementEnd();
      i04.\u0275\u0275elementStart(11, "button", 6);
      i04.\u0275\u0275conditionalCreate(12, TreasuryPinDialog_Conditional_12_Template, 1, 0, "mat-spinner", 7)(13, TreasuryPinDialog_Conditional_13_Template, 2, 3);
      i04.\u0275\u0275elementEnd()()()();
    }
    if (rf & 2) {
      i04.\u0275\u0275property("title", i04.\u0275\u0275pipeBind1(1, 7, ctx.data.hasPin ? "TREASURY.PIN.TITLE" : "TREASURY.PIN.SETUP_TITLE"))("subtitle", i04.\u0275\u0275pipeBind1(2, 9, ctx.data.hasPin ? "TREASURY.PIN.SUBTITLE" : "TREASURY.PIN.SETUP_SUBTITLE"));
      i04.\u0275\u0275advance(4);
      i04.\u0275\u0275conditional(ctx.data.hasPin ? 4 : 5);
      i04.\u0275\u0275advance(2);
      i04.\u0275\u0275conditional(ctx.errorMessage() ? 6 : -1);
      i04.\u0275\u0275advance(3);
      i04.\u0275\u0275textInterpolate1(" ", i04.\u0275\u0275pipeBind1(10, 11, "TREASURY.ACTIONS.CANCEL"), " ");
      i04.\u0275\u0275advance(2);
      i04.\u0275\u0275property("disabled", !ctx.canSubmit() || ctx.submitting());
      i04.\u0275\u0275advance();
      i04.\u0275\u0275conditional(ctx.submitting() ? 12 : 13);
    }
  }, dependencies: [
    FormsModule3,
    i13.\u0275NgNoValidate,
    i13.NgSelectOption,
    i13.\u0275NgSelectMultipleOption,
    i13.DefaultValueAccessor,
    i13.NumberValueAccessor,
    i13.RangeValueAccessor,
    i13.CheckboxControlValueAccessor,
    i13.SelectControlValueAccessor,
    i13.SelectMultipleControlValueAccessor,
    i13.RadioControlValueAccessor,
    i13.NgControlStatus,
    i13.NgControlStatusGroup,
    i13.RequiredValidator,
    i13.MinLengthValidator,
    i13.MaxLengthValidator,
    i13.PatternValidator,
    i13.CheckboxRequiredValidator,
    i13.EmailValidator,
    i13.MinValidator,
    i13.MaxValidator,
    i13.NgModel,
    i13.NgModelGroup,
    i13.NgForm,
    MatButtonModule3,
    i23.Dir,
    i33.MatButton,
    i33.MatMiniFabButton,
    i33.MatIconButton,
    i33.MatFabButton,
    MatFormFieldModule3,
    i43.MatFormField,
    i43.MatLabel,
    i43.MatHint,
    i43.MatError,
    i43.MatPrefix,
    i43.MatSuffix,
    MatInputModule3,
    i53.MatInput,
    i63.CdkAutofill,
    i63.CdkTextareaAutosize,
    MatProgressSpinnerModule3,
    i73.MatProgressSpinner,
    FormDialogShell,
    TranslatePipe3
  ], styles: ["\n\n.treasury-pin-dialog[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n  padding: 0 1.5rem 1.5rem;\n}\n.treasury-pin-dialog__field[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.treasury-pin-dialog__error[_ngcontent-%COMP%] {\n  margin: 0;\n  color: var(--provall-danger, #b42318);\n  font-size: var(--provall-font-label);\n}\n.treasury-pin-dialog__actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: 0.5rem;\n}\n/*# sourceMappingURL=treasury-pin-dialog.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i04.\u0275setClassMetadata(TreasuryPinDialog, [{
    type: Component3,
    args: [{ selector: "app-treasury-pin-dialog", imports: [
      FormsModule3,
      MatButtonModule3,
      MatFormFieldModule3,
      MatInputModule3,
      MatProgressSpinnerModule3,
      TranslatePipe3,
      FormDialogShell
    ], template: `<provall-form-dialog-shell
  [title]="(data.hasPin ? 'TREASURY.PIN.TITLE' : 'TREASURY.PIN.SETUP_TITLE') | translate"
  [subtitle]="(data.hasPin ? 'TREASURY.PIN.SUBTITLE' : 'TREASURY.PIN.SETUP_SUBTITLE') | translate"
  (closed)="close()"
>
  <form class="treasury-pin-dialog" (ngSubmit)="submit()">
    @if (data.hasPin) {
      <mat-form-field appearance="outline" class="treasury-pin-dialog__field">
        <mat-label>{{ 'TREASURY.PIN.PIN' | translate }}</mat-label>
        <input
          matInput
          type="password"
          inputmode="numeric"
          maxlength="8"
          [ngModel]="pin()"
          (ngModelChange)="pin.set($event)"
          name="pin"
          required
        />
      </mat-form-field>
    } @else {
      <mat-form-field appearance="outline" class="treasury-pin-dialog__field">
        <mat-label>{{ 'TREASURY.PIN.NEW_PIN' | translate }}</mat-label>
        <input
          matInput
          type="password"
          inputmode="numeric"
          maxlength="8"
          [ngModel]="newPin()"
          (ngModelChange)="newPin.set($event)"
          name="newPin"
          required
        />
      </mat-form-field>

      <mat-form-field appearance="outline" class="treasury-pin-dialog__field">
        <mat-label>{{ 'TREASURY.PIN.CONFIRM_PIN' | translate }}</mat-label>
        <input
          matInput
          type="password"
          inputmode="numeric"
          maxlength="8"
          [ngModel]="confirmPin()"
          (ngModelChange)="confirmPin.set($event)"
          name="confirmPin"
          required
        />
      </mat-form-field>
    }

    @if (errorMessage()) {
      <p class="treasury-pin-dialog__error">{{ errorMessage() }}</p>
    }

    <div class="treasury-pin-dialog__actions">
      <button type="button" mat-stroked-button (click)="close()">
        {{ 'TREASURY.ACTIONS.CANCEL' | translate }}
      </button>
      <button type="submit" mat-flat-button color="primary" [disabled]="!canSubmit() || submitting()">
        @if (submitting()) {
          <mat-spinner diameter="18"></mat-spinner>
        } @else {
          {{ 'TREASURY.PIN.SUBMIT' | translate }}
        }
      </button>
    </div>
  </form>
</provall-form-dialog-shell>
`, styles: ["/* src/app/features/treasury/components/treasury-pin-dialog/treasury-pin-dialog.scss */\n.treasury-pin-dialog {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n  padding: 0 1.5rem 1.5rem;\n}\n.treasury-pin-dialog__field {\n  width: 100%;\n}\n.treasury-pin-dialog__error {\n  margin: 0;\n  color: var(--provall-danger, #b42318);\n  font-size: var(--provall-font-label);\n}\n.treasury-pin-dialog__actions {\n  display: flex;\n  justify-content: flex-end;\n  gap: 0.5rem;\n}\n/*# sourceMappingURL=treasury-pin-dialog.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i04.\u0275setClassDebugInfo(TreasuryPinDialog, { className: "TreasuryPinDialog", filePath: "src/app/features/treasury/components/treasury-pin-dialog/treasury-pin-dialog.ts", lineNumber: 29 });
})();
(() => {
  const id = "src%2Fapp%2Ffeatures%2Ftreasury%2Fcomponents%2Ftreasury-pin-dialog%2Ftreasury-pin-dialog.ts%40TreasuryPinDialog";
  function TreasuryPinDialog_HmrLoad(t) {
    import(
      /* @vite-ignore */
      __vite__injectQuery(i04.\u0275\u0275getReplaceMetadataURL(id, t, import.meta.url), 'import')
    ).then((m) => m.default && i04.\u0275\u0275replaceMetadata(TreasuryPinDialog, m.default, [i04, i13, i23, i33, i43, i53, i63, i73], [FormsModule3, MatButtonModule3, MatFormFieldModule3, MatInputModule3, MatProgressSpinnerModule3, FormDialogShell, TranslatePipe3, Component3], import.meta, id));
  }
  (typeof ngDevMode === "undefined" || ngDevMode) && TreasuryPinDialog_HmrLoad(Date.now());
  (typeof ngDevMode === "undefined" || ngDevMode) && (import.meta.hot && import.meta.hot.on("angular:component-update", (d) => d.id === id && TreasuryPinDialog_HmrLoad(d.timestamp)));
})();

// src/app/features/treasury/components/treasury-statement-printable/treasury-statement-printable.ts
import { DatePipe } from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_common.js?v=94389364";
import { Component as Component4, input } from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_core.js?v=94389364";
import { TranslatePipe as TranslatePipe4 } from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@ngx-translate_core.js?v=94389364";
import * as i05 from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_core.js?v=94389364";
var _forTrack0 = ($index, $item) => $item.treasuryTransactionId;
function TreasuryStatementPrintable_For_54_Template(rf, ctx) {
  if (rf & 1) {
    i05.\u0275\u0275domElementStart(0, "tr")(1, "td");
    i05.\u0275\u0275text(2);
    i05.\u0275\u0275pipe(3, "date");
    i05.\u0275\u0275domElementEnd();
    i05.\u0275\u0275domElementStart(4, "td");
    i05.\u0275\u0275text(5);
    i05.\u0275\u0275pipe(6, "translate");
    i05.\u0275\u0275domElementEnd();
    i05.\u0275\u0275domElementStart(7, "td");
    i05.\u0275\u0275text(8);
    i05.\u0275\u0275domElementEnd();
    i05.\u0275\u0275domElementStart(9, "td");
    i05.\u0275\u0275text(10);
    i05.\u0275\u0275domElementEnd();
    i05.\u0275\u0275domElementStart(11, "td");
    i05.\u0275\u0275text(12);
    i05.\u0275\u0275domElementEnd();
    i05.\u0275\u0275domElementStart(13, "td");
    i05.\u0275\u0275text(14);
    i05.\u0275\u0275domElementEnd();
    i05.\u0275\u0275domElementStart(15, "td");
    i05.\u0275\u0275text(16);
    i05.\u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const transaction_r1 = ctx.$implicit;
    const ctx_r1 = i05.\u0275\u0275nextContext();
    i05.\u0275\u0275advance(2);
    i05.\u0275\u0275textInterpolate(i05.\u0275\u0275pipeBind2(3, 7, transaction_r1.transactionDate, "mediumDate"));
    i05.\u0275\u0275advance(3);
    i05.\u0275\u0275textInterpolate(i05.\u0275\u0275pipeBind1(6, 10, ctx_r1.typeLabel(transaction_r1.transactionType)));
    i05.\u0275\u0275advance(3);
    i05.\u0275\u0275textInterpolate(transaction_r1.referenceNumber);
    i05.\u0275\u0275advance(2);
    i05.\u0275\u0275textInterpolate(transaction_r1.description);
    i05.\u0275\u0275advance(2);
    i05.\u0275\u0275textInterpolate(transaction_r1.incomingAmount ? ctx_r1.formatMoney(transaction_r1.incomingAmount) : "\u2014");
    i05.\u0275\u0275advance(2);
    i05.\u0275\u0275textInterpolate(transaction_r1.outgoingAmount ? ctx_r1.formatMoney(transaction_r1.outgoingAmount) : "\u2014");
    i05.\u0275\u0275advance(2);
    i05.\u0275\u0275textInterpolate(ctx_r1.formatMoney(transaction_r1.balanceAfterTransaction));
  }
}
var TreasuryStatementPrintable = class _TreasuryStatementPrintable {
  transactions = input.required(...ngDevMode ? [{ debugName: "transactions" }] : []);
  summary = input.required(...ngDevMode ? [{ debugName: "summary" }] : []);
  exportedAt = input.required(...ngDevMode ? [{ debugName: "exportedAt" }] : []);
  language = input.required(...ngDevMode ? [{ debugName: "language" }] : []);
  formatMoney(amount) {
    return formatCurrency(amount, this.language());
  }
  typeLabel(type) {
    return treasuryTypeLabelKey(type);
  }
  static \u0275fac = function TreasuryStatementPrintable_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TreasuryStatementPrintable)();
  };
  static \u0275cmp = /* @__PURE__ */ i05.\u0275\u0275defineComponent({ type: _TreasuryStatementPrintable, selectors: [["app-treasury-statement-printable"]], inputs: { transactions: [1, "transactions"], summary: [1, "summary"], exportedAt: [1, "exportedAt"], language: [1, "language"] }, decls: 55, vars: 44, consts: [[1, "treasury-print"], [1, "treasury-print__header"], [1, "treasury-print__summary"], [1, "treasury-print__table"]], template: function TreasuryStatementPrintable_Template(rf, ctx) {
    if (rf & 1) {
      i05.\u0275\u0275domElementStart(0, "article", 0)(1, "header", 1)(2, "h1");
      i05.\u0275\u0275text(3);
      i05.\u0275\u0275pipe(4, "translate");
      i05.\u0275\u0275domElementEnd();
      i05.\u0275\u0275domElementStart(5, "p");
      i05.\u0275\u0275text(6);
      i05.\u0275\u0275pipe(7, "translate");
      i05.\u0275\u0275pipe(8, "date");
      i05.\u0275\u0275domElementEnd()();
      i05.\u0275\u0275domElementStart(9, "section", 2)(10, "div")(11, "span");
      i05.\u0275\u0275text(12);
      i05.\u0275\u0275pipe(13, "translate");
      i05.\u0275\u0275domElementEnd();
      i05.\u0275\u0275domElementStart(14, "strong");
      i05.\u0275\u0275text(15);
      i05.\u0275\u0275domElementEnd()();
      i05.\u0275\u0275domElementStart(16, "div")(17, "span");
      i05.\u0275\u0275text(18);
      i05.\u0275\u0275pipe(19, "translate");
      i05.\u0275\u0275domElementEnd();
      i05.\u0275\u0275domElementStart(20, "strong");
      i05.\u0275\u0275text(21);
      i05.\u0275\u0275domElementEnd()();
      i05.\u0275\u0275domElementStart(22, "div")(23, "span");
      i05.\u0275\u0275text(24);
      i05.\u0275\u0275pipe(25, "translate");
      i05.\u0275\u0275domElementEnd();
      i05.\u0275\u0275domElementStart(26, "strong");
      i05.\u0275\u0275text(27);
      i05.\u0275\u0275domElementEnd()()();
      i05.\u0275\u0275domElementStart(28, "table", 3)(29, "thead")(30, "tr")(31, "th");
      i05.\u0275\u0275text(32);
      i05.\u0275\u0275pipe(33, "translate");
      i05.\u0275\u0275domElementEnd();
      i05.\u0275\u0275domElementStart(34, "th");
      i05.\u0275\u0275text(35);
      i05.\u0275\u0275pipe(36, "translate");
      i05.\u0275\u0275domElementEnd();
      i05.\u0275\u0275domElementStart(37, "th");
      i05.\u0275\u0275text(38);
      i05.\u0275\u0275pipe(39, "translate");
      i05.\u0275\u0275domElementEnd();
      i05.\u0275\u0275domElementStart(40, "th");
      i05.\u0275\u0275text(41);
      i05.\u0275\u0275pipe(42, "translate");
      i05.\u0275\u0275domElementEnd();
      i05.\u0275\u0275domElementStart(43, "th");
      i05.\u0275\u0275text(44);
      i05.\u0275\u0275pipe(45, "translate");
      i05.\u0275\u0275domElementEnd();
      i05.\u0275\u0275domElementStart(46, "th");
      i05.\u0275\u0275text(47);
      i05.\u0275\u0275pipe(48, "translate");
      i05.\u0275\u0275domElementEnd();
      i05.\u0275\u0275domElementStart(49, "th");
      i05.\u0275\u0275text(50);
      i05.\u0275\u0275pipe(51, "translate");
      i05.\u0275\u0275domElementEnd()()();
      i05.\u0275\u0275domElementStart(52, "tbody");
      i05.\u0275\u0275repeaterCreate(53, TreasuryStatementPrintable_For_54_Template, 17, 12, "tr", null, _forTrack0);
      i05.\u0275\u0275domElementEnd()()();
    }
    if (rf & 2) {
      i05.\u0275\u0275attribute("dir", ctx.language() === "ar" ? "rtl" : "ltr");
      i05.\u0275\u0275advance(3);
      i05.\u0275\u0275textInterpolate(i05.\u0275\u0275pipeBind1(4, 17, "TREASURY.PRINT.TITLE"));
      i05.\u0275\u0275advance(3);
      i05.\u0275\u0275textInterpolate2("", i05.\u0275\u0275pipeBind1(7, 19, "TREASURY.PRINT.EXPORTED"), ": ", i05.\u0275\u0275pipeBind2(8, 21, ctx.exportedAt(), "medium"));
      i05.\u0275\u0275advance(6);
      i05.\u0275\u0275textInterpolate(i05.\u0275\u0275pipeBind1(13, 24, "TREASURY.SUMMARY.CURRENT_BALANCE"));
      i05.\u0275\u0275advance(3);
      i05.\u0275\u0275textInterpolate(ctx.formatMoney(ctx.summary().currentBalance));
      i05.\u0275\u0275advance(3);
      i05.\u0275\u0275textInterpolate(i05.\u0275\u0275pipeBind1(19, 26, "TREASURY.SUMMARY.TOTAL_INCOME"));
      i05.\u0275\u0275advance(3);
      i05.\u0275\u0275textInterpolate(ctx.formatMoney(ctx.summary().totalIncome));
      i05.\u0275\u0275advance(3);
      i05.\u0275\u0275textInterpolate(i05.\u0275\u0275pipeBind1(25, 28, "TREASURY.SUMMARY.TOTAL_EXPENSES"));
      i05.\u0275\u0275advance(3);
      i05.\u0275\u0275textInterpolate(ctx.formatMoney(ctx.summary().totalExpenses));
      i05.\u0275\u0275advance(5);
      i05.\u0275\u0275textInterpolate(i05.\u0275\u0275pipeBind1(33, 30, "TREASURY.TABLE.DATE"));
      i05.\u0275\u0275advance(3);
      i05.\u0275\u0275textInterpolate(i05.\u0275\u0275pipeBind1(36, 32, "TREASURY.TABLE.TYPE"));
      i05.\u0275\u0275advance(3);
      i05.\u0275\u0275textInterpolate(i05.\u0275\u0275pipeBind1(39, 34, "TREASURY.TABLE.REFERENCE"));
      i05.\u0275\u0275advance(3);
      i05.\u0275\u0275textInterpolate(i05.\u0275\u0275pipeBind1(42, 36, "TREASURY.TABLE.DESCRIPTION"));
      i05.\u0275\u0275advance(3);
      i05.\u0275\u0275textInterpolate(i05.\u0275\u0275pipeBind1(45, 38, "TREASURY.TABLE.INCOMING"));
      i05.\u0275\u0275advance(3);
      i05.\u0275\u0275textInterpolate(i05.\u0275\u0275pipeBind1(48, 40, "TREASURY.TABLE.OUTGOING"));
      i05.\u0275\u0275advance(3);
      i05.\u0275\u0275textInterpolate(i05.\u0275\u0275pipeBind1(51, 42, "TREASURY.TABLE.BALANCE"));
      i05.\u0275\u0275advance(3);
      i05.\u0275\u0275repeater(ctx.transactions());
    }
  }, dependencies: [DatePipe, TranslatePipe4], styles: ['\n\n.treasury-print[_ngcontent-%COMP%] {\n  font-family:\n    "Cairo",\n    "Segoe UI",\n    Tahoma,\n    sans-serif;\n  color: #111827;\n  padding: 1.5rem;\n}\n.treasury-print__header[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  margin: 0 0 0.25rem;\n  font-size: 1.5rem;\n}\n.treasury-print__header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0 0 1rem;\n  color: #6b7280;\n}\n.treasury-print__summary[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 0.75rem;\n  margin-bottom: 1rem;\n}\n.treasury-print__summary[_ngcontent-%COMP%]   div[_ngcontent-%COMP%] {\n  border: 1px solid #e5e7eb;\n  border-radius: 0.5rem;\n  padding: 0.75rem;\n  display: flex;\n  flex-direction: column;\n  gap: 0.25rem;\n}\n.treasury-print__table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: 0.85rem;\n}\n.treasury-print__table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], \n.treasury-print__table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  border: 1px solid #e5e7eb;\n  padding: 0.5rem;\n  text-align: start;\n}\n.treasury-print__table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  background: #f9fafb;\n}\n@media print {\n  .treasury-print[_ngcontent-%COMP%] {\n    padding: 0;\n  }\n}\n/*# sourceMappingURL=treasury-statement-printable.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i05.\u0275setClassMetadata(TreasuryStatementPrintable, [{
    type: Component4,
    args: [{ selector: "app-treasury-statement-printable", imports: [DatePipe, TranslatePipe4], template: `<article class="treasury-print" [attr.dir]="language() === 'ar' ? 'rtl' : 'ltr'">
  <header class="treasury-print__header">
    <h1>{{ 'TREASURY.PRINT.TITLE' | translate }}</h1>
    <p>{{ 'TREASURY.PRINT.EXPORTED' | translate }}: {{ exportedAt() | date: 'medium' }}</p>
  </header>

  <section class="treasury-print__summary">
    <div>
      <span>{{ 'TREASURY.SUMMARY.CURRENT_BALANCE' | translate }}</span>
      <strong>{{ formatMoney(summary().currentBalance) }}</strong>
    </div>
    <div>
      <span>{{ 'TREASURY.SUMMARY.TOTAL_INCOME' | translate }}</span>
      <strong>{{ formatMoney(summary().totalIncome) }}</strong>
    </div>
    <div>
      <span>{{ 'TREASURY.SUMMARY.TOTAL_EXPENSES' | translate }}</span>
      <strong>{{ formatMoney(summary().totalExpenses) }}</strong>
    </div>
  </section>

  <table class="treasury-print__table">
    <thead>
      <tr>
        <th>{{ 'TREASURY.TABLE.DATE' | translate }}</th>
        <th>{{ 'TREASURY.TABLE.TYPE' | translate }}</th>
        <th>{{ 'TREASURY.TABLE.REFERENCE' | translate }}</th>
        <th>{{ 'TREASURY.TABLE.DESCRIPTION' | translate }}</th>
        <th>{{ 'TREASURY.TABLE.INCOMING' | translate }}</th>
        <th>{{ 'TREASURY.TABLE.OUTGOING' | translate }}</th>
        <th>{{ 'TREASURY.TABLE.BALANCE' | translate }}</th>
      </tr>
    </thead>
    <tbody>
      @for (transaction of transactions(); track transaction.treasuryTransactionId) {
        <tr>
          <td>{{ transaction.transactionDate | date: 'mediumDate' }}</td>
          <td>{{ typeLabel(transaction.transactionType) | translate }}</td>
          <td>{{ transaction.referenceNumber }}</td>
          <td>{{ transaction.description }}</td>
          <td>{{ transaction.incomingAmount ? formatMoney(transaction.incomingAmount) : '\u2014' }}</td>
          <td>{{ transaction.outgoingAmount ? formatMoney(transaction.outgoingAmount) : '\u2014' }}</td>
          <td>{{ formatMoney(transaction.balanceAfterTransaction) }}</td>
        </tr>
      }
    </tbody>
  </table>
</article>
`, styles: ['/* src/app/features/treasury/components/treasury-statement-printable/treasury-statement-printable.scss */\n.treasury-print {\n  font-family:\n    "Cairo",\n    "Segoe UI",\n    Tahoma,\n    sans-serif;\n  color: #111827;\n  padding: 1.5rem;\n}\n.treasury-print__header h1 {\n  margin: 0 0 0.25rem;\n  font-size: 1.5rem;\n}\n.treasury-print__header p {\n  margin: 0 0 1rem;\n  color: #6b7280;\n}\n.treasury-print__summary {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 0.75rem;\n  margin-bottom: 1rem;\n}\n.treasury-print__summary div {\n  border: 1px solid #e5e7eb;\n  border-radius: 0.5rem;\n  padding: 0.75rem;\n  display: flex;\n  flex-direction: column;\n  gap: 0.25rem;\n}\n.treasury-print__table {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: 0.85rem;\n}\n.treasury-print__table th,\n.treasury-print__table td {\n  border: 1px solid #e5e7eb;\n  padding: 0.5rem;\n  text-align: start;\n}\n.treasury-print__table th {\n  background: #f9fafb;\n}\n@media print {\n  .treasury-print {\n    padding: 0;\n  }\n}\n/*# sourceMappingURL=treasury-statement-printable.css.map */\n'] }]
  }], null, { transactions: [{ type: i05.Input, args: [{ isSignal: true, alias: "transactions", required: true }] }], summary: [{ type: i05.Input, args: [{ isSignal: true, alias: "summary", required: true }] }], exportedAt: [{ type: i05.Input, args: [{ isSignal: true, alias: "exportedAt", required: true }] }], language: [{ type: i05.Input, args: [{ isSignal: true, alias: "language", required: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i05.\u0275setClassDebugInfo(TreasuryStatementPrintable, { className: "TreasuryStatementPrintable", filePath: "src/app/features/treasury/components/treasury-statement-printable/treasury-statement-printable.ts", lineNumber: 15 });
})();
(() => {
  const id = "src%2Fapp%2Ffeatures%2Ftreasury%2Fcomponents%2Ftreasury-statement-printable%2Ftreasury-statement-printable.ts%40TreasuryStatementPrintable";
  function TreasuryStatementPrintable_HmrLoad(t) {
    import(
      /* @vite-ignore */
      __vite__injectQuery(i05.\u0275\u0275getReplaceMetadataURL(id, t, import.meta.url), 'import')
    ).then((m) => m.default && i05.\u0275\u0275replaceMetadata(TreasuryStatementPrintable, m.default, [i05], [DatePipe, TranslatePipe4, Component4], import.meta, id));
  }
  (typeof ngDevMode === "undefined" || ngDevMode) && TreasuryStatementPrintable_HmrLoad(Date.now());
  (typeof ngDevMode === "undefined" || ngDevMode) && (import.meta.hot && import.meta.hot.on("angular:component-update", (d) => d.id === id && TreasuryStatementPrintable_HmrLoad(d.timestamp)));
})();

// src/app/features/treasury/components/treasury-withdrawal-dialog/treasury-withdrawal-dialog.ts
import { Component as Component5, inject as inject5, signal as signal4 } from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_core.js?v=94389364";
import { FormsModule as FormsModule4 } from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_forms.js?v=94389364";
import { MatButtonModule as MatButtonModule4 } from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_material_button.js?v=94389364";
import { MAT_DIALOG_DATA as MAT_DIALOG_DATA4, MatDialogRef as MatDialogRef4 } from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_material_dialog.js?v=94389364";
import { MatFormFieldModule as MatFormFieldModule4 } from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_material_form-field.js?v=94389364";
import { MatInputModule as MatInputModule4 } from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_material_input.js?v=94389364";
import { MatProgressSpinnerModule as MatProgressSpinnerModule4 } from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_material_progress-spinner.js?v=94389364";
import { TranslatePipe as TranslatePipe5 } from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@ngx-translate_core.js?v=94389364";
import { finalize as finalize4 } from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/rxjs.js?v=94389364";
import * as i06 from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_core.js?v=94389364";
import * as i14 from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_forms.js?v=94389364";
import * as i24 from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_cdk_bidi.js?v=94389364";
import * as i34 from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_material_button.js?v=94389364";
import * as i44 from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_material_form-field.js?v=94389364";
import * as i54 from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_material_input.js?v=94389364";
import * as i64 from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_cdk_text-field.js?v=94389364";
import * as i74 from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_material_progress-spinner.js?v=94389364";
function TreasuryWithdrawalDialog_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    i06.\u0275\u0275elementStart(0, "p", 7);
    i06.\u0275\u0275text(1);
    i06.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = i06.\u0275\u0275nextContext();
    i06.\u0275\u0275advance();
    i06.\u0275\u0275textInterpolate(ctx_r0.errorMessage());
  }
}
function TreasuryWithdrawalDialog_Conditional_30_Template(rf, ctx) {
  if (rf & 1) {
    i06.\u0275\u0275element(0, "mat-spinner", 11);
  }
}
function TreasuryWithdrawalDialog_Conditional_31_Template(rf, ctx) {
  if (rf & 1) {
    i06.\u0275\u0275text(0);
    i06.\u0275\u0275pipe(1, "translate");
  }
  if (rf & 2) {
    i06.\u0275\u0275textInterpolate1(" ", i06.\u0275\u0275pipeBind1(1, 1, "TREASURY.WITHDRAWAL.SUBMIT"), " ");
  }
}
var TreasuryWithdrawalDialog = class _TreasuryWithdrawalDialog {
  dialogRef = inject5(MatDialogRef4);
  treasuryService = inject5(TreasuryService);
  data = inject5(MAT_DIALOG_DATA4);
  amount = signal4(null, ...ngDevMode ? [{ debugName: "amount" }] : []);
  transactionDate = signal4((/* @__PURE__ */ new Date()).toISOString().slice(0, 10), ...ngDevMode ? [{ debugName: "transactionDate" }] : []);
  reason = signal4("", ...ngDevMode ? [{ debugName: "reason" }] : []);
  notes = signal4("", ...ngDevMode ? [{ debugName: "notes" }] : []);
  submitting = signal4(false, ...ngDevMode ? [{ debugName: "submitting" }] : []);
  errorMessage = signal4("", ...ngDevMode ? [{ debugName: "errorMessage" }] : []);
  close() {
    this.dialogRef.close({ saved: false });
  }
  submit() {
    const amount = this.amount();
    if (this.submitting() || amount == null || amount <= 0 || !this.reason().trim()) {
      return;
    }
    if (amount > this.data.currentBalance) {
      this.errorMessage.set("Withdrawal amount exceeds the current treasury balance.");
      return;
    }
    this.submitting.set(true);
    this.errorMessage.set("");
    this.treasuryService.createWithdrawal({
      amount,
      transactionDate: this.transactionDate(),
      reason: this.reason().trim(),
      notes: this.notes().trim() || void 0
    }).pipe(finalize4(() => this.submitting.set(false))).subscribe({
      next: () => this.dialogRef.close({ saved: true }),
      error: (error) => this.errorMessage.set(error.message)
    });
  }
  static \u0275fac = function TreasuryWithdrawalDialog_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TreasuryWithdrawalDialog)();
  };
  static \u0275cmp = /* @__PURE__ */ i06.\u0275\u0275defineComponent({ type: _TreasuryWithdrawalDialog, selectors: [["app-treasury-withdrawal-dialog"]], decls: 32, vars: 29, consts: [[3, "closed", "title", "subtitle"], [1, "treasury-form-dialog", 3, "ngSubmit"], ["appearance", "outline", 1, "treasury-form-dialog__field"], ["matInput", "", "type", "number", "min", "0.01", "step", "0.01", "name", "amount", "required", "", 3, "ngModelChange", "max", "ngModel"], ["matInput", "", "type", "date", "name", "date", "required", "", 3, "ngModelChange", "ngModel"], ["matInput", "", "name", "reason", "required", "", 3, "ngModelChange", "ngModel"], ["matInput", "", "rows", "3", "name", "notes", 3, "ngModelChange", "ngModel"], [1, "treasury-form-dialog__error"], [1, "treasury-form-dialog__actions"], ["type", "button", "mat-stroked-button", "", 3, "click"], ["type", "submit", "mat-flat-button", "", "color", "primary", 3, "disabled"], ["diameter", "18"]], template: function TreasuryWithdrawalDialog_Template(rf, ctx) {
    if (rf & 1) {
      i06.\u0275\u0275elementStart(0, "provall-form-dialog-shell", 0);
      i06.\u0275\u0275pipe(1, "translate");
      i06.\u0275\u0275pipe(2, "translate");
      i06.\u0275\u0275listener("closed", function TreasuryWithdrawalDialog_Template_provall_form_dialog_shell_closed_0_listener() {
        return ctx.close();
      });
      i06.\u0275\u0275elementStart(3, "form", 1);
      i06.\u0275\u0275listener("ngSubmit", function TreasuryWithdrawalDialog_Template_form_ngSubmit_3_listener() {
        return ctx.submit();
      });
      i06.\u0275\u0275elementStart(4, "mat-form-field", 2)(5, "mat-label");
      i06.\u0275\u0275text(6);
      i06.\u0275\u0275pipe(7, "translate");
      i06.\u0275\u0275elementEnd();
      i06.\u0275\u0275elementStart(8, "input", 3);
      i06.\u0275\u0275listener("ngModelChange", function TreasuryWithdrawalDialog_Template_input_ngModelChange_8_listener($event) {
        return ctx.amount.set($event === "" ? null : +$event);
      });
      i06.\u0275\u0275elementEnd()();
      i06.\u0275\u0275elementStart(9, "mat-form-field", 2)(10, "mat-label");
      i06.\u0275\u0275text(11);
      i06.\u0275\u0275pipe(12, "translate");
      i06.\u0275\u0275elementEnd();
      i06.\u0275\u0275elementStart(13, "input", 4);
      i06.\u0275\u0275listener("ngModelChange", function TreasuryWithdrawalDialog_Template_input_ngModelChange_13_listener($event) {
        return ctx.transactionDate.set($event);
      });
      i06.\u0275\u0275elementEnd()();
      i06.\u0275\u0275elementStart(14, "mat-form-field", 2)(15, "mat-label");
      i06.\u0275\u0275text(16);
      i06.\u0275\u0275pipe(17, "translate");
      i06.\u0275\u0275elementEnd();
      i06.\u0275\u0275elementStart(18, "input", 5);
      i06.\u0275\u0275listener("ngModelChange", function TreasuryWithdrawalDialog_Template_input_ngModelChange_18_listener($event) {
        return ctx.reason.set($event);
      });
      i06.\u0275\u0275elementEnd()();
      i06.\u0275\u0275elementStart(19, "mat-form-field", 2)(20, "mat-label");
      i06.\u0275\u0275text(21);
      i06.\u0275\u0275pipe(22, "translate");
      i06.\u0275\u0275elementEnd();
      i06.\u0275\u0275elementStart(23, "textarea", 6);
      i06.\u0275\u0275listener("ngModelChange", function TreasuryWithdrawalDialog_Template_textarea_ngModelChange_23_listener($event) {
        return ctx.notes.set($event);
      });
      i06.\u0275\u0275elementEnd()();
      i06.\u0275\u0275conditionalCreate(24, TreasuryWithdrawalDialog_Conditional_24_Template, 2, 1, "p", 7);
      i06.\u0275\u0275elementStart(25, "div", 8)(26, "button", 9);
      i06.\u0275\u0275listener("click", function TreasuryWithdrawalDialog_Template_button_click_26_listener() {
        return ctx.close();
      });
      i06.\u0275\u0275text(27);
      i06.\u0275\u0275pipe(28, "translate");
      i06.\u0275\u0275elementEnd();
      i06.\u0275\u0275elementStart(29, "button", 10);
      i06.\u0275\u0275conditionalCreate(30, TreasuryWithdrawalDialog_Conditional_30_Template, 1, 0, "mat-spinner", 11)(31, TreasuryWithdrawalDialog_Conditional_31_Template, 2, 3);
      i06.\u0275\u0275elementEnd()()()();
    }
    if (rf & 2) {
      i06.\u0275\u0275property("title", i06.\u0275\u0275pipeBind1(1, 15, "TREASURY.WITHDRAWAL.TITLE"))("subtitle", i06.\u0275\u0275pipeBind1(2, 17, "TREASURY.WITHDRAWAL.SUBTITLE"));
      i06.\u0275\u0275advance(6);
      i06.\u0275\u0275textInterpolate(i06.\u0275\u0275pipeBind1(7, 19, "TREASURY.FORM.AMOUNT"));
      i06.\u0275\u0275advance(2);
      i06.\u0275\u0275property("max", ctx.data.currentBalance)("ngModel", ctx.amount());
      i06.\u0275\u0275advance(3);
      i06.\u0275\u0275textInterpolate(i06.\u0275\u0275pipeBind1(12, 21, "TREASURY.FORM.DATE"));
      i06.\u0275\u0275advance(2);
      i06.\u0275\u0275property("ngModel", ctx.transactionDate());
      i06.\u0275\u0275advance(3);
      i06.\u0275\u0275textInterpolate(i06.\u0275\u0275pipeBind1(17, 23, "TREASURY.FORM.REASON"));
      i06.\u0275\u0275advance(2);
      i06.\u0275\u0275property("ngModel", ctx.reason());
      i06.\u0275\u0275advance(3);
      i06.\u0275\u0275textInterpolate(i06.\u0275\u0275pipeBind1(22, 25, "TREASURY.FORM.NOTES"));
      i06.\u0275\u0275advance(2);
      i06.\u0275\u0275property("ngModel", ctx.notes());
      i06.\u0275\u0275advance();
      i06.\u0275\u0275conditional(ctx.errorMessage() ? 24 : -1);
      i06.\u0275\u0275advance(3);
      i06.\u0275\u0275textInterpolate(i06.\u0275\u0275pipeBind1(28, 27, "TREASURY.ACTIONS.CANCEL"));
      i06.\u0275\u0275advance(2);
      i06.\u0275\u0275property("disabled", ctx.submitting());
      i06.\u0275\u0275advance();
      i06.\u0275\u0275conditional(ctx.submitting() ? 30 : 31);
    }
  }, dependencies: [
    FormsModule4,
    i14.\u0275NgNoValidate,
    i14.NgSelectOption,
    i14.\u0275NgSelectMultipleOption,
    i14.DefaultValueAccessor,
    i14.NumberValueAccessor,
    i14.RangeValueAccessor,
    i14.CheckboxControlValueAccessor,
    i14.SelectControlValueAccessor,
    i14.SelectMultipleControlValueAccessor,
    i14.RadioControlValueAccessor,
    i14.NgControlStatus,
    i14.NgControlStatusGroup,
    i14.RequiredValidator,
    i14.MinLengthValidator,
    i14.MaxLengthValidator,
    i14.PatternValidator,
    i14.CheckboxRequiredValidator,
    i14.EmailValidator,
    i14.MinValidator,
    i14.MaxValidator,
    i14.NgModel,
    i14.NgModelGroup,
    i14.NgForm,
    MatButtonModule4,
    i24.Dir,
    i34.MatButton,
    i34.MatMiniFabButton,
    i34.MatIconButton,
    i34.MatFabButton,
    MatFormFieldModule4,
    i44.MatFormField,
    i44.MatLabel,
    i44.MatHint,
    i44.MatError,
    i44.MatPrefix,
    i44.MatSuffix,
    MatInputModule4,
    i54.MatInput,
    i64.CdkAutofill,
    i64.CdkTextareaAutosize,
    MatProgressSpinnerModule4,
    i74.MatProgressSpinner,
    FormDialogShell,
    TranslatePipe5
  ], styles: ["\n\n.treasury-form-dialog[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 0.75rem;\n  padding: 0 1.5rem 1.5rem;\n}\n.treasury-form-dialog__field[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.treasury-form-dialog__error[_ngcontent-%COMP%] {\n  margin: 0;\n  color: var(--provall-danger, #b42318);\n  font-size: var(--provall-font-label);\n}\n.treasury-form-dialog__actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: 0.5rem;\n  margin-top: 0.5rem;\n}\n/*# sourceMappingURL=treasury-withdrawal-dialog.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i06.\u0275setClassMetadata(TreasuryWithdrawalDialog, [{
    type: Component5,
    args: [{ selector: "app-treasury-withdrawal-dialog", imports: [
      FormsModule4,
      MatButtonModule4,
      MatFormFieldModule4,
      MatInputModule4,
      MatProgressSpinnerModule4,
      TranslatePipe5,
      FormDialogShell
    ], template: `<provall-form-dialog-shell
  [title]="'TREASURY.WITHDRAWAL.TITLE' | translate"
  [subtitle]="'TREASURY.WITHDRAWAL.SUBTITLE' | translate"
  (closed)="close()"
>
  <form class="treasury-form-dialog" (ngSubmit)="submit()">
    <mat-form-field appearance="outline" class="treasury-form-dialog__field">
      <mat-label>{{ 'TREASURY.FORM.AMOUNT' | translate }}</mat-label>
      <input
        matInput
        type="number"
        min="0.01"
        step="0.01"
        [max]="data.currentBalance"
        [ngModel]="amount()"
        (ngModelChange)="amount.set($event === '' ? null : +$event)"
        name="amount"
        required
      />
    </mat-form-field>

    <mat-form-field appearance="outline" class="treasury-form-dialog__field">
      <mat-label>{{ 'TREASURY.FORM.DATE' | translate }}</mat-label>
      <input matInput type="date" [ngModel]="transactionDate()" (ngModelChange)="transactionDate.set($event)" name="date" required />
    </mat-form-field>

    <mat-form-field appearance="outline" class="treasury-form-dialog__field">
      <mat-label>{{ 'TREASURY.FORM.REASON' | translate }}</mat-label>
      <input matInput [ngModel]="reason()" (ngModelChange)="reason.set($event)" name="reason" required />
    </mat-form-field>

    <mat-form-field appearance="outline" class="treasury-form-dialog__field">
      <mat-label>{{ 'TREASURY.FORM.NOTES' | translate }}</mat-label>
      <textarea matInput rows="3" [ngModel]="notes()" (ngModelChange)="notes.set($event)" name="notes"></textarea>
    </mat-form-field>

    @if (errorMessage()) {
      <p class="treasury-form-dialog__error">{{ errorMessage() }}</p>
    }

    <div class="treasury-form-dialog__actions">
      <button type="button" mat-stroked-button (click)="close()">{{ 'TREASURY.ACTIONS.CANCEL' | translate }}</button>
      <button type="submit" mat-flat-button color="primary" [disabled]="submitting()">
        @if (submitting()) { <mat-spinner diameter="18"></mat-spinner> } @else { {{ 'TREASURY.WITHDRAWAL.SUBMIT' | translate }} }
      </button>
    </div>
  </form>
</provall-form-dialog-shell>
`, styles: ["/* src/app/features/treasury/components/treasury-withdrawal-dialog/treasury-withdrawal-dialog.scss */\n.treasury-form-dialog {\n  display: grid;\n  gap: 0.75rem;\n  padding: 0 1.5rem 1.5rem;\n}\n.treasury-form-dialog__field {\n  width: 100%;\n}\n.treasury-form-dialog__error {\n  margin: 0;\n  color: var(--provall-danger, #b42318);\n  font-size: var(--provall-font-label);\n}\n.treasury-form-dialog__actions {\n  display: flex;\n  justify-content: flex-end;\n  gap: 0.5rem;\n  margin-top: 0.5rem;\n}\n/*# sourceMappingURL=treasury-withdrawal-dialog.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i06.\u0275setClassDebugInfo(TreasuryWithdrawalDialog, { className: "TreasuryWithdrawalDialog", filePath: "src/app/features/treasury/components/treasury-withdrawal-dialog/treasury-withdrawal-dialog.ts", lineNumber: 32 });
})();
(() => {
  const id = "src%2Fapp%2Ffeatures%2Ftreasury%2Fcomponents%2Ftreasury-withdrawal-dialog%2Ftreasury-withdrawal-dialog.ts%40TreasuryWithdrawalDialog";
  function TreasuryWithdrawalDialog_HmrLoad(t) {
    import(
      /* @vite-ignore */
      __vite__injectQuery(i06.\u0275\u0275getReplaceMetadataURL(id, t, import.meta.url), 'import')
    ).then((m) => m.default && i06.\u0275\u0275replaceMetadata(TreasuryWithdrawalDialog, m.default, [i06, i14, i24, i34, i44, i54, i64, i74], [FormsModule4, MatButtonModule4, MatFormFieldModule4, MatInputModule4, MatProgressSpinnerModule4, FormDialogShell, TranslatePipe5, Component5], import.meta, id));
  }
  (typeof ngDevMode === "undefined" || ngDevMode) && TreasuryWithdrawalDialog_HmrLoad(Date.now());
  (typeof ngDevMode === "undefined" || ngDevMode) && (import.meta.hot && import.meta.hot.on("angular:component-update", (d) => d.id === id && TreasuryWithdrawalDialog_HmrLoad(d.timestamp)));
})();

// src/app/features/treasury/treasury.ts
import * as i07 from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_core.js?v=94389364";
import * as i15 from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_forms.js?v=94389364";
import * as i25 from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_cdk_bidi.js?v=94389364";
import * as i35 from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_material_button.js?v=94389364";
import * as i45 from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_material_dialog.js?v=94389364";
import * as i55 from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_material_icon.js?v=94389364";
import * as i65 from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_cdk_scrolling.js?v=94389364";
import * as i75 from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_material_menu.js?v=94389364";
import * as i8 from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_material_core.js?v=94389364";
import * as i9 from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_material_progress-bar.js?v=94389364";
import * as i10 from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_material_form-field.js?v=94389364";
import * as i11 from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_material_select.js?v=94389364";
import * as i122 from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_material_snack-bar.js?v=94389364";
import * as i132 from "/@fs/C:/Users/Youssef Khaled/Desktop/Provall/Provall.Web/node_modules/.cache/angular/20.3.27/Provall.Web/vite/deps/@angular_material_tooltip.js?v=94389364";
var _c0 = () => [1, 2, 3, 4, 5, 6];
var _forTrack02 = ($index, $item) => $item.key;
var _forTrack1 = ($index, $item) => $item.treasuryTransactionId;
function Treasury_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = i07.\u0275\u0275getCurrentView();
    i07.\u0275\u0275elementStart(0, "button", 33);
    i07.\u0275\u0275listener("click", function Treasury_Conditional_25_Template_button_click_0_listener() {
      i07.\u0275\u0275restoreView(_r1);
      const ctx_r1 = i07.\u0275\u0275nextContext();
      return i07.\u0275\u0275resetView(ctx_r1.openOpeningBalanceDialog());
    });
    i07.\u0275\u0275elementStart(1, "mat-icon", 7);
    i07.\u0275\u0275text(2, "settings");
    i07.\u0275\u0275elementEnd();
    i07.\u0275\u0275text(3);
    i07.\u0275\u0275pipe(4, "translate");
    i07.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    i07.\u0275\u0275advance(3);
    i07.\u0275\u0275textInterpolate1(" ", i07.\u0275\u0275pipeBind1(4, 1, "TREASURY.ACTIONS.SET_OPENING_BALANCE"), " ");
  }
}
function Treasury_Conditional_36_Template(rf, ctx) {
  if (rf & 1) {
    i07.\u0275\u0275element(0, "mat-progress-bar", 11);
  }
}
function Treasury_Conditional_38_For_2_Template(rf, ctx) {
  if (rf & 1) {
    i07.\u0275\u0275elementStart(0, "div", 34);
    i07.\u0275\u0275element(1, "div", 35)(2, "div", 36)(3, "div", 37);
    i07.\u0275\u0275elementEnd();
  }
}
function Treasury_Conditional_38_Template(rf, ctx) {
  if (rf & 1) {
    i07.\u0275\u0275elementStart(0, "div", 13);
    i07.\u0275\u0275repeaterCreate(1, Treasury_Conditional_38_For_2_Template, 4, 0, "div", 34, i07.\u0275\u0275repeaterTrackByIdentity);
    i07.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    i07.\u0275\u0275advance();
    i07.\u0275\u0275repeater(i07.\u0275\u0275pureFunction0(0, _c0));
  }
}
function Treasury_Conditional_39_Template(rf, ctx) {
  if (rf & 1) {
    i07.\u0275\u0275elementStart(0, "div", 14)(1, "mat-icon", 7);
    i07.\u0275\u0275text(2, "lock");
    i07.\u0275\u0275elementEnd();
    i07.\u0275\u0275elementStart(3, "p");
    i07.\u0275\u0275text(4);
    i07.\u0275\u0275pipe(5, "translate");
    i07.\u0275\u0275pipe(6, "translate");
    i07.\u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = i07.\u0275\u0275nextContext();
    i07.\u0275\u0275advance(4);
    i07.\u0275\u0275textInterpolate(ctx_r1.pinRequired() ? i07.\u0275\u0275pipeBind1(5, 1, "TREASURY.ERRORS.PIN_REQUIRED") : i07.\u0275\u0275pipeBind1(6, 3, "TREASURY.ERRORS.LOAD_FAILED"));
  }
}
function Treasury_Conditional_40_For_2_Template(rf, ctx) {
  if (rf & 1) {
    i07.\u0275\u0275elementStart(0, "article", 38)(1, "div", 39)(2, "mat-icon", 40);
    i07.\u0275\u0275text(3);
    i07.\u0275\u0275elementEnd()();
    i07.\u0275\u0275elementStart(4, "p", 41);
    i07.\u0275\u0275text(5);
    i07.\u0275\u0275pipe(6, "translate");
    i07.\u0275\u0275elementEnd();
    i07.\u0275\u0275elementStart(7, "p", 42);
    i07.\u0275\u0275text(8);
    i07.\u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const card_r3 = ctx.$implicit;
    i07.\u0275\u0275advance(3);
    i07.\u0275\u0275textInterpolate(card_r3.icon);
    i07.\u0275\u0275advance(2);
    i07.\u0275\u0275textInterpolate(i07.\u0275\u0275pipeBind1(6, 3, card_r3.labelKey));
    i07.\u0275\u0275advance(3);
    i07.\u0275\u0275textInterpolate(card_r3.value);
  }
}
function Treasury_Conditional_40_Template(rf, ctx) {
  if (rf & 1) {
    i07.\u0275\u0275elementStart(0, "div", 13);
    i07.\u0275\u0275repeaterCreate(1, Treasury_Conditional_40_For_2_Template, 9, 5, "article", 38, _forTrack02);
    i07.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = i07.\u0275\u0275nextContext();
    i07.\u0275\u0275advance();
    i07.\u0275\u0275repeater(ctx_r1.summaryCards());
  }
}
function Treasury_Conditional_76_For_33_Template(rf, ctx) {
  if (rf & 1) {
    i07.\u0275\u0275elementStart(0, "tr")(1, "td");
    i07.\u0275\u0275text(2);
    i07.\u0275\u0275elementEnd();
    i07.\u0275\u0275elementStart(3, "td");
    i07.\u0275\u0275text(4);
    i07.\u0275\u0275pipe(5, "date");
    i07.\u0275\u0275elementEnd();
    i07.\u0275\u0275elementStart(6, "td")(7, "span", 44);
    i07.\u0275\u0275text(8);
    i07.\u0275\u0275pipe(9, "translate");
    i07.\u0275\u0275elementEnd()();
    i07.\u0275\u0275elementStart(10, "td");
    i07.\u0275\u0275text(11);
    i07.\u0275\u0275elementEnd();
    i07.\u0275\u0275elementStart(12, "td");
    i07.\u0275\u0275text(13);
    i07.\u0275\u0275elementEnd();
    i07.\u0275\u0275elementStart(14, "td", 45);
    i07.\u0275\u0275text(15);
    i07.\u0275\u0275elementEnd();
    i07.\u0275\u0275elementStart(16, "td", 46);
    i07.\u0275\u0275text(17);
    i07.\u0275\u0275elementEnd();
    i07.\u0275\u0275elementStart(18, "td", 47);
    i07.\u0275\u0275text(19);
    i07.\u0275\u0275elementEnd();
    i07.\u0275\u0275elementStart(20, "td");
    i07.\u0275\u0275text(21);
    i07.\u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const transaction_r4 = ctx.$implicit;
    const ctx_r1 = i07.\u0275\u0275nextContext(2);
    i07.\u0275\u0275advance(2);
    i07.\u0275\u0275textInterpolate1("#", transaction_r4.treasuryTransactionId);
    i07.\u0275\u0275advance(2);
    i07.\u0275\u0275textInterpolate(i07.\u0275\u0275pipeBind2(5, 9, transaction_r4.transactionDate, "mediumDate"));
    i07.\u0275\u0275advance(4);
    i07.\u0275\u0275textInterpolate(i07.\u0275\u0275pipeBind1(9, 12, ctx_r1.typeLabel(transaction_r4.transactionType)));
    i07.\u0275\u0275advance(3);
    i07.\u0275\u0275textInterpolate(transaction_r4.referenceNumber);
    i07.\u0275\u0275advance(2);
    i07.\u0275\u0275textInterpolate(transaction_r4.description);
    i07.\u0275\u0275advance(2);
    i07.\u0275\u0275textInterpolate1(" ", transaction_r4.incomingAmount ? ctx_r1.formatMoney(transaction_r4.incomingAmount) : "\u2014", " ");
    i07.\u0275\u0275advance(2);
    i07.\u0275\u0275textInterpolate1(" ", transaction_r4.outgoingAmount ? ctx_r1.formatMoney(transaction_r4.outgoingAmount) : "\u2014", " ");
    i07.\u0275\u0275advance(2);
    i07.\u0275\u0275textInterpolate(ctx_r1.formatMoney(transaction_r4.balanceAfterTransaction));
    i07.\u0275\u0275advance(2);
    i07.\u0275\u0275textInterpolate(transaction_r4.createdByUserName);
  }
}
function Treasury_Conditional_76_ForEmpty_34_Template(rf, ctx) {
  if (rf & 1) {
    i07.\u0275\u0275elementStart(0, "tr")(1, "td", 48);
    i07.\u0275\u0275text(2);
    i07.\u0275\u0275pipe(3, "translate");
    i07.\u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    i07.\u0275\u0275advance(2);
    i07.\u0275\u0275textInterpolate(i07.\u0275\u0275pipeBind1(3, 1, "TREASURY.TABLE.EMPTY"));
  }
}
function Treasury_Conditional_76_Template(rf, ctx) {
  if (rf & 1) {
    i07.\u0275\u0275elementStart(0, "div", 30)(1, "table", 43)(2, "thead")(3, "tr")(4, "th");
    i07.\u0275\u0275text(5);
    i07.\u0275\u0275pipe(6, "translate");
    i07.\u0275\u0275elementEnd();
    i07.\u0275\u0275elementStart(7, "th");
    i07.\u0275\u0275text(8);
    i07.\u0275\u0275pipe(9, "translate");
    i07.\u0275\u0275elementEnd();
    i07.\u0275\u0275elementStart(10, "th");
    i07.\u0275\u0275text(11);
    i07.\u0275\u0275pipe(12, "translate");
    i07.\u0275\u0275elementEnd();
    i07.\u0275\u0275elementStart(13, "th");
    i07.\u0275\u0275text(14);
    i07.\u0275\u0275pipe(15, "translate");
    i07.\u0275\u0275elementEnd();
    i07.\u0275\u0275elementStart(16, "th");
    i07.\u0275\u0275text(17);
    i07.\u0275\u0275pipe(18, "translate");
    i07.\u0275\u0275elementEnd();
    i07.\u0275\u0275elementStart(19, "th");
    i07.\u0275\u0275text(20);
    i07.\u0275\u0275pipe(21, "translate");
    i07.\u0275\u0275elementEnd();
    i07.\u0275\u0275elementStart(22, "th");
    i07.\u0275\u0275text(23);
    i07.\u0275\u0275pipe(24, "translate");
    i07.\u0275\u0275elementEnd();
    i07.\u0275\u0275elementStart(25, "th");
    i07.\u0275\u0275text(26);
    i07.\u0275\u0275pipe(27, "translate");
    i07.\u0275\u0275elementEnd();
    i07.\u0275\u0275elementStart(28, "th");
    i07.\u0275\u0275text(29);
    i07.\u0275\u0275pipe(30, "translate");
    i07.\u0275\u0275elementEnd()()();
    i07.\u0275\u0275elementStart(31, "tbody");
    i07.\u0275\u0275repeaterCreate(32, Treasury_Conditional_76_For_33_Template, 22, 14, "tr", null, _forTrack1, false, Treasury_Conditional_76_ForEmpty_34_Template, 4, 3, "tr");
    i07.\u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = i07.\u0275\u0275nextContext();
    i07.\u0275\u0275advance(5);
    i07.\u0275\u0275textInterpolate(i07.\u0275\u0275pipeBind1(6, 10, "TREASURY.TABLE.ID"));
    i07.\u0275\u0275advance(3);
    i07.\u0275\u0275textInterpolate(i07.\u0275\u0275pipeBind1(9, 12, "TREASURY.TABLE.DATE"));
    i07.\u0275\u0275advance(3);
    i07.\u0275\u0275textInterpolate(i07.\u0275\u0275pipeBind1(12, 14, "TREASURY.TABLE.TYPE"));
    i07.\u0275\u0275advance(3);
    i07.\u0275\u0275textInterpolate(i07.\u0275\u0275pipeBind1(15, 16, "TREASURY.TABLE.REFERENCE"));
    i07.\u0275\u0275advance(3);
    i07.\u0275\u0275textInterpolate(i07.\u0275\u0275pipeBind1(18, 18, "TREASURY.TABLE.DESCRIPTION"));
    i07.\u0275\u0275advance(3);
    i07.\u0275\u0275textInterpolate(i07.\u0275\u0275pipeBind1(21, 20, "TREASURY.TABLE.INCOMING"));
    i07.\u0275\u0275advance(3);
    i07.\u0275\u0275textInterpolate(i07.\u0275\u0275pipeBind1(24, 22, "TREASURY.TABLE.OUTGOING"));
    i07.\u0275\u0275advance(3);
    i07.\u0275\u0275textInterpolate(i07.\u0275\u0275pipeBind1(27, 24, "TREASURY.TABLE.BALANCE"));
    i07.\u0275\u0275advance(3);
    i07.\u0275\u0275textInterpolate(i07.\u0275\u0275pipeBind1(30, 26, "TREASURY.TABLE.CREATED_BY"));
    i07.\u0275\u0275advance(3);
    i07.\u0275\u0275repeater(ctx_r1.filteredTransactions());
  }
}
function Treasury_Conditional_78_Template(rf, ctx) {
  if (rf & 1) {
    i07.\u0275\u0275element(0, "app-treasury-statement-printable", 32);
  }
  if (rf & 2) {
    const ctx_r1 = i07.\u0275\u0275nextContext();
    i07.\u0275\u0275property("transactions", ctx_r1.filteredTransactions())("summary", ctx_r1.summary())("exportedAt", ctx_r1.exportedAt())("language", ctx_r1.currentLanguage());
  }
}
var Treasury = class _Treasury {
  treasuryService = inject6(TreasuryService);
  dialog = inject6(MatDialog);
  snackBar = inject6(MatSnackBar);
  translate = inject6(TranslateService);
  languageService = inject6(LanguageService);
  constructor() {
    console.log("[TREASURY-DEBUG] TreasuryComponent constructor");
  }
  loading = signal5(true, ...ngDevMode ? [{ debugName: "loading" }] : []);
  loadError = signal5(false, ...ngDevMode ? [{ debugName: "loadError" }] : []);
  pinRequired = signal5(false, ...ngDevMode ? [{ debugName: "pinRequired" }] : []);
  summary = signal5(null, ...ngDevMode ? [{ debugName: "summary" }] : []);
  transactions = signal5([], ...ngDevMode ? [{ debugName: "transactions" }] : []);
  exportedAt = signal5(/* @__PURE__ */ new Date(), ...ngDevMode ? [{ debugName: "exportedAt" }] : []);
  searchQuery = signal5("", ...ngDevMode ? [{ debugName: "searchQuery" }] : []);
  dateFrom = signal5("", ...ngDevMode ? [{ debugName: "dateFrom" }] : []);
  dateTo = signal5("", ...ngDevMode ? [{ debugName: "dateTo" }] : []);
  typeFilter = signal5("ALL", ...ngDevMode ? [{ debugName: "typeFilter" }] : []);
  currentLanguage = this.languageService.currentLanguage;
  filteredTransactions = computed(() => this.transactions(), ...ngDevMode ? [{ debugName: "filteredTransactions" }] : []);
  summaryCards = computed(() => {
    const data = this.summary();
    if (!data) {
      return [];
    }
    return [
      {
        key: "balance",
        labelKey: "TREASURY.SUMMARY.CURRENT_BALANCE",
        icon: "account_balance_wallet",
        value: this.formatMoney(data.currentBalance)
      },
      {
        key: "todayIncome",
        labelKey: "TREASURY.SUMMARY.TODAY_INCOME",
        icon: "trending_up",
        value: this.formatMoney(data.todayIncome)
      },
      {
        key: "todayExpenses",
        labelKey: "TREASURY.SUMMARY.TODAY_EXPENSES",
        icon: "trending_down",
        value: this.formatMoney(data.todayExpenses)
      },
      {
        key: "totalIncome",
        labelKey: "TREASURY.SUMMARY.TOTAL_INCOME",
        icon: "payments",
        value: this.formatMoney(data.totalIncome)
      },
      {
        key: "totalExpenses",
        labelKey: "TREASURY.SUMMARY.TOTAL_EXPENSES",
        icon: "money_off",
        value: this.formatMoney(data.totalExpenses)
      },
      {
        key: "count",
        labelKey: "TREASURY.SUMMARY.TRANSACTIONS",
        icon: "receipt_long",
        value: data.transactionsCount.toLocaleString()
      }
    ];
  }, ...ngDevMode ? [{ debugName: "summaryCards" }] : []);
  ngOnInit() {
    console.log("[TREASURY-DEBUG] TreasuryComponent ngOnInit", {
      loading: this.loading(),
      loadError: this.loadError(),
      pinRequired: this.pinRequired(),
      summary: this.summary(),
      transactionsCount: this.transactions().length
    });
    this.initializeAccess();
  }
  formatMoney(amount) {
    return formatCurrency(amount, this.currentLanguage());
  }
  typeLabel(type) {
    return treasuryTypeLabelKey(type);
  }
  onSearchInput(value) {
    this.searchQuery.set(value);
    this.reloadTransactions();
  }
  onDateFromChange(value) {
    this.dateFrom.set(value);
    this.reloadTransactions();
  }
  onDateToChange(value) {
    this.dateTo.set(value);
    this.reloadTransactions();
  }
  onTypeChange(value) {
    this.typeFilter.set(value);
    this.reloadTransactions();
  }
  resetFilters() {
    this.searchQuery.set("");
    this.dateFrom.set("");
    this.dateTo.set("");
    this.typeFilter.set("ALL");
    this.reloadTransactions();
  }
  refresh() {
    this.loadPageData();
  }
  openDepositDialog() {
    const summary = this.summary();
    if (!summary) {
      return;
    }
    this.dialog.open(TreasuryDepositDialog, {
      width: "520px",
      maxWidth: "95vw",
      autoFocus: false,
      panelClass: "provall-form-dialog-panel",
      data: { currentBalance: summary.currentBalance }
    }).afterClosed().subscribe((result) => {
      if (result?.saved) {
        this.loadPageData();
      }
    });
  }
  openWithdrawalDialog() {
    const summary = this.summary();
    if (!summary) {
      return;
    }
    this.dialog.open(TreasuryWithdrawalDialog, {
      width: "520px",
      maxWidth: "95vw",
      autoFocus: false,
      panelClass: "provall-form-dialog-panel",
      data: { currentBalance: summary.currentBalance }
    }).afterClosed().subscribe((result) => {
      if (result?.saved) {
        this.loadPageData();
      }
    });
  }
  openOpeningBalanceDialog() {
    const summary = this.summary();
    if (!summary) {
      return;
    }
    this.dialog.open(TreasuryOpeningBalanceDialog, {
      width: "520px",
      maxWidth: "95vw",
      autoFocus: false,
      panelClass: "provall-form-dialog-panel",
      data: { currentBalance: summary.currentBalance }
    }).afterClosed().subscribe((result) => {
      if (result?.saved) {
        this.loadPageData();
      }
    });
  }
  exportExcel() {
    const summary = this.summary();
    if (!summary) {
      return;
    }
    exportTreasuryCsv(this.filteredTransactions(), summary, this.currentLanguage());
  }
  exportPdf() {
    this.exportedAt.set(/* @__PURE__ */ new Date());
    setTimeout(() => window.print(), 150);
  }
  initializeAccess() {
    console.log("[TREASURY-DEBUG] TreasuryComponent.initializeAccess enter");
    this.loading.set(true);
    this.treasuryService.getPinStatus().pipe(tap2((status) => console.log("[TREASURY-DEBUG] TreasuryComponent.initializeAccess getPinStatus result", status)), switchMap((status) => {
      console.log("[TREASURY-DEBUG] TreasuryComponent.initializeAccess switchMap", { hasPin: status.hasPin });
      if (!status.hasPin) {
        return this.promptForPin(false).pipe(tap2((granted) => console.log("[TREASURY-DEBUG] TreasuryComponent.initializeAccess promptForPin(false) result", granted)), switchMap((granted) => granted ? this.loadPageData$() : of(null)));
      }
      return this.loadPageData$().pipe(catchError((error) => {
        console.error("[TREASURY-DEBUG] TreasuryComponent.initializeAccess loadPageData$ error", error);
        return this.promptForPin(true).pipe(tap2((granted) => console.log("[TREASURY-DEBUG] TreasuryComponent.initializeAccess promptForPin(true) result", granted)), switchMap((granted) => granted ? this.loadPageData$() : of(null)));
      }));
    }), finalize5(() => {
      console.log("[TREASURY-DEBUG] TreasuryComponent.initializeAccess finalize", {
        loading: false,
        loadError: this.loadError(),
        pinRequired: this.pinRequired(),
        summary: this.summary(),
        transactionsCount: this.transactions().length
      });
      this.loading.set(false);
    })).subscribe({
      next: (loaded) => {
        console.log("[TREASURY-DEBUG] TreasuryComponent.initializeAccess subscribe next", { loaded });
        if (loaded === null) {
          this.pinRequired.set(true);
          this.loadError.set(true);
          console.log("[TREASURY-DEBUG] TreasuryComponent.initializeAccess pin required / load error state set");
        }
      },
      error: (error) => {
        console.error("[TREASURY-DEBUG] TreasuryComponent.initializeAccess subscribe error", error);
        this.loadError.set(true);
      }
    });
  }
  loadPageData() {
    this.loading.set(true);
    this.loadPageData$().pipe(finalize5(() => this.loading.set(false))).subscribe({
      error: () => this.loadError.set(true)
    });
  }
  loadPageData$() {
    console.log("[TREASURY-DEBUG] TreasuryComponent.loadPageData$ enter");
    return forkJoin({
      summary: this.treasuryService.getSummary(),
      transactions: this.treasuryService.getTransactions(this.buildFilter())
    }).pipe(tap2(({ summary, transactions }) => console.log("[TREASURY-DEBUG] TreasuryComponent.loadPageData$ forkJoin success", {
      summary,
      transactionsCount: transactions.length
    })), switchMap(({ summary, transactions }) => {
      this.summary.set(summary);
      this.transactions.set(transactions);
      this.loadError.set(false);
      this.pinRequired.set(false);
      console.log("[TREASURY-DEBUG] TreasuryComponent.loadPageData$ state updated", {
        loadError: this.loadError(),
        pinRequired: this.pinRequired(),
        summary: this.summary(),
        transactionsCount: this.transactions().length
      });
      return of(true);
    }), catchError((error) => {
      console.error("[TREASURY-DEBUG] TreasuryComponent.loadPageData$ forkJoin error", error);
      throw error;
    }));
  }
  reloadTransactions() {
    this.treasuryService.getTransactions(this.buildFilter()).subscribe({
      next: (transactions) => this.transactions.set(transactions),
      error: () => {
        this.snackBar.open(this.translate.instant("TREASURY.ERRORS.LOAD_FAILED"), "Close", {
          duration: 4e3
        });
      }
    });
  }
  buildFilter() {
    return {
      dateFrom: this.dateFrom() || void 0,
      dateTo: this.dateTo() || void 0,
      transactionType: this.typeFilter(),
      search: this.searchQuery() || void 0
    };
  }
  promptForPin(hasPin) {
    console.log("[TREASURY-DEBUG] TreasuryComponent.promptForPin dialog open", { hasPin });
    const dialogRef = this.dialog.open(TreasuryPinDialog, {
      width: "460px",
      maxWidth: "95vw",
      disableClose: true,
      autoFocus: true,
      panelClass: "provall-form-dialog-panel",
      data: { hasPin }
    });
    return dialogRef.afterClosed().pipe(tap2((granted) => console.log("[TREASURY-DEBUG] TreasuryComponent.promptForPin dialog close", { granted })), switchMap((granted) => of(Boolean(granted))));
  }
  static \u0275fac = function Treasury_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Treasury)();
  };
  static \u0275cmp = /* @__PURE__ */ i07.\u0275\u0275defineComponent({ type: _Treasury, selectors: [["app-treasury"]], decls: 79, vars: 62, consts: [[1, "treasury-page", "page-content"], [1, "treasury-page__header"], [1, "treasury-page__header-text"], [1, "treasury-page__title"], [1, "treasury-page__subtitle"], [1, "treasury-page__header-actions"], ["type", "button", "mat-stroked-button", "", 1, "treasury-page__btn", 3, "click", "disabled"], ["fontSet", "material-symbols-outlined"], ["type", "button", "mat-stroked-button", "", 1, "treasury-page__btn"], ["type", "button", "mat-flat-button", "", "color", "primary", 1, "treasury-page__btn", 3, "click", "disabled"], ["type", "button", "mat-flat-button", "", "color", "warn", 1, "treasury-page__btn", 3, "click", "disabled"], ["mode", "indeterminate"], [1, "treasury-page__section"], [1, "treasury-page__cards"], [1, "empty-state", "provall-surface"], [1, "treasury-page__filters", "provall-surface", "provall-surface--static"], [1, "treasury-filters"], [1, "treasury-filters__search"], ["type", "search", 3, "input", "value", "placeholder"], ["type", "date", 1, "treasury-filters__date", 3, "change", "value"], [1, "treasury-filters__select", 3, "valueChange", "value"], ["value", "ALL"], ["value", "PaymentReceived"], ["value", "RefundIssued"], ["value", "ManualDeposit"], ["value", "ManualWithdrawal"], ["value", "OpeningBalance"], ["value", "Adjustment"], ["type", "button", "mat-stroked-button", "", 3, "click"], [1, "treasury-page__table-section", "provall-surface", "provall-surface--static"], [1, "treasury-table-wrap"], [1, "treasury-page__print-only"], [3, "transactions", "summary", "exportedAt", "language"], ["type", "button", "mat-stroked-button", "", 1, "treasury-page__btn", 3, "click"], [1, "summary-card", "provall-surface", "summary-card--skeleton"], [1, "skeleton", "skeleton--icon"], [1, "skeleton", "skeleton--label"], [1, "skeleton", "skeleton--value"], [1, "summary-card", "provall-surface"], [1, "summary-card__icon-wrap"], ["fontSet", "material-symbols-outlined", 1, "summary-card__icon"], [1, "summary-card__label"], [1, "summary-card__value"], [1, "treasury-table"], [1, "treasury-type-badge"], [1, "treasury-table__money", "treasury-table__money--in"], [1, "treasury-table__money", "treasury-table__money--out"], [1, "treasury-table__money"], ["colspan", "9", 1, "treasury-table__empty"]], template: function Treasury_Template(rf, ctx) {
    if (rf & 1) {
      i07.\u0275\u0275elementStart(0, "div", 0)(1, "header", 1)(2, "div", 2)(3, "h1", 3);
      i07.\u0275\u0275text(4);
      i07.\u0275\u0275pipe(5, "translate");
      i07.\u0275\u0275elementEnd();
      i07.\u0275\u0275elementStart(6, "p", 4);
      i07.\u0275\u0275text(7);
      i07.\u0275\u0275pipe(8, "translate");
      i07.\u0275\u0275elementEnd()();
      i07.\u0275\u0275elementStart(9, "div", 5)(10, "button", 6);
      i07.\u0275\u0275listener("click", function Treasury_Template_button_click_10_listener() {
        return ctx.refresh();
      });
      i07.\u0275\u0275elementStart(11, "mat-icon", 7);
      i07.\u0275\u0275text(12, "refresh");
      i07.\u0275\u0275elementEnd();
      i07.\u0275\u0275text(13);
      i07.\u0275\u0275pipe(14, "translate");
      i07.\u0275\u0275elementEnd();
      i07.\u0275\u0275elementStart(15, "button", 6);
      i07.\u0275\u0275listener("click", function Treasury_Template_button_click_15_listener() {
        return ctx.exportExcel();
      });
      i07.\u0275\u0275elementStart(16, "mat-icon", 7);
      i07.\u0275\u0275text(17, "table_view");
      i07.\u0275\u0275elementEnd();
      i07.\u0275\u0275text(18);
      i07.\u0275\u0275pipe(19, "translate");
      i07.\u0275\u0275elementEnd();
      i07.\u0275\u0275elementStart(20, "button", 6);
      i07.\u0275\u0275listener("click", function Treasury_Template_button_click_20_listener() {
        return ctx.exportPdf();
      });
      i07.\u0275\u0275elementStart(21, "mat-icon", 7);
      i07.\u0275\u0275text(22, "picture_as_pdf");
      i07.\u0275\u0275elementEnd();
      i07.\u0275\u0275text(23);
      i07.\u0275\u0275pipe(24, "translate");
      i07.\u0275\u0275elementEnd();
      i07.\u0275\u0275conditionalCreate(25, Treasury_Conditional_25_Template, 5, 3, "button", 8);
      i07.\u0275\u0275elementStart(26, "button", 9);
      i07.\u0275\u0275listener("click", function Treasury_Template_button_click_26_listener() {
        return ctx.openDepositDialog();
      });
      i07.\u0275\u0275elementStart(27, "mat-icon", 7);
      i07.\u0275\u0275text(28, "add_circle");
      i07.\u0275\u0275elementEnd();
      i07.\u0275\u0275text(29);
      i07.\u0275\u0275pipe(30, "translate");
      i07.\u0275\u0275elementEnd();
      i07.\u0275\u0275elementStart(31, "button", 10);
      i07.\u0275\u0275listener("click", function Treasury_Template_button_click_31_listener() {
        return ctx.openWithdrawalDialog();
      });
      i07.\u0275\u0275elementStart(32, "mat-icon", 7);
      i07.\u0275\u0275text(33, "remove_circle");
      i07.\u0275\u0275elementEnd();
      i07.\u0275\u0275text(34);
      i07.\u0275\u0275pipe(35, "translate");
      i07.\u0275\u0275elementEnd()()();
      i07.\u0275\u0275conditionalCreate(36, Treasury_Conditional_36_Template, 1, 0, "mat-progress-bar", 11);
      i07.\u0275\u0275elementStart(37, "section", 12);
      i07.\u0275\u0275conditionalCreate(38, Treasury_Conditional_38_Template, 3, 1, "div", 13)(39, Treasury_Conditional_39_Template, 7, 5, "div", 14)(40, Treasury_Conditional_40_Template, 3, 0, "div", 13);
      i07.\u0275\u0275elementEnd();
      i07.\u0275\u0275elementStart(41, "section", 15)(42, "div", 16)(43, "label", 17)(44, "mat-icon", 7);
      i07.\u0275\u0275text(45, "search");
      i07.\u0275\u0275elementEnd();
      i07.\u0275\u0275elementStart(46, "input", 18);
      i07.\u0275\u0275pipe(47, "translate");
      i07.\u0275\u0275listener("input", function Treasury_Template_input_input_46_listener($event) {
        return ctx.onSearchInput($event.target.value);
      });
      i07.\u0275\u0275elementEnd()();
      i07.\u0275\u0275elementStart(48, "input", 19);
      i07.\u0275\u0275listener("change", function Treasury_Template_input_change_48_listener($event) {
        return ctx.onDateFromChange($event.target.value);
      });
      i07.\u0275\u0275elementEnd();
      i07.\u0275\u0275elementStart(49, "input", 19);
      i07.\u0275\u0275listener("change", function Treasury_Template_input_change_49_listener($event) {
        return ctx.onDateToChange($event.target.value);
      });
      i07.\u0275\u0275elementEnd();
      i07.\u0275\u0275elementStart(50, "mat-select", 20);
      i07.\u0275\u0275listener("valueChange", function Treasury_Template_mat_select_valueChange_50_listener($event) {
        return ctx.onTypeChange($event);
      });
      i07.\u0275\u0275elementStart(51, "mat-option", 21);
      i07.\u0275\u0275text(52);
      i07.\u0275\u0275pipe(53, "translate");
      i07.\u0275\u0275elementEnd();
      i07.\u0275\u0275elementStart(54, "mat-option", 22);
      i07.\u0275\u0275text(55);
      i07.\u0275\u0275pipe(56, "translate");
      i07.\u0275\u0275elementEnd();
      i07.\u0275\u0275elementStart(57, "mat-option", 23);
      i07.\u0275\u0275text(58);
      i07.\u0275\u0275pipe(59, "translate");
      i07.\u0275\u0275elementEnd();
      i07.\u0275\u0275elementStart(60, "mat-option", 24);
      i07.\u0275\u0275text(61);
      i07.\u0275\u0275pipe(62, "translate");
      i07.\u0275\u0275elementEnd();
      i07.\u0275\u0275elementStart(63, "mat-option", 25);
      i07.\u0275\u0275text(64);
      i07.\u0275\u0275pipe(65, "translate");
      i07.\u0275\u0275elementEnd();
      i07.\u0275\u0275elementStart(66, "mat-option", 26);
      i07.\u0275\u0275text(67);
      i07.\u0275\u0275pipe(68, "translate");
      i07.\u0275\u0275elementEnd();
      i07.\u0275\u0275elementStart(69, "mat-option", 27);
      i07.\u0275\u0275text(70);
      i07.\u0275\u0275pipe(71, "translate");
      i07.\u0275\u0275elementEnd()();
      i07.\u0275\u0275elementStart(72, "button", 28);
      i07.\u0275\u0275listener("click", function Treasury_Template_button_click_72_listener() {
        return ctx.resetFilters();
      });
      i07.\u0275\u0275text(73);
      i07.\u0275\u0275pipe(74, "translate");
      i07.\u0275\u0275elementEnd()()();
      i07.\u0275\u0275elementStart(75, "section", 29);
      i07.\u0275\u0275conditionalCreate(76, Treasury_Conditional_76_Template, 35, 28, "div", 30);
      i07.\u0275\u0275elementEnd();
      i07.\u0275\u0275elementStart(77, "div", 31);
      i07.\u0275\u0275conditionalCreate(78, Treasury_Conditional_78_Template, 1, 4, "app-treasury-statement-printable", 32);
      i07.\u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      i07.\u0275\u0275advance(4);
      i07.\u0275\u0275textInterpolate(i07.\u0275\u0275pipeBind1(5, 30, "TREASURY.TITLE"));
      i07.\u0275\u0275advance(3);
      i07.\u0275\u0275textInterpolate(i07.\u0275\u0275pipeBind1(8, 32, "TREASURY.SUBTITLE"));
      i07.\u0275\u0275advance(3);
      i07.\u0275\u0275property("disabled", ctx.loading());
      i07.\u0275\u0275advance(3);
      i07.\u0275\u0275textInterpolate1(" ", i07.\u0275\u0275pipeBind1(14, 34, "TREASURY.ACTIONS.REFRESH"), " ");
      i07.\u0275\u0275advance(2);
      i07.\u0275\u0275property("disabled", ctx.loading() || !ctx.summary());
      i07.\u0275\u0275advance(3);
      i07.\u0275\u0275textInterpolate1(" ", i07.\u0275\u0275pipeBind1(19, 36, "TREASURY.ACTIONS.EXPORT_EXCEL"), " ");
      i07.\u0275\u0275advance(2);
      i07.\u0275\u0275property("disabled", ctx.loading() || !ctx.summary());
      i07.\u0275\u0275advance(3);
      i07.\u0275\u0275textInterpolate1(" ", i07.\u0275\u0275pipeBind1(24, 38, "TREASURY.ACTIONS.EXPORT_PDF"), " ");
      i07.\u0275\u0275advance(2);
      i07.\u0275\u0275conditional(ctx.summary() && !ctx.summary().hasOpeningBalance ? 25 : -1);
      i07.\u0275\u0275advance();
      i07.\u0275\u0275property("disabled", ctx.loading() || !ctx.summary());
      i07.\u0275\u0275advance(3);
      i07.\u0275\u0275textInterpolate1(" ", i07.\u0275\u0275pipeBind1(30, 40, "TREASURY.ACTIONS.ADD_DEPOSIT"), " ");
      i07.\u0275\u0275advance(2);
      i07.\u0275\u0275property("disabled", ctx.loading() || !ctx.summary());
      i07.\u0275\u0275advance(3);
      i07.\u0275\u0275textInterpolate1(" ", i07.\u0275\u0275pipeBind1(35, 42, "TREASURY.ACTIONS.ADD_WITHDRAWAL"), " ");
      i07.\u0275\u0275advance(2);
      i07.\u0275\u0275conditional(ctx.loading() ? 36 : -1);
      i07.\u0275\u0275advance(2);
      i07.\u0275\u0275conditional(ctx.loading() ? 38 : ctx.loadError() ? 39 : 40);
      i07.\u0275\u0275advance(8);
      i07.\u0275\u0275property("value", ctx.searchQuery())("placeholder", i07.\u0275\u0275pipeBind1(47, 44, "TREASURY.FILTERS.SEARCH"));
      i07.\u0275\u0275advance(2);
      i07.\u0275\u0275property("value", ctx.dateFrom());
      i07.\u0275\u0275advance();
      i07.\u0275\u0275property("value", ctx.dateTo());
      i07.\u0275\u0275advance();
      i07.\u0275\u0275property("value", ctx.typeFilter());
      i07.\u0275\u0275advance(2);
      i07.\u0275\u0275textInterpolate(i07.\u0275\u0275pipeBind1(53, 46, "TREASURY.FILTERS.ALL_TYPES"));
      i07.\u0275\u0275advance(3);
      i07.\u0275\u0275textInterpolate(i07.\u0275\u0275pipeBind1(56, 48, "TREASURY.TYPES.PAYMENTRECEIVED"));
      i07.\u0275\u0275advance(3);
      i07.\u0275\u0275textInterpolate(i07.\u0275\u0275pipeBind1(59, 50, "TREASURY.TYPES.REFUNDISSUED"));
      i07.\u0275\u0275advance(3);
      i07.\u0275\u0275textInterpolate(i07.\u0275\u0275pipeBind1(62, 52, "TREASURY.TYPES.MANUALDEPOSIT"));
      i07.\u0275\u0275advance(3);
      i07.\u0275\u0275textInterpolate(i07.\u0275\u0275pipeBind1(65, 54, "TREASURY.TYPES.MANUALWITHDRAWAL"));
      i07.\u0275\u0275advance(3);
      i07.\u0275\u0275textInterpolate(i07.\u0275\u0275pipeBind1(68, 56, "TREASURY.TYPES.OPENINGBALANCE"));
      i07.\u0275\u0275advance(3);
      i07.\u0275\u0275textInterpolate(i07.\u0275\u0275pipeBind1(71, 58, "TREASURY.TYPES.ADJUSTMENT"));
      i07.\u0275\u0275advance(3);
      i07.\u0275\u0275textInterpolate(i07.\u0275\u0275pipeBind1(74, 60, "TREASURY.FILTERS.RESET"));
      i07.\u0275\u0275advance(3);
      i07.\u0275\u0275conditional(!ctx.loading() && !ctx.loadError() ? 76 : -1);
      i07.\u0275\u0275advance(2);
      i07.\u0275\u0275conditional(ctx.summary() ? 78 : -1);
    }
  }, dependencies: [
    FormsModule5,
    i15.\u0275NgNoValidate,
    i15.NgSelectOption,
    i15.\u0275NgSelectMultipleOption,
    i15.DefaultValueAccessor,
    i15.NumberValueAccessor,
    i15.RangeValueAccessor,
    i15.CheckboxControlValueAccessor,
    i15.SelectControlValueAccessor,
    i15.SelectMultipleControlValueAccessor,
    i15.RadioControlValueAccessor,
    i15.NgControlStatus,
    i15.NgControlStatusGroup,
    i15.RequiredValidator,
    i15.MinLengthValidator,
    i15.MaxLengthValidator,
    i15.PatternValidator,
    i15.CheckboxRequiredValidator,
    i15.EmailValidator,
    i15.MinValidator,
    i15.MaxValidator,
    i15.NgModel,
    i15.NgModelGroup,
    i15.NgForm,
    MatButtonModule5,
    i25.Dir,
    i35.MatButton,
    i35.MatMiniFabButton,
    i35.MatIconButton,
    i35.MatFabButton,
    MatDialogModule,
    i45.MatDialogContainer,
    i45.MatDialogClose,
    i45.MatDialogTitle,
    i45.MatDialogActions,
    i45.MatDialogContent,
    MatIconModule,
    i55.MatIcon,
    MatMenuModule,
    i65.CdkScrollable,
    i75.MatMenu,
    i75.MatMenuItem,
    i75.MatMenuContent,
    i75.MatMenuTrigger,
    i75.MatContextMenuTrigger,
    MatOptionModule,
    i8.MatOption,
    i8.MatOptgroup,
    MatProgressBarModule,
    i9.MatProgressBar,
    MatSelectModule,
    i10.MatFormField,
    i10.MatLabel,
    i10.MatHint,
    i10.MatError,
    i10.MatPrefix,
    i10.MatSuffix,
    i11.MatSelect,
    i11.MatSelectTrigger,
    MatSnackBarModule,
    i122.MatSnackBarContainer,
    i122.MatSnackBarLabel,
    i122.MatSnackBarActions,
    i122.MatSnackBarAction,
    MatTooltipModule,
    i132.MatTooltip,
    i132.TooltipComponent,
    TreasuryStatementPrintable,
    DatePipe2,
    TranslatePipe6
  ], styles: ["\n\n.treasury-page[_ngcontent-%COMP%] {\n  width: 100%;\n  min-width: 0;\n  box-sizing: border-box;\n}\n.treasury-page__header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 1rem;\n  margin-bottom: 1.25rem;\n}\n.treasury-page__header-text[_ngcontent-%COMP%] {\n  min-width: 0;\n}\n.treasury-page__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: var(--provall-font-title);\n  font-weight: 700;\n  color: var(--provall-primary);\n}\n.treasury-page__subtitle[_ngcontent-%COMP%] {\n  margin: 0.375rem 0 0;\n  color: var(--provall-text-muted);\n}\n.treasury-page__header-actions[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: flex-end;\n  gap: 0.5rem;\n}\n.treasury-page__btn[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  margin-inline-end: 0.25rem;\n}\n.treasury-page__section[_ngcontent-%COMP%] {\n  margin-bottom: 1.25rem;\n}\n.treasury-page__cards[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 0.75rem;\n}\n.treasury-page__filters[_ngcontent-%COMP%] {\n  margin-bottom: 1rem;\n  padding: 1rem;\n}\n.treasury-filters[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.75rem;\n  align-items: center;\n}\n.treasury-filters__search[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  flex: 1 1 220px;\n  min-width: 220px;\n  border: 1px solid var(--provall-border);\n  border-radius: 0.5rem;\n  padding: 0.5rem 0.75rem;\n}\n.treasury-filters__search[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  border: 0;\n  outline: 0;\n  width: 100%;\n  background: transparent;\n}\n.treasury-filters__date[_ngcontent-%COMP%], \n.treasury-filters__select[_ngcontent-%COMP%] {\n  min-width: 160px;\n}\n.treasury-page__table-section[_ngcontent-%COMP%] {\n  padding: 1rem;\n}\n.treasury-table-wrap[_ngcontent-%COMP%] {\n  overflow-x: auto;\n}\n.treasury-table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n  min-width: 980px;\n}\n.treasury-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], \n.treasury-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 0.75rem;\n  border-bottom: 1px solid var(--provall-border);\n  text-align: start;\n  vertical-align: top;\n}\n.treasury-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  font-size: var(--provall-font-label);\n  color: var(--provall-text-muted);\n  font-weight: 600;\n}\n.treasury-table__money[_ngcontent-%COMP%] {\n  white-space: nowrap;\n  font-variant-numeric: tabular-nums;\n}\n.treasury-table__money--in[_ngcontent-%COMP%] {\n  color: #067647;\n}\n.treasury-table__money--out[_ngcontent-%COMP%] {\n  color: #b42318;\n}\n.treasury-table__empty[_ngcontent-%COMP%] {\n  text-align: center;\n  color: var(--provall-text-muted);\n  padding: 2rem;\n}\n.treasury-type-badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  padding: 0.125rem 0.5rem;\n  border-radius: 999px;\n  background: var(--provall-surface-muted, #f3f4f6);\n  font-size: var(--provall-font-label);\n}\n.treasury-page__print-only[_ngcontent-%COMP%] {\n  display: none;\n}\n@media (max-width: 1100px) {\n  .treasury-page__cards[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n}\n@media (max-width: 720px) {\n  .treasury-page__header[_ngcontent-%COMP%] {\n    flex-direction: column;\n  }\n  .treasury-page__cards[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n@media print {\n  .treasury-page__header[_ngcontent-%COMP%], \n   .treasury-page__section[_ngcontent-%COMP%], \n   .treasury-page__filters[_ngcontent-%COMP%], \n   .treasury-page__table-section[_ngcontent-%COMP%], \n   mat-progress-bar[_ngcontent-%COMP%] {\n    display: none !important;\n  }\n  .treasury-page__print-only[_ngcontent-%COMP%] {\n    display: block !important;\n  }\n}\n/*# sourceMappingURL=treasury.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i07.\u0275setClassMetadata(Treasury, [{
    type: Component6,
    args: [{ selector: "app-treasury", imports: [
      DatePipe2,
      FormsModule5,
      MatButtonModule5,
      MatDialogModule,
      MatIconModule,
      MatMenuModule,
      MatOptionModule,
      MatProgressBarModule,
      MatSelectModule,
      MatSnackBarModule,
      MatTooltipModule,
      TranslatePipe6,
      TreasuryStatementPrintable
    ], template: `<div class="treasury-page page-content">
  <header class="treasury-page__header">
    <div class="treasury-page__header-text">
      <h1 class="treasury-page__title">{{ 'TREASURY.TITLE' | translate }}</h1>
      <p class="treasury-page__subtitle">{{ 'TREASURY.SUBTITLE' | translate }}</p>
    </div>

    <div class="treasury-page__header-actions">
      <button type="button" mat-stroked-button class="treasury-page__btn" (click)="refresh()" [disabled]="loading()">
        <mat-icon fontSet="material-symbols-outlined">refresh</mat-icon>
        {{ 'TREASURY.ACTIONS.REFRESH' | translate }}
      </button>

      <button
        type="button"
        mat-stroked-button
        class="treasury-page__btn"
        [disabled]="loading() || !summary()"
        (click)="exportExcel()"
      >
        <mat-icon fontSet="material-symbols-outlined">table_view</mat-icon>
        {{ 'TREASURY.ACTIONS.EXPORT_EXCEL' | translate }}
      </button>

      <button
        type="button"
        mat-stroked-button
        class="treasury-page__btn"
        [disabled]="loading() || !summary()"
        (click)="exportPdf()"
      >
        <mat-icon fontSet="material-symbols-outlined">picture_as_pdf</mat-icon>
        {{ 'TREASURY.ACTIONS.EXPORT_PDF' | translate }}
      </button>

      @if (summary() && !summary()!.hasOpeningBalance) {
        <button type="button" mat-stroked-button class="treasury-page__btn" (click)="openOpeningBalanceDialog()">
          <mat-icon fontSet="material-symbols-outlined">settings</mat-icon>
          {{ 'TREASURY.ACTIONS.SET_OPENING_BALANCE' | translate }}
        </button>
      }

      <button type="button" mat-flat-button color="primary" class="treasury-page__btn" (click)="openDepositDialog()" [disabled]="loading() || !summary()">
        <mat-icon fontSet="material-symbols-outlined">add_circle</mat-icon>
        {{ 'TREASURY.ACTIONS.ADD_DEPOSIT' | translate }}
      </button>

      <button type="button" mat-flat-button color="warn" class="treasury-page__btn" (click)="openWithdrawalDialog()" [disabled]="loading() || !summary()">
        <mat-icon fontSet="material-symbols-outlined">remove_circle</mat-icon>
        {{ 'TREASURY.ACTIONS.ADD_WITHDRAWAL' | translate }}
      </button>
    </div>
  </header>

  @if (loading()) {
    <mat-progress-bar mode="indeterminate"></mat-progress-bar>
  }

  <section class="treasury-page__section">
    @if (loading()) {
      <div class="treasury-page__cards">
        @for (i of [1, 2, 3, 4, 5, 6]; track i) {
          <div class="summary-card provall-surface summary-card--skeleton">
            <div class="skeleton skeleton--icon"></div>
            <div class="skeleton skeleton--label"></div>
            <div class="skeleton skeleton--value"></div>
          </div>
        }
      </div>
    } @else if (loadError()) {
      <div class="empty-state provall-surface">
        <mat-icon fontSet="material-symbols-outlined">lock</mat-icon>
        <p>{{ pinRequired() ? ('TREASURY.ERRORS.PIN_REQUIRED' | translate) : ('TREASURY.ERRORS.LOAD_FAILED' | translate) }}</p>
      </div>
    } @else {
      <div class="treasury-page__cards">
        @for (card of summaryCards(); track card.key) {
          <article class="summary-card provall-surface">
            <div class="summary-card__icon-wrap">
              <mat-icon class="summary-card__icon" fontSet="material-symbols-outlined">{{ card.icon }}</mat-icon>
            </div>
            <p class="summary-card__label">{{ card.labelKey | translate }}</p>
            <p class="summary-card__value">{{ card.value }}</p>
          </article>
        }
      </div>
    }
  </section>

  <section class="treasury-page__filters provall-surface provall-surface--static">
    <div class="treasury-filters">
      <label class="treasury-filters__search">
        <mat-icon fontSet="material-symbols-outlined">search</mat-icon>
        <input
          type="search"
          [value]="searchQuery()"
          [placeholder]="'TREASURY.FILTERS.SEARCH' | translate"
          (input)="onSearchInput($any($event.target).value)"
        />
      </label>

      <input type="date" class="treasury-filters__date" [value]="dateFrom()" (change)="onDateFromChange($any($event.target).value)" />
      <input type="date" class="treasury-filters__date" [value]="dateTo()" (change)="onDateToChange($any($event.target).value)" />

      <mat-select class="treasury-filters__select" [value]="typeFilter()" (valueChange)="onTypeChange($event)">
        <mat-option value="ALL">{{ 'TREASURY.FILTERS.ALL_TYPES' | translate }}</mat-option>
        <mat-option value="PaymentReceived">{{ 'TREASURY.TYPES.PAYMENTRECEIVED' | translate }}</mat-option>
        <mat-option value="RefundIssued">{{ 'TREASURY.TYPES.REFUNDISSUED' | translate }}</mat-option>
        <mat-option value="ManualDeposit">{{ 'TREASURY.TYPES.MANUALDEPOSIT' | translate }}</mat-option>
        <mat-option value="ManualWithdrawal">{{ 'TREASURY.TYPES.MANUALWITHDRAWAL' | translate }}</mat-option>
        <mat-option value="OpeningBalance">{{ 'TREASURY.TYPES.OPENINGBALANCE' | translate }}</mat-option>
        <mat-option value="Adjustment">{{ 'TREASURY.TYPES.ADJUSTMENT' | translate }}</mat-option>
      </mat-select>

      <button type="button" mat-stroked-button (click)="resetFilters()">{{ 'TREASURY.FILTERS.RESET' | translate }}</button>
    </div>
  </section>

  <section class="treasury-page__table-section provall-surface provall-surface--static">
    @if (!loading() && !loadError()) {
      <div class="treasury-table-wrap">
        <table class="treasury-table">
          <thead>
            <tr>
              <th>{{ 'TREASURY.TABLE.ID' | translate }}</th>
              <th>{{ 'TREASURY.TABLE.DATE' | translate }}</th>
              <th>{{ 'TREASURY.TABLE.TYPE' | translate }}</th>
              <th>{{ 'TREASURY.TABLE.REFERENCE' | translate }}</th>
              <th>{{ 'TREASURY.TABLE.DESCRIPTION' | translate }}</th>
              <th>{{ 'TREASURY.TABLE.INCOMING' | translate }}</th>
              <th>{{ 'TREASURY.TABLE.OUTGOING' | translate }}</th>
              <th>{{ 'TREASURY.TABLE.BALANCE' | translate }}</th>
              <th>{{ 'TREASURY.TABLE.CREATED_BY' | translate }}</th>
            </tr>
          </thead>
          <tbody>
            @for (transaction of filteredTransactions(); track transaction.treasuryTransactionId) {
              <tr>
                <td>#{{ transaction.treasuryTransactionId }}</td>
                <td>{{ transaction.transactionDate | date: 'mediumDate' }}</td>
                <td><span class="treasury-type-badge">{{ typeLabel(transaction.transactionType) | translate }}</span></td>
                <td>{{ transaction.referenceNumber }}</td>
                <td>{{ transaction.description }}</td>
                <td class="treasury-table__money treasury-table__money--in">
                  {{ transaction.incomingAmount ? formatMoney(transaction.incomingAmount) : '\u2014' }}
                </td>
                <td class="treasury-table__money treasury-table__money--out">
                  {{ transaction.outgoingAmount ? formatMoney(transaction.outgoingAmount) : '\u2014' }}
                </td>
                <td class="treasury-table__money">{{ formatMoney(transaction.balanceAfterTransaction) }}</td>
                <td>{{ transaction.createdByUserName }}</td>
              </tr>
            } @empty {
              <tr>
                <td colspan="9" class="treasury-table__empty">{{ 'TREASURY.TABLE.EMPTY' | translate }}</td>
              </tr>
            }
          </tbody>
        </table>
      </div>
    }
  </section>

  <div class="treasury-page__print-only">
    @if (summary()) {
      <app-treasury-statement-printable
        [transactions]="filteredTransactions()"
        [summary]="summary()!"
        [exportedAt]="exportedAt()"
        [language]="currentLanguage()"
      />
    }
  </div>
</div>
`, styles: ["/* src/app/features/treasury/treasury.scss */\n.treasury-page {\n  width: 100%;\n  min-width: 0;\n  box-sizing: border-box;\n}\n.treasury-page__header {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 1rem;\n  margin-bottom: 1.25rem;\n}\n.treasury-page__header-text {\n  min-width: 0;\n}\n.treasury-page__title {\n  margin: 0;\n  font-size: var(--provall-font-title);\n  font-weight: 700;\n  color: var(--provall-primary);\n}\n.treasury-page__subtitle {\n  margin: 0.375rem 0 0;\n  color: var(--provall-text-muted);\n}\n.treasury-page__header-actions {\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: flex-end;\n  gap: 0.5rem;\n}\n.treasury-page__btn mat-icon {\n  margin-inline-end: 0.25rem;\n}\n.treasury-page__section {\n  margin-bottom: 1.25rem;\n}\n.treasury-page__cards {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 0.75rem;\n}\n.treasury-page__filters {\n  margin-bottom: 1rem;\n  padding: 1rem;\n}\n.treasury-filters {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.75rem;\n  align-items: center;\n}\n.treasury-filters__search {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  flex: 1 1 220px;\n  min-width: 220px;\n  border: 1px solid var(--provall-border);\n  border-radius: 0.5rem;\n  padding: 0.5rem 0.75rem;\n}\n.treasury-filters__search input {\n  border: 0;\n  outline: 0;\n  width: 100%;\n  background: transparent;\n}\n.treasury-filters__date,\n.treasury-filters__select {\n  min-width: 160px;\n}\n.treasury-page__table-section {\n  padding: 1rem;\n}\n.treasury-table-wrap {\n  overflow-x: auto;\n}\n.treasury-table {\n  width: 100%;\n  border-collapse: collapse;\n  min-width: 980px;\n}\n.treasury-table th,\n.treasury-table td {\n  padding: 0.75rem;\n  border-bottom: 1px solid var(--provall-border);\n  text-align: start;\n  vertical-align: top;\n}\n.treasury-table th {\n  font-size: var(--provall-font-label);\n  color: var(--provall-text-muted);\n  font-weight: 600;\n}\n.treasury-table__money {\n  white-space: nowrap;\n  font-variant-numeric: tabular-nums;\n}\n.treasury-table__money--in {\n  color: #067647;\n}\n.treasury-table__money--out {\n  color: #b42318;\n}\n.treasury-table__empty {\n  text-align: center;\n  color: var(--provall-text-muted);\n  padding: 2rem;\n}\n.treasury-type-badge {\n  display: inline-flex;\n  padding: 0.125rem 0.5rem;\n  border-radius: 999px;\n  background: var(--provall-surface-muted, #f3f4f6);\n  font-size: var(--provall-font-label);\n}\n.treasury-page__print-only {\n  display: none;\n}\n@media (max-width: 1100px) {\n  .treasury-page__cards {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n}\n@media (max-width: 720px) {\n  .treasury-page__header {\n    flex-direction: column;\n  }\n  .treasury-page__cards {\n    grid-template-columns: 1fr;\n  }\n}\n@media print {\n  .treasury-page__header,\n  .treasury-page__section,\n  .treasury-page__filters,\n  .treasury-page__table-section,\n  mat-progress-bar {\n    display: none !important;\n  }\n  .treasury-page__print-only {\n    display: block !important;\n  }\n}\n/*# sourceMappingURL=treasury.css.map */\n"] }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i07.\u0275setClassDebugInfo(Treasury, { className: "Treasury", filePath: "src/app/features/treasury/treasury.ts", lineNumber: 65 });
})();
(() => {
  const id = "src%2Fapp%2Ffeatures%2Ftreasury%2Ftreasury.ts%40Treasury";
  function Treasury_HmrLoad(t) {
    import(
      /* @vite-ignore */
      __vite__injectQuery(i07.\u0275\u0275getReplaceMetadataURL(id, t, import.meta.url), 'import')
    ).then((m) => m.default && i07.\u0275\u0275replaceMetadata(Treasury, m.default, [i07, i15, i25, i35, i45, i55, i65, i75, i8, i9, i10, i11, i122, i132], [FormsModule5, MatButtonModule5, MatDialogModule, MatIconModule, MatMenuModule, MatOptionModule, MatProgressBarModule, MatSelectModule, MatSnackBarModule, MatTooltipModule, TreasuryStatementPrintable, DatePipe2, TranslatePipe6, Component6], import.meta, id));
  }
  (typeof ngDevMode === "undefined" || ngDevMode) && Treasury_HmrLoad(Date.now());
  (typeof ngDevMode === "undefined" || ngDevMode) && (import.meta.hot && import.meta.hot.on("angular:component-update", (d) => d.id === id && Treasury_HmrLoad(d.timestamp)));
})();
export {
  Treasury
};


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvZmVhdHVyZXMvdHJlYXN1cnkvdHJlYXN1cnkudHMiLCJzcmMvYXBwL2ZlYXR1cmVzL3RyZWFzdXJ5L3RyZWFzdXJ5Lmh0bWwiLCJzcmMvYXBwL2ZlYXR1cmVzL3RyZWFzdXJ5L2NvbXBvbmVudHMvdHJlYXN1cnktZGVwb3NpdC1kaWFsb2cvdHJlYXN1cnktZGVwb3NpdC1kaWFsb2cudHMiLCJzcmMvYXBwL2ZlYXR1cmVzL3RyZWFzdXJ5L2NvbXBvbmVudHMvdHJlYXN1cnktZGVwb3NpdC1kaWFsb2cvdHJlYXN1cnktZGVwb3NpdC1kaWFsb2cuaHRtbCIsInNyYy9hcHAvZmVhdHVyZXMvdHJlYXN1cnkvc2VydmljZXMvdHJlYXN1cnkuc2VydmljZS50cyIsInNyYy9hcHAvZmVhdHVyZXMvdHJlYXN1cnkvdXRpbHMvdHJlYXN1cnktYXBpLnV0aWwudHMiLCJzcmMvYXBwL2ZlYXR1cmVzL3RyZWFzdXJ5L2NvbXBvbmVudHMvdHJlYXN1cnktb3BlbmluZy1iYWxhbmNlLWRpYWxvZy90cmVhc3VyeS1vcGVuaW5nLWJhbGFuY2UtZGlhbG9nLnRzIiwic3JjL2FwcC9mZWF0dXJlcy90cmVhc3VyeS9jb21wb25lbnRzL3RyZWFzdXJ5LW9wZW5pbmctYmFsYW5jZS1kaWFsb2cvdHJlYXN1cnktb3BlbmluZy1iYWxhbmNlLWRpYWxvZy5odG1sIiwic3JjL2FwcC9mZWF0dXJlcy90cmVhc3VyeS9jb21wb25lbnRzL3RyZWFzdXJ5LXBpbi1kaWFsb2cvdHJlYXN1cnktcGluLWRpYWxvZy50cyIsInNyYy9hcHAvZmVhdHVyZXMvdHJlYXN1cnkvY29tcG9uZW50cy90cmVhc3VyeS1waW4tZGlhbG9nL3RyZWFzdXJ5LXBpbi1kaWFsb2cuaHRtbCIsInNyYy9hcHAvZmVhdHVyZXMvdHJlYXN1cnkvY29tcG9uZW50cy90cmVhc3VyeS1zdGF0ZW1lbnQtcHJpbnRhYmxlL3RyZWFzdXJ5LXN0YXRlbWVudC1wcmludGFibGUudHMiLCJzcmMvYXBwL2ZlYXR1cmVzL3RyZWFzdXJ5L2NvbXBvbmVudHMvdHJlYXN1cnktc3RhdGVtZW50LXByaW50YWJsZS90cmVhc3VyeS1zdGF0ZW1lbnQtcHJpbnRhYmxlLmh0bWwiLCJzcmMvYXBwL2ZlYXR1cmVzL3RyZWFzdXJ5L2NvbXBvbmVudHMvdHJlYXN1cnktd2l0aGRyYXdhbC1kaWFsb2cvdHJlYXN1cnktd2l0aGRyYXdhbC1kaWFsb2cudHMiLCJzcmMvYXBwL2ZlYXR1cmVzL3RyZWFzdXJ5L2NvbXBvbmVudHMvdHJlYXN1cnktd2l0aGRyYXdhbC1kaWFsb2cvdHJlYXN1cnktd2l0aGRyYXdhbC1kaWFsb2cuaHRtbCJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBEYXRlUGlwZSB9IGZyb20gJ0Bhbmd1bGFyL2NvbW1vbic7XG5pbXBvcnQgeyBDb21wb25lbnQsIGNvbXB1dGVkLCBpbmplY3QsIE9uSW5pdCwgc2lnbmFsIH0gZnJvbSAnQGFuZ3VsYXIvY29yZSc7XG5pbXBvcnQgeyBGb3Jtc01vZHVsZSB9IGZyb20gJ0Bhbmd1bGFyL2Zvcm1zJztcbmltcG9ydCB7IE1hdEJ1dHRvbk1vZHVsZSB9IGZyb20gJ0Bhbmd1bGFyL21hdGVyaWFsL2J1dHRvbic7XG5pbXBvcnQgeyBNYXREaWFsb2csIE1hdERpYWxvZ01vZHVsZSB9IGZyb20gJ0Bhbmd1bGFyL21hdGVyaWFsL2RpYWxvZyc7XG5pbXBvcnQgeyBNYXRJY29uTW9kdWxlIH0gZnJvbSAnQGFuZ3VsYXIvbWF0ZXJpYWwvaWNvbic7XG5pbXBvcnQgeyBNYXRNZW51TW9kdWxlIH0gZnJvbSAnQGFuZ3VsYXIvbWF0ZXJpYWwvbWVudSc7XG5pbXBvcnQgeyBNYXRPcHRpb25Nb2R1bGUgfSBmcm9tICdAYW5ndWxhci9tYXRlcmlhbC9jb3JlJztcbmltcG9ydCB7IE1hdFByb2dyZXNzQmFyTW9kdWxlIH0gZnJvbSAnQGFuZ3VsYXIvbWF0ZXJpYWwvcHJvZ3Jlc3MtYmFyJztcbmltcG9ydCB7IE1hdFNlbGVjdE1vZHVsZSB9IGZyb20gJ0Bhbmd1bGFyL21hdGVyaWFsL3NlbGVjdCc7XG5pbXBvcnQgeyBNYXRTbmFja0JhciwgTWF0U25hY2tCYXJNb2R1bGUgfSBmcm9tICdAYW5ndWxhci9tYXRlcmlhbC9zbmFjay1iYXInO1xuaW1wb3J0IHsgTWF0VG9vbHRpcE1vZHVsZSB9IGZyb20gJ0Bhbmd1bGFyL21hdGVyaWFsL3Rvb2x0aXAnO1xuaW1wb3J0IHsgVHJhbnNsYXRlUGlwZSwgVHJhbnNsYXRlU2VydmljZSB9IGZyb20gJ0BuZ3gtdHJhbnNsYXRlL2NvcmUnO1xuaW1wb3J0IHsgZm9ya0pvaW4sIG9mIH0gZnJvbSAncnhqcyc7XG5pbXBvcnQgeyBjYXRjaEVycm9yLCBmaW5hbGl6ZSwgc3dpdGNoTWFwLCB0YXAgfSBmcm9tICdyeGpzL29wZXJhdG9ycyc7XG5cbmltcG9ydCB7IExhbmd1YWdlU2VydmljZSB9IGZyb20gJy4uLy4uL2NvcmUvc2VydmljZXMvbGFuZ3VhZ2Uuc2VydmljZSc7XG5pbXBvcnQgeyBmb3JtYXRDdXJyZW5jeSB9IGZyb20gJy4uL2NsaWVudHMvdXRpbHMvY3VycmVuY3ktZm9ybWF0LnV0aWwnO1xuaW1wb3J0IHsgVHJlYXN1cnlEZXBvc2l0RGlhbG9nIH0gZnJvbSAnLi9jb21wb25lbnRzL3RyZWFzdXJ5LWRlcG9zaXQtZGlhbG9nL3RyZWFzdXJ5LWRlcG9zaXQtZGlhbG9nJztcbmltcG9ydCB7IFRyZWFzdXJ5T3BlbmluZ0JhbGFuY2VEaWFsb2cgfSBmcm9tICcuL2NvbXBvbmVudHMvdHJlYXN1cnktb3BlbmluZy1iYWxhbmNlLWRpYWxvZy90cmVhc3VyeS1vcGVuaW5nLWJhbGFuY2UtZGlhbG9nJztcbmltcG9ydCB7IFRyZWFzdXJ5UGluRGlhbG9nIH0gZnJvbSAnLi9jb21wb25lbnRzL3RyZWFzdXJ5LXBpbi1kaWFsb2cvdHJlYXN1cnktcGluLWRpYWxvZyc7XG5pbXBvcnQgeyBUcmVhc3VyeVN0YXRlbWVudFByaW50YWJsZSB9IGZyb20gJy4vY29tcG9uZW50cy90cmVhc3VyeS1zdGF0ZW1lbnQtcHJpbnRhYmxlL3RyZWFzdXJ5LXN0YXRlbWVudC1wcmludGFibGUnO1xuaW1wb3J0IHsgVHJlYXN1cnlXaXRoZHJhd2FsRGlhbG9nIH0gZnJvbSAnLi9jb21wb25lbnRzL3RyZWFzdXJ5LXdpdGhkcmF3YWwtZGlhbG9nL3RyZWFzdXJ5LXdpdGhkcmF3YWwtZGlhbG9nJztcbmltcG9ydCB7XG4gIFRyZWFzdXJ5RGVwb3NpdERpYWxvZ0RhdGEsXG4gIFRyZWFzdXJ5Rm9ybURpYWxvZ1Jlc3VsdCxcbiAgVHJlYXN1cnlPcGVuaW5nQmFsYW5jZURpYWxvZ0RhdGEsXG4gIFRyZWFzdXJ5UGluRGlhbG9nRGF0YSxcbiAgVHJlYXN1cnlTdW1tYXJ5LFxuICBUcmVhc3VyeVRyYW5zYWN0aW9uLFxuICBUcmVhc3VyeVRyYW5zYWN0aW9uRmlsdGVyLFxuICBUcmVhc3VyeVRyYW5zYWN0aW9uVHlwZSxcbiAgVHJlYXN1cnlXaXRoZHJhd2FsRGlhbG9nRGF0YVxufSBmcm9tICcuL21vZGVscy90cmVhc3VyeS5tb2RlbHMnO1xuaW1wb3J0IHsgVHJlYXN1cnlTZXJ2aWNlIH0gZnJvbSAnLi9zZXJ2aWNlcy90cmVhc3VyeS5zZXJ2aWNlJztcbmltcG9ydCB7IGV4cG9ydFRyZWFzdXJ5Q3N2LCB0cmVhc3VyeVR5cGVMYWJlbEtleSB9IGZyb20gJy4vdXRpbHMvdHJlYXN1cnktYXBpLnV0aWwnO1xuXG5pbnRlcmZhY2UgU3VtbWFyeUNhcmQge1xuICBrZXk6IHN0cmluZztcbiAgbGFiZWxLZXk6IHN0cmluZztcbiAgaWNvbjogc3RyaW5nO1xuICB2YWx1ZTogc3RyaW5nO1xufVxuXG5AQ29tcG9uZW50KHtcbiAgc2VsZWN0b3I6ICdhcHAtdHJlYXN1cnknLFxuICBpbXBvcnRzOiBbXG4gICAgRGF0ZVBpcGUsXG4gICAgRm9ybXNNb2R1bGUsXG4gICAgTWF0QnV0dG9uTW9kdWxlLFxuICAgIE1hdERpYWxvZ01vZHVsZSxcbiAgICBNYXRJY29uTW9kdWxlLFxuICAgIE1hdE1lbnVNb2R1bGUsXG4gICAgTWF0T3B0aW9uTW9kdWxlLFxuICAgIE1hdFByb2dyZXNzQmFyTW9kdWxlLFxuICAgIE1hdFNlbGVjdE1vZHVsZSxcbiAgICBNYXRTbmFja0Jhck1vZHVsZSxcbiAgICBNYXRUb29sdGlwTW9kdWxlLFxuICAgIFRyYW5zbGF0ZVBpcGUsXG4gICAgVHJlYXN1cnlTdGF0ZW1lbnRQcmludGFibGVcbiAgXSxcbiAgdGVtcGxhdGVVcmw6ICcuL3RyZWFzdXJ5Lmh0bWwnLFxuICBzdHlsZVVybDogJy4vdHJlYXN1cnkuc2Nzcydcbn0pXG5leHBvcnQgY2xhc3MgVHJlYXN1cnkgaW1wbGVtZW50cyBPbkluaXQge1xuICBwcml2YXRlIHJlYWRvbmx5IHRyZWFzdXJ5U2VydmljZSA9IGluamVjdChUcmVhc3VyeVNlcnZpY2UpO1xuICBwcml2YXRlIHJlYWRvbmx5IGRpYWxvZyA9IGluamVjdChNYXREaWFsb2cpO1xuICBwcml2YXRlIHJlYWRvbmx5IHNuYWNrQmFyID0gaW5qZWN0KE1hdFNuYWNrQmFyKTtcbiAgcHJpdmF0ZSByZWFkb25seSB0cmFuc2xhdGUgPSBpbmplY3QoVHJhbnNsYXRlU2VydmljZSk7XG4gIHByaXZhdGUgcmVhZG9ubHkgbGFuZ3VhZ2VTZXJ2aWNlID0gaW5qZWN0KExhbmd1YWdlU2VydmljZSk7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgY29uc29sZS5sb2coJ1tUUkVBU1VSWS1ERUJVR10gVHJlYXN1cnlDb21wb25lbnQgY29uc3RydWN0b3InKTtcbiAgfVxuXG4gIHByb3RlY3RlZCByZWFkb25seSBsb2FkaW5nID0gc2lnbmFsKHRydWUpO1xuICBwcm90ZWN0ZWQgcmVhZG9ubHkgbG9hZEVycm9yID0gc2lnbmFsKGZhbHNlKTtcbiAgcHJvdGVjdGVkIHJlYWRvbmx5IHBpblJlcXVpcmVkID0gc2lnbmFsKGZhbHNlKTtcbiAgcHJvdGVjdGVkIHJlYWRvbmx5IHN1bW1hcnkgPSBzaWduYWw8VHJlYXN1cnlTdW1tYXJ5IHwgbnVsbD4obnVsbCk7XG4gIHByb3RlY3RlZCByZWFkb25seSB0cmFuc2FjdGlvbnMgPSBzaWduYWw8VHJlYXN1cnlUcmFuc2FjdGlvbltdPihbXSk7XG4gIHByb3RlY3RlZCByZWFkb25seSBleHBvcnRlZEF0ID0gc2lnbmFsKG5ldyBEYXRlKCkpO1xuXG4gIHByb3RlY3RlZCByZWFkb25seSBzZWFyY2hRdWVyeSA9IHNpZ25hbCgnJyk7XG4gIHByb3RlY3RlZCByZWFkb25seSBkYXRlRnJvbSA9IHNpZ25hbCgnJyk7XG4gIHByb3RlY3RlZCByZWFkb25seSBkYXRlVG8gPSBzaWduYWwoJycpO1xuICBwcm90ZWN0ZWQgcmVhZG9ubHkgdHlwZUZpbHRlciA9IHNpZ25hbDxUcmVhc3VyeVRyYW5zYWN0aW9uVHlwZSB8ICdBTEwnPignQUxMJyk7XG5cbiAgcHJvdGVjdGVkIHJlYWRvbmx5IGN1cnJlbnRMYW5ndWFnZSA9IHRoaXMubGFuZ3VhZ2VTZXJ2aWNlLmN1cnJlbnRMYW5ndWFnZTtcblxuICBwcm90ZWN0ZWQgcmVhZG9ubHkgZmlsdGVyZWRUcmFuc2FjdGlvbnMgPSBjb21wdXRlZCgoKSA9PiB0aGlzLnRyYW5zYWN0aW9ucygpKTtcblxuICBwcm90ZWN0ZWQgcmVhZG9ubHkgc3VtbWFyeUNhcmRzID0gY29tcHV0ZWQ8U3VtbWFyeUNhcmRbXT4oKCkgPT4ge1xuICAgIGNvbnN0IGRhdGEgPSB0aGlzLnN1bW1hcnkoKTtcbiAgICBpZiAoIWRhdGEpIHtcbiAgICAgIHJldHVybiBbXTtcbiAgICB9XG5cbiAgICByZXR1cm4gW1xuICAgICAge1xuICAgICAgICBrZXk6ICdiYWxhbmNlJyxcbiAgICAgICAgbGFiZWxLZXk6ICdUUkVBU1VSWS5TVU1NQVJZLkNVUlJFTlRfQkFMQU5DRScsXG4gICAgICAgIGljb246ICdhY2NvdW50X2JhbGFuY2Vfd2FsbGV0JyxcbiAgICAgICAgdmFsdWU6IHRoaXMuZm9ybWF0TW9uZXkoZGF0YS5jdXJyZW50QmFsYW5jZSlcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGtleTogJ3RvZGF5SW5jb21lJyxcbiAgICAgICAgbGFiZWxLZXk6ICdUUkVBU1VSWS5TVU1NQVJZLlRPREFZX0lOQ09NRScsXG4gICAgICAgIGljb246ICd0cmVuZGluZ191cCcsXG4gICAgICAgIHZhbHVlOiB0aGlzLmZvcm1hdE1vbmV5KGRhdGEudG9kYXlJbmNvbWUpXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBrZXk6ICd0b2RheUV4cGVuc2VzJyxcbiAgICAgICAgbGFiZWxLZXk6ICdUUkVBU1VSWS5TVU1NQVJZLlRPREFZX0VYUEVOU0VTJyxcbiAgICAgICAgaWNvbjogJ3RyZW5kaW5nX2Rvd24nLFxuICAgICAgICB2YWx1ZTogdGhpcy5mb3JtYXRNb25leShkYXRhLnRvZGF5RXhwZW5zZXMpXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBrZXk6ICd0b3RhbEluY29tZScsXG4gICAgICAgIGxhYmVsS2V5OiAnVFJFQVNVUlkuU1VNTUFSWS5UT1RBTF9JTkNPTUUnLFxuICAgICAgICBpY29uOiAncGF5bWVudHMnLFxuICAgICAgICB2YWx1ZTogdGhpcy5mb3JtYXRNb25leShkYXRhLnRvdGFsSW5jb21lKVxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAga2V5OiAndG90YWxFeHBlbnNlcycsXG4gICAgICAgIGxhYmVsS2V5OiAnVFJFQVNVUlkuU1VNTUFSWS5UT1RBTF9FWFBFTlNFUycsXG4gICAgICAgIGljb246ICdtb25leV9vZmYnLFxuICAgICAgICB2YWx1ZTogdGhpcy5mb3JtYXRNb25leShkYXRhLnRvdGFsRXhwZW5zZXMpXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBrZXk6ICdjb3VudCcsXG4gICAgICAgIGxhYmVsS2V5OiAnVFJFQVNVUlkuU1VNTUFSWS5UUkFOU0FDVElPTlMnLFxuICAgICAgICBpY29uOiAncmVjZWlwdF9sb25nJyxcbiAgICAgICAgdmFsdWU6IGRhdGEudHJhbnNhY3Rpb25zQ291bnQudG9Mb2NhbGVTdHJpbmcoKVxuICAgICAgfVxuICAgIF07XG4gIH0pO1xuXG4gIG5nT25Jbml0KCk6IHZvaWQge1xuICAgIGNvbnNvbGUubG9nKCdbVFJFQVNVUlktREVCVUddIFRyZWFzdXJ5Q29tcG9uZW50IG5nT25Jbml0Jywge1xuICAgICAgbG9hZGluZzogdGhpcy5sb2FkaW5nKCksXG4gICAgICBsb2FkRXJyb3I6IHRoaXMubG9hZEVycm9yKCksXG4gICAgICBwaW5SZXF1aXJlZDogdGhpcy5waW5SZXF1aXJlZCgpLFxuICAgICAgc3VtbWFyeTogdGhpcy5zdW1tYXJ5KCksXG4gICAgICB0cmFuc2FjdGlvbnNDb3VudDogdGhpcy50cmFuc2FjdGlvbnMoKS5sZW5ndGhcbiAgICB9KTtcbiAgICB0aGlzLmluaXRpYWxpemVBY2Nlc3MoKTtcbiAgfVxuXG4gIGZvcm1hdE1vbmV5KGFtb3VudDogbnVtYmVyKTogc3RyaW5nIHtcbiAgICByZXR1cm4gZm9ybWF0Q3VycmVuY3koYW1vdW50LCB0aGlzLmN1cnJlbnRMYW5ndWFnZSgpKTtcbiAgfVxuXG4gIHR5cGVMYWJlbCh0eXBlOiBUcmVhc3VyeVRyYW5zYWN0aW9uVHlwZSk6IHN0cmluZyB7XG4gICAgcmV0dXJuIHRyZWFzdXJ5VHlwZUxhYmVsS2V5KHR5cGUpO1xuICB9XG5cbiAgb25TZWFyY2hJbnB1dCh2YWx1ZTogc3RyaW5nKTogdm9pZCB7XG4gICAgdGhpcy5zZWFyY2hRdWVyeS5zZXQodmFsdWUpO1xuICAgIHRoaXMucmVsb2FkVHJhbnNhY3Rpb25zKCk7XG4gIH1cblxuICBvbkRhdGVGcm9tQ2hhbmdlKHZhbHVlOiBzdHJpbmcpOiB2b2lkIHtcbiAgICB0aGlzLmRhdGVGcm9tLnNldCh2YWx1ZSk7XG4gICAgdGhpcy5yZWxvYWRUcmFuc2FjdGlvbnMoKTtcbiAgfVxuXG4gIG9uRGF0ZVRvQ2hhbmdlKHZhbHVlOiBzdHJpbmcpOiB2b2lkIHtcbiAgICB0aGlzLmRhdGVUby5zZXQodmFsdWUpO1xuICAgIHRoaXMucmVsb2FkVHJhbnNhY3Rpb25zKCk7XG4gIH1cblxuICBvblR5cGVDaGFuZ2UodmFsdWU6IFRyZWFzdXJ5VHJhbnNhY3Rpb25UeXBlIHwgJ0FMTCcpOiB2b2lkIHtcbiAgICB0aGlzLnR5cGVGaWx0ZXIuc2V0KHZhbHVlKTtcbiAgICB0aGlzLnJlbG9hZFRyYW5zYWN0aW9ucygpO1xuICB9XG5cbiAgcmVzZXRGaWx0ZXJzKCk6IHZvaWQge1xuICAgIHRoaXMuc2VhcmNoUXVlcnkuc2V0KCcnKTtcbiAgICB0aGlzLmRhdGVGcm9tLnNldCgnJyk7XG4gICAgdGhpcy5kYXRlVG8uc2V0KCcnKTtcbiAgICB0aGlzLnR5cGVGaWx0ZXIuc2V0KCdBTEwnKTtcbiAgICB0aGlzLnJlbG9hZFRyYW5zYWN0aW9ucygpO1xuICB9XG5cbiAgcmVmcmVzaCgpOiB2b2lkIHtcbiAgICB0aGlzLmxvYWRQYWdlRGF0YSgpO1xuICB9XG5cbiAgb3BlbkRlcG9zaXREaWFsb2coKTogdm9pZCB7XG4gICAgY29uc3Qgc3VtbWFyeSA9IHRoaXMuc3VtbWFyeSgpO1xuICAgIGlmICghc3VtbWFyeSkge1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIHRoaXMuZGlhbG9nXG4gICAgICAub3BlbjxUcmVhc3VyeURlcG9zaXREaWFsb2csIFRyZWFzdXJ5RGVwb3NpdERpYWxvZ0RhdGEsIFRyZWFzdXJ5Rm9ybURpYWxvZ1Jlc3VsdD4oXG4gICAgICAgIFRyZWFzdXJ5RGVwb3NpdERpYWxvZyxcbiAgICAgICAge1xuICAgICAgICAgIHdpZHRoOiAnNTIwcHgnLFxuICAgICAgICAgIG1heFdpZHRoOiAnOTV2dycsXG4gICAgICAgICAgYXV0b0ZvY3VzOiBmYWxzZSxcbiAgICAgICAgICBwYW5lbENsYXNzOiAncHJvdmFsbC1mb3JtLWRpYWxvZy1wYW5lbCcsXG4gICAgICAgICAgZGF0YTogeyBjdXJyZW50QmFsYW5jZTogc3VtbWFyeS5jdXJyZW50QmFsYW5jZSB9XG4gICAgICAgIH1cbiAgICAgIClcbiAgICAgIC5hZnRlckNsb3NlZCgpXG4gICAgICAuc3Vic2NyaWJlKChyZXN1bHQpID0+IHtcbiAgICAgICAgaWYgKHJlc3VsdD8uc2F2ZWQpIHtcbiAgICAgICAgICB0aGlzLmxvYWRQYWdlRGF0YSgpO1xuICAgICAgICB9XG4gICAgICB9KTtcbiAgfVxuXG4gIG9wZW5XaXRoZHJhd2FsRGlhbG9nKCk6IHZvaWQge1xuICAgIGNvbnN0IHN1bW1hcnkgPSB0aGlzLnN1bW1hcnkoKTtcbiAgICBpZiAoIXN1bW1hcnkpIHtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICB0aGlzLmRpYWxvZ1xuICAgICAgLm9wZW48VHJlYXN1cnlXaXRoZHJhd2FsRGlhbG9nLCBUcmVhc3VyeVdpdGhkcmF3YWxEaWFsb2dEYXRhLCBUcmVhc3VyeUZvcm1EaWFsb2dSZXN1bHQ+KFxuICAgICAgICBUcmVhc3VyeVdpdGhkcmF3YWxEaWFsb2csXG4gICAgICAgIHtcbiAgICAgICAgICB3aWR0aDogJzUyMHB4JyxcbiAgICAgICAgICBtYXhXaWR0aDogJzk1dncnLFxuICAgICAgICAgIGF1dG9Gb2N1czogZmFsc2UsXG4gICAgICAgICAgcGFuZWxDbGFzczogJ3Byb3ZhbGwtZm9ybS1kaWFsb2ctcGFuZWwnLFxuICAgICAgICAgIGRhdGE6IHsgY3VycmVudEJhbGFuY2U6IHN1bW1hcnkuY3VycmVudEJhbGFuY2UgfVxuICAgICAgICB9XG4gICAgICApXG4gICAgICAuYWZ0ZXJDbG9zZWQoKVxuICAgICAgLnN1YnNjcmliZSgocmVzdWx0KSA9PiB7XG4gICAgICAgIGlmIChyZXN1bHQ/LnNhdmVkKSB7XG4gICAgICAgICAgdGhpcy5sb2FkUGFnZURhdGEoKTtcbiAgICAgICAgfVxuICAgICAgfSk7XG4gIH1cblxuICBvcGVuT3BlbmluZ0JhbGFuY2VEaWFsb2coKTogdm9pZCB7XG4gICAgY29uc3Qgc3VtbWFyeSA9IHRoaXMuc3VtbWFyeSgpO1xuICAgIGlmICghc3VtbWFyeSkge1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIHRoaXMuZGlhbG9nXG4gICAgICAub3BlbjxUcmVhc3VyeU9wZW5pbmdCYWxhbmNlRGlhbG9nLCBUcmVhc3VyeU9wZW5pbmdCYWxhbmNlRGlhbG9nRGF0YSwgVHJlYXN1cnlGb3JtRGlhbG9nUmVzdWx0PihcbiAgICAgICAgVHJlYXN1cnlPcGVuaW5nQmFsYW5jZURpYWxvZyxcbiAgICAgICAge1xuICAgICAgICAgIHdpZHRoOiAnNTIwcHgnLFxuICAgICAgICAgIG1heFdpZHRoOiAnOTV2dycsXG4gICAgICAgICAgYXV0b0ZvY3VzOiBmYWxzZSxcbiAgICAgICAgICBwYW5lbENsYXNzOiAncHJvdmFsbC1mb3JtLWRpYWxvZy1wYW5lbCcsXG4gICAgICAgICAgZGF0YTogeyBjdXJyZW50QmFsYW5jZTogc3VtbWFyeS5jdXJyZW50QmFsYW5jZSB9XG4gICAgICAgIH1cbiAgICAgIClcbiAgICAgIC5hZnRlckNsb3NlZCgpXG4gICAgICAuc3Vic2NyaWJlKChyZXN1bHQpID0+IHtcbiAgICAgICAgaWYgKHJlc3VsdD8uc2F2ZWQpIHtcbiAgICAgICAgICB0aGlzLmxvYWRQYWdlRGF0YSgpO1xuICAgICAgICB9XG4gICAgICB9KTtcbiAgfVxuXG4gIGV4cG9ydEV4Y2VsKCk6IHZvaWQge1xuICAgIGNvbnN0IHN1bW1hcnkgPSB0aGlzLnN1bW1hcnkoKTtcbiAgICBpZiAoIXN1bW1hcnkpIHtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBleHBvcnRUcmVhc3VyeUNzdih0aGlzLmZpbHRlcmVkVHJhbnNhY3Rpb25zKCksIHN1bW1hcnksIHRoaXMuY3VycmVudExhbmd1YWdlKCkpO1xuICB9XG5cbiAgZXhwb3J0UGRmKCk6IHZvaWQge1xuICAgIHRoaXMuZXhwb3J0ZWRBdC5zZXQobmV3IERhdGUoKSk7XG4gICAgc2V0VGltZW91dCgoKSA9PiB3aW5kb3cucHJpbnQoKSwgMTUwKTtcbiAgfVxuXG4gIHByaXZhdGUgaW5pdGlhbGl6ZUFjY2VzcygpOiB2b2lkIHtcbiAgICBjb25zb2xlLmxvZygnW1RSRUFTVVJZLURFQlVHXSBUcmVhc3VyeUNvbXBvbmVudC5pbml0aWFsaXplQWNjZXNzIGVudGVyJyk7XG4gICAgdGhpcy5sb2FkaW5nLnNldCh0cnVlKTtcbiAgICB0aGlzLnRyZWFzdXJ5U2VydmljZVxuICAgICAgLmdldFBpblN0YXR1cygpXG4gICAgICAucGlwZShcbiAgICAgICAgdGFwKChzdGF0dXMpID0+IGNvbnNvbGUubG9nKCdbVFJFQVNVUlktREVCVUddIFRyZWFzdXJ5Q29tcG9uZW50LmluaXRpYWxpemVBY2Nlc3MgZ2V0UGluU3RhdHVzIHJlc3VsdCcsIHN0YXR1cykpLFxuICAgICAgICBzd2l0Y2hNYXAoKHN0YXR1cykgPT4ge1xuICAgICAgICAgIGNvbnNvbGUubG9nKCdbVFJFQVNVUlktREVCVUddIFRyZWFzdXJ5Q29tcG9uZW50LmluaXRpYWxpemVBY2Nlc3Mgc3dpdGNoTWFwJywgeyBoYXNQaW46IHN0YXR1cy5oYXNQaW4gfSk7XG4gICAgICAgICAgaWYgKCFzdGF0dXMuaGFzUGluKSB7XG4gICAgICAgICAgICByZXR1cm4gdGhpcy5wcm9tcHRGb3JQaW4oZmFsc2UpLnBpcGUoXG4gICAgICAgICAgICAgIHRhcCgoZ3JhbnRlZCkgPT4gY29uc29sZS5sb2coJ1tUUkVBU1VSWS1ERUJVR10gVHJlYXN1cnlDb21wb25lbnQuaW5pdGlhbGl6ZUFjY2VzcyBwcm9tcHRGb3JQaW4oZmFsc2UpIHJlc3VsdCcsIGdyYW50ZWQpKSxcbiAgICAgICAgICAgICAgc3dpdGNoTWFwKChncmFudGVkKSA9PiAoZ3JhbnRlZCA/IHRoaXMubG9hZFBhZ2VEYXRhJCgpIDogb2YobnVsbCkpKVxuICAgICAgICAgICAgKTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICByZXR1cm4gdGhpcy5sb2FkUGFnZURhdGEkKCkucGlwZShcbiAgICAgICAgICAgIGNhdGNoRXJyb3IoKGVycm9yKSA9PiB7XG4gICAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoJ1tUUkVBU1VSWS1ERUJVR10gVHJlYXN1cnlDb21wb25lbnQuaW5pdGlhbGl6ZUFjY2VzcyBsb2FkUGFnZURhdGEkIGVycm9yJywgZXJyb3IpO1xuICAgICAgICAgICAgICByZXR1cm4gdGhpcy5wcm9tcHRGb3JQaW4odHJ1ZSkucGlwZShcbiAgICAgICAgICAgICAgICB0YXAoKGdyYW50ZWQpID0+IGNvbnNvbGUubG9nKCdbVFJFQVNVUlktREVCVUddIFRyZWFzdXJ5Q29tcG9uZW50LmluaXRpYWxpemVBY2Nlc3MgcHJvbXB0Rm9yUGluKHRydWUpIHJlc3VsdCcsIGdyYW50ZWQpKSxcbiAgICAgICAgICAgICAgICBzd2l0Y2hNYXAoKGdyYW50ZWQpID0+IChncmFudGVkID8gdGhpcy5sb2FkUGFnZURhdGEkKCkgOiBvZihudWxsKSkpXG4gICAgICAgICAgICAgICk7XG4gICAgICAgICAgICB9KVxuICAgICAgICAgICk7XG4gICAgICAgIH0pLFxuICAgICAgICBmaW5hbGl6ZSgoKSA9PiB7XG4gICAgICAgICAgY29uc29sZS5sb2coJ1tUUkVBU1VSWS1ERUJVR10gVHJlYXN1cnlDb21wb25lbnQuaW5pdGlhbGl6ZUFjY2VzcyBmaW5hbGl6ZScsIHtcbiAgICAgICAgICAgIGxvYWRpbmc6IGZhbHNlLFxuICAgICAgICAgICAgbG9hZEVycm9yOiB0aGlzLmxvYWRFcnJvcigpLFxuICAgICAgICAgICAgcGluUmVxdWlyZWQ6IHRoaXMucGluUmVxdWlyZWQoKSxcbiAgICAgICAgICAgIHN1bW1hcnk6IHRoaXMuc3VtbWFyeSgpLFxuICAgICAgICAgICAgdHJhbnNhY3Rpb25zQ291bnQ6IHRoaXMudHJhbnNhY3Rpb25zKCkubGVuZ3RoXG4gICAgICAgICAgfSk7XG4gICAgICAgICAgdGhpcy5sb2FkaW5nLnNldChmYWxzZSk7XG4gICAgICAgIH0pXG4gICAgICApXG4gICAgICAuc3Vic2NyaWJlKHtcbiAgICAgICAgbmV4dDogKGxvYWRlZCkgPT4ge1xuICAgICAgICAgIGNvbnNvbGUubG9nKCdbVFJFQVNVUlktREVCVUddIFRyZWFzdXJ5Q29tcG9uZW50LmluaXRpYWxpemVBY2Nlc3Mgc3Vic2NyaWJlIG5leHQnLCB7IGxvYWRlZCB9KTtcbiAgICAgICAgICBpZiAobG9hZGVkID09PSBudWxsKSB7XG4gICAgICAgICAgICB0aGlzLnBpblJlcXVpcmVkLnNldCh0cnVlKTtcbiAgICAgICAgICAgIHRoaXMubG9hZEVycm9yLnNldCh0cnVlKTtcbiAgICAgICAgICAgIGNvbnNvbGUubG9nKCdbVFJFQVNVUlktREVCVUddIFRyZWFzdXJ5Q29tcG9uZW50LmluaXRpYWxpemVBY2Nlc3MgcGluIHJlcXVpcmVkIC8gbG9hZCBlcnJvciBzdGF0ZSBzZXQnKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICAgIGVycm9yOiAoZXJyb3IpID0+IHtcbiAgICAgICAgICBjb25zb2xlLmVycm9yKCdbVFJFQVNVUlktREVCVUddIFRyZWFzdXJ5Q29tcG9uZW50LmluaXRpYWxpemVBY2Nlc3Mgc3Vic2NyaWJlIGVycm9yJywgZXJyb3IpO1xuICAgICAgICAgIHRoaXMubG9hZEVycm9yLnNldCh0cnVlKTtcbiAgICAgICAgfVxuICAgICAgfSk7XG4gIH1cblxuICBwcml2YXRlIGxvYWRQYWdlRGF0YSgpOiB2b2lkIHtcbiAgICB0aGlzLmxvYWRpbmcuc2V0KHRydWUpO1xuICAgIHRoaXMubG9hZFBhZ2VEYXRhJCgpXG4gICAgICAucGlwZShmaW5hbGl6ZSgoKSA9PiB0aGlzLmxvYWRpbmcuc2V0KGZhbHNlKSkpXG4gICAgICAuc3Vic2NyaWJlKHtcbiAgICAgICAgZXJyb3I6ICgpID0+IHRoaXMubG9hZEVycm9yLnNldCh0cnVlKVxuICAgICAgfSk7XG4gIH1cblxuICBwcml2YXRlIGxvYWRQYWdlRGF0YSQoKSB7XG4gICAgY29uc29sZS5sb2coJ1tUUkVBU1VSWS1ERUJVR10gVHJlYXN1cnlDb21wb25lbnQubG9hZFBhZ2VEYXRhJCBlbnRlcicpO1xuICAgIHJldHVybiBmb3JrSm9pbih7XG4gICAgICBzdW1tYXJ5OiB0aGlzLnRyZWFzdXJ5U2VydmljZS5nZXRTdW1tYXJ5KCksXG4gICAgICB0cmFuc2FjdGlvbnM6IHRoaXMudHJlYXN1cnlTZXJ2aWNlLmdldFRyYW5zYWN0aW9ucyh0aGlzLmJ1aWxkRmlsdGVyKCkpXG4gICAgfSkucGlwZShcbiAgICAgIHRhcCgoeyBzdW1tYXJ5LCB0cmFuc2FjdGlvbnMgfSkgPT5cbiAgICAgICAgY29uc29sZS5sb2coJ1tUUkVBU1VSWS1ERUJVR10gVHJlYXN1cnlDb21wb25lbnQubG9hZFBhZ2VEYXRhJCBmb3JrSm9pbiBzdWNjZXNzJywge1xuICAgICAgICAgIHN1bW1hcnksXG4gICAgICAgICAgdHJhbnNhY3Rpb25zQ291bnQ6IHRyYW5zYWN0aW9ucy5sZW5ndGhcbiAgICAgICAgfSlcbiAgICAgICksXG4gICAgICBzd2l0Y2hNYXAoKHsgc3VtbWFyeSwgdHJhbnNhY3Rpb25zIH0pID0+IHtcbiAgICAgICAgdGhpcy5zdW1tYXJ5LnNldChzdW1tYXJ5KTtcbiAgICAgICAgdGhpcy50cmFuc2FjdGlvbnMuc2V0KHRyYW5zYWN0aW9ucyk7XG4gICAgICAgIHRoaXMubG9hZEVycm9yLnNldChmYWxzZSk7XG4gICAgICAgIHRoaXMucGluUmVxdWlyZWQuc2V0KGZhbHNlKTtcbiAgICAgICAgY29uc29sZS5sb2coJ1tUUkVBU1VSWS1ERUJVR10gVHJlYXN1cnlDb21wb25lbnQubG9hZFBhZ2VEYXRhJCBzdGF0ZSB1cGRhdGVkJywge1xuICAgICAgICAgIGxvYWRFcnJvcjogdGhpcy5sb2FkRXJyb3IoKSxcbiAgICAgICAgICBwaW5SZXF1aXJlZDogdGhpcy5waW5SZXF1aXJlZCgpLFxuICAgICAgICAgIHN1bW1hcnk6IHRoaXMuc3VtbWFyeSgpLFxuICAgICAgICAgIHRyYW5zYWN0aW9uc0NvdW50OiB0aGlzLnRyYW5zYWN0aW9ucygpLmxlbmd0aFxuICAgICAgICB9KTtcbiAgICAgICAgcmV0dXJuIG9mKHRydWUpO1xuICAgICAgfSksXG4gICAgICBjYXRjaEVycm9yKChlcnJvcikgPT4ge1xuICAgICAgICBjb25zb2xlLmVycm9yKCdbVFJFQVNVUlktREVCVUddIFRyZWFzdXJ5Q29tcG9uZW50LmxvYWRQYWdlRGF0YSQgZm9ya0pvaW4gZXJyb3InLCBlcnJvcik7XG4gICAgICAgIHRocm93IGVycm9yO1xuICAgICAgfSlcbiAgICApO1xuICB9XG5cbiAgcHJpdmF0ZSByZWxvYWRUcmFuc2FjdGlvbnMoKTogdm9pZCB7XG4gICAgdGhpcy50cmVhc3VyeVNlcnZpY2UuZ2V0VHJhbnNhY3Rpb25zKHRoaXMuYnVpbGRGaWx0ZXIoKSkuc3Vic2NyaWJlKHtcbiAgICAgIG5leHQ6ICh0cmFuc2FjdGlvbnMpID0+IHRoaXMudHJhbnNhY3Rpb25zLnNldCh0cmFuc2FjdGlvbnMpLFxuICAgICAgZXJyb3I6ICgpID0+IHtcbiAgICAgICAgdGhpcy5zbmFja0Jhci5vcGVuKHRoaXMudHJhbnNsYXRlLmluc3RhbnQoJ1RSRUFTVVJZLkVSUk9SUy5MT0FEX0ZBSUxFRCcpLCAnQ2xvc2UnLCB7XG4gICAgICAgICAgZHVyYXRpb246IDQwMDBcbiAgICAgICAgfSk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIGJ1aWxkRmlsdGVyKCk6IFRyZWFzdXJ5VHJhbnNhY3Rpb25GaWx0ZXIge1xuICAgIHJldHVybiB7XG4gICAgICBkYXRlRnJvbTogdGhpcy5kYXRlRnJvbSgpIHx8IHVuZGVmaW5lZCxcbiAgICAgIGRhdGVUbzogdGhpcy5kYXRlVG8oKSB8fCB1bmRlZmluZWQsXG4gICAgICB0cmFuc2FjdGlvblR5cGU6IHRoaXMudHlwZUZpbHRlcigpLFxuICAgICAgc2VhcmNoOiB0aGlzLnNlYXJjaFF1ZXJ5KCkgfHwgdW5kZWZpbmVkXG4gICAgfTtcbiAgfVxuXG4gIHByaXZhdGUgcHJvbXB0Rm9yUGluKGhhc1BpbjogYm9vbGVhbikge1xuICAgIGNvbnNvbGUubG9nKCdbVFJFQVNVUlktREVCVUddIFRyZWFzdXJ5Q29tcG9uZW50LnByb21wdEZvclBpbiBkaWFsb2cgb3BlbicsIHsgaGFzUGluIH0pO1xuICAgIGNvbnN0IGRpYWxvZ1JlZiA9IHRoaXMuZGlhbG9nLm9wZW48VHJlYXN1cnlQaW5EaWFsb2csIFRyZWFzdXJ5UGluRGlhbG9nRGF0YSwgYm9vbGVhbj4oVHJlYXN1cnlQaW5EaWFsb2csIHtcbiAgICAgIHdpZHRoOiAnNDYwcHgnLFxuICAgICAgbWF4V2lkdGg6ICc5NXZ3JyxcbiAgICAgIGRpc2FibGVDbG9zZTogdHJ1ZSxcbiAgICAgIGF1dG9Gb2N1czogdHJ1ZSxcbiAgICAgIHBhbmVsQ2xhc3M6ICdwcm92YWxsLWZvcm0tZGlhbG9nLXBhbmVsJyxcbiAgICAgIGRhdGE6IHsgaGFzUGluIH1cbiAgICB9KTtcblxuICAgIHJldHVybiBkaWFsb2dSZWYuYWZ0ZXJDbG9zZWQoKS5waXBlKFxuICAgICAgdGFwKChncmFudGVkKSA9PiBjb25zb2xlLmxvZygnW1RSRUFTVVJZLURFQlVHXSBUcmVhc3VyeUNvbXBvbmVudC5wcm9tcHRGb3JQaW4gZGlhbG9nIGNsb3NlJywgeyBncmFudGVkIH0pKSxcbiAgICAgIHN3aXRjaE1hcCgoZ3JhbnRlZCkgPT4gb2YoQm9vbGVhbihncmFudGVkKSkpXG4gICAgKTtcbiAgfVxufVxuIiwiPGRpdiBjbGFzcz1cInRyZWFzdXJ5LXBhZ2UgcGFnZS1jb250ZW50XCI+XG4gIDxoZWFkZXIgY2xhc3M9XCJ0cmVhc3VyeS1wYWdlX19oZWFkZXJcIj5cbiAgICA8ZGl2IGNsYXNzPVwidHJlYXN1cnktcGFnZV9faGVhZGVyLXRleHRcIj5cbiAgICAgIDxoMSBjbGFzcz1cInRyZWFzdXJ5LXBhZ2VfX3RpdGxlXCI+e3sgJ1RSRUFTVVJZLlRJVExFJyB8IHRyYW5zbGF0ZSB9fTwvaDE+XG4gICAgICA8cCBjbGFzcz1cInRyZWFzdXJ5LXBhZ2VfX3N1YnRpdGxlXCI+e3sgJ1RSRUFTVVJZLlNVQlRJVExFJyB8IHRyYW5zbGF0ZSB9fTwvcD5cbiAgICA8L2Rpdj5cblxuICAgIDxkaXYgY2xhc3M9XCJ0cmVhc3VyeS1wYWdlX19oZWFkZXItYWN0aW9uc1wiPlxuICAgICAgPGJ1dHRvbiB0eXBlPVwiYnV0dG9uXCIgbWF0LXN0cm9rZWQtYnV0dG9uIGNsYXNzPVwidHJlYXN1cnktcGFnZV9fYnRuXCIgKGNsaWNrKT1cInJlZnJlc2goKVwiIFtkaXNhYmxlZF09XCJsb2FkaW5nKClcIj5cbiAgICAgICAgPG1hdC1pY29uIGZvbnRTZXQ9XCJtYXRlcmlhbC1zeW1ib2xzLW91dGxpbmVkXCI+cmVmcmVzaDwvbWF0LWljb24+XG4gICAgICAgIHt7ICdUUkVBU1VSWS5BQ1RJT05TLlJFRlJFU0gnIHwgdHJhbnNsYXRlIH19XG4gICAgICA8L2J1dHRvbj5cblxuICAgICAgPGJ1dHRvblxuICAgICAgICB0eXBlPVwiYnV0dG9uXCJcbiAgICAgICAgbWF0LXN0cm9rZWQtYnV0dG9uXG4gICAgICAgIGNsYXNzPVwidHJlYXN1cnktcGFnZV9fYnRuXCJcbiAgICAgICAgW2Rpc2FibGVkXT1cImxvYWRpbmcoKSB8fCAhc3VtbWFyeSgpXCJcbiAgICAgICAgKGNsaWNrKT1cImV4cG9ydEV4Y2VsKClcIlxuICAgICAgPlxuICAgICAgICA8bWF0LWljb24gZm9udFNldD1cIm1hdGVyaWFsLXN5bWJvbHMtb3V0bGluZWRcIj50YWJsZV92aWV3PC9tYXQtaWNvbj5cbiAgICAgICAge3sgJ1RSRUFTVVJZLkFDVElPTlMuRVhQT1JUX0VYQ0VMJyB8IHRyYW5zbGF0ZSB9fVxuICAgICAgPC9idXR0b24+XG5cbiAgICAgIDxidXR0b25cbiAgICAgICAgdHlwZT1cImJ1dHRvblwiXG4gICAgICAgIG1hdC1zdHJva2VkLWJ1dHRvblxuICAgICAgICBjbGFzcz1cInRyZWFzdXJ5LXBhZ2VfX2J0blwiXG4gICAgICAgIFtkaXNhYmxlZF09XCJsb2FkaW5nKCkgfHwgIXN1bW1hcnkoKVwiXG4gICAgICAgIChjbGljayk9XCJleHBvcnRQZGYoKVwiXG4gICAgICA+XG4gICAgICAgIDxtYXQtaWNvbiBmb250U2V0PVwibWF0ZXJpYWwtc3ltYm9scy1vdXRsaW5lZFwiPnBpY3R1cmVfYXNfcGRmPC9tYXQtaWNvbj5cbiAgICAgICAge3sgJ1RSRUFTVVJZLkFDVElPTlMuRVhQT1JUX1BERicgfCB0cmFuc2xhdGUgfX1cbiAgICAgIDwvYnV0dG9uPlxuXG4gICAgICBAaWYgKHN1bW1hcnkoKSAmJiAhc3VtbWFyeSgpIS5oYXNPcGVuaW5nQmFsYW5jZSkge1xuICAgICAgICA8YnV0dG9uIHR5cGU9XCJidXR0b25cIiBtYXQtc3Ryb2tlZC1idXR0b24gY2xhc3M9XCJ0cmVhc3VyeS1wYWdlX19idG5cIiAoY2xpY2spPVwib3Blbk9wZW5pbmdCYWxhbmNlRGlhbG9nKClcIj5cbiAgICAgICAgICA8bWF0LWljb24gZm9udFNldD1cIm1hdGVyaWFsLXN5bWJvbHMtb3V0bGluZWRcIj5zZXR0aW5nczwvbWF0LWljb24+XG4gICAgICAgICAge3sgJ1RSRUFTVVJZLkFDVElPTlMuU0VUX09QRU5JTkdfQkFMQU5DRScgfCB0cmFuc2xhdGUgfX1cbiAgICAgICAgPC9idXR0b24+XG4gICAgICB9XG5cbiAgICAgIDxidXR0b24gdHlwZT1cImJ1dHRvblwiIG1hdC1mbGF0LWJ1dHRvbiBjb2xvcj1cInByaW1hcnlcIiBjbGFzcz1cInRyZWFzdXJ5LXBhZ2VfX2J0blwiIChjbGljayk9XCJvcGVuRGVwb3NpdERpYWxvZygpXCIgW2Rpc2FibGVkXT1cImxvYWRpbmcoKSB8fCAhc3VtbWFyeSgpXCI+XG4gICAgICAgIDxtYXQtaWNvbiBmb250U2V0PVwibWF0ZXJpYWwtc3ltYm9scy1vdXRsaW5lZFwiPmFkZF9jaXJjbGU8L21hdC1pY29uPlxuICAgICAgICB7eyAnVFJFQVNVUlkuQUNUSU9OUy5BRERfREVQT1NJVCcgfCB0cmFuc2xhdGUgfX1cbiAgICAgIDwvYnV0dG9uPlxuXG4gICAgICA8YnV0dG9uIHR5cGU9XCJidXR0b25cIiBtYXQtZmxhdC1idXR0b24gY29sb3I9XCJ3YXJuXCIgY2xhc3M9XCJ0cmVhc3VyeS1wYWdlX19idG5cIiAoY2xpY2spPVwib3BlbldpdGhkcmF3YWxEaWFsb2coKVwiIFtkaXNhYmxlZF09XCJsb2FkaW5nKCkgfHwgIXN1bW1hcnkoKVwiPlxuICAgICAgICA8bWF0LWljb24gZm9udFNldD1cIm1hdGVyaWFsLXN5bWJvbHMtb3V0bGluZWRcIj5yZW1vdmVfY2lyY2xlPC9tYXQtaWNvbj5cbiAgICAgICAge3sgJ1RSRUFTVVJZLkFDVElPTlMuQUREX1dJVEhEUkFXQUwnIHwgdHJhbnNsYXRlIH19XG4gICAgICA8L2J1dHRvbj5cbiAgICA8L2Rpdj5cbiAgPC9oZWFkZXI+XG5cbiAgQGlmIChsb2FkaW5nKCkpIHtcbiAgICA8bWF0LXByb2dyZXNzLWJhciBtb2RlPVwiaW5kZXRlcm1pbmF0ZVwiPjwvbWF0LXByb2dyZXNzLWJhcj5cbiAgfVxuXG4gIDxzZWN0aW9uIGNsYXNzPVwidHJlYXN1cnktcGFnZV9fc2VjdGlvblwiPlxuICAgIEBpZiAobG9hZGluZygpKSB7XG4gICAgICA8ZGl2IGNsYXNzPVwidHJlYXN1cnktcGFnZV9fY2FyZHNcIj5cbiAgICAgICAgQGZvciAoaSBvZiBbMSwgMiwgMywgNCwgNSwgNl07IHRyYWNrIGkpIHtcbiAgICAgICAgICA8ZGl2IGNsYXNzPVwic3VtbWFyeS1jYXJkIHByb3ZhbGwtc3VyZmFjZSBzdW1tYXJ5LWNhcmQtLXNrZWxldG9uXCI+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwic2tlbGV0b24gc2tlbGV0b24tLWljb25cIj48L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJza2VsZXRvbiBza2VsZXRvbi0tbGFiZWxcIj48L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJza2VsZXRvbiBza2VsZXRvbi0tdmFsdWVcIj48L2Rpdj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgfVxuICAgICAgPC9kaXY+XG4gICAgfSBAZWxzZSBpZiAobG9hZEVycm9yKCkpIHtcbiAgICAgIDxkaXYgY2xhc3M9XCJlbXB0eS1zdGF0ZSBwcm92YWxsLXN1cmZhY2VcIj5cbiAgICAgICAgPG1hdC1pY29uIGZvbnRTZXQ9XCJtYXRlcmlhbC1zeW1ib2xzLW91dGxpbmVkXCI+bG9jazwvbWF0LWljb24+XG4gICAgICAgIDxwPnt7IHBpblJlcXVpcmVkKCkgPyAoJ1RSRUFTVVJZLkVSUk9SUy5QSU5fUkVRVUlSRUQnIHwgdHJhbnNsYXRlKSA6ICgnVFJFQVNVUlkuRVJST1JTLkxPQURfRkFJTEVEJyB8IHRyYW5zbGF0ZSkgfX08L3A+XG4gICAgICA8L2Rpdj5cbiAgICB9IEBlbHNlIHtcbiAgICAgIDxkaXYgY2xhc3M9XCJ0cmVhc3VyeS1wYWdlX19jYXJkc1wiPlxuICAgICAgICBAZm9yIChjYXJkIG9mIHN1bW1hcnlDYXJkcygpOyB0cmFjayBjYXJkLmtleSkge1xuICAgICAgICAgIDxhcnRpY2xlIGNsYXNzPVwic3VtbWFyeS1jYXJkIHByb3ZhbGwtc3VyZmFjZVwiPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cInN1bW1hcnktY2FyZF9faWNvbi13cmFwXCI+XG4gICAgICAgICAgICAgIDxtYXQtaWNvbiBjbGFzcz1cInN1bW1hcnktY2FyZF9faWNvblwiIGZvbnRTZXQ9XCJtYXRlcmlhbC1zeW1ib2xzLW91dGxpbmVkXCI+e3sgY2FyZC5pY29uIH19PC9tYXQtaWNvbj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPHAgY2xhc3M9XCJzdW1tYXJ5LWNhcmRfX2xhYmVsXCI+e3sgY2FyZC5sYWJlbEtleSB8IHRyYW5zbGF0ZSB9fTwvcD5cbiAgICAgICAgICAgIDxwIGNsYXNzPVwic3VtbWFyeS1jYXJkX192YWx1ZVwiPnt7IGNhcmQudmFsdWUgfX08L3A+XG4gICAgICAgICAgPC9hcnRpY2xlPlxuICAgICAgICB9XG4gICAgICA8L2Rpdj5cbiAgICB9XG4gIDwvc2VjdGlvbj5cblxuICA8c2VjdGlvbiBjbGFzcz1cInRyZWFzdXJ5LXBhZ2VfX2ZpbHRlcnMgcHJvdmFsbC1zdXJmYWNlIHByb3ZhbGwtc3VyZmFjZS0tc3RhdGljXCI+XG4gICAgPGRpdiBjbGFzcz1cInRyZWFzdXJ5LWZpbHRlcnNcIj5cbiAgICAgIDxsYWJlbCBjbGFzcz1cInRyZWFzdXJ5LWZpbHRlcnNfX3NlYXJjaFwiPlxuICAgICAgICA8bWF0LWljb24gZm9udFNldD1cIm1hdGVyaWFsLXN5bWJvbHMtb3V0bGluZWRcIj5zZWFyY2g8L21hdC1pY29uPlxuICAgICAgICA8aW5wdXRcbiAgICAgICAgICB0eXBlPVwic2VhcmNoXCJcbiAgICAgICAgICBbdmFsdWVdPVwic2VhcmNoUXVlcnkoKVwiXG4gICAgICAgICAgW3BsYWNlaG9sZGVyXT1cIidUUkVBU1VSWS5GSUxURVJTLlNFQVJDSCcgfCB0cmFuc2xhdGVcIlxuICAgICAgICAgIChpbnB1dCk9XCJvblNlYXJjaElucHV0KCRhbnkoJGV2ZW50LnRhcmdldCkudmFsdWUpXCJcbiAgICAgICAgLz5cbiAgICAgIDwvbGFiZWw+XG5cbiAgICAgIDxpbnB1dCB0eXBlPVwiZGF0ZVwiIGNsYXNzPVwidHJlYXN1cnktZmlsdGVyc19fZGF0ZVwiIFt2YWx1ZV09XCJkYXRlRnJvbSgpXCIgKGNoYW5nZSk9XCJvbkRhdGVGcm9tQ2hhbmdlKCRhbnkoJGV2ZW50LnRhcmdldCkudmFsdWUpXCIgLz5cbiAgICAgIDxpbnB1dCB0eXBlPVwiZGF0ZVwiIGNsYXNzPVwidHJlYXN1cnktZmlsdGVyc19fZGF0ZVwiIFt2YWx1ZV09XCJkYXRlVG8oKVwiIChjaGFuZ2UpPVwib25EYXRlVG9DaGFuZ2UoJGFueSgkZXZlbnQudGFyZ2V0KS52YWx1ZSlcIiAvPlxuXG4gICAgICA8bWF0LXNlbGVjdCBjbGFzcz1cInRyZWFzdXJ5LWZpbHRlcnNfX3NlbGVjdFwiIFt2YWx1ZV09XCJ0eXBlRmlsdGVyKClcIiAodmFsdWVDaGFuZ2UpPVwib25UeXBlQ2hhbmdlKCRldmVudClcIj5cbiAgICAgICAgPG1hdC1vcHRpb24gdmFsdWU9XCJBTExcIj57eyAnVFJFQVNVUlkuRklMVEVSUy5BTExfVFlQRVMnIHwgdHJhbnNsYXRlIH19PC9tYXQtb3B0aW9uPlxuICAgICAgICA8bWF0LW9wdGlvbiB2YWx1ZT1cIlBheW1lbnRSZWNlaXZlZFwiPnt7ICdUUkVBU1VSWS5UWVBFUy5QQVlNRU5UUkVDRUlWRUQnIHwgdHJhbnNsYXRlIH19PC9tYXQtb3B0aW9uPlxuICAgICAgICA8bWF0LW9wdGlvbiB2YWx1ZT1cIlJlZnVuZElzc3VlZFwiPnt7ICdUUkVBU1VSWS5UWVBFUy5SRUZVTkRJU1NVRUQnIHwgdHJhbnNsYXRlIH19PC9tYXQtb3B0aW9uPlxuICAgICAgICA8bWF0LW9wdGlvbiB2YWx1ZT1cIk1hbnVhbERlcG9zaXRcIj57eyAnVFJFQVNVUlkuVFlQRVMuTUFOVUFMREVQT1NJVCcgfCB0cmFuc2xhdGUgfX08L21hdC1vcHRpb24+XG4gICAgICAgIDxtYXQtb3B0aW9uIHZhbHVlPVwiTWFudWFsV2l0aGRyYXdhbFwiPnt7ICdUUkVBU1VSWS5UWVBFUy5NQU5VQUxXSVRIRFJBV0FMJyB8IHRyYW5zbGF0ZSB9fTwvbWF0LW9wdGlvbj5cbiAgICAgICAgPG1hdC1vcHRpb24gdmFsdWU9XCJPcGVuaW5nQmFsYW5jZVwiPnt7ICdUUkVBU1VSWS5UWVBFUy5PUEVOSU5HQkFMQU5DRScgfCB0cmFuc2xhdGUgfX08L21hdC1vcHRpb24+XG4gICAgICAgIDxtYXQtb3B0aW9uIHZhbHVlPVwiQWRqdXN0bWVudFwiPnt7ICdUUkVBU1VSWS5UWVBFUy5BREpVU1RNRU5UJyB8IHRyYW5zbGF0ZSB9fTwvbWF0LW9wdGlvbj5cbiAgICAgIDwvbWF0LXNlbGVjdD5cblxuICAgICAgPGJ1dHRvbiB0eXBlPVwiYnV0dG9uXCIgbWF0LXN0cm9rZWQtYnV0dG9uIChjbGljayk9XCJyZXNldEZpbHRlcnMoKVwiPnt7ICdUUkVBU1VSWS5GSUxURVJTLlJFU0VUJyB8IHRyYW5zbGF0ZSB9fTwvYnV0dG9uPlxuICAgIDwvZGl2PlxuICA8L3NlY3Rpb24+XG5cbiAgPHNlY3Rpb24gY2xhc3M9XCJ0cmVhc3VyeS1wYWdlX190YWJsZS1zZWN0aW9uIHByb3ZhbGwtc3VyZmFjZSBwcm92YWxsLXN1cmZhY2UtLXN0YXRpY1wiPlxuICAgIEBpZiAoIWxvYWRpbmcoKSAmJiAhbG9hZEVycm9yKCkpIHtcbiAgICAgIDxkaXYgY2xhc3M9XCJ0cmVhc3VyeS10YWJsZS13cmFwXCI+XG4gICAgICAgIDx0YWJsZSBjbGFzcz1cInRyZWFzdXJ5LXRhYmxlXCI+XG4gICAgICAgICAgPHRoZWFkPlxuICAgICAgICAgICAgPHRyPlxuICAgICAgICAgICAgICA8dGg+e3sgJ1RSRUFTVVJZLlRBQkxFLklEJyB8IHRyYW5zbGF0ZSB9fTwvdGg+XG4gICAgICAgICAgICAgIDx0aD57eyAnVFJFQVNVUlkuVEFCTEUuREFURScgfCB0cmFuc2xhdGUgfX08L3RoPlxuICAgICAgICAgICAgICA8dGg+e3sgJ1RSRUFTVVJZLlRBQkxFLlRZUEUnIHwgdHJhbnNsYXRlIH19PC90aD5cbiAgICAgICAgICAgICAgPHRoPnt7ICdUUkVBU1VSWS5UQUJMRS5SRUZFUkVOQ0UnIHwgdHJhbnNsYXRlIH19PC90aD5cbiAgICAgICAgICAgICAgPHRoPnt7ICdUUkVBU1VSWS5UQUJMRS5ERVNDUklQVElPTicgfCB0cmFuc2xhdGUgfX08L3RoPlxuICAgICAgICAgICAgICA8dGg+e3sgJ1RSRUFTVVJZLlRBQkxFLklOQ09NSU5HJyB8IHRyYW5zbGF0ZSB9fTwvdGg+XG4gICAgICAgICAgICAgIDx0aD57eyAnVFJFQVNVUlkuVEFCTEUuT1VUR09JTkcnIHwgdHJhbnNsYXRlIH19PC90aD5cbiAgICAgICAgICAgICAgPHRoPnt7ICdUUkVBU1VSWS5UQUJMRS5CQUxBTkNFJyB8IHRyYW5zbGF0ZSB9fTwvdGg+XG4gICAgICAgICAgICAgIDx0aD57eyAnVFJFQVNVUlkuVEFCTEUuQ1JFQVRFRF9CWScgfCB0cmFuc2xhdGUgfX08L3RoPlxuICAgICAgICAgICAgPC90cj5cbiAgICAgICAgICA8L3RoZWFkPlxuICAgICAgICAgIDx0Ym9keT5cbiAgICAgICAgICAgIEBmb3IgKHRyYW5zYWN0aW9uIG9mIGZpbHRlcmVkVHJhbnNhY3Rpb25zKCk7IHRyYWNrIHRyYW5zYWN0aW9uLnRyZWFzdXJ5VHJhbnNhY3Rpb25JZCkge1xuICAgICAgICAgICAgICA8dHI+XG4gICAgICAgICAgICAgICAgPHRkPiN7eyB0cmFuc2FjdGlvbi50cmVhc3VyeVRyYW5zYWN0aW9uSWQgfX08L3RkPlxuICAgICAgICAgICAgICAgIDx0ZD57eyB0cmFuc2FjdGlvbi50cmFuc2FjdGlvbkRhdGUgfCBkYXRlOiAnbWVkaXVtRGF0ZScgfX08L3RkPlxuICAgICAgICAgICAgICAgIDx0ZD48c3BhbiBjbGFzcz1cInRyZWFzdXJ5LXR5cGUtYmFkZ2VcIj57eyB0eXBlTGFiZWwodHJhbnNhY3Rpb24udHJhbnNhY3Rpb25UeXBlKSB8IHRyYW5zbGF0ZSB9fTwvc3Bhbj48L3RkPlxuICAgICAgICAgICAgICAgIDx0ZD57eyB0cmFuc2FjdGlvbi5yZWZlcmVuY2VOdW1iZXIgfX08L3RkPlxuICAgICAgICAgICAgICAgIDx0ZD57eyB0cmFuc2FjdGlvbi5kZXNjcmlwdGlvbiB9fTwvdGQ+XG4gICAgICAgICAgICAgICAgPHRkIGNsYXNzPVwidHJlYXN1cnktdGFibGVfX21vbmV5IHRyZWFzdXJ5LXRhYmxlX19tb25leS0taW5cIj5cbiAgICAgICAgICAgICAgICAgIHt7IHRyYW5zYWN0aW9uLmluY29taW5nQW1vdW50ID8gZm9ybWF0TW9uZXkodHJhbnNhY3Rpb24uaW5jb21pbmdBbW91bnQpIDogJ+KAlCcgfX1cbiAgICAgICAgICAgICAgICA8L3RkPlxuICAgICAgICAgICAgICAgIDx0ZCBjbGFzcz1cInRyZWFzdXJ5LXRhYmxlX19tb25leSB0cmVhc3VyeS10YWJsZV9fbW9uZXktLW91dFwiPlxuICAgICAgICAgICAgICAgICAge3sgdHJhbnNhY3Rpb24ub3V0Z29pbmdBbW91bnQgPyBmb3JtYXRNb25leSh0cmFuc2FjdGlvbi5vdXRnb2luZ0Ftb3VudCkgOiAn4oCUJyB9fVxuICAgICAgICAgICAgICAgIDwvdGQ+XG4gICAgICAgICAgICAgICAgPHRkIGNsYXNzPVwidHJlYXN1cnktdGFibGVfX21vbmV5XCI+e3sgZm9ybWF0TW9uZXkodHJhbnNhY3Rpb24uYmFsYW5jZUFmdGVyVHJhbnNhY3Rpb24pIH19PC90ZD5cbiAgICAgICAgICAgICAgICA8dGQ+e3sgdHJhbnNhY3Rpb24uY3JlYXRlZEJ5VXNlck5hbWUgfX08L3RkPlxuICAgICAgICAgICAgICA8L3RyPlxuICAgICAgICAgICAgfSBAZW1wdHkge1xuICAgICAgICAgICAgICA8dHI+XG4gICAgICAgICAgICAgICAgPHRkIGNvbHNwYW49XCI5XCIgY2xhc3M9XCJ0cmVhc3VyeS10YWJsZV9fZW1wdHlcIj57eyAnVFJFQVNVUlkuVEFCTEUuRU1QVFknIHwgdHJhbnNsYXRlIH19PC90ZD5cbiAgICAgICAgICAgICAgPC90cj5cbiAgICAgICAgICAgIH1cbiAgICAgICAgICA8L3Rib2R5PlxuICAgICAgICA8L3RhYmxlPlxuICAgICAgPC9kaXY+XG4gICAgfVxuICA8L3NlY3Rpb24+XG5cbiAgPGRpdiBjbGFzcz1cInRyZWFzdXJ5LXBhZ2VfX3ByaW50LW9ubHlcIj5cbiAgICBAaWYgKHN1bW1hcnkoKSkge1xuICAgICAgPGFwcC10cmVhc3VyeS1zdGF0ZW1lbnQtcHJpbnRhYmxlXG4gICAgICAgIFt0cmFuc2FjdGlvbnNdPVwiZmlsdGVyZWRUcmFuc2FjdGlvbnMoKVwiXG4gICAgICAgIFtzdW1tYXJ5XT1cInN1bW1hcnkoKSFcIlxuICAgICAgICBbZXhwb3J0ZWRBdF09XCJleHBvcnRlZEF0KClcIlxuICAgICAgICBbbGFuZ3VhZ2VdPVwiY3VycmVudExhbmd1YWdlKClcIlxuICAgICAgLz5cbiAgICB9XG4gIDwvZGl2PlxuPC9kaXY+XG4iLCJpbXBvcnQgeyBDb21wb25lbnQsIGluamVjdCwgc2lnbmFsIH0gZnJvbSAnQGFuZ3VsYXIvY29yZSc7XG5pbXBvcnQgeyBGb3Jtc01vZHVsZSB9IGZyb20gJ0Bhbmd1bGFyL2Zvcm1zJztcbmltcG9ydCB7IE1hdEJ1dHRvbk1vZHVsZSB9IGZyb20gJ0Bhbmd1bGFyL21hdGVyaWFsL2J1dHRvbic7XG5pbXBvcnQgeyBNQVRfRElBTE9HX0RBVEEsIE1hdERpYWxvZ1JlZiB9IGZyb20gJ0Bhbmd1bGFyL21hdGVyaWFsL2RpYWxvZyc7XG5pbXBvcnQgeyBNYXRGb3JtRmllbGRNb2R1bGUgfSBmcm9tICdAYW5ndWxhci9tYXRlcmlhbC9mb3JtLWZpZWxkJztcbmltcG9ydCB7IE1hdElucHV0TW9kdWxlIH0gZnJvbSAnQGFuZ3VsYXIvbWF0ZXJpYWwvaW5wdXQnO1xuaW1wb3J0IHsgTWF0UHJvZ3Jlc3NTcGlubmVyTW9kdWxlIH0gZnJvbSAnQGFuZ3VsYXIvbWF0ZXJpYWwvcHJvZ3Jlc3Mtc3Bpbm5lcic7XG5pbXBvcnQgeyBUcmFuc2xhdGVQaXBlIH0gZnJvbSAnQG5neC10cmFuc2xhdGUvY29yZSc7XG5pbXBvcnQgeyBmaW5hbGl6ZSB9IGZyb20gJ3J4anMnO1xuXG5pbXBvcnQgeyBGb3JtRGlhbG9nU2hlbGwgfSBmcm9tICcuLi8uLi8uLi8uLi9zaGFyZWQvY29tcG9uZW50cy9mb3JtLWRpYWxvZy9mb3JtLWRpYWxvZy1zaGVsbCc7XG5pbXBvcnQge1xuICBUcmVhc3VyeURlcG9zaXREaWFsb2dEYXRhLFxuICBUcmVhc3VyeUZvcm1EaWFsb2dSZXN1bHRcbn0gZnJvbSAnLi4vLi4vbW9kZWxzL3RyZWFzdXJ5Lm1vZGVscyc7XG5pbXBvcnQgeyBUcmVhc3VyeVNlcnZpY2UgfSBmcm9tICcuLi8uLi9zZXJ2aWNlcy90cmVhc3VyeS5zZXJ2aWNlJztcblxuQENvbXBvbmVudCh7XG4gIHNlbGVjdG9yOiAnYXBwLXRyZWFzdXJ5LWRlcG9zaXQtZGlhbG9nJyxcbiAgaW1wb3J0czogW1xuICAgIEZvcm1zTW9kdWxlLFxuICAgIE1hdEJ1dHRvbk1vZHVsZSxcbiAgICBNYXRGb3JtRmllbGRNb2R1bGUsXG4gICAgTWF0SW5wdXRNb2R1bGUsXG4gICAgTWF0UHJvZ3Jlc3NTcGlubmVyTW9kdWxlLFxuICAgIFRyYW5zbGF0ZVBpcGUsXG4gICAgRm9ybURpYWxvZ1NoZWxsXG4gIF0sXG4gIHRlbXBsYXRlVXJsOiAnLi90cmVhc3VyeS1kZXBvc2l0LWRpYWxvZy5odG1sJyxcbiAgc3R5bGVVcmw6ICcuL3RyZWFzdXJ5LWRlcG9zaXQtZGlhbG9nLnNjc3MnXG59KVxuZXhwb3J0IGNsYXNzIFRyZWFzdXJ5RGVwb3NpdERpYWxvZyB7XG4gIHByaXZhdGUgcmVhZG9ubHkgZGlhbG9nUmVmID0gaW5qZWN0KE1hdERpYWxvZ1JlZjxUcmVhc3VyeURlcG9zaXREaWFsb2csIFRyZWFzdXJ5Rm9ybURpYWxvZ1Jlc3VsdD4pO1xuICBwcml2YXRlIHJlYWRvbmx5IHRyZWFzdXJ5U2VydmljZSA9IGluamVjdChUcmVhc3VyeVNlcnZpY2UpO1xuICBwcm90ZWN0ZWQgcmVhZG9ubHkgZGF0YSA9IGluamVjdDxUcmVhc3VyeURlcG9zaXREaWFsb2dEYXRhPihNQVRfRElBTE9HX0RBVEEpO1xuXG4gIHByb3RlY3RlZCByZWFkb25seSBhbW91bnQgPSBzaWduYWw8bnVtYmVyIHwgbnVsbD4obnVsbCk7XG4gIHByb3RlY3RlZCByZWFkb25seSB0cmFuc2FjdGlvbkRhdGUgPSBzaWduYWwobmV3IERhdGUoKS50b0lTT1N0cmluZygpLnNsaWNlKDAsIDEwKSk7XG4gIHByb3RlY3RlZCByZWFkb25seSBkZXNjcmlwdGlvbiA9IHNpZ25hbCgnJyk7XG4gIHByb3RlY3RlZCByZWFkb25seSBub3RlcyA9IHNpZ25hbCgnJyk7XG4gIHByb3RlY3RlZCByZWFkb25seSBzdWJtaXR0aW5nID0gc2lnbmFsKGZhbHNlKTtcbiAgcHJvdGVjdGVkIHJlYWRvbmx5IGVycm9yTWVzc2FnZSA9IHNpZ25hbCgnJyk7XG5cbiAgY2xvc2UoKTogdm9pZCB7XG4gICAgdGhpcy5kaWFsb2dSZWYuY2xvc2UoeyBzYXZlZDogZmFsc2UgfSk7XG4gIH1cblxuICBzdWJtaXQoKTogdm9pZCB7XG4gICAgY29uc3QgYW1vdW50ID0gdGhpcy5hbW91bnQoKTtcblxuICAgIGlmICh0aGlzLnN1Ym1pdHRpbmcoKSB8fCBhbW91bnQgPT0gbnVsbCB8fCBhbW91bnQgPD0gMCB8fCAhdGhpcy5kZXNjcmlwdGlvbigpLnRyaW0oKSkge1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIHRoaXMuc3VibWl0dGluZy5zZXQodHJ1ZSk7XG4gICAgdGhpcy5lcnJvck1lc3NhZ2Uuc2V0KCcnKTtcblxuICAgIHRoaXMudHJlYXN1cnlTZXJ2aWNlXG4gICAgICAuY3JlYXRlRGVwb3NpdCh7XG4gICAgICAgIGFtb3VudCxcbiAgICAgICAgdHJhbnNhY3Rpb25EYXRlOiB0aGlzLnRyYW5zYWN0aW9uRGF0ZSgpLFxuICAgICAgICBkZXNjcmlwdGlvbjogdGhpcy5kZXNjcmlwdGlvbigpLnRyaW0oKSxcbiAgICAgICAgbm90ZXM6IHRoaXMubm90ZXMoKS50cmltKCkgfHwgdW5kZWZpbmVkXG4gICAgICB9KVxuICAgICAgLnBpcGUoZmluYWxpemUoKCkgPT4gdGhpcy5zdWJtaXR0aW5nLnNldChmYWxzZSkpKVxuICAgICAgLnN1YnNjcmliZSh7XG4gICAgICAgIG5leHQ6ICgpID0+IHRoaXMuZGlhbG9nUmVmLmNsb3NlKHsgc2F2ZWQ6IHRydWUgfSksXG4gICAgICAgIGVycm9yOiAoZXJyb3I6IEVycm9yKSA9PiB0aGlzLmVycm9yTWVzc2FnZS5zZXQoZXJyb3IubWVzc2FnZSlcbiAgICAgIH0pO1xuICB9XG59XG4iLCI8cHJvdmFsbC1mb3JtLWRpYWxvZy1zaGVsbFxuICBbdGl0bGVdPVwiJ1RSRUFTVVJZLkRFUE9TSVQuVElUTEUnIHwgdHJhbnNsYXRlXCJcbiAgW3N1YnRpdGxlXT1cIidUUkVBU1VSWS5ERVBPU0lULlNVQlRJVExFJyB8IHRyYW5zbGF0ZVwiXG4gIChjbG9zZWQpPVwiY2xvc2UoKVwiXG4+XG4gIDxmb3JtIGNsYXNzPVwidHJlYXN1cnktZm9ybS1kaWFsb2dcIiAobmdTdWJtaXQpPVwic3VibWl0KClcIj5cbiAgICA8bWF0LWZvcm0tZmllbGQgYXBwZWFyYW5jZT1cIm91dGxpbmVcIiBjbGFzcz1cInRyZWFzdXJ5LWZvcm0tZGlhbG9nX19maWVsZFwiPlxuICAgICAgPG1hdC1sYWJlbD57eyAnVFJFQVNVUlkuRk9STS5BTU9VTlQnIHwgdHJhbnNsYXRlIH19PC9tYXQtbGFiZWw+XG4gICAgICA8aW5wdXRcbiAgICAgICAgbWF0SW5wdXRcbiAgICAgICAgdHlwZT1cIm51bWJlclwiXG4gICAgICAgIG1pbj1cIjAuMDFcIlxuICAgICAgICBzdGVwPVwiMC4wMVwiXG4gICAgICAgIFtuZ01vZGVsXT1cImFtb3VudCgpXCJcbiAgICAgICAgKG5nTW9kZWxDaGFuZ2UpPVwiYW1vdW50LnNldCgkZXZlbnQgPT09ICcnID8gbnVsbCA6ICskZXZlbnQpXCJcbiAgICAgICAgbmFtZT1cImFtb3VudFwiXG4gICAgICAgIHJlcXVpcmVkXG4gICAgICAvPlxuICAgIDwvbWF0LWZvcm0tZmllbGQ+XG5cbiAgICA8bWF0LWZvcm0tZmllbGQgYXBwZWFyYW5jZT1cIm91dGxpbmVcIiBjbGFzcz1cInRyZWFzdXJ5LWZvcm0tZGlhbG9nX19maWVsZFwiPlxuICAgICAgPG1hdC1sYWJlbD57eyAnVFJFQVNVUlkuRk9STS5EQVRFJyB8IHRyYW5zbGF0ZSB9fTwvbWF0LWxhYmVsPlxuICAgICAgPGlucHV0IG1hdElucHV0IHR5cGU9XCJkYXRlXCIgW25nTW9kZWxdPVwidHJhbnNhY3Rpb25EYXRlKClcIiAobmdNb2RlbENoYW5nZSk9XCJ0cmFuc2FjdGlvbkRhdGUuc2V0KCRldmVudClcIiBuYW1lPVwiZGF0ZVwiIHJlcXVpcmVkIC8+XG4gICAgPC9tYXQtZm9ybS1maWVsZD5cblxuICAgIDxtYXQtZm9ybS1maWVsZCBhcHBlYXJhbmNlPVwib3V0bGluZVwiIGNsYXNzPVwidHJlYXN1cnktZm9ybS1kaWFsb2dfX2ZpZWxkXCI+XG4gICAgICA8bWF0LWxhYmVsPnt7ICdUUkVBU1VSWS5GT1JNLkRFU0NSSVBUSU9OJyB8IHRyYW5zbGF0ZSB9fTwvbWF0LWxhYmVsPlxuICAgICAgPGlucHV0IG1hdElucHV0IFtuZ01vZGVsXT1cImRlc2NyaXB0aW9uKClcIiAobmdNb2RlbENoYW5nZSk9XCJkZXNjcmlwdGlvbi5zZXQoJGV2ZW50KVwiIG5hbWU9XCJkZXNjcmlwdGlvblwiIHJlcXVpcmVkIC8+XG4gICAgPC9tYXQtZm9ybS1maWVsZD5cblxuICAgIDxtYXQtZm9ybS1maWVsZCBhcHBlYXJhbmNlPVwib3V0bGluZVwiIGNsYXNzPVwidHJlYXN1cnktZm9ybS1kaWFsb2dfX2ZpZWxkXCI+XG4gICAgICA8bWF0LWxhYmVsPnt7ICdUUkVBU1VSWS5GT1JNLk5PVEVTJyB8IHRyYW5zbGF0ZSB9fTwvbWF0LWxhYmVsPlxuICAgICAgPHRleHRhcmVhIG1hdElucHV0IHJvd3M9XCIzXCIgW25nTW9kZWxdPVwibm90ZXMoKVwiIChuZ01vZGVsQ2hhbmdlKT1cIm5vdGVzLnNldCgkZXZlbnQpXCIgbmFtZT1cIm5vdGVzXCI+PC90ZXh0YXJlYT5cbiAgICA8L21hdC1mb3JtLWZpZWxkPlxuXG4gICAgQGlmIChlcnJvck1lc3NhZ2UoKSkge1xuICAgICAgPHAgY2xhc3M9XCJ0cmVhc3VyeS1mb3JtLWRpYWxvZ19fZXJyb3JcIj57eyBlcnJvck1lc3NhZ2UoKSB9fTwvcD5cbiAgICB9XG5cbiAgICA8ZGl2IGNsYXNzPVwidHJlYXN1cnktZm9ybS1kaWFsb2dfX2FjdGlvbnNcIj5cbiAgICAgIDxidXR0b24gdHlwZT1cImJ1dHRvblwiIG1hdC1zdHJva2VkLWJ1dHRvbiAoY2xpY2spPVwiY2xvc2UoKVwiPnt7ICdUUkVBU1VSWS5BQ1RJT05TLkNBTkNFTCcgfCB0cmFuc2xhdGUgfX08L2J1dHRvbj5cbiAgICAgIDxidXR0b24gdHlwZT1cInN1Ym1pdFwiIG1hdC1mbGF0LWJ1dHRvbiBjb2xvcj1cInByaW1hcnlcIiBbZGlzYWJsZWRdPVwic3VibWl0dGluZygpXCI+XG4gICAgICAgIEBpZiAoc3VibWl0dGluZygpKSB7IDxtYXQtc3Bpbm5lciBkaWFtZXRlcj1cIjE4XCI+PC9tYXQtc3Bpbm5lcj4gfSBAZWxzZSB7IHt7ICdUUkVBU1VSWS5ERVBPU0lULlNVQk1JVCcgfCB0cmFuc2xhdGUgfX0gfVxuICAgICAgPC9idXR0b24+XG4gICAgPC9kaXY+XG4gIDwvZm9ybT5cbjwvcHJvdmFsbC1mb3JtLWRpYWxvZy1zaGVsbD5cbiIsImltcG9ydCB7IEluamVjdGFibGUsIGluamVjdCB9IGZyb20gJ0Bhbmd1bGFyL2NvcmUnO1xuaW1wb3J0IHsgT2JzZXJ2YWJsZSwgbWFwLCB0YXAgfSBmcm9tICdyeGpzJztcblxuaW1wb3J0IHsgQXBpU2VydmljZSB9IGZyb20gJy4uLy4uLy4uL2NvcmUvc2VydmljZXMvYXBpLnNlcnZpY2UnO1xuaW1wb3J0IHsgQXBpUmVzcG9uc2UgfSBmcm9tICcuLi8uLi8uLi9jb3JlL21vZGVscy9hcGktcmVzcG9uc2UubW9kZWwnO1xuaW1wb3J0IHtcbiAgQ3JlYXRlT3BlbmluZ0JhbGFuY2VSZXF1ZXN0LFxuICBDcmVhdGVUcmVhc3VyeURlcG9zaXRSZXF1ZXN0LFxuICBDcmVhdGVUcmVhc3VyeVdpdGhkcmF3YWxSZXF1ZXN0LFxuICBUcmVhc3VyeVBpblN0YXR1cyxcbiAgVHJlYXN1cnlTdW1tYXJ5LFxuICBUcmVhc3VyeVRyYW5zYWN0aW9uLFxuICBUcmVhc3VyeVRyYW5zYWN0aW9uRmlsdGVyXG59IGZyb20gJy4uL21vZGVscy90cmVhc3VyeS5tb2RlbHMnO1xuaW1wb3J0IHtcbiAgYnVpbGRUcmVhc3VyeVF1ZXJ5UGFyYW1zLFxuICBub3JtYWxpemVUcmVhc3VyeVBpblN0YXR1cyxcbiAgbm9ybWFsaXplVHJlYXN1cnlTdW1tYXJ5LFxuICBub3JtYWxpemVUcmVhc3VyeVRyYW5zYWN0aW9uLFxuICB0b0NyZWF0ZURlcG9zaXRQYXlsb2FkLFxuICB0b0NyZWF0ZVdpdGhkcmF3YWxQYXlsb2FkLFxuICB0b09wZW5pbmdCYWxhbmNlUGF5bG9hZFxufSBmcm9tICcuLi91dGlscy90cmVhc3VyeS1hcGkudXRpbCc7XG5cbkBJbmplY3RhYmxlKHtcbiAgcHJvdmlkZWRJbjogJ3Jvb3QnXG59KVxuZXhwb3J0IGNsYXNzIFRyZWFzdXJ5U2VydmljZSB7XG4gIHByaXZhdGUgcmVhZG9ubHkgYXBpID0gaW5qZWN0KEFwaVNlcnZpY2UpO1xuXG4gIGdldFBpblN0YXR1cygpOiBPYnNlcnZhYmxlPFRyZWFzdXJ5UGluU3RhdHVzPiB7XG4gICAgY29uc29sZS5sb2coJ1tUUkVBU1VSWS1ERUJVR10gVHJlYXN1cnlTZXJ2aWNlLmdldFBpblN0YXR1cyBlbnRlcicpO1xuICAgIHJldHVybiB0aGlzLmFwaS5nZXQ8dW5rbm93bj4oJ3RyZWFzdXJ5L3Bpbi1zdGF0dXMnKS5waXBlKFxuICAgICAgdGFwKChyZXNwb25zZSkgPT4gY29uc29sZS5sb2coJ1tUUkVBU1VSWS1ERUJVR10gVHJlYXN1cnlTZXJ2aWNlLmdldFBpblN0YXR1cyByYXcnLCByZXNwb25zZSkpLFxuICAgICAgbWFwKChyZXNwb25zZSkgPT4ge1xuICAgICAgICBjb25zdCBkYXRhID0gbm9ybWFsaXplVHJlYXN1cnlQaW5TdGF0dXModGhpcy51bndyYXAocmVzcG9uc2UsICdnZXRQaW5TdGF0dXMnKSk7XG4gICAgICAgIGNvbnNvbGUubG9nKCdbVFJFQVNVUlktREVCVUddIFRyZWFzdXJ5U2VydmljZS5nZXRQaW5TdGF0dXMgbm9ybWFsaXplZCcsIGRhdGEpO1xuICAgICAgICByZXR1cm4gZGF0YTtcbiAgICAgIH0pXG4gICAgKTtcbiAgfVxuXG4gIHZlcmlmeVBpbihwaW46IHN0cmluZyk6IE9ic2VydmFibGU8dm9pZD4ge1xuICAgIHJldHVybiB0aGlzLmFwaS5wb3N0PHVua25vd24+KCd0cmVhc3VyeS92ZXJpZnktcGluJywgeyBwaW4gfSkucGlwZShtYXAoKCkgPT4gdW5kZWZpbmVkKSk7XG4gIH1cblxuICBzZXRQaW4ocGluOiBzdHJpbmcpOiBPYnNlcnZhYmxlPHZvaWQ+IHtcbiAgICByZXR1cm4gdGhpcy5hcGkucG9zdDx1bmtub3duPigndHJlYXN1cnkvc2V0LXBpbicsIHsgcGluIH0pLnBpcGUobWFwKCgpID0+IHVuZGVmaW5lZCkpO1xuICB9XG5cbiAgZ2V0U3VtbWFyeSgpOiBPYnNlcnZhYmxlPFRyZWFzdXJ5U3VtbWFyeT4ge1xuICAgIGNvbnNvbGUubG9nKCdbVFJFQVNVUlktREVCVUddIFRyZWFzdXJ5U2VydmljZS5nZXRTdW1tYXJ5IGVudGVyJyk7XG4gICAgcmV0dXJuIHRoaXMuYXBpLmdldDx1bmtub3duPigndHJlYXN1cnkvc3VtbWFyeScpLnBpcGUoXG4gICAgICB0YXAoKHJlc3BvbnNlKSA9PiBjb25zb2xlLmxvZygnW1RSRUFTVVJZLURFQlVHXSBUcmVhc3VyeVNlcnZpY2UuZ2V0U3VtbWFyeSByYXcnLCByZXNwb25zZSkpLFxuICAgICAgbWFwKChyZXNwb25zZSkgPT4ge1xuICAgICAgICBjb25zdCBkYXRhID0gbm9ybWFsaXplVHJlYXN1cnlTdW1tYXJ5KHRoaXMudW53cmFwKHJlc3BvbnNlLCAnZ2V0U3VtbWFyeScpKTtcbiAgICAgICAgY29uc29sZS5sb2coJ1tUUkVBU1VSWS1ERUJVR10gVHJlYXN1cnlTZXJ2aWNlLmdldFN1bW1hcnkgbm9ybWFsaXplZCcsIGRhdGEpO1xuICAgICAgICByZXR1cm4gZGF0YTtcbiAgICAgIH0pXG4gICAgKTtcbiAgfVxuXG4gIGdldFRyYW5zYWN0aW9ucyhmaWx0ZXI6IFRyZWFzdXJ5VHJhbnNhY3Rpb25GaWx0ZXIgPSB7fSk6IE9ic2VydmFibGU8VHJlYXN1cnlUcmFuc2FjdGlvbltdPiB7XG4gICAgY29uc3QgcXVlcnkgPSBuZXcgVVJMU2VhcmNoUGFyYW1zKGJ1aWxkVHJlYXN1cnlRdWVyeVBhcmFtcyhmaWx0ZXIpKS50b1N0cmluZygpO1xuICAgIGNvbnN0IHBhdGggPSBxdWVyeSA/IGB0cmVhc3VyeS90cmFuc2FjdGlvbnM/JHtxdWVyeX1gIDogJ3RyZWFzdXJ5L3RyYW5zYWN0aW9ucyc7XG4gICAgY29uc29sZS5sb2coJ1tUUkVBU1VSWS1ERUJVR10gVHJlYXN1cnlTZXJ2aWNlLmdldFRyYW5zYWN0aW9ucyBlbnRlcicsIHsgcGF0aCwgZmlsdGVyIH0pO1xuXG4gICAgcmV0dXJuIHRoaXMuYXBpLmdldDx1bmtub3duW10+KHBhdGgpLnBpcGUoXG4gICAgICB0YXAoKHJlc3BvbnNlKSA9PiBjb25zb2xlLmxvZygnW1RSRUFTVVJZLURFQlVHXSBUcmVhc3VyeVNlcnZpY2UuZ2V0VHJhbnNhY3Rpb25zIHJhdycsIHJlc3BvbnNlKSksXG4gICAgICBtYXAoKHJlc3BvbnNlKSA9PiB7XG4gICAgICAgIGNvbnN0IHJvd3MgPSB0aGlzLnVud3JhcChyZXNwb25zZSwgJ2dldFRyYW5zYWN0aW9ucycpO1xuICAgICAgICBjb25zdCBkYXRhID0gQXJyYXkuaXNBcnJheShyb3dzKSA/IHJvd3MubWFwKG5vcm1hbGl6ZVRyZWFzdXJ5VHJhbnNhY3Rpb24pIDogW107XG4gICAgICAgIGNvbnNvbGUubG9nKCdbVFJFQVNVUlktREVCVUddIFRyZWFzdXJ5U2VydmljZS5nZXRUcmFuc2FjdGlvbnMgbm9ybWFsaXplZCBjb3VudCcsIGRhdGEubGVuZ3RoKTtcbiAgICAgICAgcmV0dXJuIGRhdGE7XG4gICAgICB9KVxuICAgICk7XG4gIH1cblxuICBjcmVhdGVEZXBvc2l0KHJlcXVlc3Q6IENyZWF0ZVRyZWFzdXJ5RGVwb3NpdFJlcXVlc3QpOiBPYnNlcnZhYmxlPFRyZWFzdXJ5VHJhbnNhY3Rpb24+IHtcbiAgICByZXR1cm4gdGhpcy5hcGlcbiAgICAgIC5wb3N0PHVua25vd24+KCd0cmVhc3VyeS9kZXBvc2l0JywgdG9DcmVhdGVEZXBvc2l0UGF5bG9hZChyZXF1ZXN0KSlcbiAgICAgIC5waXBlKG1hcCgocmVzcG9uc2UpID0+IG5vcm1hbGl6ZVRyZWFzdXJ5VHJhbnNhY3Rpb24odGhpcy51bndyYXAocmVzcG9uc2UsICdjcmVhdGVEZXBvc2l0JykpKSk7XG4gIH1cblxuICBjcmVhdGVXaXRoZHJhd2FsKHJlcXVlc3Q6IENyZWF0ZVRyZWFzdXJ5V2l0aGRyYXdhbFJlcXVlc3QpOiBPYnNlcnZhYmxlPFRyZWFzdXJ5VHJhbnNhY3Rpb24+IHtcbiAgICByZXR1cm4gdGhpcy5hcGlcbiAgICAgIC5wb3N0PHVua25vd24+KCd0cmVhc3VyeS93aXRoZHJhdycsIHRvQ3JlYXRlV2l0aGRyYXdhbFBheWxvYWQocmVxdWVzdCkpXG4gICAgICAucGlwZShtYXAoKHJlc3BvbnNlKSA9PiBub3JtYWxpemVUcmVhc3VyeVRyYW5zYWN0aW9uKHRoaXMudW53cmFwKHJlc3BvbnNlLCAnY3JlYXRlV2l0aGRyYXdhbCcpKSkpO1xuICB9XG5cbiAgc2V0T3BlbmluZ0JhbGFuY2UocmVxdWVzdDogQ3JlYXRlT3BlbmluZ0JhbGFuY2VSZXF1ZXN0KTogT2JzZXJ2YWJsZTxUcmVhc3VyeVRyYW5zYWN0aW9uPiB7XG4gICAgcmV0dXJuIHRoaXMuYXBpXG4gICAgICAucG9zdDx1bmtub3duPigndHJlYXN1cnkvb3BlbmluZy1iYWxhbmNlJywgdG9PcGVuaW5nQmFsYW5jZVBheWxvYWQocmVxdWVzdCkpXG4gICAgICAucGlwZShtYXAoKHJlc3BvbnNlKSA9PiBub3JtYWxpemVUcmVhc3VyeVRyYW5zYWN0aW9uKHRoaXMudW53cmFwKHJlc3BvbnNlLCAnc2V0T3BlbmluZ0JhbGFuY2UnKSkpKTtcbiAgfVxuXG4gIHByaXZhdGUgdW53cmFwPFQ+KHJlc3BvbnNlOiBBcGlSZXNwb25zZTxUPiwgY2FsbGVyOiBzdHJpbmcpOiBUIHtcbiAgICBjb25zb2xlLmxvZygnW1RSRUFTVVJZLURFQlVHXSBUcmVhc3VyeVNlcnZpY2UudW53cmFwJywgeyBjYWxsZXIsIHN1Y2Nlc3M6IHJlc3BvbnNlLnN1Y2Nlc3MsIG1lc3NhZ2U6IHJlc3BvbnNlLm1lc3NhZ2UgfSk7XG4gICAgaWYgKCFyZXNwb25zZS5zdWNjZXNzIHx8IHJlc3BvbnNlLmRhdGEgPT0gbnVsbCkge1xuICAgICAgY29uc3QgZXJyb3IgPSBuZXcgRXJyb3IocmVzcG9uc2UubWVzc2FnZSB8fCAnVHJlYXN1cnkgcmVxdWVzdCBmYWlsZWQuJyk7XG4gICAgICBjb25zb2xlLmVycm9yKCdbVFJFQVNVUlktREVCVUddIFRyZWFzdXJ5U2VydmljZS51bndyYXAgdGhyb3cnLCB7IGNhbGxlciwgZXJyb3IgfSk7XG4gICAgICB0aHJvdyBlcnJvcjtcbiAgICB9XG5cbiAgICByZXR1cm4gcmVzcG9uc2UuZGF0YTtcbiAgfVxufVxuIiwiaW1wb3J0IHtcbiAgQ3JlYXRlT3BlbmluZ0JhbGFuY2VSZXF1ZXN0LFxuICBDcmVhdGVUcmVhc3VyeURlcG9zaXRSZXF1ZXN0LFxuICBDcmVhdGVUcmVhc3VyeVdpdGhkcmF3YWxSZXF1ZXN0LFxuICBUcmVhc3VyeVBpblN0YXR1cyxcbiAgVHJlYXN1cnlTdW1tYXJ5LFxuICBUcmVhc3VyeVRyYW5zYWN0aW9uLFxuICBUcmVhc3VyeVRyYW5zYWN0aW9uRmlsdGVyLFxuICBUcmVhc3VyeVRyYW5zYWN0aW9uVHlwZVxufSBmcm9tICcuLi9tb2RlbHMvdHJlYXN1cnkubW9kZWxzJztcblxuZnVuY3Rpb24gcmVhZE51bWJlcih2YWx1ZTogdW5rbm93biwgZmFsbGJhY2sgPSAwKTogbnVtYmVyIHtcbiAgY29uc3QgcGFyc2VkID0gTnVtYmVyKHZhbHVlKTtcbiAgcmV0dXJuIE51bWJlci5pc0Zpbml0ZShwYXJzZWQpID8gcGFyc2VkIDogZmFsbGJhY2s7XG59XG5cbmZ1bmN0aW9uIHJlYWRTdHJpbmcodmFsdWU6IHVua25vd24sIGZhbGxiYWNrID0gJycpOiBzdHJpbmcge1xuICByZXR1cm4gdHlwZW9mIHZhbHVlID09PSAnc3RyaW5nJyA/IHZhbHVlIDogZmFsbGJhY2s7XG59XG5cbmZ1bmN0aW9uIHJlYWRPcHRpb25hbFN0cmluZyh2YWx1ZTogdW5rbm93bik6IHN0cmluZyB8IG51bGwgfCB1bmRlZmluZWQge1xuICBpZiAodmFsdWUgPT0gbnVsbCkge1xuICAgIHJldHVybiBudWxsO1xuICB9XG5cbiAgcmV0dXJuIHR5cGVvZiB2YWx1ZSA9PT0gJ3N0cmluZycgPyB2YWx1ZSA6IG51bGw7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBub3JtYWxpemVUcmVhc3VyeVRyYW5zYWN0aW9uKHJhdzogdW5rbm93bik6IFRyZWFzdXJ5VHJhbnNhY3Rpb24ge1xuICBjb25zdCByb3cgPSAocmF3ID8/IHt9KSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPjtcblxuICByZXR1cm4ge1xuICAgIHRyZWFzdXJ5VHJhbnNhY3Rpb25JZDogcmVhZE51bWJlcihyb3dbJ3RyZWFzdXJ5VHJhbnNhY3Rpb25JZCddID8/IHJvd1snVHJlYXN1cnlUcmFuc2FjdGlvbklkJ10pLFxuICAgIHRyYW5zYWN0aW9uVHlwZTogcmVhZFN0cmluZyhcbiAgICAgIHJvd1sndHJhbnNhY3Rpb25UeXBlJ10gPz8gcm93WydUcmFuc2FjdGlvblR5cGUnXSxcbiAgICAgICdNYW51YWxEZXBvc2l0J1xuICAgICkgYXMgVHJlYXN1cnlUcmFuc2FjdGlvblR5cGUsXG4gICAgcmVmZXJlbmNlTnVtYmVyOiByZWFkU3RyaW5nKHJvd1sncmVmZXJlbmNlTnVtYmVyJ10gPz8gcm93WydSZWZlcmVuY2VOdW1iZXInXSksXG4gICAgZGVzY3JpcHRpb246IHJlYWRTdHJpbmcocm93WydkZXNjcmlwdGlvbiddID8/IHJvd1snRGVzY3JpcHRpb24nXSksXG4gICAgaW5jb21pbmdBbW91bnQ6IHJlYWROdW1iZXIocm93WydpbmNvbWluZ0Ftb3VudCddID8/IHJvd1snSW5jb21pbmdBbW91bnQnXSksXG4gICAgb3V0Z29pbmdBbW91bnQ6IHJlYWROdW1iZXIocm93WydvdXRnb2luZ0Ftb3VudCddID8/IHJvd1snT3V0Z29pbmdBbW91bnQnXSksXG4gICAgYmFsYW5jZUFmdGVyVHJhbnNhY3Rpb246IHJlYWROdW1iZXIoXG4gICAgICByb3dbJ2JhbGFuY2VBZnRlclRyYW5zYWN0aW9uJ10gPz8gcm93WydCYWxhbmNlQWZ0ZXJUcmFuc2FjdGlvbiddXG4gICAgKSxcbiAgICB0cmFuc2FjdGlvbkRhdGU6IHJlYWRTdHJpbmcocm93Wyd0cmFuc2FjdGlvbkRhdGUnXSA/PyByb3dbJ1RyYW5zYWN0aW9uRGF0ZSddKSxcbiAgICBjcmVhdGVkQXQ6IHJlYWRTdHJpbmcocm93WydjcmVhdGVkQXQnXSA/PyByb3dbJ0NyZWF0ZWRBdCddKSxcbiAgICBjcmVhdGVkQnlVc2VySWQ6IHJlYWROdW1iZXIocm93WydjcmVhdGVkQnlVc2VySWQnXSA/PyByb3dbJ0NyZWF0ZWRCeVVzZXJJZCddKSxcbiAgICBjcmVhdGVkQnlVc2VyTmFtZTogcmVhZFN0cmluZyhyb3dbJ2NyZWF0ZWRCeVVzZXJOYW1lJ10gPz8gcm93WydDcmVhdGVkQnlVc2VyTmFtZSddKSxcbiAgICBub3RlczogcmVhZE9wdGlvbmFsU3RyaW5nKHJvd1snbm90ZXMnXSA/PyByb3dbJ05vdGVzJ10pXG4gIH07XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBub3JtYWxpemVUcmVhc3VyeVN1bW1hcnkocmF3OiB1bmtub3duKTogVHJlYXN1cnlTdW1tYXJ5IHtcbiAgY29uc3Qgcm93ID0gKHJhdyA/PyB7fSkgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj47XG5cbiAgcmV0dXJuIHtcbiAgICBjdXJyZW50QmFsYW5jZTogcmVhZE51bWJlcihyb3dbJ2N1cnJlbnRCYWxhbmNlJ10gPz8gcm93WydDdXJyZW50QmFsYW5jZSddKSxcbiAgICB0b2RheUluY29tZTogcmVhZE51bWJlcihyb3dbJ3RvZGF5SW5jb21lJ10gPz8gcm93WydUb2RheUluY29tZSddKSxcbiAgICB0b2RheUV4cGVuc2VzOiByZWFkTnVtYmVyKHJvd1sndG9kYXlFeHBlbnNlcyddID8/IHJvd1snVG9kYXlFeHBlbnNlcyddKSxcbiAgICB0b3RhbEluY29tZTogcmVhZE51bWJlcihyb3dbJ3RvdGFsSW5jb21lJ10gPz8gcm93WydUb3RhbEluY29tZSddKSxcbiAgICB0b3RhbEV4cGVuc2VzOiByZWFkTnVtYmVyKHJvd1sndG90YWxFeHBlbnNlcyddID8/IHJvd1snVG90YWxFeHBlbnNlcyddKSxcbiAgICB0cmFuc2FjdGlvbnNDb3VudDogcmVhZE51bWJlcihyb3dbJ3RyYW5zYWN0aW9uc0NvdW50J10gPz8gcm93WydUcmFuc2FjdGlvbnNDb3VudCddKSxcbiAgICBoYXNPcGVuaW5nQmFsYW5jZTogQm9vbGVhbihyb3dbJ2hhc09wZW5pbmdCYWxhbmNlJ10gPz8gcm93WydIYXNPcGVuaW5nQmFsYW5jZSddKVxuICB9O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gbm9ybWFsaXplVHJlYXN1cnlQaW5TdGF0dXMocmF3OiB1bmtub3duKTogVHJlYXN1cnlQaW5TdGF0dXMge1xuICBjb25zdCByb3cgPSAocmF3ID8/IHt9KSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPjtcbiAgcmV0dXJuIHtcbiAgICBoYXNQaW46IEJvb2xlYW4ocm93WydoYXNQaW4nXSA/PyByb3dbJ0hhc1BpbiddKVxuICB9O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gYnVpbGRUcmVhc3VyeVF1ZXJ5UGFyYW1zKGZpbHRlcjogVHJlYXN1cnlUcmFuc2FjdGlvbkZpbHRlcik6IFJlY29yZDxzdHJpbmcsIHN0cmluZz4ge1xuICBjb25zdCBwYXJhbXM6IFJlY29yZDxzdHJpbmcsIHN0cmluZz4gPSB7fTtcblxuICBpZiAoZmlsdGVyLmRhdGVGcm9tKSB7XG4gICAgcGFyYW1zWydkYXRlRnJvbSddID0gZmlsdGVyLmRhdGVGcm9tO1xuICB9XG5cbiAgaWYgKGZpbHRlci5kYXRlVG8pIHtcbiAgICBwYXJhbXNbJ2RhdGVUbyddID0gZmlsdGVyLmRhdGVUbztcbiAgfVxuXG4gIGlmIChmaWx0ZXIudHJhbnNhY3Rpb25UeXBlICYmIGZpbHRlci50cmFuc2FjdGlvblR5cGUgIT09ICdBTEwnKSB7XG4gICAgcGFyYW1zWyd0cmFuc2FjdGlvblR5cGUnXSA9IGZpbHRlci50cmFuc2FjdGlvblR5cGU7XG4gIH1cblxuICBpZiAoZmlsdGVyLnNlYXJjaD8udHJpbSgpKSB7XG4gICAgcGFyYW1zWydzZWFyY2gnXSA9IGZpbHRlci5zZWFyY2gudHJpbSgpO1xuICB9XG5cbiAgcmV0dXJuIHBhcmFtcztcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHRyZWFzdXJ5VHlwZUxhYmVsS2V5KHR5cGU6IFRyZWFzdXJ5VHJhbnNhY3Rpb25UeXBlKTogc3RyaW5nIHtcbiAgcmV0dXJuIGBUUkVBU1VSWS5UWVBFUy4ke3R5cGUudG9VcHBlckNhc2UoKX1gO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gbWF0Y2hlc1RyZWFzdXJ5U2VhcmNoKHRyYW5zYWN0aW9uOiBUcmVhc3VyeVRyYW5zYWN0aW9uLCBxdWVyeTogc3RyaW5nKTogYm9vbGVhbiB7XG4gIGNvbnN0IG5vcm1hbGl6ZWQgPSBxdWVyeS50cmltKCkudG9Mb3dlckNhc2UoKTtcblxuICBpZiAoIW5vcm1hbGl6ZWQpIHtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHJldHVybiAoXG4gICAgdHJhbnNhY3Rpb24ucmVmZXJlbmNlTnVtYmVyLnRvTG93ZXJDYXNlKCkuaW5jbHVkZXMobm9ybWFsaXplZCkgfHxcbiAgICB0cmFuc2FjdGlvbi5kZXNjcmlwdGlvbi50b0xvd2VyQ2FzZSgpLmluY2x1ZGVzKG5vcm1hbGl6ZWQpIHx8XG4gICAgdHJhbnNhY3Rpb24uY3JlYXRlZEJ5VXNlck5hbWUudG9Mb3dlckNhc2UoKS5pbmNsdWRlcyhub3JtYWxpemVkKSB8fFxuICAgICh0cmFuc2FjdGlvbi5ub3Rlcz8udG9Mb3dlckNhc2UoKS5pbmNsdWRlcyhub3JtYWxpemVkKSA/PyBmYWxzZSlcbiAgKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHRvQ3JlYXRlRGVwb3NpdFBheWxvYWQoXG4gIHJlcXVlc3Q6IENyZWF0ZVRyZWFzdXJ5RGVwb3NpdFJlcXVlc3Rcbik6IFJlY29yZDxzdHJpbmcsIHVua25vd24+IHtcbiAgcmV0dXJuIHtcbiAgICBhbW91bnQ6IHJlcXVlc3QuYW1vdW50LFxuICAgIHRyYW5zYWN0aW9uRGF0ZTogcmVxdWVzdC50cmFuc2FjdGlvbkRhdGUgfHwgbnVsbCxcbiAgICBkZXNjcmlwdGlvbjogcmVxdWVzdC5kZXNjcmlwdGlvbixcbiAgICBub3RlczogcmVxdWVzdC5ub3RlcyB8fCBudWxsXG4gIH07XG59XG5cbmV4cG9ydCBmdW5jdGlvbiB0b0NyZWF0ZVdpdGhkcmF3YWxQYXlsb2FkKFxuICByZXF1ZXN0OiBDcmVhdGVUcmVhc3VyeVdpdGhkcmF3YWxSZXF1ZXN0XG4pOiBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPiB7XG4gIHJldHVybiB7XG4gICAgYW1vdW50OiByZXF1ZXN0LmFtb3VudCxcbiAgICB0cmFuc2FjdGlvbkRhdGU6IHJlcXVlc3QudHJhbnNhY3Rpb25EYXRlIHx8IG51bGwsXG4gICAgcmVhc29uOiByZXF1ZXN0LnJlYXNvbixcbiAgICBub3RlczogcmVxdWVzdC5ub3RlcyB8fCBudWxsXG4gIH07XG59XG5cbmV4cG9ydCBmdW5jdGlvbiB0b09wZW5pbmdCYWxhbmNlUGF5bG9hZChcbiAgcmVxdWVzdDogQ3JlYXRlT3BlbmluZ0JhbGFuY2VSZXF1ZXN0XG4pOiBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPiB7XG4gIHJldHVybiB7XG4gICAgYW1vdW50OiByZXF1ZXN0LmFtb3VudCxcbiAgICB0cmFuc2FjdGlvbkRhdGU6IHJlcXVlc3QudHJhbnNhY3Rpb25EYXRlIHx8IG51bGwsXG4gICAgbm90ZXM6IHJlcXVlc3Qubm90ZXMgfHwgbnVsbFxuICB9O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZXhwb3J0VHJlYXN1cnlDc3YoXG4gIHRyYW5zYWN0aW9uczogVHJlYXN1cnlUcmFuc2FjdGlvbltdLFxuICBzdW1tYXJ5OiBUcmVhc3VyeVN1bW1hcnksXG4gIGxhbmd1YWdlOiAnZW4nIHwgJ2FyJ1xuKTogdm9pZCB7XG4gIGNvbnN0IGxvY2FsZSA9IGxhbmd1YWdlID09PSAnYXInID8gJ2FyLUVHJyA6ICdlbi1VUyc7XG4gIGNvbnN0IGhlYWRlcnMgPVxuICAgIGxhbmd1YWdlID09PSAnYXInXG4gICAgICA/IFsn2KfZhNiq2KfYsdmK2K4nLCAn2KfZhNmG2YjYuScsICfYp9mE2YXYsdis2LknLCAn2KfZhNmI2LXZgScsICfZiNin2LHYrycsICfYtdin2K/YsScsICfYp9mE2LHYtdmK2K8nLCAn2KjZiNin2LPYt9ipJ11cbiAgICAgIDogWydEYXRlJywgJ1R5cGUnLCAnUmVmZXJlbmNlJywgJ0Rlc2NyaXB0aW9uJywgJ0luY29taW5nJywgJ091dGdvaW5nJywgJ0JhbGFuY2UnLCAnQ3JlYXRlZCBCeSddO1xuXG4gIGNvbnN0IHJvd3MgPSB0cmFuc2FjdGlvbnMubWFwKCh0cmFuc2FjdGlvbikgPT4gW1xuICAgIG5ldyBEYXRlKHRyYW5zYWN0aW9uLnRyYW5zYWN0aW9uRGF0ZSkudG9Mb2NhbGVEYXRlU3RyaW5nKGxvY2FsZSksXG4gICAgdHJhbnNhY3Rpb24udHJhbnNhY3Rpb25UeXBlLFxuICAgIHRyYW5zYWN0aW9uLnJlZmVyZW5jZU51bWJlcixcbiAgICB0cmFuc2FjdGlvbi5kZXNjcmlwdGlvbixcbiAgICB0cmFuc2FjdGlvbi5pbmNvbWluZ0Ftb3VudC50b0ZpeGVkKDIpLFxuICAgIHRyYW5zYWN0aW9uLm91dGdvaW5nQW1vdW50LnRvRml4ZWQoMiksXG4gICAgdHJhbnNhY3Rpb24uYmFsYW5jZUFmdGVyVHJhbnNhY3Rpb24udG9GaXhlZCgyKSxcbiAgICB0cmFuc2FjdGlvbi5jcmVhdGVkQnlVc2VyTmFtZVxuICBdKTtcblxuICBjb25zdCB0b3RhbHNSb3cgPVxuICAgIGxhbmd1YWdlID09PSAnYXInXG4gICAgICA/IFsnJywgJ9in2YTYpdis2YXYp9mE2YonLCAnJywgJycsIHN1bW1hcnkudG90YWxJbmNvbWUudG9GaXhlZCgyKSwgc3VtbWFyeS50b3RhbEV4cGVuc2VzLnRvRml4ZWQoMiksIHN1bW1hcnkuY3VycmVudEJhbGFuY2UudG9GaXhlZCgyKSwgJyddXG4gICAgICA6IFsnJywgJ1RvdGFscycsICcnLCAnJywgc3VtbWFyeS50b3RhbEluY29tZS50b0ZpeGVkKDIpLCBzdW1tYXJ5LnRvdGFsRXhwZW5zZXMudG9GaXhlZCgyKSwgc3VtbWFyeS5jdXJyZW50QmFsYW5jZS50b0ZpeGVkKDIpLCAnJ107XG5cbiAgY29uc3QgY3N2ID0gW2hlYWRlcnMsIC4uLnJvd3MsIHRvdGFsc1Jvd11cbiAgICAubWFwKChyb3cpID0+IHJvdy5tYXAoKGNlbGwpID0+IGBcIiR7U3RyaW5nKGNlbGwpLnJlcGxhY2UoL1wiL2csICdcIlwiJyl9XCJgKS5qb2luKCcsJykpXG4gICAgLmpvaW4oJ1xcbicpO1xuXG4gIGNvbnN0IGJsb2IgPSBuZXcgQmxvYihbJ1xcdWZlZmYnICsgY3N2XSwgeyB0eXBlOiAndGV4dC9jc3Y7Y2hhcnNldD11dGYtODsnIH0pO1xuICBjb25zdCB1cmwgPSBVUkwuY3JlYXRlT2JqZWN0VVJMKGJsb2IpO1xuICBjb25zdCBhbmNob3IgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdhJyk7XG4gIGFuY2hvci5ocmVmID0gdXJsO1xuICBhbmNob3IuZG93bmxvYWQgPSBgdHJlYXN1cnktc3RhdGVtZW50LSR7bmV3IERhdGUoKS50b0lTT1N0cmluZygpLnNsaWNlKDAsIDEwKX0uY3N2YDtcbiAgYW5jaG9yLmNsaWNrKCk7XG4gIFVSTC5yZXZva2VPYmplY3RVUkwodXJsKTtcbn1cbiIsImltcG9ydCB7IENvbXBvbmVudCwgaW5qZWN0LCBzaWduYWwgfSBmcm9tICdAYW5ndWxhci9jb3JlJztcbmltcG9ydCB7IEZvcm1zTW9kdWxlIH0gZnJvbSAnQGFuZ3VsYXIvZm9ybXMnO1xuaW1wb3J0IHsgTWF0QnV0dG9uTW9kdWxlIH0gZnJvbSAnQGFuZ3VsYXIvbWF0ZXJpYWwvYnV0dG9uJztcbmltcG9ydCB7IE1BVF9ESUFMT0dfREFUQSwgTWF0RGlhbG9nUmVmIH0gZnJvbSAnQGFuZ3VsYXIvbWF0ZXJpYWwvZGlhbG9nJztcbmltcG9ydCB7IE1hdEZvcm1GaWVsZE1vZHVsZSB9IGZyb20gJ0Bhbmd1bGFyL21hdGVyaWFsL2Zvcm0tZmllbGQnO1xuaW1wb3J0IHsgTWF0SW5wdXRNb2R1bGUgfSBmcm9tICdAYW5ndWxhci9tYXRlcmlhbC9pbnB1dCc7XG5pbXBvcnQgeyBNYXRQcm9ncmVzc1NwaW5uZXJNb2R1bGUgfSBmcm9tICdAYW5ndWxhci9tYXRlcmlhbC9wcm9ncmVzcy1zcGlubmVyJztcbmltcG9ydCB7IFRyYW5zbGF0ZVBpcGUgfSBmcm9tICdAbmd4LXRyYW5zbGF0ZS9jb3JlJztcbmltcG9ydCB7IGZpbmFsaXplIH0gZnJvbSAncnhqcyc7XG5cbmltcG9ydCB7IEZvcm1EaWFsb2dTaGVsbCB9IGZyb20gJy4uLy4uLy4uLy4uL3NoYXJlZC9jb21wb25lbnRzL2Zvcm0tZGlhbG9nL2Zvcm0tZGlhbG9nLXNoZWxsJztcbmltcG9ydCB7XG4gIFRyZWFzdXJ5Rm9ybURpYWxvZ1Jlc3VsdCxcbiAgVHJlYXN1cnlPcGVuaW5nQmFsYW5jZURpYWxvZ0RhdGFcbn0gZnJvbSAnLi4vLi4vbW9kZWxzL3RyZWFzdXJ5Lm1vZGVscyc7XG5pbXBvcnQgeyBUcmVhc3VyeVNlcnZpY2UgfSBmcm9tICcuLi8uLi9zZXJ2aWNlcy90cmVhc3VyeS5zZXJ2aWNlJztcblxuQENvbXBvbmVudCh7XG4gIHNlbGVjdG9yOiAnYXBwLXRyZWFzdXJ5LW9wZW5pbmctYmFsYW5jZS1kaWFsb2cnLFxuICBpbXBvcnRzOiBbXG4gICAgRm9ybXNNb2R1bGUsXG4gICAgTWF0QnV0dG9uTW9kdWxlLFxuICAgIE1hdEZvcm1GaWVsZE1vZHVsZSxcbiAgICBNYXRJbnB1dE1vZHVsZSxcbiAgICBNYXRQcm9ncmVzc1NwaW5uZXJNb2R1bGUsXG4gICAgVHJhbnNsYXRlUGlwZSxcbiAgICBGb3JtRGlhbG9nU2hlbGxcbiAgXSxcbiAgdGVtcGxhdGVVcmw6ICcuL3RyZWFzdXJ5LW9wZW5pbmctYmFsYW5jZS1kaWFsb2cuaHRtbCcsXG4gIHN0eWxlVXJsOiAnLi90cmVhc3VyeS1vcGVuaW5nLWJhbGFuY2UtZGlhbG9nLnNjc3MnXG59KVxuZXhwb3J0IGNsYXNzIFRyZWFzdXJ5T3BlbmluZ0JhbGFuY2VEaWFsb2cge1xuICBwcml2YXRlIHJlYWRvbmx5IGRpYWxvZ1JlZiA9IGluamVjdChNYXREaWFsb2dSZWY8VHJlYXN1cnlPcGVuaW5nQmFsYW5jZURpYWxvZywgVHJlYXN1cnlGb3JtRGlhbG9nUmVzdWx0Pik7XG4gIHByaXZhdGUgcmVhZG9ubHkgdHJlYXN1cnlTZXJ2aWNlID0gaW5qZWN0KFRyZWFzdXJ5U2VydmljZSk7XG4gIHByb3RlY3RlZCByZWFkb25seSBkYXRhID0gaW5qZWN0PFRyZWFzdXJ5T3BlbmluZ0JhbGFuY2VEaWFsb2dEYXRhPihNQVRfRElBTE9HX0RBVEEpO1xuXG4gIHByb3RlY3RlZCByZWFkb25seSBhbW91bnQgPSBzaWduYWw8bnVtYmVyIHwgbnVsbD4obnVsbCk7XG4gIHByb3RlY3RlZCByZWFkb25seSB0cmFuc2FjdGlvbkRhdGUgPSBzaWduYWwobmV3IERhdGUoKS50b0lTT1N0cmluZygpLnNsaWNlKDAsIDEwKSk7XG4gIHByb3RlY3RlZCByZWFkb25seSBub3RlcyA9IHNpZ25hbCgnJyk7XG4gIHByb3RlY3RlZCByZWFkb25seSBzdWJtaXR0aW5nID0gc2lnbmFsKGZhbHNlKTtcbiAgcHJvdGVjdGVkIHJlYWRvbmx5IGVycm9yTWVzc2FnZSA9IHNpZ25hbCgnJyk7XG5cbiAgY2xvc2UoKTogdm9pZCB7XG4gICAgdGhpcy5kaWFsb2dSZWYuY2xvc2UoeyBzYXZlZDogZmFsc2UgfSk7XG4gIH1cblxuICBzdWJtaXQoKTogdm9pZCB7XG4gICAgY29uc3QgYW1vdW50ID0gdGhpcy5hbW91bnQoKTtcblxuICAgIGlmICh0aGlzLnN1Ym1pdHRpbmcoKSB8fCBhbW91bnQgPT0gbnVsbCB8fCBhbW91bnQgPCAwKSB7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgdGhpcy5zdWJtaXR0aW5nLnNldCh0cnVlKTtcbiAgICB0aGlzLmVycm9yTWVzc2FnZS5zZXQoJycpO1xuXG4gICAgdGhpcy50cmVhc3VyeVNlcnZpY2VcbiAgICAgIC5zZXRPcGVuaW5nQmFsYW5jZSh7XG4gICAgICAgIGFtb3VudCxcbiAgICAgICAgdHJhbnNhY3Rpb25EYXRlOiB0aGlzLnRyYW5zYWN0aW9uRGF0ZSgpLFxuICAgICAgICBub3RlczogdGhpcy5ub3RlcygpLnRyaW0oKSB8fCB1bmRlZmluZWRcbiAgICAgIH0pXG4gICAgICAucGlwZShmaW5hbGl6ZSgoKSA9PiB0aGlzLnN1Ym1pdHRpbmcuc2V0KGZhbHNlKSkpXG4gICAgICAuc3Vic2NyaWJlKHtcbiAgICAgICAgbmV4dDogKCkgPT4gdGhpcy5kaWFsb2dSZWYuY2xvc2UoeyBzYXZlZDogdHJ1ZSB9KSxcbiAgICAgICAgZXJyb3I6IChlcnJvcjogRXJyb3IpID0+IHRoaXMuZXJyb3JNZXNzYWdlLnNldChlcnJvci5tZXNzYWdlKVxuICAgICAgfSk7XG4gIH1cbn1cbiIsIjxwcm92YWxsLWZvcm0tZGlhbG9nLXNoZWxsXG4gIFt0aXRsZV09XCInVFJFQVNVUlkuT1BFTklORy5USVRMRScgfCB0cmFuc2xhdGVcIlxuICBbc3VidGl0bGVdPVwiJ1RSRUFTVVJZLk9QRU5JTkcuU1VCVElUTEUnIHwgdHJhbnNsYXRlXCJcbiAgKGNsb3NlZCk9XCJjbG9zZSgpXCJcbj5cbiAgPGZvcm0gY2xhc3M9XCJ0cmVhc3VyeS1mb3JtLWRpYWxvZ1wiIChuZ1N1Ym1pdCk9XCJzdWJtaXQoKVwiPlxuICAgIDxtYXQtZm9ybS1maWVsZCBhcHBlYXJhbmNlPVwib3V0bGluZVwiIGNsYXNzPVwidHJlYXN1cnktZm9ybS1kaWFsb2dfX2ZpZWxkXCI+XG4gICAgICA8bWF0LWxhYmVsPnt7ICdUUkVBU1VSWS5GT1JNLk9QRU5JTkdfQkFMQU5DRScgfCB0cmFuc2xhdGUgfX08L21hdC1sYWJlbD5cbiAgICAgIDxpbnB1dFxuICAgICAgICBtYXRJbnB1dFxuICAgICAgICB0eXBlPVwibnVtYmVyXCJcbiAgICAgICAgbWluPVwiMFwiXG4gICAgICAgIHN0ZXA9XCIwLjAxXCJcbiAgICAgICAgW25nTW9kZWxdPVwiYW1vdW50KClcIlxuICAgICAgICAobmdNb2RlbENoYW5nZSk9XCJhbW91bnQuc2V0KCRldmVudCA9PT0gJycgPyBudWxsIDogKyRldmVudClcIlxuICAgICAgICBuYW1lPVwiYW1vdW50XCJcbiAgICAgICAgcmVxdWlyZWRcbiAgICAgIC8+XG4gICAgPC9tYXQtZm9ybS1maWVsZD5cblxuICAgIDxtYXQtZm9ybS1maWVsZCBhcHBlYXJhbmNlPVwib3V0bGluZVwiIGNsYXNzPVwidHJlYXN1cnktZm9ybS1kaWFsb2dfX2ZpZWxkXCI+XG4gICAgICA8bWF0LWxhYmVsPnt7ICdUUkVBU1VSWS5GT1JNLkRBVEUnIHwgdHJhbnNsYXRlIH19PC9tYXQtbGFiZWw+XG4gICAgICA8aW5wdXQgbWF0SW5wdXQgdHlwZT1cImRhdGVcIiBbbmdNb2RlbF09XCJ0cmFuc2FjdGlvbkRhdGUoKVwiIChuZ01vZGVsQ2hhbmdlKT1cInRyYW5zYWN0aW9uRGF0ZS5zZXQoJGV2ZW50KVwiIG5hbWU9XCJkYXRlXCIgcmVxdWlyZWQgLz5cbiAgICA8L21hdC1mb3JtLWZpZWxkPlxuXG4gICAgPG1hdC1mb3JtLWZpZWxkIGFwcGVhcmFuY2U9XCJvdXRsaW5lXCIgY2xhc3M9XCJ0cmVhc3VyeS1mb3JtLWRpYWxvZ19fZmllbGRcIj5cbiAgICAgIDxtYXQtbGFiZWw+e3sgJ1RSRUFTVVJZLkZPUk0uTk9URVMnIHwgdHJhbnNsYXRlIH19PC9tYXQtbGFiZWw+XG4gICAgICA8dGV4dGFyZWEgbWF0SW5wdXQgcm93cz1cIjNcIiBbbmdNb2RlbF09XCJub3RlcygpXCIgKG5nTW9kZWxDaGFuZ2UpPVwibm90ZXMuc2V0KCRldmVudClcIiBuYW1lPVwibm90ZXNcIj48L3RleHRhcmVhPlxuICAgIDwvbWF0LWZvcm0tZmllbGQ+XG5cbiAgICBAaWYgKGVycm9yTWVzc2FnZSgpKSB7XG4gICAgICA8cCBjbGFzcz1cInRyZWFzdXJ5LWZvcm0tZGlhbG9nX19lcnJvclwiPnt7IGVycm9yTWVzc2FnZSgpIH19PC9wPlxuICAgIH1cblxuICAgIDxkaXYgY2xhc3M9XCJ0cmVhc3VyeS1mb3JtLWRpYWxvZ19fYWN0aW9uc1wiPlxuICAgICAgPGJ1dHRvbiB0eXBlPVwiYnV0dG9uXCIgbWF0LXN0cm9rZWQtYnV0dG9uIChjbGljayk9XCJjbG9zZSgpXCI+e3sgJ1RSRUFTVVJZLkFDVElPTlMuQ0FOQ0VMJyB8IHRyYW5zbGF0ZSB9fTwvYnV0dG9uPlxuICAgICAgPGJ1dHRvbiB0eXBlPVwic3VibWl0XCIgbWF0LWZsYXQtYnV0dG9uIGNvbG9yPVwicHJpbWFyeVwiIFtkaXNhYmxlZF09XCJzdWJtaXR0aW5nKClcIj5cbiAgICAgICAgQGlmIChzdWJtaXR0aW5nKCkpIHsgPG1hdC1zcGlubmVyIGRpYW1ldGVyPVwiMThcIj48L21hdC1zcGlubmVyPiB9IEBlbHNlIHsge3sgJ1RSRUFTVVJZLk9QRU5JTkcuU1VCTUlUJyB8IHRyYW5zbGF0ZSB9fSB9XG4gICAgICA8L2J1dHRvbj5cbiAgICA8L2Rpdj5cbiAgPC9mb3JtPlxuPC9wcm92YWxsLWZvcm0tZGlhbG9nLXNoZWxsPlxuIiwiaW1wb3J0IHsgQ29tcG9uZW50LCBpbmplY3QsIHNpZ25hbCB9IGZyb20gJ0Bhbmd1bGFyL2NvcmUnO1xuaW1wb3J0IHsgRm9ybXNNb2R1bGUgfSBmcm9tICdAYW5ndWxhci9mb3Jtcyc7XG5pbXBvcnQgeyBNYXRCdXR0b25Nb2R1bGUgfSBmcm9tICdAYW5ndWxhci9tYXRlcmlhbC9idXR0b24nO1xuaW1wb3J0IHsgTUFUX0RJQUxPR19EQVRBLCBNYXREaWFsb2dSZWYgfSBmcm9tICdAYW5ndWxhci9tYXRlcmlhbC9kaWFsb2cnO1xuaW1wb3J0IHsgTWF0Rm9ybUZpZWxkTW9kdWxlIH0gZnJvbSAnQGFuZ3VsYXIvbWF0ZXJpYWwvZm9ybS1maWVsZCc7XG5pbXBvcnQgeyBNYXRJbnB1dE1vZHVsZSB9IGZyb20gJ0Bhbmd1bGFyL21hdGVyaWFsL2lucHV0JztcbmltcG9ydCB7IE1hdFByb2dyZXNzU3Bpbm5lck1vZHVsZSB9IGZyb20gJ0Bhbmd1bGFyL21hdGVyaWFsL3Byb2dyZXNzLXNwaW5uZXInO1xuaW1wb3J0IHsgVHJhbnNsYXRlUGlwZSB9IGZyb20gJ0BuZ3gtdHJhbnNsYXRlL2NvcmUnO1xuaW1wb3J0IHsgZmluYWxpemUgfSBmcm9tICdyeGpzJztcblxuaW1wb3J0IHsgRm9ybURpYWxvZ1NoZWxsIH0gZnJvbSAnLi4vLi4vLi4vLi4vc2hhcmVkL2NvbXBvbmVudHMvZm9ybS1kaWFsb2cvZm9ybS1kaWFsb2ctc2hlbGwnO1xuaW1wb3J0IHsgVHJlYXN1cnlQaW5EaWFsb2dEYXRhIH0gZnJvbSAnLi4vLi4vbW9kZWxzL3RyZWFzdXJ5Lm1vZGVscyc7XG5pbXBvcnQgeyBUcmVhc3VyeVNlcnZpY2UgfSBmcm9tICcuLi8uLi9zZXJ2aWNlcy90cmVhc3VyeS5zZXJ2aWNlJztcblxuQENvbXBvbmVudCh7XG4gIHNlbGVjdG9yOiAnYXBwLXRyZWFzdXJ5LXBpbi1kaWFsb2cnLFxuICBpbXBvcnRzOiBbXG4gICAgRm9ybXNNb2R1bGUsXG4gICAgTWF0QnV0dG9uTW9kdWxlLFxuICAgIE1hdEZvcm1GaWVsZE1vZHVsZSxcbiAgICBNYXRJbnB1dE1vZHVsZSxcbiAgICBNYXRQcm9ncmVzc1NwaW5uZXJNb2R1bGUsXG4gICAgVHJhbnNsYXRlUGlwZSxcbiAgICBGb3JtRGlhbG9nU2hlbGxcbiAgXSxcbiAgdGVtcGxhdGVVcmw6ICcuL3RyZWFzdXJ5LXBpbi1kaWFsb2cuaHRtbCcsXG4gIHN0eWxlVXJsOiAnLi90cmVhc3VyeS1waW4tZGlhbG9nLnNjc3MnXG59KVxuZXhwb3J0IGNsYXNzIFRyZWFzdXJ5UGluRGlhbG9nIHtcbiAgcHJpdmF0ZSByZWFkb25seSBkaWFsb2dSZWYgPSBpbmplY3QoTWF0RGlhbG9nUmVmPFRyZWFzdXJ5UGluRGlhbG9nLCBib29sZWFuPik7XG4gIHByaXZhdGUgcmVhZG9ubHkgdHJlYXN1cnlTZXJ2aWNlID0gaW5qZWN0KFRyZWFzdXJ5U2VydmljZSk7XG4gIHByb3RlY3RlZCByZWFkb25seSBkYXRhID0gaW5qZWN0PFRyZWFzdXJ5UGluRGlhbG9nRGF0YT4oTUFUX0RJQUxPR19EQVRBKTtcblxuICBwcm90ZWN0ZWQgcmVhZG9ubHkgcGluID0gc2lnbmFsKCcnKTtcbiAgcHJvdGVjdGVkIHJlYWRvbmx5IG5ld1BpbiA9IHNpZ25hbCgnJyk7XG4gIHByb3RlY3RlZCByZWFkb25seSBjb25maXJtUGluID0gc2lnbmFsKCcnKTtcbiAgcHJvdGVjdGVkIHJlYWRvbmx5IHN1Ym1pdHRpbmcgPSBzaWduYWwoZmFsc2UpO1xuICBwcm90ZWN0ZWQgcmVhZG9ubHkgZXJyb3JNZXNzYWdlID0gc2lnbmFsKCcnKTtcblxuICBjbG9zZSgpOiB2b2lkIHtcbiAgICB0aGlzLmRpYWxvZ1JlZi5jbG9zZShmYWxzZSk7XG4gIH1cblxuICBzdWJtaXQoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc3VibWl0dGluZygpKSB7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgdGhpcy5lcnJvck1lc3NhZ2Uuc2V0KCcnKTtcbiAgICB0aGlzLnN1Ym1pdHRpbmcuc2V0KHRydWUpO1xuXG4gICAgY29uc3QgcmVxdWVzdCQgPSB0aGlzLmRhdGEuaGFzUGluXG4gICAgICA/IHRoaXMudHJlYXN1cnlTZXJ2aWNlLnZlcmlmeVBpbih0aGlzLnBpbigpKVxuICAgICAgOiB0aGlzLnRyZWFzdXJ5U2VydmljZS5zZXRQaW4odGhpcy5uZXdQaW4oKSk7XG5cbiAgICByZXF1ZXN0JFxuICAgICAgLnBpcGUoZmluYWxpemUoKCkgPT4gdGhpcy5zdWJtaXR0aW5nLnNldChmYWxzZSkpKVxuICAgICAgLnN1YnNjcmliZSh7XG4gICAgICAgIG5leHQ6ICgpID0+IHRoaXMuZGlhbG9nUmVmLmNsb3NlKHRydWUpLFxuICAgICAgICBlcnJvcjogKGVycm9yOiBFcnJvcikgPT4gdGhpcy5lcnJvck1lc3NhZ2Uuc2V0KGVycm9yLm1lc3NhZ2UpXG4gICAgICB9KTtcbiAgfVxuXG4gIGNhblN1Ym1pdCgpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5kYXRhLmhhc1Bpbikge1xuICAgICAgcmV0dXJuIHRoaXMucGluKCkudHJpbSgpLmxlbmd0aCA+PSA0O1xuICAgIH1cblxuICAgIHJldHVybiAoXG4gICAgICB0aGlzLm5ld1BpbigpLnRyaW0oKS5sZW5ndGggPj0gNCAmJlxuICAgICAgdGhpcy5uZXdQaW4oKSA9PT0gdGhpcy5jb25maXJtUGluKClcbiAgICApO1xuICB9XG59XG4iLCI8cHJvdmFsbC1mb3JtLWRpYWxvZy1zaGVsbFxuICBbdGl0bGVdPVwiKGRhdGEuaGFzUGluID8gJ1RSRUFTVVJZLlBJTi5USVRMRScgOiAnVFJFQVNVUlkuUElOLlNFVFVQX1RJVExFJykgfCB0cmFuc2xhdGVcIlxuICBbc3VidGl0bGVdPVwiKGRhdGEuaGFzUGluID8gJ1RSRUFTVVJZLlBJTi5TVUJUSVRMRScgOiAnVFJFQVNVUlkuUElOLlNFVFVQX1NVQlRJVExFJykgfCB0cmFuc2xhdGVcIlxuICAoY2xvc2VkKT1cImNsb3NlKClcIlxuPlxuICA8Zm9ybSBjbGFzcz1cInRyZWFzdXJ5LXBpbi1kaWFsb2dcIiAobmdTdWJtaXQpPVwic3VibWl0KClcIj5cbiAgICBAaWYgKGRhdGEuaGFzUGluKSB7XG4gICAgICA8bWF0LWZvcm0tZmllbGQgYXBwZWFyYW5jZT1cIm91dGxpbmVcIiBjbGFzcz1cInRyZWFzdXJ5LXBpbi1kaWFsb2dfX2ZpZWxkXCI+XG4gICAgICAgIDxtYXQtbGFiZWw+e3sgJ1RSRUFTVVJZLlBJTi5QSU4nIHwgdHJhbnNsYXRlIH19PC9tYXQtbGFiZWw+XG4gICAgICAgIDxpbnB1dFxuICAgICAgICAgIG1hdElucHV0XG4gICAgICAgICAgdHlwZT1cInBhc3N3b3JkXCJcbiAgICAgICAgICBpbnB1dG1vZGU9XCJudW1lcmljXCJcbiAgICAgICAgICBtYXhsZW5ndGg9XCI4XCJcbiAgICAgICAgICBbbmdNb2RlbF09XCJwaW4oKVwiXG4gICAgICAgICAgKG5nTW9kZWxDaGFuZ2UpPVwicGluLnNldCgkZXZlbnQpXCJcbiAgICAgICAgICBuYW1lPVwicGluXCJcbiAgICAgICAgICByZXF1aXJlZFxuICAgICAgICAvPlxuICAgICAgPC9tYXQtZm9ybS1maWVsZD5cbiAgICB9IEBlbHNlIHtcbiAgICAgIDxtYXQtZm9ybS1maWVsZCBhcHBlYXJhbmNlPVwib3V0bGluZVwiIGNsYXNzPVwidHJlYXN1cnktcGluLWRpYWxvZ19fZmllbGRcIj5cbiAgICAgICAgPG1hdC1sYWJlbD57eyAnVFJFQVNVUlkuUElOLk5FV19QSU4nIHwgdHJhbnNsYXRlIH19PC9tYXQtbGFiZWw+XG4gICAgICAgIDxpbnB1dFxuICAgICAgICAgIG1hdElucHV0XG4gICAgICAgICAgdHlwZT1cInBhc3N3b3JkXCJcbiAgICAgICAgICBpbnB1dG1vZGU9XCJudW1lcmljXCJcbiAgICAgICAgICBtYXhsZW5ndGg9XCI4XCJcbiAgICAgICAgICBbbmdNb2RlbF09XCJuZXdQaW4oKVwiXG4gICAgICAgICAgKG5nTW9kZWxDaGFuZ2UpPVwibmV3UGluLnNldCgkZXZlbnQpXCJcbiAgICAgICAgICBuYW1lPVwibmV3UGluXCJcbiAgICAgICAgICByZXF1aXJlZFxuICAgICAgICAvPlxuICAgICAgPC9tYXQtZm9ybS1maWVsZD5cblxuICAgICAgPG1hdC1mb3JtLWZpZWxkIGFwcGVhcmFuY2U9XCJvdXRsaW5lXCIgY2xhc3M9XCJ0cmVhc3VyeS1waW4tZGlhbG9nX19maWVsZFwiPlxuICAgICAgICA8bWF0LWxhYmVsPnt7ICdUUkVBU1VSWS5QSU4uQ09ORklSTV9QSU4nIHwgdHJhbnNsYXRlIH19PC9tYXQtbGFiZWw+XG4gICAgICAgIDxpbnB1dFxuICAgICAgICAgIG1hdElucHV0XG4gICAgICAgICAgdHlwZT1cInBhc3N3b3JkXCJcbiAgICAgICAgICBpbnB1dG1vZGU9XCJudW1lcmljXCJcbiAgICAgICAgICBtYXhsZW5ndGg9XCI4XCJcbiAgICAgICAgICBbbmdNb2RlbF09XCJjb25maXJtUGluKClcIlxuICAgICAgICAgIChuZ01vZGVsQ2hhbmdlKT1cImNvbmZpcm1QaW4uc2V0KCRldmVudClcIlxuICAgICAgICAgIG5hbWU9XCJjb25maXJtUGluXCJcbiAgICAgICAgICByZXF1aXJlZFxuICAgICAgICAvPlxuICAgICAgPC9tYXQtZm9ybS1maWVsZD5cbiAgICB9XG5cbiAgICBAaWYgKGVycm9yTWVzc2FnZSgpKSB7XG4gICAgICA8cCBjbGFzcz1cInRyZWFzdXJ5LXBpbi1kaWFsb2dfX2Vycm9yXCI+e3sgZXJyb3JNZXNzYWdlKCkgfX08L3A+XG4gICAgfVxuXG4gICAgPGRpdiBjbGFzcz1cInRyZWFzdXJ5LXBpbi1kaWFsb2dfX2FjdGlvbnNcIj5cbiAgICAgIDxidXR0b24gdHlwZT1cImJ1dHRvblwiIG1hdC1zdHJva2VkLWJ1dHRvbiAoY2xpY2spPVwiY2xvc2UoKVwiPlxuICAgICAgICB7eyAnVFJFQVNVUlkuQUNUSU9OUy5DQU5DRUwnIHwgdHJhbnNsYXRlIH19XG4gICAgICA8L2J1dHRvbj5cbiAgICAgIDxidXR0b24gdHlwZT1cInN1Ym1pdFwiIG1hdC1mbGF0LWJ1dHRvbiBjb2xvcj1cInByaW1hcnlcIiBbZGlzYWJsZWRdPVwiIWNhblN1Ym1pdCgpIHx8IHN1Ym1pdHRpbmcoKVwiPlxuICAgICAgICBAaWYgKHN1Ym1pdHRpbmcoKSkge1xuICAgICAgICAgIDxtYXQtc3Bpbm5lciBkaWFtZXRlcj1cIjE4XCI+PC9tYXQtc3Bpbm5lcj5cbiAgICAgICAgfSBAZWxzZSB7XG4gICAgICAgICAge3sgJ1RSRUFTVVJZLlBJTi5TVUJNSVQnIHwgdHJhbnNsYXRlIH19XG4gICAgICAgIH1cbiAgICAgIDwvYnV0dG9uPlxuICAgIDwvZGl2PlxuICA8L2Zvcm0+XG48L3Byb3ZhbGwtZm9ybS1kaWFsb2ctc2hlbGw+XG4iLCJpbXBvcnQgeyBEYXRlUGlwZSB9IGZyb20gJ0Bhbmd1bGFyL2NvbW1vbic7XG5pbXBvcnQgeyBDb21wb25lbnQsIGlucHV0IH0gZnJvbSAnQGFuZ3VsYXIvY29yZSc7XG5pbXBvcnQgeyBUcmFuc2xhdGVQaXBlIH0gZnJvbSAnQG5neC10cmFuc2xhdGUvY29yZSc7XG5cbmltcG9ydCB7IGZvcm1hdEN1cnJlbmN5IH0gZnJvbSAnLi4vLi4vLi4vY2xpZW50cy91dGlscy9jdXJyZW5jeS1mb3JtYXQudXRpbCc7XG5pbXBvcnQgeyBUcmVhc3VyeVN1bW1hcnksIFRyZWFzdXJ5VHJhbnNhY3Rpb24gfSBmcm9tICcuLi8uLi9tb2RlbHMvdHJlYXN1cnkubW9kZWxzJztcbmltcG9ydCB7IHRyZWFzdXJ5VHlwZUxhYmVsS2V5IH0gZnJvbSAnLi4vLi4vdXRpbHMvdHJlYXN1cnktYXBpLnV0aWwnO1xuXG5AQ29tcG9uZW50KHtcbiAgc2VsZWN0b3I6ICdhcHAtdHJlYXN1cnktc3RhdGVtZW50LXByaW50YWJsZScsXG4gIGltcG9ydHM6IFtEYXRlUGlwZSwgVHJhbnNsYXRlUGlwZV0sXG4gIHRlbXBsYXRlVXJsOiAnLi90cmVhc3VyeS1zdGF0ZW1lbnQtcHJpbnRhYmxlLmh0bWwnLFxuICBzdHlsZVVybDogJy4vdHJlYXN1cnktc3RhdGVtZW50LXByaW50YWJsZS5zY3NzJ1xufSlcbmV4cG9ydCBjbGFzcyBUcmVhc3VyeVN0YXRlbWVudFByaW50YWJsZSB7XG4gIHJlYWRvbmx5IHRyYW5zYWN0aW9ucyA9IGlucHV0LnJlcXVpcmVkPFRyZWFzdXJ5VHJhbnNhY3Rpb25bXT4oKTtcbiAgcmVhZG9ubHkgc3VtbWFyeSA9IGlucHV0LnJlcXVpcmVkPFRyZWFzdXJ5U3VtbWFyeT4oKTtcbiAgcmVhZG9ubHkgZXhwb3J0ZWRBdCA9IGlucHV0LnJlcXVpcmVkPERhdGU+KCk7XG4gIHJlYWRvbmx5IGxhbmd1YWdlID0gaW5wdXQucmVxdWlyZWQ8J2VuJyB8ICdhcic+KCk7XG5cbiAgZm9ybWF0TW9uZXkoYW1vdW50OiBudW1iZXIpOiBzdHJpbmcge1xuICAgIHJldHVybiBmb3JtYXRDdXJyZW5jeShhbW91bnQsIHRoaXMubGFuZ3VhZ2UoKSk7XG4gIH1cblxuICB0eXBlTGFiZWwodHlwZTogVHJlYXN1cnlUcmFuc2FjdGlvblsndHJhbnNhY3Rpb25UeXBlJ10pOiBzdHJpbmcge1xuICAgIHJldHVybiB0cmVhc3VyeVR5cGVMYWJlbEtleSh0eXBlKTtcbiAgfVxufVxuIiwiPGFydGljbGUgY2xhc3M9XCJ0cmVhc3VyeS1wcmludFwiIFthdHRyLmRpcl09XCJsYW5ndWFnZSgpID09PSAnYXInID8gJ3J0bCcgOiAnbHRyJ1wiPlxuICA8aGVhZGVyIGNsYXNzPVwidHJlYXN1cnktcHJpbnRfX2hlYWRlclwiPlxuICAgIDxoMT57eyAnVFJFQVNVUlkuUFJJTlQuVElUTEUnIHwgdHJhbnNsYXRlIH19PC9oMT5cbiAgICA8cD57eyAnVFJFQVNVUlkuUFJJTlQuRVhQT1JURUQnIHwgdHJhbnNsYXRlIH19OiB7eyBleHBvcnRlZEF0KCkgfCBkYXRlOiAnbWVkaXVtJyB9fTwvcD5cbiAgPC9oZWFkZXI+XG5cbiAgPHNlY3Rpb24gY2xhc3M9XCJ0cmVhc3VyeS1wcmludF9fc3VtbWFyeVwiPlxuICAgIDxkaXY+XG4gICAgICA8c3Bhbj57eyAnVFJFQVNVUlkuU1VNTUFSWS5DVVJSRU5UX0JBTEFOQ0UnIHwgdHJhbnNsYXRlIH19PC9zcGFuPlxuICAgICAgPHN0cm9uZz57eyBmb3JtYXRNb25leShzdW1tYXJ5KCkuY3VycmVudEJhbGFuY2UpIH19PC9zdHJvbmc+XG4gICAgPC9kaXY+XG4gICAgPGRpdj5cbiAgICAgIDxzcGFuPnt7ICdUUkVBU1VSWS5TVU1NQVJZLlRPVEFMX0lOQ09NRScgfCB0cmFuc2xhdGUgfX08L3NwYW4+XG4gICAgICA8c3Ryb25nPnt7IGZvcm1hdE1vbmV5KHN1bW1hcnkoKS50b3RhbEluY29tZSkgfX08L3N0cm9uZz5cbiAgICA8L2Rpdj5cbiAgICA8ZGl2PlxuICAgICAgPHNwYW4+e3sgJ1RSRUFTVVJZLlNVTU1BUlkuVE9UQUxfRVhQRU5TRVMnIHwgdHJhbnNsYXRlIH19PC9zcGFuPlxuICAgICAgPHN0cm9uZz57eyBmb3JtYXRNb25leShzdW1tYXJ5KCkudG90YWxFeHBlbnNlcykgfX08L3N0cm9uZz5cbiAgICA8L2Rpdj5cbiAgPC9zZWN0aW9uPlxuXG4gIDx0YWJsZSBjbGFzcz1cInRyZWFzdXJ5LXByaW50X190YWJsZVwiPlxuICAgIDx0aGVhZD5cbiAgICAgIDx0cj5cbiAgICAgICAgPHRoPnt7ICdUUkVBU1VSWS5UQUJMRS5EQVRFJyB8IHRyYW5zbGF0ZSB9fTwvdGg+XG4gICAgICAgIDx0aD57eyAnVFJFQVNVUlkuVEFCTEUuVFlQRScgfCB0cmFuc2xhdGUgfX08L3RoPlxuICAgICAgICA8dGg+e3sgJ1RSRUFTVVJZLlRBQkxFLlJFRkVSRU5DRScgfCB0cmFuc2xhdGUgfX08L3RoPlxuICAgICAgICA8dGg+e3sgJ1RSRUFTVVJZLlRBQkxFLkRFU0NSSVBUSU9OJyB8IHRyYW5zbGF0ZSB9fTwvdGg+XG4gICAgICAgIDx0aD57eyAnVFJFQVNVUlkuVEFCTEUuSU5DT01JTkcnIHwgdHJhbnNsYXRlIH19PC90aD5cbiAgICAgICAgPHRoPnt7ICdUUkVBU1VSWS5UQUJMRS5PVVRHT0lORycgfCB0cmFuc2xhdGUgfX08L3RoPlxuICAgICAgICA8dGg+e3sgJ1RSRUFTVVJZLlRBQkxFLkJBTEFOQ0UnIHwgdHJhbnNsYXRlIH19PC90aD5cbiAgICAgIDwvdHI+XG4gICAgPC90aGVhZD5cbiAgICA8dGJvZHk+XG4gICAgICBAZm9yICh0cmFuc2FjdGlvbiBvZiB0cmFuc2FjdGlvbnMoKTsgdHJhY2sgdHJhbnNhY3Rpb24udHJlYXN1cnlUcmFuc2FjdGlvbklkKSB7XG4gICAgICAgIDx0cj5cbiAgICAgICAgICA8dGQ+e3sgdHJhbnNhY3Rpb24udHJhbnNhY3Rpb25EYXRlIHwgZGF0ZTogJ21lZGl1bURhdGUnIH19PC90ZD5cbiAgICAgICAgICA8dGQ+e3sgdHlwZUxhYmVsKHRyYW5zYWN0aW9uLnRyYW5zYWN0aW9uVHlwZSkgfCB0cmFuc2xhdGUgfX08L3RkPlxuICAgICAgICAgIDx0ZD57eyB0cmFuc2FjdGlvbi5yZWZlcmVuY2VOdW1iZXIgfX08L3RkPlxuICAgICAgICAgIDx0ZD57eyB0cmFuc2FjdGlvbi5kZXNjcmlwdGlvbiB9fTwvdGQ+XG4gICAgICAgICAgPHRkPnt7IHRyYW5zYWN0aW9uLmluY29taW5nQW1vdW50ID8gZm9ybWF0TW9uZXkodHJhbnNhY3Rpb24uaW5jb21pbmdBbW91bnQpIDogJ+KAlCcgfX08L3RkPlxuICAgICAgICAgIDx0ZD57eyB0cmFuc2FjdGlvbi5vdXRnb2luZ0Ftb3VudCA/IGZvcm1hdE1vbmV5KHRyYW5zYWN0aW9uLm91dGdvaW5nQW1vdW50KSA6ICfigJQnIH19PC90ZD5cbiAgICAgICAgICA8dGQ+e3sgZm9ybWF0TW9uZXkodHJhbnNhY3Rpb24uYmFsYW5jZUFmdGVyVHJhbnNhY3Rpb24pIH19PC90ZD5cbiAgICAgICAgPC90cj5cbiAgICAgIH1cbiAgICA8L3Rib2R5PlxuICA8L3RhYmxlPlxuPC9hcnRpY2xlPlxuIiwiaW1wb3J0IHsgQ29tcG9uZW50LCBpbmplY3QsIHNpZ25hbCB9IGZyb20gJ0Bhbmd1bGFyL2NvcmUnO1xuaW1wb3J0IHsgRm9ybXNNb2R1bGUgfSBmcm9tICdAYW5ndWxhci9mb3Jtcyc7XG5pbXBvcnQgeyBNYXRCdXR0b25Nb2R1bGUgfSBmcm9tICdAYW5ndWxhci9tYXRlcmlhbC9idXR0b24nO1xuaW1wb3J0IHsgTUFUX0RJQUxPR19EQVRBLCBNYXREaWFsb2dSZWYgfSBmcm9tICdAYW5ndWxhci9tYXRlcmlhbC9kaWFsb2cnO1xuaW1wb3J0IHsgTWF0Rm9ybUZpZWxkTW9kdWxlIH0gZnJvbSAnQGFuZ3VsYXIvbWF0ZXJpYWwvZm9ybS1maWVsZCc7XG5pbXBvcnQgeyBNYXRJbnB1dE1vZHVsZSB9IGZyb20gJ0Bhbmd1bGFyL21hdGVyaWFsL2lucHV0JztcbmltcG9ydCB7IE1hdFByb2dyZXNzU3Bpbm5lck1vZHVsZSB9IGZyb20gJ0Bhbmd1bGFyL21hdGVyaWFsL3Byb2dyZXNzLXNwaW5uZXInO1xuaW1wb3J0IHsgVHJhbnNsYXRlUGlwZSB9IGZyb20gJ0BuZ3gtdHJhbnNsYXRlL2NvcmUnO1xuaW1wb3J0IHsgZmluYWxpemUgfSBmcm9tICdyeGpzJztcblxuaW1wb3J0IHsgRm9ybURpYWxvZ1NoZWxsIH0gZnJvbSAnLi4vLi4vLi4vLi4vc2hhcmVkL2NvbXBvbmVudHMvZm9ybS1kaWFsb2cvZm9ybS1kaWFsb2ctc2hlbGwnO1xuaW1wb3J0IHtcbiAgVHJlYXN1cnlGb3JtRGlhbG9nUmVzdWx0LFxuICBUcmVhc3VyeVdpdGhkcmF3YWxEaWFsb2dEYXRhXG59IGZyb20gJy4uLy4uL21vZGVscy90cmVhc3VyeS5tb2RlbHMnO1xuaW1wb3J0IHsgVHJlYXN1cnlTZXJ2aWNlIH0gZnJvbSAnLi4vLi4vc2VydmljZXMvdHJlYXN1cnkuc2VydmljZSc7XG5cbkBDb21wb25lbnQoe1xuICBzZWxlY3RvcjogJ2FwcC10cmVhc3VyeS13aXRoZHJhd2FsLWRpYWxvZycsXG4gIGltcG9ydHM6IFtcbiAgICBGb3Jtc01vZHVsZSxcbiAgICBNYXRCdXR0b25Nb2R1bGUsXG4gICAgTWF0Rm9ybUZpZWxkTW9kdWxlLFxuICAgIE1hdElucHV0TW9kdWxlLFxuICAgIE1hdFByb2dyZXNzU3Bpbm5lck1vZHVsZSxcbiAgICBUcmFuc2xhdGVQaXBlLFxuICAgIEZvcm1EaWFsb2dTaGVsbFxuICBdLFxuICB0ZW1wbGF0ZVVybDogJy4vdHJlYXN1cnktd2l0aGRyYXdhbC1kaWFsb2cuaHRtbCcsXG4gIHN0eWxlVXJsOiAnLi90cmVhc3VyeS13aXRoZHJhd2FsLWRpYWxvZy5zY3NzJ1xufSlcbmV4cG9ydCBjbGFzcyBUcmVhc3VyeVdpdGhkcmF3YWxEaWFsb2cge1xuICBwcml2YXRlIHJlYWRvbmx5IGRpYWxvZ1JlZiA9IGluamVjdChNYXREaWFsb2dSZWY8VHJlYXN1cnlXaXRoZHJhd2FsRGlhbG9nLCBUcmVhc3VyeUZvcm1EaWFsb2dSZXN1bHQ+KTtcbiAgcHJpdmF0ZSByZWFkb25seSB0cmVhc3VyeVNlcnZpY2UgPSBpbmplY3QoVHJlYXN1cnlTZXJ2aWNlKTtcbiAgcHJvdGVjdGVkIHJlYWRvbmx5IGRhdGEgPSBpbmplY3Q8VHJlYXN1cnlXaXRoZHJhd2FsRGlhbG9nRGF0YT4oTUFUX0RJQUxPR19EQVRBKTtcblxuICBwcm90ZWN0ZWQgcmVhZG9ubHkgYW1vdW50ID0gc2lnbmFsPG51bWJlciB8IG51bGw+KG51bGwpO1xuICBwcm90ZWN0ZWQgcmVhZG9ubHkgdHJhbnNhY3Rpb25EYXRlID0gc2lnbmFsKG5ldyBEYXRlKCkudG9JU09TdHJpbmcoKS5zbGljZSgwLCAxMCkpO1xuICBwcm90ZWN0ZWQgcmVhZG9ubHkgcmVhc29uID0gc2lnbmFsKCcnKTtcbiAgcHJvdGVjdGVkIHJlYWRvbmx5IG5vdGVzID0gc2lnbmFsKCcnKTtcbiAgcHJvdGVjdGVkIHJlYWRvbmx5IHN1Ym1pdHRpbmcgPSBzaWduYWwoZmFsc2UpO1xuICBwcm90ZWN0ZWQgcmVhZG9ubHkgZXJyb3JNZXNzYWdlID0gc2lnbmFsKCcnKTtcblxuICBjbG9zZSgpOiB2b2lkIHtcbiAgICB0aGlzLmRpYWxvZ1JlZi5jbG9zZSh7IHNhdmVkOiBmYWxzZSB9KTtcbiAgfVxuXG4gIHN1Ym1pdCgpOiB2b2lkIHtcbiAgICBjb25zdCBhbW91bnQgPSB0aGlzLmFtb3VudCgpO1xuXG4gICAgaWYgKHRoaXMuc3VibWl0dGluZygpIHx8IGFtb3VudCA9PSBudWxsIHx8IGFtb3VudCA8PSAwIHx8ICF0aGlzLnJlYXNvbigpLnRyaW0oKSkge1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmIChhbW91bnQgPiB0aGlzLmRhdGEuY3VycmVudEJhbGFuY2UpIHtcbiAgICAgIHRoaXMuZXJyb3JNZXNzYWdlLnNldCgnV2l0aGRyYXdhbCBhbW91bnQgZXhjZWVkcyB0aGUgY3VycmVudCB0cmVhc3VyeSBiYWxhbmNlLicpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIHRoaXMuc3VibWl0dGluZy5zZXQodHJ1ZSk7XG4gICAgdGhpcy5lcnJvck1lc3NhZ2Uuc2V0KCcnKTtcblxuICAgIHRoaXMudHJlYXN1cnlTZXJ2aWNlXG4gICAgICAuY3JlYXRlV2l0aGRyYXdhbCh7XG4gICAgICAgIGFtb3VudCxcbiAgICAgICAgdHJhbnNhY3Rpb25EYXRlOiB0aGlzLnRyYW5zYWN0aW9uRGF0ZSgpLFxuICAgICAgICByZWFzb246IHRoaXMucmVhc29uKCkudHJpbSgpLFxuICAgICAgICBub3RlczogdGhpcy5ub3RlcygpLnRyaW0oKSB8fCB1bmRlZmluZWRcbiAgICAgIH0pXG4gICAgICAucGlwZShmaW5hbGl6ZSgoKSA9PiB0aGlzLnN1Ym1pdHRpbmcuc2V0KGZhbHNlKSkpXG4gICAgICAuc3Vic2NyaWJlKHtcbiAgICAgICAgbmV4dDogKCkgPT4gdGhpcy5kaWFsb2dSZWYuY2xvc2UoeyBzYXZlZDogdHJ1ZSB9KSxcbiAgICAgICAgZXJyb3I6IChlcnJvcjogRXJyb3IpID0+IHRoaXMuZXJyb3JNZXNzYWdlLnNldChlcnJvci5tZXNzYWdlKVxuICAgICAgfSk7XG4gIH1cbn1cbiIsIjxwcm92YWxsLWZvcm0tZGlhbG9nLXNoZWxsXG4gIFt0aXRsZV09XCInVFJFQVNVUlkuV0lUSERSQVdBTC5USVRMRScgfCB0cmFuc2xhdGVcIlxuICBbc3VidGl0bGVdPVwiJ1RSRUFTVVJZLldJVEhEUkFXQUwuU1VCVElUTEUnIHwgdHJhbnNsYXRlXCJcbiAgKGNsb3NlZCk9XCJjbG9zZSgpXCJcbj5cbiAgPGZvcm0gY2xhc3M9XCJ0cmVhc3VyeS1mb3JtLWRpYWxvZ1wiIChuZ1N1Ym1pdCk9XCJzdWJtaXQoKVwiPlxuICAgIDxtYXQtZm9ybS1maWVsZCBhcHBlYXJhbmNlPVwib3V0bGluZVwiIGNsYXNzPVwidHJlYXN1cnktZm9ybS1kaWFsb2dfX2ZpZWxkXCI+XG4gICAgICA8bWF0LWxhYmVsPnt7ICdUUkVBU1VSWS5GT1JNLkFNT1VOVCcgfCB0cmFuc2xhdGUgfX08L21hdC1sYWJlbD5cbiAgICAgIDxpbnB1dFxuICAgICAgICBtYXRJbnB1dFxuICAgICAgICB0eXBlPVwibnVtYmVyXCJcbiAgICAgICAgbWluPVwiMC4wMVwiXG4gICAgICAgIHN0ZXA9XCIwLjAxXCJcbiAgICAgICAgW21heF09XCJkYXRhLmN1cnJlbnRCYWxhbmNlXCJcbiAgICAgICAgW25nTW9kZWxdPVwiYW1vdW50KClcIlxuICAgICAgICAobmdNb2RlbENoYW5nZSk9XCJhbW91bnQuc2V0KCRldmVudCA9PT0gJycgPyBudWxsIDogKyRldmVudClcIlxuICAgICAgICBuYW1lPVwiYW1vdW50XCJcbiAgICAgICAgcmVxdWlyZWRcbiAgICAgIC8+XG4gICAgPC9tYXQtZm9ybS1maWVsZD5cblxuICAgIDxtYXQtZm9ybS1maWVsZCBhcHBlYXJhbmNlPVwib3V0bGluZVwiIGNsYXNzPVwidHJlYXN1cnktZm9ybS1kaWFsb2dfX2ZpZWxkXCI+XG4gICAgICA8bWF0LWxhYmVsPnt7ICdUUkVBU1VSWS5GT1JNLkRBVEUnIHwgdHJhbnNsYXRlIH19PC9tYXQtbGFiZWw+XG4gICAgICA8aW5wdXQgbWF0SW5wdXQgdHlwZT1cImRhdGVcIiBbbmdNb2RlbF09XCJ0cmFuc2FjdGlvbkRhdGUoKVwiIChuZ01vZGVsQ2hhbmdlKT1cInRyYW5zYWN0aW9uRGF0ZS5zZXQoJGV2ZW50KVwiIG5hbWU9XCJkYXRlXCIgcmVxdWlyZWQgLz5cbiAgICA8L21hdC1mb3JtLWZpZWxkPlxuXG4gICAgPG1hdC1mb3JtLWZpZWxkIGFwcGVhcmFuY2U9XCJvdXRsaW5lXCIgY2xhc3M9XCJ0cmVhc3VyeS1mb3JtLWRpYWxvZ19fZmllbGRcIj5cbiAgICAgIDxtYXQtbGFiZWw+e3sgJ1RSRUFTVVJZLkZPUk0uUkVBU09OJyB8IHRyYW5zbGF0ZSB9fTwvbWF0LWxhYmVsPlxuICAgICAgPGlucHV0IG1hdElucHV0IFtuZ01vZGVsXT1cInJlYXNvbigpXCIgKG5nTW9kZWxDaGFuZ2UpPVwicmVhc29uLnNldCgkZXZlbnQpXCIgbmFtZT1cInJlYXNvblwiIHJlcXVpcmVkIC8+XG4gICAgPC9tYXQtZm9ybS1maWVsZD5cblxuICAgIDxtYXQtZm9ybS1maWVsZCBhcHBlYXJhbmNlPVwib3V0bGluZVwiIGNsYXNzPVwidHJlYXN1cnktZm9ybS1kaWFsb2dfX2ZpZWxkXCI+XG4gICAgICA8bWF0LWxhYmVsPnt7ICdUUkVBU1VSWS5GT1JNLk5PVEVTJyB8IHRyYW5zbGF0ZSB9fTwvbWF0LWxhYmVsPlxuICAgICAgPHRleHRhcmVhIG1hdElucHV0IHJvd3M9XCIzXCIgW25nTW9kZWxdPVwibm90ZXMoKVwiIChuZ01vZGVsQ2hhbmdlKT1cIm5vdGVzLnNldCgkZXZlbnQpXCIgbmFtZT1cIm5vdGVzXCI+PC90ZXh0YXJlYT5cbiAgICA8L21hdC1mb3JtLWZpZWxkPlxuXG4gICAgQGlmIChlcnJvck1lc3NhZ2UoKSkge1xuICAgICAgPHAgY2xhc3M9XCJ0cmVhc3VyeS1mb3JtLWRpYWxvZ19fZXJyb3JcIj57eyBlcnJvck1lc3NhZ2UoKSB9fTwvcD5cbiAgICB9XG5cbiAgICA8ZGl2IGNsYXNzPVwidHJlYXN1cnktZm9ybS1kaWFsb2dfX2FjdGlvbnNcIj5cbiAgICAgIDxidXR0b24gdHlwZT1cImJ1dHRvblwiIG1hdC1zdHJva2VkLWJ1dHRvbiAoY2xpY2spPVwiY2xvc2UoKVwiPnt7ICdUUkVBU1VSWS5BQ1RJT05TLkNBTkNFTCcgfCB0cmFuc2xhdGUgfX08L2J1dHRvbj5cbiAgICAgIDxidXR0b24gdHlwZT1cInN1Ym1pdFwiIG1hdC1mbGF0LWJ1dHRvbiBjb2xvcj1cInByaW1hcnlcIiBbZGlzYWJsZWRdPVwic3VibWl0dGluZygpXCI+XG4gICAgICAgIEBpZiAoc3VibWl0dGluZygpKSB7IDxtYXQtc3Bpbm5lciBkaWFtZXRlcj1cIjE4XCI+PC9tYXQtc3Bpbm5lcj4gfSBAZWxzZSB7IHt7ICdUUkVBU1VSWS5XSVRIRFJBV0FMLlNVQk1JVCcgfCB0cmFuc2xhdGUgfX0gfVxuICAgICAgPC9idXR0b24+XG4gICAgPC9kaXY+XG4gIDwvZm9ybT5cbjwvcHJvdmFsbC1mb3JtLWRpYWxvZy1zaGVsbD5cbiJdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7O0FBQUEsU0FBUyxZQUFBQSxpQkFBZ0I7QUFDekIsU0FBUyxhQUFBQyxZQUFXLFVBQVUsVUFBQUMsU0FBZ0IsVUFBQUMsZUFBYztBQUM1RCxTQUFTLGVBQUFDLG9CQUFtQjtBQUM1QixTQUFTLG1CQUFBQyx3QkFBdUI7QUFDaEMsU0FBUyxXQUFXLHVCQUF1QjtBQUMzQyxTQUFTLHFCQUFxQjtBQUM5QixTQUFTLHFCQUFxQjtBQUM5QixTQUFTLHVCQUF1QjtBQUNoQyxTQUFTLDRCQUE0QjtBQUNyQyxTQUFTLHVCQUF1QjtBQUNoQyxTQUFTLGFBQWEseUJBQXlCO0FBQy9DLFNBQVMsd0JBQXdCO0FBQ2pDLFNBQVMsaUJBQUFDLGdCQUFlLHdCQUF3QjtBQUNoRCxTQUFTLFVBQVUsVUFBVTtBQUM3QixTQUFTLFlBQVksWUFBQUMsV0FBVSxXQUFXLE9BQUFDLFlBQVc7OztBRWRyRCxTQUFTLFdBQVcsVUFBQUMsU0FBUSxjQUFjO0FBQzFDLFNBQVMsbUJBQW1CO0FBQzVCLFNBQVMsdUJBQXVCO0FBQ2hDLFNBQVMsaUJBQWlCLG9CQUFvQjtBQUM5QyxTQUFTLDBCQUEwQjtBQUNuQyxTQUFTLHNCQUFzQjtBQUMvQixTQUFTLGdDQUFnQztBQUN6QyxTQUFTLHFCQUFxQjtBQUM5QixTQUFTLGdCQUFnQjs7O0FFUnpCLFNBQVMsWUFBWSxjQUFjO0FBQ25DLFNBQXFCLEtBQUssV0FBVzs7O0FDVXJDLFNBQVMsV0FBVyxPQUFnQixXQUFXLEdBQUM7QUFDOUMsUUFBTSxTQUFTLE9BQU8sS0FBSztBQUMzQixTQUFPLE9BQU8sU0FBUyxNQUFNLElBQUksU0FBUztBQUM1QztBQUVBLFNBQVMsV0FBVyxPQUFnQixXQUFXLElBQUU7QUFDL0MsU0FBTyxPQUFPLFVBQVUsV0FBVyxRQUFRO0FBQzdDO0FBRUEsU0FBUyxtQkFBbUIsT0FBYztBQUN4QyxNQUFJLFNBQVMsTUFBTTtBQUNqQixXQUFPO0VBQ1Q7QUFFQSxTQUFPLE9BQU8sVUFBVSxXQUFXLFFBQVE7QUFDN0M7QUFFTSxTQUFVLDZCQUE2QixLQUFZO0FBQ3ZELFFBQU0sTUFBTyxPQUFPLENBQUE7QUFFcEIsU0FBTztJQUNMLHVCQUF1QixXQUFXLElBQUksdUJBQXVCLEtBQUssSUFBSSx1QkFBdUIsQ0FBQztJQUM5RixpQkFBaUIsV0FDZixJQUFJLGlCQUFpQixLQUFLLElBQUksaUJBQWlCLEdBQy9DLGVBQWU7SUFFakIsaUJBQWlCLFdBQVcsSUFBSSxpQkFBaUIsS0FBSyxJQUFJLGlCQUFpQixDQUFDO0lBQzVFLGFBQWEsV0FBVyxJQUFJLGFBQWEsS0FBSyxJQUFJLGFBQWEsQ0FBQztJQUNoRSxnQkFBZ0IsV0FBVyxJQUFJLGdCQUFnQixLQUFLLElBQUksZ0JBQWdCLENBQUM7SUFDekUsZ0JBQWdCLFdBQVcsSUFBSSxnQkFBZ0IsS0FBSyxJQUFJLGdCQUFnQixDQUFDO0lBQ3pFLHlCQUF5QixXQUN2QixJQUFJLHlCQUF5QixLQUFLLElBQUkseUJBQXlCLENBQUM7SUFFbEUsaUJBQWlCLFdBQVcsSUFBSSxpQkFBaUIsS0FBSyxJQUFJLGlCQUFpQixDQUFDO0lBQzVFLFdBQVcsV0FBVyxJQUFJLFdBQVcsS0FBSyxJQUFJLFdBQVcsQ0FBQztJQUMxRCxpQkFBaUIsV0FBVyxJQUFJLGlCQUFpQixLQUFLLElBQUksaUJBQWlCLENBQUM7SUFDNUUsbUJBQW1CLFdBQVcsSUFBSSxtQkFBbUIsS0FBSyxJQUFJLG1CQUFtQixDQUFDO0lBQ2xGLE9BQU8sbUJBQW1CLElBQUksT0FBTyxLQUFLLElBQUksT0FBTyxDQUFDOztBQUUxRDtBQUVNLFNBQVUseUJBQXlCLEtBQVk7QUFDbkQsUUFBTSxNQUFPLE9BQU8sQ0FBQTtBQUVwQixTQUFPO0lBQ0wsZ0JBQWdCLFdBQVcsSUFBSSxnQkFBZ0IsS0FBSyxJQUFJLGdCQUFnQixDQUFDO0lBQ3pFLGFBQWEsV0FBVyxJQUFJLGFBQWEsS0FBSyxJQUFJLGFBQWEsQ0FBQztJQUNoRSxlQUFlLFdBQVcsSUFBSSxlQUFlLEtBQUssSUFBSSxlQUFlLENBQUM7SUFDdEUsYUFBYSxXQUFXLElBQUksYUFBYSxLQUFLLElBQUksYUFBYSxDQUFDO0lBQ2hFLGVBQWUsV0FBVyxJQUFJLGVBQWUsS0FBSyxJQUFJLGVBQWUsQ0FBQztJQUN0RSxtQkFBbUIsV0FBVyxJQUFJLG1CQUFtQixLQUFLLElBQUksbUJBQW1CLENBQUM7SUFDbEYsbUJBQW1CLFFBQVEsSUFBSSxtQkFBbUIsS0FBSyxJQUFJLG1CQUFtQixDQUFDOztBQUVuRjtBQUVNLFNBQVUsMkJBQTJCLEtBQVk7QUFDckQsUUFBTSxNQUFPLE9BQU8sQ0FBQTtBQUNwQixTQUFPO0lBQ0wsUUFBUSxRQUFRLElBQUksUUFBUSxLQUFLLElBQUksUUFBUSxDQUFDOztBQUVsRDtBQUVNLFNBQVUseUJBQXlCLFFBQWlDO0FBQ3hFLFFBQU0sU0FBaUMsQ0FBQTtBQUV2QyxNQUFJLE9BQU8sVUFBVTtBQUNuQixXQUFPLFVBQVUsSUFBSSxPQUFPO0VBQzlCO0FBRUEsTUFBSSxPQUFPLFFBQVE7QUFDakIsV0FBTyxRQUFRLElBQUksT0FBTztFQUM1QjtBQUVBLE1BQUksT0FBTyxtQkFBbUIsT0FBTyxvQkFBb0IsT0FBTztBQUM5RCxXQUFPLGlCQUFpQixJQUFJLE9BQU87RUFDckM7QUFFQSxNQUFJLE9BQU8sUUFBUSxLQUFJLEdBQUk7QUFDekIsV0FBTyxRQUFRLElBQUksT0FBTyxPQUFPLEtBQUk7RUFDdkM7QUFFQSxTQUFPO0FBQ1Q7QUFFTSxTQUFVLHFCQUFxQixNQUE2QjtBQUNoRSxTQUFPLGtCQUFrQixLQUFLLFlBQVcsQ0FBRTtBQUM3QztBQWlCTSxTQUFVLHVCQUNkLFNBQXFDO0FBRXJDLFNBQU87SUFDTCxRQUFRLFFBQVE7SUFDaEIsaUJBQWlCLFFBQVEsbUJBQW1CO0lBQzVDLGFBQWEsUUFBUTtJQUNyQixPQUFPLFFBQVEsU0FBUzs7QUFFNUI7QUFFTSxTQUFVLDBCQUNkLFNBQXdDO0FBRXhDLFNBQU87SUFDTCxRQUFRLFFBQVE7SUFDaEIsaUJBQWlCLFFBQVEsbUJBQW1CO0lBQzVDLFFBQVEsUUFBUTtJQUNoQixPQUFPLFFBQVEsU0FBUzs7QUFFNUI7QUFFTSxTQUFVLHdCQUNkLFNBQW9DO0FBRXBDLFNBQU87SUFDTCxRQUFRLFFBQVE7SUFDaEIsaUJBQWlCLFFBQVEsbUJBQW1CO0lBQzVDLE9BQU8sUUFBUSxTQUFTOztBQUU1QjtBQUVNLFNBQVUsa0JBQ2QsY0FDQSxTQUNBLFVBQXFCO0FBRXJCLFFBQU0sU0FBUyxhQUFhLE9BQU8sVUFBVTtBQUM3QyxRQUFNLFVBQ0osYUFBYSxPQUNULENBQUMsOENBQVcsa0NBQVMsd0NBQVUsa0NBQVMsNEJBQVEsNEJBQVEsd0NBQVUsc0NBQVEsSUFDMUUsQ0FBQyxRQUFRLFFBQVEsYUFBYSxlQUFlLFlBQVksWUFBWSxXQUFXLFlBQVk7QUFFbEcsUUFBTSxPQUFPLGFBQWEsSUFBSSxDQUFDLGdCQUFnQjtJQUM3QyxJQUFJLEtBQUssWUFBWSxlQUFlLEVBQUUsbUJBQW1CLE1BQU07SUFDL0QsWUFBWTtJQUNaLFlBQVk7SUFDWixZQUFZO0lBQ1osWUFBWSxlQUFlLFFBQVEsQ0FBQztJQUNwQyxZQUFZLGVBQWUsUUFBUSxDQUFDO0lBQ3BDLFlBQVksd0JBQXdCLFFBQVEsQ0FBQztJQUM3QyxZQUFZO0dBQ2I7QUFFRCxRQUFNLFlBQ0osYUFBYSxPQUNULENBQUMsSUFBSSxvREFBWSxJQUFJLElBQUksUUFBUSxZQUFZLFFBQVEsQ0FBQyxHQUFHLFFBQVEsY0FBYyxRQUFRLENBQUMsR0FBRyxRQUFRLGVBQWUsUUFBUSxDQUFDLEdBQUcsRUFBRSxJQUNoSSxDQUFDLElBQUksVUFBVSxJQUFJLElBQUksUUFBUSxZQUFZLFFBQVEsQ0FBQyxHQUFHLFFBQVEsY0FBYyxRQUFRLENBQUMsR0FBRyxRQUFRLGVBQWUsUUFBUSxDQUFDLEdBQUcsRUFBRTtBQUVwSSxRQUFNLE1BQU0sQ0FBQyxTQUFTLEdBQUcsTUFBTSxTQUFTLEVBQ3JDLElBQUksQ0FBQyxRQUFRLElBQUksSUFBSSxDQUFDLFNBQVMsSUFBSSxPQUFPLElBQUksRUFBRSxRQUFRLE1BQU0sSUFBSSxDQUFDLEdBQUcsRUFBRSxLQUFLLEdBQUcsQ0FBQyxFQUNqRixLQUFLLElBQUk7QUFFWixRQUFNLE9BQU8sSUFBSSxLQUFLLENBQUMsV0FBVyxHQUFHLEdBQUcsRUFBRSxNQUFNLDBCQUF5QixDQUFFO0FBQzNFLFFBQU0sTUFBTSxJQUFJLGdCQUFnQixJQUFJO0FBQ3BDLFFBQU0sU0FBUyxTQUFTLGNBQWMsR0FBRztBQUN6QyxTQUFPLE9BQU87QUFDZCxTQUFPLFdBQVcsdUJBQXNCLG9CQUFJLEtBQUksR0FBRyxZQUFXLEVBQUcsTUFBTSxHQUFHLEVBQUUsQ0FBQztBQUM3RSxTQUFPLE1BQUs7QUFDWixNQUFJLGdCQUFnQixHQUFHO0FBQ3pCOzs7O0FEN0pNLElBQU8sa0JBQVAsTUFBTyxpQkFBZTtFQUNULE1BQU0sT0FBTyxVQUFVO0VBRXhDLGVBQVk7QUFDVixZQUFRLElBQUkscURBQXFEO0FBQ2pFLFdBQU8sS0FBSyxJQUFJLElBQWEscUJBQXFCLEVBQUUsS0FDbEQsSUFBSSxDQUFDLGFBQWEsUUFBUSxJQUFJLHFEQUFxRCxRQUFRLENBQUMsR0FDNUYsSUFBSSxDQUFDLGFBQVk7QUFDZixZQUFNLE9BQU8sMkJBQTJCLEtBQUssT0FBTyxVQUFVLGNBQWMsQ0FBQztBQUM3RSxjQUFRLElBQUksNERBQTRELElBQUk7QUFDNUUsYUFBTztJQUNULENBQUMsQ0FBQztFQUVOO0VBRUEsVUFBVSxLQUFXO0FBQ25CLFdBQU8sS0FBSyxJQUFJLEtBQWMsdUJBQXVCLEVBQUUsSUFBRyxDQUFFLEVBQUUsS0FBSyxJQUFJLE1BQU0sTUFBUyxDQUFDO0VBQ3pGO0VBRUEsT0FBTyxLQUFXO0FBQ2hCLFdBQU8sS0FBSyxJQUFJLEtBQWMsb0JBQW9CLEVBQUUsSUFBRyxDQUFFLEVBQUUsS0FBSyxJQUFJLE1BQU0sTUFBUyxDQUFDO0VBQ3RGO0VBRUEsYUFBVTtBQUNSLFlBQVEsSUFBSSxtREFBbUQ7QUFDL0QsV0FBTyxLQUFLLElBQUksSUFBYSxrQkFBa0IsRUFBRSxLQUMvQyxJQUFJLENBQUMsYUFBYSxRQUFRLElBQUksbURBQW1ELFFBQVEsQ0FBQyxHQUMxRixJQUFJLENBQUMsYUFBWTtBQUNmLFlBQU0sT0FBTyx5QkFBeUIsS0FBSyxPQUFPLFVBQVUsWUFBWSxDQUFDO0FBQ3pFLGNBQVEsSUFBSSwwREFBMEQsSUFBSTtBQUMxRSxhQUFPO0lBQ1QsQ0FBQyxDQUFDO0VBRU47RUFFQSxnQkFBZ0IsU0FBb0MsQ0FBQSxHQUFFO0FBQ3BELFVBQU0sUUFBUSxJQUFJLGdCQUFnQix5QkFBeUIsTUFBTSxDQUFDLEVBQUUsU0FBUTtBQUM1RSxVQUFNLE9BQU8sUUFBUSx5QkFBeUIsS0FBSyxLQUFLO0FBQ3hELFlBQVEsSUFBSSwwREFBMEQsRUFBRSxNQUFNLE9BQU0sQ0FBRTtBQUV0RixXQUFPLEtBQUssSUFBSSxJQUFlLElBQUksRUFBRSxLQUNuQyxJQUFJLENBQUMsYUFBYSxRQUFRLElBQUksd0RBQXdELFFBQVEsQ0FBQyxHQUMvRixJQUFJLENBQUMsYUFBWTtBQUNmLFlBQU0sT0FBTyxLQUFLLE9BQU8sVUFBVSxpQkFBaUI7QUFDcEQsWUFBTSxPQUFPLE1BQU0sUUFBUSxJQUFJLElBQUksS0FBSyxJQUFJLDRCQUE0QixJQUFJLENBQUE7QUFDNUUsY0FBUSxJQUFJLHFFQUFxRSxLQUFLLE1BQU07QUFDNUYsYUFBTztJQUNULENBQUMsQ0FBQztFQUVOO0VBRUEsY0FBYyxTQUFxQztBQUNqRCxXQUFPLEtBQUssSUFDVCxLQUFjLG9CQUFvQix1QkFBdUIsT0FBTyxDQUFDLEVBQ2pFLEtBQUssSUFBSSxDQUFDLGFBQWEsNkJBQTZCLEtBQUssT0FBTyxVQUFVLGVBQWUsQ0FBQyxDQUFDLENBQUM7RUFDakc7RUFFQSxpQkFBaUIsU0FBd0M7QUFDdkQsV0FBTyxLQUFLLElBQ1QsS0FBYyxxQkFBcUIsMEJBQTBCLE9BQU8sQ0FBQyxFQUNyRSxLQUFLLElBQUksQ0FBQyxhQUFhLDZCQUE2QixLQUFLLE9BQU8sVUFBVSxrQkFBa0IsQ0FBQyxDQUFDLENBQUM7RUFDcEc7RUFFQSxrQkFBa0IsU0FBb0M7QUFDcEQsV0FBTyxLQUFLLElBQ1QsS0FBYyw0QkFBNEIsd0JBQXdCLE9BQU8sQ0FBQyxFQUMxRSxLQUFLLElBQUksQ0FBQyxhQUFhLDZCQUE2QixLQUFLLE9BQU8sVUFBVSxtQkFBbUIsQ0FBQyxDQUFDLENBQUM7RUFDckc7RUFFUSxPQUFVLFVBQTBCLFFBQWM7QUFDeEQsWUFBUSxJQUFJLDJDQUEyQyxFQUFFLFFBQVEsU0FBUyxTQUFTLFNBQVMsU0FBUyxTQUFTLFFBQU8sQ0FBRTtBQUN2SCxRQUFJLENBQUMsU0FBUyxXQUFXLFNBQVMsUUFBUSxNQUFNO0FBQzlDLFlBQU0sUUFBUSxJQUFJLE1BQU0sU0FBUyxXQUFXLDBCQUEwQjtBQUN0RSxjQUFRLE1BQU0saURBQWlELEVBQUUsUUFBUSxNQUFLLENBQUU7QUFDaEYsWUFBTTtJQUNSO0FBRUEsV0FBTyxTQUFTO0VBQ2xCOztxQ0E5RVcsa0JBQWU7RUFBQTsrRUFBZixrQkFBZSxTQUFmLGlCQUFlLFdBQUEsWUFGZCxPQUFNLENBQUE7OzsrRUFFUCxpQkFBZSxDQUFBO1VBSDNCO1dBQVc7TUFDVixZQUFZO0tBQ2I7Ozs7Ozs7Ozs7Ozs7OztBRFVLLElBQUEsNkJBQUEsR0FBQSxLQUFBLENBQUE7QUFBdUMsSUFBQSxxQkFBQSxDQUFBO0FBQW9CLElBQUEsMkJBQUE7Ozs7QUFBcEIsSUFBQSx3QkFBQTtBQUFBLElBQUEsZ0NBQUEsT0FBQSxhQUFBLENBQUE7Ozs7O0FBTWhCLElBQUEsd0JBQUEsR0FBQSxlQUFBLEVBQUE7Ozs7O0FBQW9ELElBQUEscUJBQUEsQ0FBQTs7OztBQUFBLElBQUEsaUNBQUEsS0FBQSwwQkFBQSxHQUFBLEdBQUEseUJBQUEsR0FBQSxHQUFBOzs7QURYM0UsSUFBTyx3QkFBUCxNQUFPLHVCQUFxQjtFQUNmLFlBQVlDLFFBQU8sWUFBNkQ7RUFDaEYsa0JBQWtCQSxRQUFPLGVBQWU7RUFDdEMsT0FBT0EsUUFBa0MsZUFBZTtFQUV4RCxTQUFTLE9BQXNCLE1BQUksR0FBQSxZQUFBLENBQUEsRUFBQSxXQUFBLFNBQUEsQ0FBQSxJQUFBLENBQUEsQ0FBQTtFQUNuQyxrQkFBa0IsUUFBTyxvQkFBSSxLQUFJLEdBQUcsWUFBVyxFQUFHLE1BQU0sR0FBRyxFQUFFLEdBQUMsR0FBQSxZQUFBLENBQUEsRUFBQSxXQUFBLGtCQUFBLENBQUEsSUFBQSxDQUFBLENBQUE7RUFDOUQsY0FBYyxPQUFPLElBQUUsR0FBQSxZQUFBLENBQUEsRUFBQSxXQUFBLGNBQUEsQ0FBQSxJQUFBLENBQUEsQ0FBQTtFQUN2QixRQUFRLE9BQU8sSUFBRSxHQUFBLFlBQUEsQ0FBQSxFQUFBLFdBQUEsUUFBQSxDQUFBLElBQUEsQ0FBQSxDQUFBO0VBQ2pCLGFBQWEsT0FBTyxPQUFLLEdBQUEsWUFBQSxDQUFBLEVBQUEsV0FBQSxhQUFBLENBQUEsSUFBQSxDQUFBLENBQUE7RUFDekIsZUFBZSxPQUFPLElBQUUsR0FBQSxZQUFBLENBQUEsRUFBQSxXQUFBLGVBQUEsQ0FBQSxJQUFBLENBQUEsQ0FBQTtFQUUzQyxRQUFLO0FBQ0gsU0FBSyxVQUFVLE1BQU0sRUFBRSxPQUFPLE1BQUssQ0FBRTtFQUN2QztFQUVBLFNBQU07QUFDSixVQUFNLFNBQVMsS0FBSyxPQUFNO0FBRTFCLFFBQUksS0FBSyxXQUFVLEtBQU0sVUFBVSxRQUFRLFVBQVUsS0FBSyxDQUFDLEtBQUssWUFBVyxFQUFHLEtBQUksR0FBSTtBQUNwRjtJQUNGO0FBRUEsU0FBSyxXQUFXLElBQUksSUFBSTtBQUN4QixTQUFLLGFBQWEsSUFBSSxFQUFFO0FBRXhCLFNBQUssZ0JBQ0YsY0FBYztNQUNiO01BQ0EsaUJBQWlCLEtBQUssZ0JBQWU7TUFDckMsYUFBYSxLQUFLLFlBQVcsRUFBRyxLQUFJO01BQ3BDLE9BQU8sS0FBSyxNQUFLLEVBQUcsS0FBSSxLQUFNO0tBQy9CLEVBQ0EsS0FBSyxTQUFTLE1BQU0sS0FBSyxXQUFXLElBQUksS0FBSyxDQUFDLENBQUMsRUFDL0MsVUFBVTtNQUNULE1BQU0sTUFBTSxLQUFLLFVBQVUsTUFBTSxFQUFFLE9BQU8sS0FBSSxDQUFFO01BQ2hELE9BQU8sQ0FBQyxVQUFpQixLQUFLLGFBQWEsSUFBSSxNQUFNLE9BQU87S0FDN0Q7RUFDTDs7cUNBdENXLHdCQUFxQjtFQUFBOzZFQUFyQix3QkFBcUIsV0FBQSxDQUFBLENBQUEsNkJBQUEsQ0FBQSxHQUFBLE9BQUEsSUFBQSxNQUFBLElBQUEsUUFBQSxDQUFBLENBQUEsR0FBQSxVQUFBLFNBQUEsVUFBQSxHQUFBLENBQUEsR0FBQSx3QkFBQSxHQUFBLFVBQUEsR0FBQSxDQUFBLGNBQUEsV0FBQSxHQUFBLDZCQUFBLEdBQUEsQ0FBQSxZQUFBLElBQUEsUUFBQSxVQUFBLE9BQUEsUUFBQSxRQUFBLFFBQUEsUUFBQSxVQUFBLFlBQUEsSUFBQSxHQUFBLGlCQUFBLFNBQUEsR0FBQSxDQUFBLFlBQUEsSUFBQSxRQUFBLFFBQUEsUUFBQSxRQUFBLFlBQUEsSUFBQSxHQUFBLGlCQUFBLFNBQUEsR0FBQSxDQUFBLFlBQUEsSUFBQSxRQUFBLGVBQUEsWUFBQSxJQUFBLEdBQUEsaUJBQUEsU0FBQSxHQUFBLENBQUEsWUFBQSxJQUFBLFFBQUEsS0FBQSxRQUFBLFNBQUEsR0FBQSxpQkFBQSxTQUFBLEdBQUEsQ0FBQSxHQUFBLDZCQUFBLEdBQUEsQ0FBQSxHQUFBLCtCQUFBLEdBQUEsQ0FBQSxRQUFBLFVBQUEsc0JBQUEsSUFBQSxHQUFBLE9BQUEsR0FBQSxDQUFBLFFBQUEsVUFBQSxtQkFBQSxJQUFBLFNBQUEsV0FBQSxHQUFBLFVBQUEsR0FBQSxDQUFBLFlBQUEsSUFBQSxDQUFBLEdBQUEsVUFBQSxTQUFBLCtCQUFBLElBQUEsS0FBQTtBQUFBLFFBQUEsS0FBQSxHQUFBO0FDL0JsQyxNQUFBLDZCQUFBLEdBQUEsNkJBQUEsQ0FBQTs7O0FBR0UsTUFBQSx5QkFBQSxVQUFBLFNBQUEsNkVBQUE7QUFBQSxlQUFVLElBQUEsTUFBQTtNQUFPLENBQUE7QUFFakIsTUFBQSw2QkFBQSxHQUFBLFFBQUEsQ0FBQTtBQUFtQyxNQUFBLHlCQUFBLFlBQUEsU0FBQSwwREFBQTtBQUFBLGVBQVksSUFBQSxPQUFBO01BQVEsQ0FBQTtBQUNyRCxNQUFBLDZCQUFBLEdBQUEsa0JBQUEsQ0FBQSxFQUF5RSxHQUFBLFdBQUE7QUFDNUQsTUFBQSxxQkFBQSxDQUFBOztBQUF3QyxNQUFBLDJCQUFBO0FBQ25ELE1BQUEsNkJBQUEsR0FBQSxTQUFBLENBQUE7QUFNRSxNQUFBLHlCQUFBLGlCQUFBLFNBQUEsOERBQUEsUUFBQTtBQUFBLGVBQWlCLElBQUEsT0FBQSxJQUFBLFdBQXNCLEtBQUssT0FBSSxDQUFBLE1BQUE7TUFBVyxDQUFBO0FBTjdELE1BQUEsMkJBQUEsRUFTRTtBQUdKLE1BQUEsNkJBQUEsR0FBQSxrQkFBQSxDQUFBLEVBQXlFLElBQUEsV0FBQTtBQUM1RCxNQUFBLHFCQUFBLEVBQUE7O0FBQXNDLE1BQUEsMkJBQUE7QUFDakQsTUFBQSw2QkFBQSxJQUFBLFNBQUEsQ0FBQTtBQUEwRCxNQUFBLHlCQUFBLGlCQUFBLFNBQUEsK0RBQUEsUUFBQTtBQUFBLGVBQWlCLElBQUEsZ0JBQUEsSUFBQSxNQUFBO01BQTJCLENBQUE7QUFBdEcsTUFBQSwyQkFBQSxFQUErSDtBQUdqSSxNQUFBLDZCQUFBLElBQUEsa0JBQUEsQ0FBQSxFQUF5RSxJQUFBLFdBQUE7QUFDNUQsTUFBQSxxQkFBQSxFQUFBOztBQUE2QyxNQUFBLDJCQUFBO0FBQ3hELE1BQUEsNkJBQUEsSUFBQSxTQUFBLENBQUE7QUFBMEMsTUFBQSx5QkFBQSxpQkFBQSxTQUFBLCtEQUFBLFFBQUE7QUFBQSxlQUFpQixJQUFBLFlBQUEsSUFBQSxNQUFBO01BQXVCLENBQUE7QUFBbEYsTUFBQSwyQkFBQSxFQUFrSDtBQUdwSCxNQUFBLDZCQUFBLElBQUEsa0JBQUEsQ0FBQSxFQUF5RSxJQUFBLFdBQUE7QUFDNUQsTUFBQSxxQkFBQSxFQUFBOztBQUF1QyxNQUFBLDJCQUFBO0FBQ2xELE1BQUEsNkJBQUEsSUFBQSxZQUFBLENBQUE7QUFBZ0QsTUFBQSx5QkFBQSxpQkFBQSxTQUFBLGtFQUFBLFFBQUE7QUFBQSxlQUFpQixJQUFBLE1BQUEsSUFBQSxNQUFBO01BQWlCLENBQUE7QUFBZSxNQUFBLDJCQUFBLEVBQVc7QUFHOUcsTUFBQSxrQ0FBQSxJQUFBLCtDQUFBLEdBQUEsR0FBQSxLQUFBLENBQUE7QUFJQSxNQUFBLDZCQUFBLElBQUEsT0FBQSxDQUFBLEVBQTJDLElBQUEsVUFBQSxDQUFBO0FBQ0EsTUFBQSx5QkFBQSxTQUFBLFNBQUEsMERBQUE7QUFBQSxlQUFTLElBQUEsTUFBQTtNQUFPLENBQUE7QUFBRSxNQUFBLHFCQUFBLEVBQUE7O0FBQTJDLE1BQUEsMkJBQUE7QUFDdEcsTUFBQSw2QkFBQSxJQUFBLFVBQUEsRUFBQTtBQUNFLE1BQUEsa0NBQUEsSUFBQSwrQ0FBQSxHQUFBLEdBQUEsZUFBQSxFQUFBLEVBQW9CLElBQUEsK0NBQUEsR0FBQSxDQUFBO0FBQ3RCLE1BQUEsMkJBQUEsRUFBUyxFQUNMLEVBQ0Q7OztBQTVDUCxNQUFBLHlCQUFBLFNBQUEsMEJBQUEsR0FBQSxJQUFBLHdCQUFBLENBQUEsRUFBOEMsWUFBQSwwQkFBQSxHQUFBLElBQUEsMkJBQUEsQ0FBQTtBQU0vQixNQUFBLHdCQUFBLENBQUE7QUFBQSxNQUFBLGdDQUFBLDBCQUFBLEdBQUEsSUFBQSxzQkFBQSxDQUFBO0FBTVQsTUFBQSx3QkFBQSxDQUFBO0FBQUEsTUFBQSx5QkFBQSxXQUFBLElBQUEsT0FBQSxDQUFBO0FBUVMsTUFBQSx3QkFBQSxDQUFBO0FBQUEsTUFBQSxnQ0FBQSwwQkFBQSxJQUFBLElBQUEsb0JBQUEsQ0FBQTtBQUNpQixNQUFBLHdCQUFBLENBQUE7QUFBQSxNQUFBLHlCQUFBLFdBQUEsSUFBQSxnQkFBQSxDQUFBO0FBSWpCLE1BQUEsd0JBQUEsQ0FBQTtBQUFBLE1BQUEsZ0NBQUEsMEJBQUEsSUFBQSxJQUFBLDJCQUFBLENBQUE7QUFDSyxNQUFBLHdCQUFBLENBQUE7QUFBQSxNQUFBLHlCQUFBLFdBQUEsSUFBQSxZQUFBLENBQUE7QUFJTCxNQUFBLHdCQUFBLENBQUE7QUFBQSxNQUFBLGdDQUFBLDBCQUFBLElBQUEsSUFBQSxxQkFBQSxDQUFBO0FBQ2lCLE1BQUEsd0JBQUEsQ0FBQTtBQUFBLE1BQUEseUJBQUEsV0FBQSxJQUFBLE1BQUEsQ0FBQTtBQUc5QixNQUFBLHdCQUFBO0FBQUEsTUFBQSw0QkFBQSxJQUFBLGFBQUEsSUFBQSxLQUFBLEVBQUE7QUFLNkQsTUFBQSx3QkFBQSxDQUFBO0FBQUEsTUFBQSxnQ0FBQSwwQkFBQSxJQUFBLElBQUEseUJBQUEsQ0FBQTtBQUNMLE1BQUEsd0JBQUEsQ0FBQTtBQUFBLE1BQUEseUJBQUEsWUFBQSxJQUFBLFdBQUEsQ0FBQTtBQUNwRCxNQUFBLHdCQUFBO0FBQUEsTUFBQSw0QkFBQSxJQUFBLFdBQUEsSUFBQSxLQUFBLEVBQUE7OztJRHRCSjtJQUFXO0lBQUE7SUFBQTtJQUFBO0lBQUE7SUFBQTtJQUFBO0lBQUE7SUFBQTtJQUFBO0lBQUE7SUFBQTtJQUFBO0lBQUE7SUFBQTtJQUFBO0lBQUE7SUFBQTtJQUFBO0lBQUE7SUFBQTtJQUFBO0lBQUE7SUFDWDtJQUFlO0lBQUE7SUFBQTtJQUFBO0lBQUE7SUFDZjtJQUFrQjtJQUFBO0lBQUE7SUFBQTtJQUFBO0lBQUE7SUFDbEI7SUFBYztJQUFBO0lBQUE7SUFDZDtJQUF3QjtJQUV4QjtJQURBO0VBQWEsR0FBQSxRQUFBLENBQUEsd2hCQUFBLEVBQUEsQ0FBQTs7O2dGQU1KLHVCQUFxQixDQUFBO1VBZGpDO3VCQUNXLCtCQUE2QixTQUM5QjtNQUNQO01BQ0E7TUFDQTtNQUNBO01BQ0E7TUFDQTtNQUNBO09BQ0QsVUFBQTs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7R0FBQSxRQUFBLENBQUEsMmlCQUFBLEVBQUEsQ0FBQTs7OztpRkFJVSx1QkFBcUIsRUFBQSxXQUFBLHlCQUFBLFVBQUEsMkZBQUEsWUFBQSxHQUFBLENBQUE7QUFBQSxHQUFBOzs7Ozs7OytEQUFyQix1QkFBcUIsRUFBQSxTQUFBLENBQUFDLEtBQUEsSUFBQSxJQUFBLElBQUEsSUFBQSxJQUFBLElBQUEsRUFBQSxHQUFBLENBQUEsYUFBQSxpQkFBQSxvQkFBQSxnQkFBQSwwQkFBQSxpQkFBQSxlQUFBLFNBQUEsR0FBQSxhQUFBLEVBQUEsQ0FBQTtFQUFBO0FBQUEsR0FBQSxPQUFBLGNBQUEsZUFBQSxjQUFBLDhCQUFBLEtBQUEsSUFBQSxDQUFBO0FBQUEsR0FBQSxPQUFBLGNBQUEsZUFBQSxlQUFBLFlBQUEsT0FBQSxZQUFBLElBQUEsR0FBQSw0QkFBQSxPQUFBLEVBQUEsT0FBQSxNQUFBLDhCQUFBLEVBQUEsU0FBQSxDQUFBO0FBQUEsR0FBQTs7O0FJL0JsQyxTQUFTLGFBQUFDLFlBQVcsVUFBQUMsU0FBUSxVQUFBQyxlQUFjO0FBQzFDLFNBQVMsZUFBQUMsb0JBQW1CO0FBQzVCLFNBQVMsbUJBQUFDLHdCQUF1QjtBQUNoQyxTQUFTLG1CQUFBQyxrQkFBaUIsZ0JBQUFDLHFCQUFvQjtBQUM5QyxTQUFTLHNCQUFBQywyQkFBMEI7QUFDbkMsU0FBUyxrQkFBQUMsdUJBQXNCO0FBQy9CLFNBQVMsNEJBQUFDLGlDQUFnQztBQUN6QyxTQUFTLGlCQUFBQyxzQkFBcUI7QUFDOUIsU0FBUyxZQUFBQyxpQkFBZ0I7Ozs7Ozs7Ozs7O0FDdUJuQixJQUFBLDZCQUFBLEdBQUEsS0FBQSxDQUFBO0FBQXVDLElBQUEscUJBQUEsQ0FBQTtBQUFvQixJQUFBLDJCQUFBOzs7O0FBQXBCLElBQUEsd0JBQUE7QUFBQSxJQUFBLGdDQUFBLE9BQUEsYUFBQSxDQUFBOzs7OztBQU1oQixJQUFBLHdCQUFBLEdBQUEsZUFBQSxFQUFBOzs7OztBQUFvRCxJQUFBLHFCQUFBLENBQUE7Ozs7QUFBQSxJQUFBLGlDQUFBLEtBQUEsMEJBQUEsR0FBQSxHQUFBLHlCQUFBLEdBQUEsR0FBQTs7O0FETjNFLElBQU8sK0JBQVAsTUFBTyw4QkFBNEI7RUFDdEIsWUFBWUMsUUFBT0MsYUFBb0U7RUFDdkYsa0JBQWtCRCxRQUFPLGVBQWU7RUFDdEMsT0FBT0EsUUFBeUNFLGdCQUFlO0VBRS9ELFNBQVNDLFFBQXNCLE1BQUksR0FBQSxZQUFBLENBQUEsRUFBQSxXQUFBLFNBQUEsQ0FBQSxJQUFBLENBQUEsQ0FBQTtFQUNuQyxrQkFBa0JBLFNBQU8sb0JBQUksS0FBSSxHQUFHLFlBQVcsRUFBRyxNQUFNLEdBQUcsRUFBRSxHQUFDLEdBQUEsWUFBQSxDQUFBLEVBQUEsV0FBQSxrQkFBQSxDQUFBLElBQUEsQ0FBQSxDQUFBO0VBQzlELFFBQVFBLFFBQU8sSUFBRSxHQUFBLFlBQUEsQ0FBQSxFQUFBLFdBQUEsUUFBQSxDQUFBLElBQUEsQ0FBQSxDQUFBO0VBQ2pCLGFBQWFBLFFBQU8sT0FBSyxHQUFBLFlBQUEsQ0FBQSxFQUFBLFdBQUEsYUFBQSxDQUFBLElBQUEsQ0FBQSxDQUFBO0VBQ3pCLGVBQWVBLFFBQU8sSUFBRSxHQUFBLFlBQUEsQ0FBQSxFQUFBLFdBQUEsZUFBQSxDQUFBLElBQUEsQ0FBQSxDQUFBO0VBRTNDLFFBQUs7QUFDSCxTQUFLLFVBQVUsTUFBTSxFQUFFLE9BQU8sTUFBSyxDQUFFO0VBQ3ZDO0VBRUEsU0FBTTtBQUNKLFVBQU0sU0FBUyxLQUFLLE9BQU07QUFFMUIsUUFBSSxLQUFLLFdBQVUsS0FBTSxVQUFVLFFBQVEsU0FBUyxHQUFHO0FBQ3JEO0lBQ0Y7QUFFQSxTQUFLLFdBQVcsSUFBSSxJQUFJO0FBQ3hCLFNBQUssYUFBYSxJQUFJLEVBQUU7QUFFeEIsU0FBSyxnQkFDRixrQkFBa0I7TUFDakI7TUFDQSxpQkFBaUIsS0FBSyxnQkFBZTtNQUNyQyxPQUFPLEtBQUssTUFBSyxFQUFHLEtBQUksS0FBTTtLQUMvQixFQUNBLEtBQUtDLFVBQVMsTUFBTSxLQUFLLFdBQVcsSUFBSSxLQUFLLENBQUMsQ0FBQyxFQUMvQyxVQUFVO01BQ1QsTUFBTSxNQUFNLEtBQUssVUFBVSxNQUFNLEVBQUUsT0FBTyxLQUFJLENBQUU7TUFDaEQsT0FBTyxDQUFDLFVBQWlCLEtBQUssYUFBYSxJQUFJLE1BQU0sT0FBTztLQUM3RDtFQUNMOztxQ0FwQ1csK0JBQTRCO0VBQUE7NkVBQTVCLCtCQUE0QixXQUFBLENBQUEsQ0FBQSxxQ0FBQSxDQUFBLEdBQUEsT0FBQSxJQUFBLE1BQUEsSUFBQSxRQUFBLENBQUEsQ0FBQSxHQUFBLFVBQUEsU0FBQSxVQUFBLEdBQUEsQ0FBQSxHQUFBLHdCQUFBLEdBQUEsVUFBQSxHQUFBLENBQUEsY0FBQSxXQUFBLEdBQUEsNkJBQUEsR0FBQSxDQUFBLFlBQUEsSUFBQSxRQUFBLFVBQUEsT0FBQSxLQUFBLFFBQUEsUUFBQSxRQUFBLFVBQUEsWUFBQSxJQUFBLEdBQUEsaUJBQUEsU0FBQSxHQUFBLENBQUEsWUFBQSxJQUFBLFFBQUEsUUFBQSxRQUFBLFFBQUEsWUFBQSxJQUFBLEdBQUEsaUJBQUEsU0FBQSxHQUFBLENBQUEsWUFBQSxJQUFBLFFBQUEsS0FBQSxRQUFBLFNBQUEsR0FBQSxpQkFBQSxTQUFBLEdBQUEsQ0FBQSxHQUFBLDZCQUFBLEdBQUEsQ0FBQSxHQUFBLCtCQUFBLEdBQUEsQ0FBQSxRQUFBLFVBQUEsc0JBQUEsSUFBQSxHQUFBLE9BQUEsR0FBQSxDQUFBLFFBQUEsVUFBQSxtQkFBQSxJQUFBLFNBQUEsV0FBQSxHQUFBLFVBQUEsR0FBQSxDQUFBLFlBQUEsSUFBQSxDQUFBLEdBQUEsVUFBQSxTQUFBLHNDQUFBLElBQUEsS0FBQTtBQUFBLFFBQUEsS0FBQSxHQUFBO0FDL0J6QyxNQUFBLDZCQUFBLEdBQUEsNkJBQUEsQ0FBQTs7O0FBR0UsTUFBQSx5QkFBQSxVQUFBLFNBQUEsb0ZBQUE7QUFBQSxlQUFVLElBQUEsTUFBQTtNQUFPLENBQUE7QUFFakIsTUFBQSw2QkFBQSxHQUFBLFFBQUEsQ0FBQTtBQUFtQyxNQUFBLHlCQUFBLFlBQUEsU0FBQSxpRUFBQTtBQUFBLGVBQVksSUFBQSxPQUFBO01BQVEsQ0FBQTtBQUNyRCxNQUFBLDZCQUFBLEdBQUEsa0JBQUEsQ0FBQSxFQUF5RSxHQUFBLFdBQUE7QUFDNUQsTUFBQSxxQkFBQSxDQUFBOztBQUFpRCxNQUFBLDJCQUFBO0FBQzVELE1BQUEsNkJBQUEsR0FBQSxTQUFBLENBQUE7QUFNRSxNQUFBLHlCQUFBLGlCQUFBLFNBQUEscUVBQUEsUUFBQTtBQUFBLGVBQWlCLElBQUEsT0FBQSxJQUFBLFdBQXNCLEtBQUssT0FBSSxDQUFBLE1BQUE7TUFBVyxDQUFBO0FBTjdELE1BQUEsMkJBQUEsRUFTRTtBQUdKLE1BQUEsNkJBQUEsR0FBQSxrQkFBQSxDQUFBLEVBQXlFLElBQUEsV0FBQTtBQUM1RCxNQUFBLHFCQUFBLEVBQUE7O0FBQXNDLE1BQUEsMkJBQUE7QUFDakQsTUFBQSw2QkFBQSxJQUFBLFNBQUEsQ0FBQTtBQUEwRCxNQUFBLHlCQUFBLGlCQUFBLFNBQUEsc0VBQUEsUUFBQTtBQUFBLGVBQWlCLElBQUEsZ0JBQUEsSUFBQSxNQUFBO01BQTJCLENBQUE7QUFBdEcsTUFBQSwyQkFBQSxFQUErSDtBQUdqSSxNQUFBLDZCQUFBLElBQUEsa0JBQUEsQ0FBQSxFQUF5RSxJQUFBLFdBQUE7QUFDNUQsTUFBQSxxQkFBQSxFQUFBOztBQUF1QyxNQUFBLDJCQUFBO0FBQ2xELE1BQUEsNkJBQUEsSUFBQSxZQUFBLENBQUE7QUFBZ0QsTUFBQSx5QkFBQSxpQkFBQSxTQUFBLHlFQUFBLFFBQUE7QUFBQSxlQUFpQixJQUFBLE1BQUEsSUFBQSxNQUFBO01BQWlCLENBQUE7QUFBZSxNQUFBLDJCQUFBLEVBQVc7QUFHOUcsTUFBQSxrQ0FBQSxJQUFBLHNEQUFBLEdBQUEsR0FBQSxLQUFBLENBQUE7QUFJQSxNQUFBLDZCQUFBLElBQUEsT0FBQSxDQUFBLEVBQTJDLElBQUEsVUFBQSxDQUFBO0FBQ0EsTUFBQSx5QkFBQSxTQUFBLFNBQUEsaUVBQUE7QUFBQSxlQUFTLElBQUEsTUFBQTtNQUFPLENBQUE7QUFBRSxNQUFBLHFCQUFBLEVBQUE7O0FBQTJDLE1BQUEsMkJBQUE7QUFDdEcsTUFBQSw2QkFBQSxJQUFBLFVBQUEsQ0FBQTtBQUNFLE1BQUEsa0NBQUEsSUFBQSxzREFBQSxHQUFBLEdBQUEsZUFBQSxFQUFBLEVBQW9CLElBQUEsc0RBQUEsR0FBQSxDQUFBO0FBQ3RCLE1BQUEsMkJBQUEsRUFBUyxFQUNMLEVBQ0Q7OztBQXZDUCxNQUFBLHlCQUFBLFNBQUEsMEJBQUEsR0FBQSxJQUFBLHdCQUFBLENBQUEsRUFBOEMsWUFBQSwwQkFBQSxHQUFBLElBQUEsMkJBQUEsQ0FBQTtBQU0vQixNQUFBLHdCQUFBLENBQUE7QUFBQSxNQUFBLGdDQUFBLDBCQUFBLEdBQUEsSUFBQSwrQkFBQSxDQUFBO0FBTVQsTUFBQSx3QkFBQSxDQUFBO0FBQUEsTUFBQSx5QkFBQSxXQUFBLElBQUEsT0FBQSxDQUFBO0FBUVMsTUFBQSx3QkFBQSxDQUFBO0FBQUEsTUFBQSxnQ0FBQSwwQkFBQSxJQUFBLElBQUEsb0JBQUEsQ0FBQTtBQUNpQixNQUFBLHdCQUFBLENBQUE7QUFBQSxNQUFBLHlCQUFBLFdBQUEsSUFBQSxnQkFBQSxDQUFBO0FBSWpCLE1BQUEsd0JBQUEsQ0FBQTtBQUFBLE1BQUEsZ0NBQUEsMEJBQUEsSUFBQSxJQUFBLHFCQUFBLENBQUE7QUFDaUIsTUFBQSx3QkFBQSxDQUFBO0FBQUEsTUFBQSx5QkFBQSxXQUFBLElBQUEsTUFBQSxDQUFBO0FBRzlCLE1BQUEsd0JBQUE7QUFBQSxNQUFBLDRCQUFBLElBQUEsYUFBQSxJQUFBLEtBQUEsRUFBQTtBQUs2RCxNQUFBLHdCQUFBLENBQUE7QUFBQSxNQUFBLGdDQUFBLDBCQUFBLElBQUEsSUFBQSx5QkFBQSxDQUFBO0FBQ0wsTUFBQSx3QkFBQSxDQUFBO0FBQUEsTUFBQSx5QkFBQSxZQUFBLElBQUEsV0FBQSxDQUFBO0FBQ3BELE1BQUEsd0JBQUE7QUFBQSxNQUFBLDRCQUFBLElBQUEsV0FBQSxJQUFBLEtBQUEsRUFBQTs7O0lEakJKQztJQUFXO0lBQUE7SUFBQTtJQUFBO0lBQUE7SUFBQTtJQUFBO0lBQUE7SUFBQTtJQUFBO0lBQUE7SUFBQTtJQUFBO0lBQUE7SUFBQTtJQUFBO0lBQUE7SUFBQTtJQUFBO0lBQUE7SUFBQTtJQUFBO0lBQUE7SUFDWEM7SUFBZTtJQUFBO0lBQUE7SUFBQTtJQUFBO0lBQ2ZDO0lBQWtCO0lBQUE7SUFBQTtJQUFBO0lBQUE7SUFBQTtJQUNsQkM7SUFBYztJQUFBO0lBQUE7SUFDZEM7SUFBd0I7SUFFeEI7SUFEQUM7RUFBYSxHQUFBLFFBQUEsQ0FBQSxnaUJBQUEsRUFBQSxDQUFBOzs7Z0ZBTUosOEJBQTRCLENBQUE7VUFkeENDO3VCQUNXLHVDQUFxQyxTQUN0QztNQUNQTjtNQUNBQztNQUNBQztNQUNBQztNQUNBQztNQUNBQztNQUNBO09BQ0QsVUFBQTs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0dBQUEsUUFBQSxDQUFBLG1rQkFBQSxFQUFBLENBQUE7Ozs7aUZBSVUsOEJBQTRCLEVBQUEsV0FBQSxnQ0FBQSxVQUFBLDJHQUFBLFlBQUEsR0FBQSxDQUFBO0FBQUEsR0FBQTs7Ozs7OzsrREFBNUIsOEJBQTRCLEVBQUEsU0FBQSxDQUFBRSxLQUFBQyxLQUFBQyxLQUFBQyxLQUFBQyxLQUFBQyxLQUFBQyxLQUFBQyxHQUFBLEdBQUEsQ0FBQWQsY0FBQUMsa0JBQUFDLHFCQUFBQyxpQkFBQUMsMkJBQUEsaUJBQUFDLGdCQUFBQyxVQUFBLEdBQUEsYUFBQSxFQUFBLENBQUE7RUFBQTtBQUFBLEdBQUEsT0FBQSxjQUFBLGVBQUEsY0FBQSxxQ0FBQSxLQUFBLElBQUEsQ0FBQTtBQUFBLEdBQUEsT0FBQSxjQUFBLGVBQUEsZUFBQSxZQUFBLE9BQUEsWUFBQSxJQUFBLEdBQUEsNEJBQUEsT0FBQSxFQUFBLE9BQUEsTUFBQSxxQ0FBQSxFQUFBLFNBQUEsQ0FBQTtBQUFBLEdBQUE7OztBRS9CekMsU0FBUyxhQUFBUyxZQUFXLFVBQUFDLFNBQVEsVUFBQUMsZUFBYztBQUMxQyxTQUFTLGVBQUFDLG9CQUFtQjtBQUM1QixTQUFTLG1CQUFBQyx3QkFBdUI7QUFDaEMsU0FBUyxtQkFBQUMsa0JBQWlCLGdCQUFBQyxxQkFBb0I7QUFDOUMsU0FBUyxzQkFBQUMsMkJBQTBCO0FBQ25DLFNBQVMsa0JBQUFDLHVCQUFzQjtBQUMvQixTQUFTLDRCQUFBQyxpQ0FBZ0M7QUFDekMsU0FBUyxpQkFBQUMsc0JBQXFCO0FBQzlCLFNBQVMsWUFBQUMsaUJBQWdCOzs7Ozs7Ozs7Ozs7QUNEbkIsSUFBQSw2QkFBQSxHQUFBLGtCQUFBLENBQUEsRUFBd0UsR0FBQSxXQUFBO0FBQzNELElBQUEscUJBQUEsQ0FBQTs7QUFBb0MsSUFBQSwyQkFBQTtBQUMvQyxJQUFBLDZCQUFBLEdBQUEsU0FBQSxDQUFBO0FBTUUsSUFBQSx5QkFBQSxpQkFBQSxTQUFBLHdFQUFBLFFBQUE7QUFBQSxNQUFBLDRCQUFBLEdBQUE7QUFBQSxZQUFBLFNBQUEsNEJBQUE7QUFBQSxhQUFBLDBCQUFpQixPQUFBLElBQUEsSUFBQSxNQUFBLENBQWU7SUFBQSxDQUFBO0FBTmxDLElBQUEsMkJBQUEsRUFTRTs7OztBQVZTLElBQUEsd0JBQUEsQ0FBQTtBQUFBLElBQUEsZ0NBQUEsMEJBQUEsR0FBQSxHQUFBLGtCQUFBLENBQUE7QUFNVCxJQUFBLHdCQUFBLENBQUE7QUFBQSxJQUFBLHlCQUFBLFdBQUEsT0FBQSxJQUFBLENBQUE7Ozs7OztBQU9KLElBQUEsNkJBQUEsR0FBQSxrQkFBQSxDQUFBLEVBQXdFLEdBQUEsV0FBQTtBQUMzRCxJQUFBLHFCQUFBLENBQUE7O0FBQXdDLElBQUEsMkJBQUE7QUFDbkQsSUFBQSw2QkFBQSxHQUFBLFNBQUEsQ0FBQTtBQU1FLElBQUEseUJBQUEsaUJBQUEsU0FBQSx3RUFBQSxRQUFBO0FBQUEsTUFBQSw0QkFBQSxHQUFBO0FBQUEsWUFBQSxTQUFBLDRCQUFBO0FBQUEsYUFBQSwwQkFBaUIsT0FBQSxPQUFBLElBQUEsTUFBQSxDQUFrQjtJQUFBLENBQUE7QUFOckMsSUFBQSwyQkFBQSxFQVNFO0FBR0osSUFBQSw2QkFBQSxHQUFBLGtCQUFBLENBQUEsRUFBd0UsR0FBQSxXQUFBO0FBQzNELElBQUEscUJBQUEsQ0FBQTs7QUFBNEMsSUFBQSwyQkFBQTtBQUN2RCxJQUFBLDZCQUFBLEdBQUEsU0FBQSxFQUFBO0FBTUUsSUFBQSx5QkFBQSxpQkFBQSxTQUFBLHdFQUFBLFFBQUE7QUFBQSxNQUFBLDRCQUFBLEdBQUE7QUFBQSxZQUFBLFNBQUEsNEJBQUE7QUFBQSxhQUFBLDBCQUFpQixPQUFBLFdBQUEsSUFBQSxNQUFBLENBQXNCO0lBQUEsQ0FBQTtBQU56QyxJQUFBLDJCQUFBLEVBU0U7Ozs7QUF4QlMsSUFBQSx3QkFBQSxDQUFBO0FBQUEsSUFBQSxnQ0FBQSwwQkFBQSxHQUFBLEdBQUEsc0JBQUEsQ0FBQTtBQU1ULElBQUEsd0JBQUEsQ0FBQTtBQUFBLElBQUEseUJBQUEsV0FBQSxPQUFBLE9BQUEsQ0FBQTtBQVFTLElBQUEsd0JBQUEsQ0FBQTtBQUFBLElBQUEsZ0NBQUEsMEJBQUEsR0FBQSxHQUFBLDBCQUFBLENBQUE7QUFNVCxJQUFBLHdCQUFBLENBQUE7QUFBQSxJQUFBLHlCQUFBLFdBQUEsT0FBQSxXQUFBLENBQUE7Ozs7O0FBU0osSUFBQSw2QkFBQSxHQUFBLEtBQUEsQ0FBQTtBQUFzQyxJQUFBLHFCQUFBLENBQUE7QUFBb0IsSUFBQSwyQkFBQTs7OztBQUFwQixJQUFBLHdCQUFBO0FBQUEsSUFBQSxnQ0FBQSxPQUFBLGFBQUEsQ0FBQTs7Ozs7QUFTbEMsSUFBQSx3QkFBQSxHQUFBLGVBQUEsQ0FBQTs7Ozs7QUFFQSxJQUFBLHFCQUFBLENBQUE7Ozs7QUFBQSxJQUFBLGlDQUFBLEtBQUEsMEJBQUEsR0FBQSxHQUFBLHFCQUFBLEdBQUEsR0FBQTs7O0FEbENKLElBQU8sb0JBQVAsTUFBTyxtQkFBaUI7RUFDWCxZQUFZQyxRQUFPQyxhQUF3QztFQUMzRCxrQkFBa0JELFFBQU8sZUFBZTtFQUN0QyxPQUFPQSxRQUE4QkUsZ0JBQWU7RUFFcEQsTUFBTUMsUUFBTyxJQUFFLEdBQUEsWUFBQSxDQUFBLEVBQUEsV0FBQSxNQUFBLENBQUEsSUFBQSxDQUFBLENBQUE7RUFDZixTQUFTQSxRQUFPLElBQUUsR0FBQSxZQUFBLENBQUEsRUFBQSxXQUFBLFNBQUEsQ0FBQSxJQUFBLENBQUEsQ0FBQTtFQUNsQixhQUFhQSxRQUFPLElBQUUsR0FBQSxZQUFBLENBQUEsRUFBQSxXQUFBLGFBQUEsQ0FBQSxJQUFBLENBQUEsQ0FBQTtFQUN0QixhQUFhQSxRQUFPLE9BQUssR0FBQSxZQUFBLENBQUEsRUFBQSxXQUFBLGFBQUEsQ0FBQSxJQUFBLENBQUEsQ0FBQTtFQUN6QixlQUFlQSxRQUFPLElBQUUsR0FBQSxZQUFBLENBQUEsRUFBQSxXQUFBLGVBQUEsQ0FBQSxJQUFBLENBQUEsQ0FBQTtFQUUzQyxRQUFLO0FBQ0gsU0FBSyxVQUFVLE1BQU0sS0FBSztFQUM1QjtFQUVBLFNBQU07QUFDSixRQUFJLEtBQUssV0FBVSxHQUFJO0FBQ3JCO0lBQ0Y7QUFFQSxTQUFLLGFBQWEsSUFBSSxFQUFFO0FBQ3hCLFNBQUssV0FBVyxJQUFJLElBQUk7QUFFeEIsVUFBTSxXQUFXLEtBQUssS0FBSyxTQUN2QixLQUFLLGdCQUFnQixVQUFVLEtBQUssSUFBRyxDQUFFLElBQ3pDLEtBQUssZ0JBQWdCLE9BQU8sS0FBSyxPQUFNLENBQUU7QUFFN0MsYUFDRyxLQUFLQyxVQUFTLE1BQU0sS0FBSyxXQUFXLElBQUksS0FBSyxDQUFDLENBQUMsRUFDL0MsVUFBVTtNQUNULE1BQU0sTUFBTSxLQUFLLFVBQVUsTUFBTSxJQUFJO01BQ3JDLE9BQU8sQ0FBQyxVQUFpQixLQUFLLGFBQWEsSUFBSSxNQUFNLE9BQU87S0FDN0Q7RUFDTDtFQUVBLFlBQVM7QUFDUCxRQUFJLEtBQUssS0FBSyxRQUFRO0FBQ3BCLGFBQU8sS0FBSyxJQUFHLEVBQUcsS0FBSSxFQUFHLFVBQVU7SUFDckM7QUFFQSxXQUNFLEtBQUssT0FBTSxFQUFHLEtBQUksRUFBRyxVQUFVLEtBQy9CLEtBQUssT0FBTSxNQUFPLEtBQUssV0FBVTtFQUVyQzs7cUNBNUNXLG9CQUFpQjtFQUFBOzZFQUFqQixvQkFBaUIsV0FBQSxDQUFBLENBQUEseUJBQUEsQ0FBQSxHQUFBLE9BQUEsSUFBQSxNQUFBLElBQUEsUUFBQSxDQUFBLENBQUEsR0FBQSxVQUFBLFNBQUEsVUFBQSxHQUFBLENBQUEsR0FBQSx1QkFBQSxHQUFBLFVBQUEsR0FBQSxDQUFBLGNBQUEsV0FBQSxHQUFBLDRCQUFBLEdBQUEsQ0FBQSxHQUFBLDRCQUFBLEdBQUEsQ0FBQSxHQUFBLDhCQUFBLEdBQUEsQ0FBQSxRQUFBLFVBQUEsc0JBQUEsSUFBQSxHQUFBLE9BQUEsR0FBQSxDQUFBLFFBQUEsVUFBQSxtQkFBQSxJQUFBLFNBQUEsV0FBQSxHQUFBLFVBQUEsR0FBQSxDQUFBLFlBQUEsSUFBQSxHQUFBLENBQUEsWUFBQSxJQUFBLFFBQUEsWUFBQSxhQUFBLFdBQUEsYUFBQSxLQUFBLFFBQUEsT0FBQSxZQUFBLElBQUEsR0FBQSxpQkFBQSxTQUFBLEdBQUEsQ0FBQSxZQUFBLElBQUEsUUFBQSxZQUFBLGFBQUEsV0FBQSxhQUFBLEtBQUEsUUFBQSxVQUFBLFlBQUEsSUFBQSxHQUFBLGlCQUFBLFNBQUEsR0FBQSxDQUFBLFlBQUEsSUFBQSxRQUFBLFlBQUEsYUFBQSxXQUFBLGFBQUEsS0FBQSxRQUFBLGNBQUEsWUFBQSxJQUFBLEdBQUEsaUJBQUEsU0FBQSxDQUFBLEdBQUEsVUFBQSxTQUFBLDJCQUFBLElBQUEsS0FBQTtBQUFBLFFBQUEsS0FBQSxHQUFBO0FDNUI5QixNQUFBLDZCQUFBLEdBQUEsNkJBQUEsQ0FBQTs7O0FBR0UsTUFBQSx5QkFBQSxVQUFBLFNBQUEseUVBQUE7QUFBQSxlQUFVLElBQUEsTUFBQTtNQUFPLENBQUE7QUFFakIsTUFBQSw2QkFBQSxHQUFBLFFBQUEsQ0FBQTtBQUFrQyxNQUFBLHlCQUFBLFlBQUEsU0FBQSxzREFBQTtBQUFBLGVBQVksSUFBQSxPQUFBO01BQVEsQ0FBQTtBQUNwRCxNQUFBLGtDQUFBLEdBQUEsMENBQUEsR0FBQSxHQUFBLGtCQUFBLENBQUEsRUFBbUIsR0FBQSwwQ0FBQSxJQUFBLENBQUE7QUE0Q25CLE1BQUEsa0NBQUEsR0FBQSwwQ0FBQSxHQUFBLEdBQUEsS0FBQSxDQUFBO0FBSUEsTUFBQSw2QkFBQSxHQUFBLE9BQUEsQ0FBQSxFQUEwQyxHQUFBLFVBQUEsQ0FBQTtBQUNDLE1BQUEseUJBQUEsU0FBQSxTQUFBLHFEQUFBO0FBQUEsZUFBUyxJQUFBLE1BQUE7TUFBTyxDQUFBO0FBQ3ZELE1BQUEscUJBQUEsQ0FBQTs7QUFDRixNQUFBLDJCQUFBO0FBQ0EsTUFBQSw2QkFBQSxJQUFBLFVBQUEsQ0FBQTtBQUNFLE1BQUEsa0NBQUEsSUFBQSwyQ0FBQSxHQUFBLEdBQUEsZUFBQSxDQUFBLEVBQW9CLElBQUEsMkNBQUEsR0FBQSxDQUFBO0FBS3RCLE1BQUEsMkJBQUEsRUFBUyxFQUNMLEVBQ0Q7OztBQWpFUCxNQUFBLHlCQUFBLFNBQUEsMEJBQUEsR0FBQSxHQUFBLElBQUEsS0FBQSxTQUFBLHVCQUFBLDBCQUFBLENBQUEsRUFBdUYsWUFBQSwwQkFBQSxHQUFBLEdBQUEsSUFBQSxLQUFBLFNBQUEsMEJBQUEsNkJBQUEsQ0FBQTtBQUtyRixNQUFBLHdCQUFBLENBQUE7QUFBQSxNQUFBLDRCQUFBLElBQUEsS0FBQSxTQUFBLElBQUEsQ0FBQTtBQTRDQSxNQUFBLHdCQUFBLENBQUE7QUFBQSxNQUFBLDRCQUFBLElBQUEsYUFBQSxJQUFBLElBQUEsRUFBQTtBQU1JLE1BQUEsd0JBQUEsQ0FBQTtBQUFBLE1BQUEsaUNBQUEsS0FBQSwwQkFBQSxJQUFBLElBQUEseUJBQUEsR0FBQSxHQUFBO0FBRW9ELE1BQUEsd0JBQUEsQ0FBQTtBQUFBLE1BQUEseUJBQUEsWUFBQSxDQUFBLElBQUEsVUFBQSxLQUFBLElBQUEsV0FBQSxDQUFBO0FBQ3BELE1BQUEsd0JBQUE7QUFBQSxNQUFBLDRCQUFBLElBQUEsV0FBQSxJQUFBLEtBQUEsRUFBQTs7O0lEMUNKQztJQUFXO0lBQUE7SUFBQTtJQUFBO0lBQUE7SUFBQTtJQUFBO0lBQUE7SUFBQTtJQUFBO0lBQUE7SUFBQTtJQUFBO0lBQUE7SUFBQTtJQUFBO0lBQUE7SUFBQTtJQUFBO0lBQUE7SUFBQTtJQUFBO0lBQUE7SUFDWEM7SUFBZTtJQUFBO0lBQUE7SUFBQTtJQUFBO0lBQ2ZDO0lBQWtCO0lBQUE7SUFBQTtJQUFBO0lBQUE7SUFBQTtJQUNsQkM7SUFBYztJQUFBO0lBQUE7SUFDZEM7SUFBd0I7SUFFeEI7SUFEQUM7RUFBYSxHQUFBLFFBQUEsQ0FBQSxpaEJBQUEsRUFBQSxDQUFBOzs7Z0ZBTUosbUJBQWlCLENBQUE7VUFkN0JDO3VCQUNXLDJCQUF5QixTQUMxQjtNQUNQTjtNQUNBQztNQUNBQztNQUNBQztNQUNBQztNQUNBQztNQUNBO09BQ0QsVUFBQTs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7R0FBQSxRQUFBLENBQUEsNGhCQUFBLEVBQUEsQ0FBQTs7OztpRkFJVSxtQkFBaUIsRUFBQSxXQUFBLHFCQUFBLFVBQUEsbUZBQUEsWUFBQSxHQUFBLENBQUE7QUFBQSxHQUFBOzs7Ozs7OytEQUFqQixtQkFBaUIsRUFBQSxTQUFBLENBQUFFLEtBQUFDLEtBQUFDLEtBQUFDLEtBQUFDLEtBQUFDLEtBQUFDLEtBQUFDLEdBQUEsR0FBQSxDQUFBZCxjQUFBQyxrQkFBQUMscUJBQUFDLGlCQUFBQywyQkFBQSxpQkFBQUMsZ0JBQUFDLFVBQUEsR0FBQSxhQUFBLEVBQUEsQ0FBQTtFQUFBO0FBQUEsR0FBQSxPQUFBLGNBQUEsZUFBQSxjQUFBLDBCQUFBLEtBQUEsSUFBQSxDQUFBO0FBQUEsR0FBQSxPQUFBLGNBQUEsZUFBQSxlQUFBLFlBQUEsT0FBQSxZQUFBLElBQUEsR0FBQSw0QkFBQSxPQUFBLEVBQUEsT0FBQSxNQUFBLDBCQUFBLEVBQUEsU0FBQSxDQUFBO0FBQUEsR0FBQTs7O0FFNUI5QixTQUFTLGdCQUFnQjtBQUN6QixTQUFTLGFBQUFTLFlBQVcsYUFBYTtBQUNqQyxTQUFTLGlCQUFBQyxzQkFBcUI7Ozs7O0FDaUN0QixJQUFBLGdDQUFBLEdBQUEsSUFBQSxFQUFJLEdBQUEsSUFBQTtBQUNFLElBQUEscUJBQUEsQ0FBQTs7QUFBc0QsSUFBQSw4QkFBQTtBQUMxRCxJQUFBLGdDQUFBLEdBQUEsSUFBQTtBQUFJLElBQUEscUJBQUEsQ0FBQTs7QUFBd0QsSUFBQSw4QkFBQTtBQUM1RCxJQUFBLGdDQUFBLEdBQUEsSUFBQTtBQUFJLElBQUEscUJBQUEsQ0FBQTtBQUFpQyxJQUFBLDhCQUFBO0FBQ3JDLElBQUEsZ0NBQUEsR0FBQSxJQUFBO0FBQUksSUFBQSxxQkFBQSxFQUFBO0FBQTZCLElBQUEsOEJBQUE7QUFDakMsSUFBQSxnQ0FBQSxJQUFBLElBQUE7QUFBSSxJQUFBLHFCQUFBLEVBQUE7QUFBZ0YsSUFBQSw4QkFBQTtBQUNwRixJQUFBLGdDQUFBLElBQUEsSUFBQTtBQUFJLElBQUEscUJBQUEsRUFBQTtBQUFnRixJQUFBLDhCQUFBO0FBQ3BGLElBQUEsZ0NBQUEsSUFBQSxJQUFBO0FBQUksSUFBQSxxQkFBQSxFQUFBO0FBQXNELElBQUEsOEJBQUEsRUFBSzs7Ozs7QUFOM0QsSUFBQSx3QkFBQSxDQUFBO0FBQUEsSUFBQSxnQ0FBQSwwQkFBQSxHQUFBLEdBQUEsZUFBQSxpQkFBQSxZQUFBLENBQUE7QUFDQSxJQUFBLHdCQUFBLENBQUE7QUFBQSxJQUFBLGdDQUFBLDBCQUFBLEdBQUEsSUFBQSxPQUFBLFVBQUEsZUFBQSxlQUFBLENBQUEsQ0FBQTtBQUNBLElBQUEsd0JBQUEsQ0FBQTtBQUFBLElBQUEsZ0NBQUEsZUFBQSxlQUFBO0FBQ0EsSUFBQSx3QkFBQSxDQUFBO0FBQUEsSUFBQSxnQ0FBQSxlQUFBLFdBQUE7QUFDQSxJQUFBLHdCQUFBLENBQUE7QUFBQSxJQUFBLGdDQUFBLGVBQUEsaUJBQUEsT0FBQSxZQUFBLGVBQUEsY0FBQSxJQUFBLFFBQUE7QUFDQSxJQUFBLHdCQUFBLENBQUE7QUFBQSxJQUFBLGdDQUFBLGVBQUEsaUJBQUEsT0FBQSxZQUFBLGVBQUEsY0FBQSxJQUFBLFFBQUE7QUFDQSxJQUFBLHdCQUFBLENBQUE7QUFBQSxJQUFBLGdDQUFBLE9BQUEsWUFBQSxlQUFBLHVCQUFBLENBQUE7OztBRDVCUixJQUFPLDZCQUFQLE1BQU8sNEJBQTBCO0VBQzVCLGVBQWUsTUFBTSxTQUFRLEdBQUEsWUFBQSxDQUFBLEVBQUEsV0FBQSxlQUFBLENBQUEsSUFBQSxDQUFBLENBQUE7RUFDN0IsVUFBVSxNQUFNLFNBQVEsR0FBQSxZQUFBLENBQUEsRUFBQSxXQUFBLFVBQUEsQ0FBQSxJQUFBLENBQUEsQ0FBQTtFQUN4QixhQUFhLE1BQU0sU0FBUSxHQUFBLFlBQUEsQ0FBQSxFQUFBLFdBQUEsYUFBQSxDQUFBLElBQUEsQ0FBQSxDQUFBO0VBQzNCLFdBQVcsTUFBTSxTQUFRLEdBQUEsWUFBQSxDQUFBLEVBQUEsV0FBQSxXQUFBLENBQUEsSUFBQSxDQUFBLENBQUE7RUFFbEMsWUFBWSxRQUFjO0FBQ3hCLFdBQU8sZUFBZSxRQUFRLEtBQUssU0FBUSxDQUFFO0VBQy9DO0VBRUEsVUFBVSxNQUE0QztBQUNwRCxXQUFPLHFCQUFxQixJQUFJO0VBQ2xDOztxQ0FaVyw2QkFBMEI7RUFBQTs2RUFBMUIsNkJBQTBCLFdBQUEsQ0FBQSxDQUFBLGtDQUFBLENBQUEsR0FBQSxRQUFBLEVBQUEsY0FBQSxDQUFBLEdBQUEsY0FBQSxHQUFBLFNBQUEsQ0FBQSxHQUFBLFNBQUEsR0FBQSxZQUFBLENBQUEsR0FBQSxZQUFBLEdBQUEsVUFBQSxDQUFBLEdBQUEsVUFBQSxFQUFBLEdBQUEsT0FBQSxJQUFBLE1BQUEsSUFBQSxRQUFBLENBQUEsQ0FBQSxHQUFBLGdCQUFBLEdBQUEsQ0FBQSxHQUFBLHdCQUFBLEdBQUEsQ0FBQSxHQUFBLHlCQUFBLEdBQUEsQ0FBQSxHQUFBLHVCQUFBLENBQUEsR0FBQSxVQUFBLFNBQUEsb0NBQUEsSUFBQSxLQUFBO0FBQUEsUUFBQSxLQUFBLEdBQUE7QUNkdkMsTUFBQSxnQ0FBQSxHQUFBLFdBQUEsQ0FBQSxFQUFpRixHQUFBLFVBQUEsQ0FBQSxFQUN4QyxHQUFBLElBQUE7QUFDakMsTUFBQSxxQkFBQSxDQUFBOztBQUF3QyxNQUFBLDhCQUFBO0FBQzVDLE1BQUEsZ0NBQUEsR0FBQSxHQUFBO0FBQUcsTUFBQSxxQkFBQSxDQUFBOzs7QUFBZ0YsTUFBQSw4QkFBQSxFQUFJO0FBR3pGLE1BQUEsZ0NBQUEsR0FBQSxXQUFBLENBQUEsRUFBeUMsSUFBQSxLQUFBLEVBQ2xDLElBQUEsTUFBQTtBQUNHLE1BQUEscUJBQUEsRUFBQTs7QUFBb0QsTUFBQSw4QkFBQTtBQUMxRCxNQUFBLGdDQUFBLElBQUEsUUFBQTtBQUFRLE1BQUEscUJBQUEsRUFBQTtBQUEyQyxNQUFBLDhCQUFBLEVBQVM7QUFFOUQsTUFBQSxnQ0FBQSxJQUFBLEtBQUEsRUFBSyxJQUFBLE1BQUE7QUFDRyxNQUFBLHFCQUFBLEVBQUE7O0FBQWlELE1BQUEsOEJBQUE7QUFDdkQsTUFBQSxnQ0FBQSxJQUFBLFFBQUE7QUFBUSxNQUFBLHFCQUFBLEVBQUE7QUFBd0MsTUFBQSw4QkFBQSxFQUFTO0FBRTNELE1BQUEsZ0NBQUEsSUFBQSxLQUFBLEVBQUssSUFBQSxNQUFBO0FBQ0csTUFBQSxxQkFBQSxFQUFBOztBQUFtRCxNQUFBLDhCQUFBO0FBQ3pELE1BQUEsZ0NBQUEsSUFBQSxRQUFBO0FBQVEsTUFBQSxxQkFBQSxFQUFBO0FBQTBDLE1BQUEsOEJBQUEsRUFBUyxFQUN2RDtBQUdSLE1BQUEsZ0NBQUEsSUFBQSxTQUFBLENBQUEsRUFBcUMsSUFBQSxPQUFBLEVBQzVCLElBQUEsSUFBQSxFQUNELElBQUEsSUFBQTtBQUNFLE1BQUEscUJBQUEsRUFBQTs7QUFBdUMsTUFBQSw4QkFBQTtBQUMzQyxNQUFBLGdDQUFBLElBQUEsSUFBQTtBQUFJLE1BQUEscUJBQUEsRUFBQTs7QUFBdUMsTUFBQSw4QkFBQTtBQUMzQyxNQUFBLGdDQUFBLElBQUEsSUFBQTtBQUFJLE1BQUEscUJBQUEsRUFBQTs7QUFBNEMsTUFBQSw4QkFBQTtBQUNoRCxNQUFBLGdDQUFBLElBQUEsSUFBQTtBQUFJLE1BQUEscUJBQUEsRUFBQTs7QUFBOEMsTUFBQSw4QkFBQTtBQUNsRCxNQUFBLGdDQUFBLElBQUEsSUFBQTtBQUFJLE1BQUEscUJBQUEsRUFBQTs7QUFBMkMsTUFBQSw4QkFBQTtBQUMvQyxNQUFBLGdDQUFBLElBQUEsSUFBQTtBQUFJLE1BQUEscUJBQUEsRUFBQTs7QUFBMkMsTUFBQSw4QkFBQTtBQUMvQyxNQUFBLGdDQUFBLElBQUEsSUFBQTtBQUFJLE1BQUEscUJBQUEsRUFBQTs7QUFBMEMsTUFBQSw4QkFBQSxFQUFLLEVBQ2hEO0FBRVAsTUFBQSxnQ0FBQSxJQUFBLE9BQUE7QUFDRSxNQUFBLCtCQUFBLElBQUEsNENBQUEsSUFBQSxJQUFBLE1BQUEsTUFBQSxVQUFBO0FBV0YsTUFBQSw4QkFBQSxFQUFRLEVBQ0Y7Ozs7QUE1Q0YsTUFBQSx3QkFBQSxDQUFBO0FBQUEsTUFBQSxnQ0FBQSwwQkFBQSxHQUFBLElBQUEsc0JBQUEsQ0FBQTtBQUNELE1BQUEsd0JBQUEsQ0FBQTtBQUFBLE1BQUEsaUNBQUEsSUFBQSwwQkFBQSxHQUFBLElBQUEseUJBQUEsR0FBQSxNQUFBLDBCQUFBLEdBQUEsSUFBQSxJQUFBLFdBQUEsR0FBQSxRQUFBLENBQUE7QUFLSyxNQUFBLHdCQUFBLENBQUE7QUFBQSxNQUFBLGdDQUFBLDBCQUFBLElBQUEsSUFBQSxrQ0FBQSxDQUFBO0FBQ0UsTUFBQSx3QkFBQSxDQUFBO0FBQUEsTUFBQSxnQ0FBQSxJQUFBLFlBQUEsSUFBQSxRQUFBLEVBQUEsY0FBQSxDQUFBO0FBR0YsTUFBQSx3QkFBQSxDQUFBO0FBQUEsTUFBQSxnQ0FBQSwwQkFBQSxJQUFBLElBQUEsK0JBQUEsQ0FBQTtBQUNFLE1BQUEsd0JBQUEsQ0FBQTtBQUFBLE1BQUEsZ0NBQUEsSUFBQSxZQUFBLElBQUEsUUFBQSxFQUFBLFdBQUEsQ0FBQTtBQUdGLE1BQUEsd0JBQUEsQ0FBQTtBQUFBLE1BQUEsZ0NBQUEsMEJBQUEsSUFBQSxJQUFBLGlDQUFBLENBQUE7QUFDRSxNQUFBLHdCQUFBLENBQUE7QUFBQSxNQUFBLGdDQUFBLElBQUEsWUFBQSxJQUFBLFFBQUEsRUFBQSxhQUFBLENBQUE7QUFPRixNQUFBLHdCQUFBLENBQUE7QUFBQSxNQUFBLGdDQUFBLDBCQUFBLElBQUEsSUFBQSxxQkFBQSxDQUFBO0FBQ0EsTUFBQSx3QkFBQSxDQUFBO0FBQUEsTUFBQSxnQ0FBQSwwQkFBQSxJQUFBLElBQUEscUJBQUEsQ0FBQTtBQUNBLE1BQUEsd0JBQUEsQ0FBQTtBQUFBLE1BQUEsZ0NBQUEsMEJBQUEsSUFBQSxJQUFBLDBCQUFBLENBQUE7QUFDQSxNQUFBLHdCQUFBLENBQUE7QUFBQSxNQUFBLGdDQUFBLDBCQUFBLElBQUEsSUFBQSw0QkFBQSxDQUFBO0FBQ0EsTUFBQSx3QkFBQSxDQUFBO0FBQUEsTUFBQSxnQ0FBQSwwQkFBQSxJQUFBLElBQUEseUJBQUEsQ0FBQTtBQUNBLE1BQUEsd0JBQUEsQ0FBQTtBQUFBLE1BQUEsZ0NBQUEsMEJBQUEsSUFBQSxJQUFBLHlCQUFBLENBQUE7QUFDQSxNQUFBLHdCQUFBLENBQUE7QUFBQSxNQUFBLGdDQUFBLDBCQUFBLElBQUEsSUFBQSx3QkFBQSxDQUFBO0FBSU4sTUFBQSx3QkFBQSxDQUFBO0FBQUEsTUFBQSx5QkFBQSxJQUFBLGFBQUEsQ0FBYzs7b0JEeEJSLFVBQVVDLGNBQWEsR0FBQSxRQUFBLENBQUEseXpDQUFBLEVBQUEsQ0FBQTs7O2dGQUl0Qiw0QkFBMEIsQ0FBQTtVQU50Q0M7dUJBQ1csb0NBQWtDLFNBQ25DLENBQUMsVUFBVUQsY0FBYSxHQUFDLFVBQUE7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztHQUFBLFFBQUEsQ0FBQSxxbUNBQUEsRUFBQSxDQUFBOzs7O2lGQUl2Qiw0QkFBMEIsRUFBQSxXQUFBLDhCQUFBLFVBQUEscUdBQUEsWUFBQSxHQUFBLENBQUE7QUFBQSxHQUFBOzs7Ozs7OytEQUExQiw0QkFBMEIsRUFBQSxTQUFBLENBQUFFLEdBQUEsR0FBQSxDQUFBLFVBQUFGLGdCQUFBQyxVQUFBLEdBQUEsYUFBQSxFQUFBLENBQUE7RUFBQTtBQUFBLEdBQUEsT0FBQSxjQUFBLGVBQUEsY0FBQSxtQ0FBQSxLQUFBLElBQUEsQ0FBQTtBQUFBLEdBQUEsT0FBQSxjQUFBLGVBQUEsZUFBQSxZQUFBLE9BQUEsWUFBQSxJQUFBLEdBQUEsNEJBQUEsT0FBQSxFQUFBLE9BQUEsTUFBQSxtQ0FBQSxFQUFBLFNBQUEsQ0FBQTtBQUFBLEdBQUE7OztBRWR2QyxTQUFTLGFBQUFFLFlBQVcsVUFBQUMsU0FBUSxVQUFBQyxlQUFjO0FBQzFDLFNBQVMsZUFBQUMsb0JBQW1CO0FBQzVCLFNBQVMsbUJBQUFDLHdCQUF1QjtBQUNoQyxTQUFTLG1CQUFBQyxrQkFBaUIsZ0JBQUFDLHFCQUFvQjtBQUM5QyxTQUFTLHNCQUFBQywyQkFBMEI7QUFDbkMsU0FBUyxrQkFBQUMsdUJBQXNCO0FBQy9CLFNBQVMsNEJBQUFDLGlDQUFnQztBQUN6QyxTQUFTLGlCQUFBQyxzQkFBcUI7QUFDOUIsU0FBUyxZQUFBQyxpQkFBZ0I7Ozs7Ozs7Ozs7O0FDNkJuQixJQUFBLDZCQUFBLEdBQUEsS0FBQSxDQUFBO0FBQXVDLElBQUEscUJBQUEsQ0FBQTtBQUFvQixJQUFBLDJCQUFBOzs7O0FBQXBCLElBQUEsd0JBQUE7QUFBQSxJQUFBLGdDQUFBLE9BQUEsYUFBQSxDQUFBOzs7OztBQU1oQixJQUFBLHdCQUFBLEdBQUEsZUFBQSxFQUFBOzs7OztBQUFvRCxJQUFBLHFCQUFBLENBQUE7Ozs7QUFBQSxJQUFBLGlDQUFBLEtBQUEsMEJBQUEsR0FBQSxHQUFBLDRCQUFBLEdBQUEsR0FBQTs7O0FEWjNFLElBQU8sMkJBQVAsTUFBTywwQkFBd0I7RUFDbEIsWUFBWUMsUUFBT0MsYUFBZ0U7RUFDbkYsa0JBQWtCRCxRQUFPLGVBQWU7RUFDdEMsT0FBT0EsUUFBcUNFLGdCQUFlO0VBRTNELFNBQVNDLFFBQXNCLE1BQUksR0FBQSxZQUFBLENBQUEsRUFBQSxXQUFBLFNBQUEsQ0FBQSxJQUFBLENBQUEsQ0FBQTtFQUNuQyxrQkFBa0JBLFNBQU8sb0JBQUksS0FBSSxHQUFHLFlBQVcsRUFBRyxNQUFNLEdBQUcsRUFBRSxHQUFDLEdBQUEsWUFBQSxDQUFBLEVBQUEsV0FBQSxrQkFBQSxDQUFBLElBQUEsQ0FBQSxDQUFBO0VBQzlELFNBQVNBLFFBQU8sSUFBRSxHQUFBLFlBQUEsQ0FBQSxFQUFBLFdBQUEsU0FBQSxDQUFBLElBQUEsQ0FBQSxDQUFBO0VBQ2xCLFFBQVFBLFFBQU8sSUFBRSxHQUFBLFlBQUEsQ0FBQSxFQUFBLFdBQUEsUUFBQSxDQUFBLElBQUEsQ0FBQSxDQUFBO0VBQ2pCLGFBQWFBLFFBQU8sT0FBSyxHQUFBLFlBQUEsQ0FBQSxFQUFBLFdBQUEsYUFBQSxDQUFBLElBQUEsQ0FBQSxDQUFBO0VBQ3pCLGVBQWVBLFFBQU8sSUFBRSxHQUFBLFlBQUEsQ0FBQSxFQUFBLFdBQUEsZUFBQSxDQUFBLElBQUEsQ0FBQSxDQUFBO0VBRTNDLFFBQUs7QUFDSCxTQUFLLFVBQVUsTUFBTSxFQUFFLE9BQU8sTUFBSyxDQUFFO0VBQ3ZDO0VBRUEsU0FBTTtBQUNKLFVBQU0sU0FBUyxLQUFLLE9BQU07QUFFMUIsUUFBSSxLQUFLLFdBQVUsS0FBTSxVQUFVLFFBQVEsVUFBVSxLQUFLLENBQUMsS0FBSyxPQUFNLEVBQUcsS0FBSSxHQUFJO0FBQy9FO0lBQ0Y7QUFFQSxRQUFJLFNBQVMsS0FBSyxLQUFLLGdCQUFnQjtBQUNyQyxXQUFLLGFBQWEsSUFBSSx5REFBeUQ7QUFDL0U7SUFDRjtBQUVBLFNBQUssV0FBVyxJQUFJLElBQUk7QUFDeEIsU0FBSyxhQUFhLElBQUksRUFBRTtBQUV4QixTQUFLLGdCQUNGLGlCQUFpQjtNQUNoQjtNQUNBLGlCQUFpQixLQUFLLGdCQUFlO01BQ3JDLFFBQVEsS0FBSyxPQUFNLEVBQUcsS0FBSTtNQUMxQixPQUFPLEtBQUssTUFBSyxFQUFHLEtBQUksS0FBTTtLQUMvQixFQUNBLEtBQUtDLFVBQVMsTUFBTSxLQUFLLFdBQVcsSUFBSSxLQUFLLENBQUMsQ0FBQyxFQUMvQyxVQUFVO01BQ1QsTUFBTSxNQUFNLEtBQUssVUFBVSxNQUFNLEVBQUUsT0FBTyxLQUFJLENBQUU7TUFDaEQsT0FBTyxDQUFDLFVBQWlCLEtBQUssYUFBYSxJQUFJLE1BQU0sT0FBTztLQUM3RDtFQUNMOztxQ0EzQ1csMkJBQXdCO0VBQUE7NkVBQXhCLDJCQUF3QixXQUFBLENBQUEsQ0FBQSxnQ0FBQSxDQUFBLEdBQUEsT0FBQSxJQUFBLE1BQUEsSUFBQSxRQUFBLENBQUEsQ0FBQSxHQUFBLFVBQUEsU0FBQSxVQUFBLEdBQUEsQ0FBQSxHQUFBLHdCQUFBLEdBQUEsVUFBQSxHQUFBLENBQUEsY0FBQSxXQUFBLEdBQUEsNkJBQUEsR0FBQSxDQUFBLFlBQUEsSUFBQSxRQUFBLFVBQUEsT0FBQSxRQUFBLFFBQUEsUUFBQSxRQUFBLFVBQUEsWUFBQSxJQUFBLEdBQUEsaUJBQUEsT0FBQSxTQUFBLEdBQUEsQ0FBQSxZQUFBLElBQUEsUUFBQSxRQUFBLFFBQUEsUUFBQSxZQUFBLElBQUEsR0FBQSxpQkFBQSxTQUFBLEdBQUEsQ0FBQSxZQUFBLElBQUEsUUFBQSxVQUFBLFlBQUEsSUFBQSxHQUFBLGlCQUFBLFNBQUEsR0FBQSxDQUFBLFlBQUEsSUFBQSxRQUFBLEtBQUEsUUFBQSxTQUFBLEdBQUEsaUJBQUEsU0FBQSxHQUFBLENBQUEsR0FBQSw2QkFBQSxHQUFBLENBQUEsR0FBQSwrQkFBQSxHQUFBLENBQUEsUUFBQSxVQUFBLHNCQUFBLElBQUEsR0FBQSxPQUFBLEdBQUEsQ0FBQSxRQUFBLFVBQUEsbUJBQUEsSUFBQSxTQUFBLFdBQUEsR0FBQSxVQUFBLEdBQUEsQ0FBQSxZQUFBLElBQUEsQ0FBQSxHQUFBLFVBQUEsU0FBQSxrQ0FBQSxJQUFBLEtBQUE7QUFBQSxRQUFBLEtBQUEsR0FBQTtBQy9CckMsTUFBQSw2QkFBQSxHQUFBLDZCQUFBLENBQUE7OztBQUdFLE1BQUEseUJBQUEsVUFBQSxTQUFBLGdGQUFBO0FBQUEsZUFBVSxJQUFBLE1BQUE7TUFBTyxDQUFBO0FBRWpCLE1BQUEsNkJBQUEsR0FBQSxRQUFBLENBQUE7QUFBbUMsTUFBQSx5QkFBQSxZQUFBLFNBQUEsNkRBQUE7QUFBQSxlQUFZLElBQUEsT0FBQTtNQUFRLENBQUE7QUFDckQsTUFBQSw2QkFBQSxHQUFBLGtCQUFBLENBQUEsRUFBeUUsR0FBQSxXQUFBO0FBQzVELE1BQUEscUJBQUEsQ0FBQTs7QUFBd0MsTUFBQSwyQkFBQTtBQUNuRCxNQUFBLDZCQUFBLEdBQUEsU0FBQSxDQUFBO0FBT0UsTUFBQSx5QkFBQSxpQkFBQSxTQUFBLGlFQUFBLFFBQUE7QUFBQSxlQUFpQixJQUFBLE9BQUEsSUFBQSxXQUFzQixLQUFLLE9BQUksQ0FBQSxNQUFBO01BQVcsQ0FBQTtBQVA3RCxNQUFBLDJCQUFBLEVBVUU7QUFHSixNQUFBLDZCQUFBLEdBQUEsa0JBQUEsQ0FBQSxFQUF5RSxJQUFBLFdBQUE7QUFDNUQsTUFBQSxxQkFBQSxFQUFBOztBQUFzQyxNQUFBLDJCQUFBO0FBQ2pELE1BQUEsNkJBQUEsSUFBQSxTQUFBLENBQUE7QUFBMEQsTUFBQSx5QkFBQSxpQkFBQSxTQUFBLGtFQUFBLFFBQUE7QUFBQSxlQUFpQixJQUFBLGdCQUFBLElBQUEsTUFBQTtNQUEyQixDQUFBO0FBQXRHLE1BQUEsMkJBQUEsRUFBK0g7QUFHakksTUFBQSw2QkFBQSxJQUFBLGtCQUFBLENBQUEsRUFBeUUsSUFBQSxXQUFBO0FBQzVELE1BQUEscUJBQUEsRUFBQTs7QUFBd0MsTUFBQSwyQkFBQTtBQUNuRCxNQUFBLDZCQUFBLElBQUEsU0FBQSxDQUFBO0FBQXFDLE1BQUEseUJBQUEsaUJBQUEsU0FBQSxrRUFBQSxRQUFBO0FBQUEsZUFBaUIsSUFBQSxPQUFBLElBQUEsTUFBQTtNQUFrQixDQUFBO0FBQXhFLE1BQUEsMkJBQUEsRUFBbUc7QUFHckcsTUFBQSw2QkFBQSxJQUFBLGtCQUFBLENBQUEsRUFBeUUsSUFBQSxXQUFBO0FBQzVELE1BQUEscUJBQUEsRUFBQTs7QUFBdUMsTUFBQSwyQkFBQTtBQUNsRCxNQUFBLDZCQUFBLElBQUEsWUFBQSxDQUFBO0FBQWdELE1BQUEseUJBQUEsaUJBQUEsU0FBQSxxRUFBQSxRQUFBO0FBQUEsZUFBaUIsSUFBQSxNQUFBLElBQUEsTUFBQTtNQUFpQixDQUFBO0FBQWUsTUFBQSwyQkFBQSxFQUFXO0FBRzlHLE1BQUEsa0NBQUEsSUFBQSxrREFBQSxHQUFBLEdBQUEsS0FBQSxDQUFBO0FBSUEsTUFBQSw2QkFBQSxJQUFBLE9BQUEsQ0FBQSxFQUEyQyxJQUFBLFVBQUEsQ0FBQTtBQUNBLE1BQUEseUJBQUEsU0FBQSxTQUFBLDZEQUFBO0FBQUEsZUFBUyxJQUFBLE1BQUE7TUFBTyxDQUFBO0FBQUUsTUFBQSxxQkFBQSxFQUFBOztBQUEyQyxNQUFBLDJCQUFBO0FBQ3RHLE1BQUEsNkJBQUEsSUFBQSxVQUFBLEVBQUE7QUFDRSxNQUFBLGtDQUFBLElBQUEsa0RBQUEsR0FBQSxHQUFBLGVBQUEsRUFBQSxFQUFvQixJQUFBLGtEQUFBLEdBQUEsQ0FBQTtBQUN0QixNQUFBLDJCQUFBLEVBQVMsRUFDTCxFQUNEOzs7QUE3Q1AsTUFBQSx5QkFBQSxTQUFBLDBCQUFBLEdBQUEsSUFBQSwyQkFBQSxDQUFBLEVBQWlELFlBQUEsMEJBQUEsR0FBQSxJQUFBLDhCQUFBLENBQUE7QUFNbEMsTUFBQSx3QkFBQSxDQUFBO0FBQUEsTUFBQSxnQ0FBQSwwQkFBQSxHQUFBLElBQUEsc0JBQUEsQ0FBQTtBQU1ULE1BQUEsd0JBQUEsQ0FBQTtBQUFBLE1BQUEseUJBQUEsT0FBQSxJQUFBLEtBQUEsY0FBQSxFQUEyQixXQUFBLElBQUEsT0FBQSxDQUFBO0FBU2xCLE1BQUEsd0JBQUEsQ0FBQTtBQUFBLE1BQUEsZ0NBQUEsMEJBQUEsSUFBQSxJQUFBLG9CQUFBLENBQUE7QUFDaUIsTUFBQSx3QkFBQSxDQUFBO0FBQUEsTUFBQSx5QkFBQSxXQUFBLElBQUEsZ0JBQUEsQ0FBQTtBQUlqQixNQUFBLHdCQUFBLENBQUE7QUFBQSxNQUFBLGdDQUFBLDBCQUFBLElBQUEsSUFBQSxzQkFBQSxDQUFBO0FBQ0ssTUFBQSx3QkFBQSxDQUFBO0FBQUEsTUFBQSx5QkFBQSxXQUFBLElBQUEsT0FBQSxDQUFBO0FBSUwsTUFBQSx3QkFBQSxDQUFBO0FBQUEsTUFBQSxnQ0FBQSwwQkFBQSxJQUFBLElBQUEscUJBQUEsQ0FBQTtBQUNpQixNQUFBLHdCQUFBLENBQUE7QUFBQSxNQUFBLHlCQUFBLFdBQUEsSUFBQSxNQUFBLENBQUE7QUFHOUIsTUFBQSx3QkFBQTtBQUFBLE1BQUEsNEJBQUEsSUFBQSxhQUFBLElBQUEsS0FBQSxFQUFBO0FBSzZELE1BQUEsd0JBQUEsQ0FBQTtBQUFBLE1BQUEsZ0NBQUEsMEJBQUEsSUFBQSxJQUFBLHlCQUFBLENBQUE7QUFDTCxNQUFBLHdCQUFBLENBQUE7QUFBQSxNQUFBLHlCQUFBLFlBQUEsSUFBQSxXQUFBLENBQUE7QUFDcEQsTUFBQSx3QkFBQTtBQUFBLE1BQUEsNEJBQUEsSUFBQSxXQUFBLElBQUEsS0FBQSxFQUFBOzs7SUR2QkpDO0lBQVc7SUFBQTtJQUFBO0lBQUE7SUFBQTtJQUFBO0lBQUE7SUFBQTtJQUFBO0lBQUE7SUFBQTtJQUFBO0lBQUE7SUFBQTtJQUFBO0lBQUE7SUFBQTtJQUFBO0lBQUE7SUFBQTtJQUFBO0lBQUE7SUFBQTtJQUNYQztJQUFlO0lBQUE7SUFBQTtJQUFBO0lBQUE7SUFDZkM7SUFBa0I7SUFBQTtJQUFBO0lBQUE7SUFBQTtJQUFBO0lBQ2xCQztJQUFjO0lBQUE7SUFBQTtJQUNkQztJQUF3QjtJQUV4QjtJQURBQztFQUFhLEdBQUEsUUFBQSxDQUFBLDJoQkFBQSxFQUFBLENBQUE7OztnRkFNSiwwQkFBd0IsQ0FBQTtVQWRwQ0M7dUJBQ1csa0NBQWdDLFNBQ2pDO01BQ1BOO01BQ0FDO01BQ0FDO01BQ0FDO01BQ0FDO01BQ0FDO01BQ0E7T0FDRCxVQUFBOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7R0FBQSxRQUFBLENBQUEsb2pCQUFBLEVBQUEsQ0FBQTs7OztpRkFJVSwwQkFBd0IsRUFBQSxXQUFBLDRCQUFBLFVBQUEsaUdBQUEsWUFBQSxHQUFBLENBQUE7QUFBQSxHQUFBOzs7Ozs7OytEQUF4QiwwQkFBd0IsRUFBQSxTQUFBLENBQUFFLEtBQUFDLEtBQUFDLEtBQUFDLEtBQUFDLEtBQUFDLEtBQUFDLEtBQUFDLEdBQUEsR0FBQSxDQUFBZCxjQUFBQyxrQkFBQUMscUJBQUFDLGlCQUFBQywyQkFBQSxpQkFBQUMsZ0JBQUFDLFVBQUEsR0FBQSxhQUFBLEVBQUEsQ0FBQTtFQUFBO0FBQUEsR0FBQSxPQUFBLGNBQUEsZUFBQSxjQUFBLGlDQUFBLEtBQUEsSUFBQSxDQUFBO0FBQUEsR0FBQSxPQUFBLGNBQUEsZUFBQSxlQUFBLFlBQUEsT0FBQSxZQUFBLElBQUEsR0FBQSw0QkFBQSxPQUFBLEVBQUEsT0FBQSxNQUFBLGlDQUFBLEVBQUEsU0FBQSxDQUFBO0FBQUEsR0FBQTs7Ozs7Ozs7Ozs7Ozs7Ozs7aUJYOEI1QixHQUFHLEdBQUcsR0FBRyxHQUFHLEdBQUcsQ0FBQzs7Ozs7O0FBekJqQixJQUFBLDZCQUFBLEdBQUEsVUFBQSxFQUFBO0FBQW9FLElBQUEseUJBQUEsU0FBQSxTQUFBLDJEQUFBO0FBQUEsTUFBQSw0QkFBQSxHQUFBO0FBQUEsWUFBQSxTQUFBLDRCQUFBO0FBQUEsYUFBQSwwQkFBUyxPQUFBLHlCQUFBLENBQTBCO0lBQUEsQ0FBQTtBQUNyRyxJQUFBLDZCQUFBLEdBQUEsWUFBQSxDQUFBO0FBQThDLElBQUEscUJBQUEsR0FBQSxVQUFBO0FBQVEsSUFBQSwyQkFBQTtBQUN0RCxJQUFBLHFCQUFBLENBQUE7O0FBQ0YsSUFBQSwyQkFBQTs7O0FBREUsSUFBQSx3QkFBQSxDQUFBO0FBQUEsSUFBQSxpQ0FBQSxLQUFBLDBCQUFBLEdBQUEsR0FBQSxzQ0FBQSxHQUFBLEdBQUE7Ozs7O0FBaUJOLElBQUEsd0JBQUEsR0FBQSxvQkFBQSxFQUFBOzs7OztBQU9NLElBQUEsNkJBQUEsR0FBQSxPQUFBLEVBQUE7QUFDRSxJQUFBLHdCQUFBLEdBQUEsT0FBQSxFQUFBLEVBQTJDLEdBQUEsT0FBQSxFQUFBLEVBQ0MsR0FBQSxPQUFBLEVBQUE7QUFFOUMsSUFBQSwyQkFBQTs7Ozs7QUFOSixJQUFBLDZCQUFBLEdBQUEsT0FBQSxFQUFBO0FBQ0UsSUFBQSwrQkFBQSxHQUFBLHdDQUFBLEdBQUEsR0FBQSxPQUFBLElBQUEsdUNBQUE7QUFPRixJQUFBLDJCQUFBOzs7QUFQRSxJQUFBLHdCQUFBO0FBQUEsSUFBQSx5QkFBQSw4QkFBQSxHQUFBLEdBQUEsQ0FBQTs7Ozs7QUFTRixJQUFBLDZCQUFBLEdBQUEsT0FBQSxFQUFBLEVBQXlDLEdBQUEsWUFBQSxDQUFBO0FBQ08sSUFBQSxxQkFBQSxHQUFBLE1BQUE7QUFBSSxJQUFBLDJCQUFBO0FBQ2xELElBQUEsNkJBQUEsR0FBQSxHQUFBO0FBQUcsSUFBQSxxQkFBQSxDQUFBOzs7QUFBZ0gsSUFBQSwyQkFBQSxFQUFJOzs7O0FBQXBILElBQUEsd0JBQUEsQ0FBQTtBQUFBLElBQUEsZ0NBQUEsT0FBQSxZQUFBLElBQUEsMEJBQUEsR0FBQSxHQUFBLDhCQUFBLElBQUEsMEJBQUEsR0FBQSxHQUFBLDZCQUFBLENBQUE7Ozs7O0FBS0QsSUFBQSw2QkFBQSxHQUFBLFdBQUEsRUFBQSxFQUE4QyxHQUFBLE9BQUEsRUFBQSxFQUNQLEdBQUEsWUFBQSxFQUFBO0FBQ3NDLElBQUEscUJBQUEsQ0FBQTtBQUFlLElBQUEsMkJBQUEsRUFBVztBQUVyRyxJQUFBLDZCQUFBLEdBQUEsS0FBQSxFQUFBO0FBQStCLElBQUEscUJBQUEsQ0FBQTs7QUFBK0IsSUFBQSwyQkFBQTtBQUM5RCxJQUFBLDZCQUFBLEdBQUEsS0FBQSxFQUFBO0FBQStCLElBQUEscUJBQUEsQ0FBQTtBQUFnQixJQUFBLDJCQUFBLEVBQUk7Ozs7QUFId0IsSUFBQSx3QkFBQSxDQUFBO0FBQUEsSUFBQSxnQ0FBQSxRQUFBLElBQUE7QUFFNUMsSUFBQSx3QkFBQSxDQUFBO0FBQUEsSUFBQSxnQ0FBQSwwQkFBQSxHQUFBLEdBQUEsUUFBQSxRQUFBLENBQUE7QUFDQSxJQUFBLHdCQUFBLENBQUE7QUFBQSxJQUFBLGdDQUFBLFFBQUEsS0FBQTs7Ozs7QUFQckMsSUFBQSw2QkFBQSxHQUFBLE9BQUEsRUFBQTtBQUNFLElBQUEsK0JBQUEsR0FBQSx3Q0FBQSxHQUFBLEdBQUEsV0FBQSxJQUFBUyxXQUFBO0FBU0YsSUFBQSwyQkFBQTs7OztBQVRFLElBQUEsd0JBQUE7QUFBQSxJQUFBLHlCQUFBLE9BQUEsYUFBQSxDQUFjOzs7OztBQTZEUixJQUFBLDZCQUFBLEdBQUEsSUFBQSxFQUFJLEdBQUEsSUFBQTtBQUNFLElBQUEscUJBQUEsQ0FBQTtBQUF3QyxJQUFBLDJCQUFBO0FBQzVDLElBQUEsNkJBQUEsR0FBQSxJQUFBO0FBQUksSUFBQSxxQkFBQSxDQUFBOztBQUFzRCxJQUFBLDJCQUFBO0FBQzFELElBQUEsNkJBQUEsR0FBQSxJQUFBLEVBQUksR0FBQSxRQUFBLEVBQUE7QUFBa0MsSUFBQSxxQkFBQSxDQUFBOztBQUF3RCxJQUFBLDJCQUFBLEVBQU87QUFDckcsSUFBQSw2QkFBQSxJQUFBLElBQUE7QUFBSSxJQUFBLHFCQUFBLEVBQUE7QUFBaUMsSUFBQSwyQkFBQTtBQUNyQyxJQUFBLDZCQUFBLElBQUEsSUFBQTtBQUFJLElBQUEscUJBQUEsRUFBQTtBQUE2QixJQUFBLDJCQUFBO0FBQ2pDLElBQUEsNkJBQUEsSUFBQSxNQUFBLEVBQUE7QUFDRSxJQUFBLHFCQUFBLEVBQUE7QUFDRixJQUFBLDJCQUFBO0FBQ0EsSUFBQSw2QkFBQSxJQUFBLE1BQUEsRUFBQTtBQUNFLElBQUEscUJBQUEsRUFBQTtBQUNGLElBQUEsMkJBQUE7QUFDQSxJQUFBLDZCQUFBLElBQUEsTUFBQSxFQUFBO0FBQWtDLElBQUEscUJBQUEsRUFBQTtBQUFzRCxJQUFBLDJCQUFBO0FBQ3hGLElBQUEsNkJBQUEsSUFBQSxJQUFBO0FBQUksSUFBQSxxQkFBQSxFQUFBO0FBQW1DLElBQUEsMkJBQUEsRUFBSzs7Ozs7QUFaeEMsSUFBQSx3QkFBQSxDQUFBO0FBQUEsSUFBQSxpQ0FBQSxLQUFBLGVBQUEscUJBQUE7QUFDQSxJQUFBLHdCQUFBLENBQUE7QUFBQSxJQUFBLGdDQUFBLDBCQUFBLEdBQUEsR0FBQSxlQUFBLGlCQUFBLFlBQUEsQ0FBQTtBQUNrQyxJQUFBLHdCQUFBLENBQUE7QUFBQSxJQUFBLGdDQUFBLDBCQUFBLEdBQUEsSUFBQSxPQUFBLFVBQUEsZUFBQSxlQUFBLENBQUEsQ0FBQTtBQUNsQyxJQUFBLHdCQUFBLENBQUE7QUFBQSxJQUFBLGdDQUFBLGVBQUEsZUFBQTtBQUNBLElBQUEsd0JBQUEsQ0FBQTtBQUFBLElBQUEsZ0NBQUEsZUFBQSxXQUFBO0FBRUYsSUFBQSx3QkFBQSxDQUFBO0FBQUEsSUFBQSxpQ0FBQSxLQUFBLGVBQUEsaUJBQUEsT0FBQSxZQUFBLGVBQUEsY0FBQSxJQUFBLFVBQUEsR0FBQTtBQUdBLElBQUEsd0JBQUEsQ0FBQTtBQUFBLElBQUEsaUNBQUEsS0FBQSxlQUFBLGlCQUFBLE9BQUEsWUFBQSxlQUFBLGNBQUEsSUFBQSxVQUFBLEdBQUE7QUFFZ0MsSUFBQSx3QkFBQSxDQUFBO0FBQUEsSUFBQSxnQ0FBQSxPQUFBLFlBQUEsZUFBQSx1QkFBQSxDQUFBO0FBQzlCLElBQUEsd0JBQUEsQ0FBQTtBQUFBLElBQUEsZ0NBQUEsZUFBQSxpQkFBQTs7Ozs7QUFHTixJQUFBLDZCQUFBLEdBQUEsSUFBQSxFQUFJLEdBQUEsTUFBQSxFQUFBO0FBQzRDLElBQUEscUJBQUEsQ0FBQTs7QUFBd0MsSUFBQSwyQkFBQSxFQUFLOzs7QUFBN0MsSUFBQSx3QkFBQSxDQUFBO0FBQUEsSUFBQSxnQ0FBQSwwQkFBQSxHQUFBLEdBQUEsc0JBQUEsQ0FBQTs7Ozs7QUFsQ3hELElBQUEsNkJBQUEsR0FBQSxPQUFBLEVBQUEsRUFBaUMsR0FBQSxTQUFBLEVBQUEsRUFDRCxHQUFBLE9BQUEsRUFDckIsR0FBQSxJQUFBLEVBQ0QsR0FBQSxJQUFBO0FBQ0UsSUFBQSxxQkFBQSxDQUFBOztBQUFxQyxJQUFBLDJCQUFBO0FBQ3pDLElBQUEsNkJBQUEsR0FBQSxJQUFBO0FBQUksSUFBQSxxQkFBQSxDQUFBOztBQUF1QyxJQUFBLDJCQUFBO0FBQzNDLElBQUEsNkJBQUEsSUFBQSxJQUFBO0FBQUksSUFBQSxxQkFBQSxFQUFBOztBQUF1QyxJQUFBLDJCQUFBO0FBQzNDLElBQUEsNkJBQUEsSUFBQSxJQUFBO0FBQUksSUFBQSxxQkFBQSxFQUFBOztBQUE0QyxJQUFBLDJCQUFBO0FBQ2hELElBQUEsNkJBQUEsSUFBQSxJQUFBO0FBQUksSUFBQSxxQkFBQSxFQUFBOztBQUE4QyxJQUFBLDJCQUFBO0FBQ2xELElBQUEsNkJBQUEsSUFBQSxJQUFBO0FBQUksSUFBQSxxQkFBQSxFQUFBOztBQUEyQyxJQUFBLDJCQUFBO0FBQy9DLElBQUEsNkJBQUEsSUFBQSxJQUFBO0FBQUksSUFBQSxxQkFBQSxFQUFBOztBQUEyQyxJQUFBLDJCQUFBO0FBQy9DLElBQUEsNkJBQUEsSUFBQSxJQUFBO0FBQUksSUFBQSxxQkFBQSxFQUFBOztBQUEwQyxJQUFBLDJCQUFBO0FBQzlDLElBQUEsNkJBQUEsSUFBQSxJQUFBO0FBQUksSUFBQSxxQkFBQSxFQUFBOztBQUE2QyxJQUFBLDJCQUFBLEVBQUssRUFDbkQ7QUFFUCxJQUFBLDZCQUFBLElBQUEsT0FBQTtBQUNFLElBQUEsK0JBQUEsSUFBQSx5Q0FBQSxJQUFBLElBQUEsTUFBQSxNQUFBLFlBQUEsT0FBQSw4Q0FBQSxHQUFBLEdBQUEsSUFBQTtBQXFCRixJQUFBLDJCQUFBLEVBQVEsRUFDRjs7OztBQWxDRSxJQUFBLHdCQUFBLENBQUE7QUFBQSxJQUFBLGdDQUFBLDBCQUFBLEdBQUEsSUFBQSxtQkFBQSxDQUFBO0FBQ0EsSUFBQSx3QkFBQSxDQUFBO0FBQUEsSUFBQSxnQ0FBQSwwQkFBQSxHQUFBLElBQUEscUJBQUEsQ0FBQTtBQUNBLElBQUEsd0JBQUEsQ0FBQTtBQUFBLElBQUEsZ0NBQUEsMEJBQUEsSUFBQSxJQUFBLHFCQUFBLENBQUE7QUFDQSxJQUFBLHdCQUFBLENBQUE7QUFBQSxJQUFBLGdDQUFBLDBCQUFBLElBQUEsSUFBQSwwQkFBQSxDQUFBO0FBQ0EsSUFBQSx3QkFBQSxDQUFBO0FBQUEsSUFBQSxnQ0FBQSwwQkFBQSxJQUFBLElBQUEsNEJBQUEsQ0FBQTtBQUNBLElBQUEsd0JBQUEsQ0FBQTtBQUFBLElBQUEsZ0NBQUEsMEJBQUEsSUFBQSxJQUFBLHlCQUFBLENBQUE7QUFDQSxJQUFBLHdCQUFBLENBQUE7QUFBQSxJQUFBLGdDQUFBLDBCQUFBLElBQUEsSUFBQSx5QkFBQSxDQUFBO0FBQ0EsSUFBQSx3QkFBQSxDQUFBO0FBQUEsSUFBQSxnQ0FBQSwwQkFBQSxJQUFBLElBQUEsd0JBQUEsQ0FBQTtBQUNBLElBQUEsd0JBQUEsQ0FBQTtBQUFBLElBQUEsZ0NBQUEsMEJBQUEsSUFBQSxJQUFBLDJCQUFBLENBQUE7QUFJTixJQUFBLHdCQUFBLENBQUE7QUFBQSxJQUFBLHlCQUFBLE9BQUEscUJBQUEsQ0FBc0I7Ozs7O0FBNkI1QixJQUFBLHdCQUFBLEdBQUEsb0NBQUEsRUFBQTs7OztBQUNFLElBQUEseUJBQUEsZ0JBQUEsT0FBQSxxQkFBQSxDQUFBLEVBQXVDLFdBQUEsT0FBQSxRQUFBLENBQUEsRUFDakIsY0FBQSxPQUFBLFdBQUEsQ0FBQSxFQUNLLFlBQUEsT0FBQSxnQkFBQSxDQUFBOzs7QUR4RzdCLElBQU8sV0FBUCxNQUFPLFVBQVE7RUFDRixrQkFBa0JDLFFBQU8sZUFBZTtFQUN4QyxTQUFTQSxRQUFPLFNBQVM7RUFDekIsV0FBV0EsUUFBTyxXQUFXO0VBQzdCLFlBQVlBLFFBQU8sZ0JBQWdCO0VBQ25DLGtCQUFrQkEsUUFBTyxlQUFlO0VBRXpELGNBQUE7QUFDRSxZQUFRLElBQUksZ0RBQWdEO0VBQzlEO0VBRW1CLFVBQVVDLFFBQU8sTUFBSSxHQUFBLFlBQUEsQ0FBQSxFQUFBLFdBQUEsVUFBQSxDQUFBLElBQUEsQ0FBQSxDQUFBO0VBQ3JCLFlBQVlBLFFBQU8sT0FBSyxHQUFBLFlBQUEsQ0FBQSxFQUFBLFdBQUEsWUFBQSxDQUFBLElBQUEsQ0FBQSxDQUFBO0VBQ3hCLGNBQWNBLFFBQU8sT0FBSyxHQUFBLFlBQUEsQ0FBQSxFQUFBLFdBQUEsY0FBQSxDQUFBLElBQUEsQ0FBQSxDQUFBO0VBQzFCLFVBQVVBLFFBQStCLE1BQUksR0FBQSxZQUFBLENBQUEsRUFBQSxXQUFBLFVBQUEsQ0FBQSxJQUFBLENBQUEsQ0FBQTtFQUM3QyxlQUFlQSxRQUE4QixDQUFBLEdBQUUsR0FBQSxZQUFBLENBQUEsRUFBQSxXQUFBLGVBQUEsQ0FBQSxJQUFBLENBQUEsQ0FBQTtFQUMvQyxhQUFhQSxRQUFPLG9CQUFJLEtBQUksR0FBRSxHQUFBLFlBQUEsQ0FBQSxFQUFBLFdBQUEsYUFBQSxDQUFBLElBQUEsQ0FBQSxDQUFBO0VBRTlCLGNBQWNBLFFBQU8sSUFBRSxHQUFBLFlBQUEsQ0FBQSxFQUFBLFdBQUEsY0FBQSxDQUFBLElBQUEsQ0FBQSxDQUFBO0VBQ3ZCLFdBQVdBLFFBQU8sSUFBRSxHQUFBLFlBQUEsQ0FBQSxFQUFBLFdBQUEsV0FBQSxDQUFBLElBQUEsQ0FBQSxDQUFBO0VBQ3BCLFNBQVNBLFFBQU8sSUFBRSxHQUFBLFlBQUEsQ0FBQSxFQUFBLFdBQUEsU0FBQSxDQUFBLElBQUEsQ0FBQSxDQUFBO0VBQ2xCLGFBQWFBLFFBQXdDLE9BQUssR0FBQSxZQUFBLENBQUEsRUFBQSxXQUFBLGFBQUEsQ0FBQSxJQUFBLENBQUEsQ0FBQTtFQUUxRCxrQkFBa0IsS0FBSyxnQkFBZ0I7RUFFdkMsdUJBQXVCLFNBQVMsTUFBTSxLQUFLLGFBQVksR0FBRSxHQUFBLFlBQUEsQ0FBQSxFQUFBLFdBQUEsdUJBQUEsQ0FBQSxJQUFBLENBQUEsQ0FBQTtFQUV6RCxlQUFlLFNBQXdCLE1BQUs7QUFDN0QsVUFBTSxPQUFPLEtBQUssUUFBTztBQUN6QixRQUFJLENBQUMsTUFBTTtBQUNULGFBQU8sQ0FBQTtJQUNUO0FBRUEsV0FBTztNQUNMO1FBQ0UsS0FBSztRQUNMLFVBQVU7UUFDVixNQUFNO1FBQ04sT0FBTyxLQUFLLFlBQVksS0FBSyxjQUFjOztNQUU3QztRQUNFLEtBQUs7UUFDTCxVQUFVO1FBQ1YsTUFBTTtRQUNOLE9BQU8sS0FBSyxZQUFZLEtBQUssV0FBVzs7TUFFMUM7UUFDRSxLQUFLO1FBQ0wsVUFBVTtRQUNWLE1BQU07UUFDTixPQUFPLEtBQUssWUFBWSxLQUFLLGFBQWE7O01BRTVDO1FBQ0UsS0FBSztRQUNMLFVBQVU7UUFDVixNQUFNO1FBQ04sT0FBTyxLQUFLLFlBQVksS0FBSyxXQUFXOztNQUUxQztRQUNFLEtBQUs7UUFDTCxVQUFVO1FBQ1YsTUFBTTtRQUNOLE9BQU8sS0FBSyxZQUFZLEtBQUssYUFBYTs7TUFFNUM7UUFDRSxLQUFLO1FBQ0wsVUFBVTtRQUNWLE1BQU07UUFDTixPQUFPLEtBQUssa0JBQWtCLGVBQWM7OztFQUdsRCxHQUFDLEdBQUEsWUFBQSxDQUFBLEVBQUEsV0FBQSxlQUFBLENBQUEsSUFBQSxDQUFBLENBQUE7RUFFRCxXQUFRO0FBQ04sWUFBUSxJQUFJLCtDQUErQztNQUN6RCxTQUFTLEtBQUssUUFBTztNQUNyQixXQUFXLEtBQUssVUFBUztNQUN6QixhQUFhLEtBQUssWUFBVztNQUM3QixTQUFTLEtBQUssUUFBTztNQUNyQixtQkFBbUIsS0FBSyxhQUFZLEVBQUc7S0FDeEM7QUFDRCxTQUFLLGlCQUFnQjtFQUN2QjtFQUVBLFlBQVksUUFBYztBQUN4QixXQUFPLGVBQWUsUUFBUSxLQUFLLGdCQUFlLENBQUU7RUFDdEQ7RUFFQSxVQUFVLE1BQTZCO0FBQ3JDLFdBQU8scUJBQXFCLElBQUk7RUFDbEM7RUFFQSxjQUFjLE9BQWE7QUFDekIsU0FBSyxZQUFZLElBQUksS0FBSztBQUMxQixTQUFLLG1CQUFrQjtFQUN6QjtFQUVBLGlCQUFpQixPQUFhO0FBQzVCLFNBQUssU0FBUyxJQUFJLEtBQUs7QUFDdkIsU0FBSyxtQkFBa0I7RUFDekI7RUFFQSxlQUFlLE9BQWE7QUFDMUIsU0FBSyxPQUFPLElBQUksS0FBSztBQUNyQixTQUFLLG1CQUFrQjtFQUN6QjtFQUVBLGFBQWEsT0FBc0M7QUFDakQsU0FBSyxXQUFXLElBQUksS0FBSztBQUN6QixTQUFLLG1CQUFrQjtFQUN6QjtFQUVBLGVBQVk7QUFDVixTQUFLLFlBQVksSUFBSSxFQUFFO0FBQ3ZCLFNBQUssU0FBUyxJQUFJLEVBQUU7QUFDcEIsU0FBSyxPQUFPLElBQUksRUFBRTtBQUNsQixTQUFLLFdBQVcsSUFBSSxLQUFLO0FBQ3pCLFNBQUssbUJBQWtCO0VBQ3pCO0VBRUEsVUFBTztBQUNMLFNBQUssYUFBWTtFQUNuQjtFQUVBLG9CQUFpQjtBQUNmLFVBQU0sVUFBVSxLQUFLLFFBQU87QUFDNUIsUUFBSSxDQUFDLFNBQVM7QUFDWjtJQUNGO0FBRUEsU0FBSyxPQUNGLEtBQ0MsdUJBQ0E7TUFDRSxPQUFPO01BQ1AsVUFBVTtNQUNWLFdBQVc7TUFDWCxZQUFZO01BQ1osTUFBTSxFQUFFLGdCQUFnQixRQUFRLGVBQWM7S0FDL0MsRUFFRixZQUFXLEVBQ1gsVUFBVSxDQUFDLFdBQVU7QUFDcEIsVUFBSSxRQUFRLE9BQU87QUFDakIsYUFBSyxhQUFZO01BQ25CO0lBQ0YsQ0FBQztFQUNMO0VBRUEsdUJBQW9CO0FBQ2xCLFVBQU0sVUFBVSxLQUFLLFFBQU87QUFDNUIsUUFBSSxDQUFDLFNBQVM7QUFDWjtJQUNGO0FBRUEsU0FBSyxPQUNGLEtBQ0MsMEJBQ0E7TUFDRSxPQUFPO01BQ1AsVUFBVTtNQUNWLFdBQVc7TUFDWCxZQUFZO01BQ1osTUFBTSxFQUFFLGdCQUFnQixRQUFRLGVBQWM7S0FDL0MsRUFFRixZQUFXLEVBQ1gsVUFBVSxDQUFDLFdBQVU7QUFDcEIsVUFBSSxRQUFRLE9BQU87QUFDakIsYUFBSyxhQUFZO01BQ25CO0lBQ0YsQ0FBQztFQUNMO0VBRUEsMkJBQXdCO0FBQ3RCLFVBQU0sVUFBVSxLQUFLLFFBQU87QUFDNUIsUUFBSSxDQUFDLFNBQVM7QUFDWjtJQUNGO0FBRUEsU0FBSyxPQUNGLEtBQ0MsOEJBQ0E7TUFDRSxPQUFPO01BQ1AsVUFBVTtNQUNWLFdBQVc7TUFDWCxZQUFZO01BQ1osTUFBTSxFQUFFLGdCQUFnQixRQUFRLGVBQWM7S0FDL0MsRUFFRixZQUFXLEVBQ1gsVUFBVSxDQUFDLFdBQVU7QUFDcEIsVUFBSSxRQUFRLE9BQU87QUFDakIsYUFBSyxhQUFZO01BQ25CO0lBQ0YsQ0FBQztFQUNMO0VBRUEsY0FBVztBQUNULFVBQU0sVUFBVSxLQUFLLFFBQU87QUFDNUIsUUFBSSxDQUFDLFNBQVM7QUFDWjtJQUNGO0FBRUEsc0JBQWtCLEtBQUsscUJBQW9CLEdBQUksU0FBUyxLQUFLLGdCQUFlLENBQUU7RUFDaEY7RUFFQSxZQUFTO0FBQ1AsU0FBSyxXQUFXLElBQUksb0JBQUksS0FBSSxDQUFFO0FBQzlCLGVBQVcsTUFBTSxPQUFPLE1BQUssR0FBSSxHQUFHO0VBQ3RDO0VBRVEsbUJBQWdCO0FBQ3RCLFlBQVEsSUFBSSwyREFBMkQ7QUFDdkUsU0FBSyxRQUFRLElBQUksSUFBSTtBQUNyQixTQUFLLGdCQUNGLGFBQVksRUFDWixLQUNDQyxLQUFJLENBQUMsV0FBVyxRQUFRLElBQUksMkVBQTJFLE1BQU0sQ0FBQyxHQUM5RyxVQUFVLENBQUMsV0FBVTtBQUNuQixjQUFRLElBQUksaUVBQWlFLEVBQUUsUUFBUSxPQUFPLE9BQU0sQ0FBRTtBQUN0RyxVQUFJLENBQUMsT0FBTyxRQUFRO0FBQ2xCLGVBQU8sS0FBSyxhQUFhLEtBQUssRUFBRSxLQUM5QkEsS0FBSSxDQUFDLFlBQVksUUFBUSxJQUFJLGtGQUFrRixPQUFPLENBQUMsR0FDdkgsVUFBVSxDQUFDLFlBQWEsVUFBVSxLQUFLLGNBQWEsSUFBSyxHQUFHLElBQUksQ0FBRSxDQUFDO01BRXZFO0FBRUEsYUFBTyxLQUFLLGNBQWEsRUFBRyxLQUMxQixXQUFXLENBQUMsVUFBUztBQUNuQixnQkFBUSxNQUFNLDJFQUEyRSxLQUFLO0FBQzlGLGVBQU8sS0FBSyxhQUFhLElBQUksRUFBRSxLQUM3QkEsS0FBSSxDQUFDLFlBQVksUUFBUSxJQUFJLGlGQUFpRixPQUFPLENBQUMsR0FDdEgsVUFBVSxDQUFDLFlBQWEsVUFBVSxLQUFLLGNBQWEsSUFBSyxHQUFHLElBQUksQ0FBRSxDQUFDO01BRXZFLENBQUMsQ0FBQztJQUVOLENBQUMsR0FDREMsVUFBUyxNQUFLO0FBQ1osY0FBUSxJQUFJLGdFQUFnRTtRQUMxRSxTQUFTO1FBQ1QsV0FBVyxLQUFLLFVBQVM7UUFDekIsYUFBYSxLQUFLLFlBQVc7UUFDN0IsU0FBUyxLQUFLLFFBQU87UUFDckIsbUJBQW1CLEtBQUssYUFBWSxFQUFHO09BQ3hDO0FBQ0QsV0FBSyxRQUFRLElBQUksS0FBSztJQUN4QixDQUFDLENBQUMsRUFFSCxVQUFVO01BQ1QsTUFBTSxDQUFDLFdBQVU7QUFDZixnQkFBUSxJQUFJLHNFQUFzRSxFQUFFLE9BQU0sQ0FBRTtBQUM1RixZQUFJLFdBQVcsTUFBTTtBQUNuQixlQUFLLFlBQVksSUFBSSxJQUFJO0FBQ3pCLGVBQUssVUFBVSxJQUFJLElBQUk7QUFDdkIsa0JBQVEsSUFBSSx5RkFBeUY7UUFDdkc7TUFDRjtNQUNBLE9BQU8sQ0FBQyxVQUFTO0FBQ2YsZ0JBQVEsTUFBTSx1RUFBdUUsS0FBSztBQUMxRixhQUFLLFVBQVUsSUFBSSxJQUFJO01BQ3pCO0tBQ0Q7RUFDTDtFQUVRLGVBQVk7QUFDbEIsU0FBSyxRQUFRLElBQUksSUFBSTtBQUNyQixTQUFLLGNBQWEsRUFDZixLQUFLQSxVQUFTLE1BQU0sS0FBSyxRQUFRLElBQUksS0FBSyxDQUFDLENBQUMsRUFDNUMsVUFBVTtNQUNULE9BQU8sTUFBTSxLQUFLLFVBQVUsSUFBSSxJQUFJO0tBQ3JDO0VBQ0w7RUFFUSxnQkFBYTtBQUNuQixZQUFRLElBQUksd0RBQXdEO0FBQ3BFLFdBQU8sU0FBUztNQUNkLFNBQVMsS0FBSyxnQkFBZ0IsV0FBVTtNQUN4QyxjQUFjLEtBQUssZ0JBQWdCLGdCQUFnQixLQUFLLFlBQVcsQ0FBRTtLQUN0RSxFQUFFLEtBQ0RELEtBQUksQ0FBQyxFQUFFLFNBQVMsYUFBWSxNQUMxQixRQUFRLElBQUkscUVBQXFFO01BQy9FO01BQ0EsbUJBQW1CLGFBQWE7S0FDakMsQ0FBQyxHQUVKLFVBQVUsQ0FBQyxFQUFFLFNBQVMsYUFBWSxNQUFNO0FBQ3RDLFdBQUssUUFBUSxJQUFJLE9BQU87QUFDeEIsV0FBSyxhQUFhLElBQUksWUFBWTtBQUNsQyxXQUFLLFVBQVUsSUFBSSxLQUFLO0FBQ3hCLFdBQUssWUFBWSxJQUFJLEtBQUs7QUFDMUIsY0FBUSxJQUFJLGtFQUFrRTtRQUM1RSxXQUFXLEtBQUssVUFBUztRQUN6QixhQUFhLEtBQUssWUFBVztRQUM3QixTQUFTLEtBQUssUUFBTztRQUNyQixtQkFBbUIsS0FBSyxhQUFZLEVBQUc7T0FDeEM7QUFDRCxhQUFPLEdBQUcsSUFBSTtJQUNoQixDQUFDLEdBQ0QsV0FBVyxDQUFDLFVBQVM7QUFDbkIsY0FBUSxNQUFNLG1FQUFtRSxLQUFLO0FBQ3RGLFlBQU07SUFDUixDQUFDLENBQUM7RUFFTjtFQUVRLHFCQUFrQjtBQUN4QixTQUFLLGdCQUFnQixnQkFBZ0IsS0FBSyxZQUFXLENBQUUsRUFBRSxVQUFVO01BQ2pFLE1BQU0sQ0FBQyxpQkFBaUIsS0FBSyxhQUFhLElBQUksWUFBWTtNQUMxRCxPQUFPLE1BQUs7QUFDVixhQUFLLFNBQVMsS0FBSyxLQUFLLFVBQVUsUUFBUSw2QkFBNkIsR0FBRyxTQUFTO1VBQ2pGLFVBQVU7U0FDWDtNQUNIO0tBQ0Q7RUFDSDtFQUVRLGNBQVc7QUFDakIsV0FBTztNQUNMLFVBQVUsS0FBSyxTQUFRLEtBQU07TUFDN0IsUUFBUSxLQUFLLE9BQU0sS0FBTTtNQUN6QixpQkFBaUIsS0FBSyxXQUFVO01BQ2hDLFFBQVEsS0FBSyxZQUFXLEtBQU07O0VBRWxDO0VBRVEsYUFBYSxRQUFlO0FBQ2xDLFlBQVEsSUFBSSwrREFBK0QsRUFBRSxPQUFNLENBQUU7QUFDckYsVUFBTSxZQUFZLEtBQUssT0FBTyxLQUF3RCxtQkFBbUI7TUFDdkcsT0FBTztNQUNQLFVBQVU7TUFDVixjQUFjO01BQ2QsV0FBVztNQUNYLFlBQVk7TUFDWixNQUFNLEVBQUUsT0FBTTtLQUNmO0FBRUQsV0FBTyxVQUFVLFlBQVcsRUFBRyxLQUM3QkEsS0FBSSxDQUFDLFlBQVksUUFBUSxJQUFJLGdFQUFnRSxFQUFFLFFBQU8sQ0FBRSxDQUFDLEdBQ3pHLFVBQVUsQ0FBQyxZQUFZLEdBQUcsUUFBUSxPQUFPLENBQUMsQ0FBQyxDQUFDO0VBRWhEOztxQ0F0VlcsV0FBUTtFQUFBOzZFQUFSLFdBQVEsV0FBQSxDQUFBLENBQUEsY0FBQSxDQUFBLEdBQUEsT0FBQSxJQUFBLE1BQUEsSUFBQSxRQUFBLENBQUEsQ0FBQSxHQUFBLGlCQUFBLGNBQUEsR0FBQSxDQUFBLEdBQUEsdUJBQUEsR0FBQSxDQUFBLEdBQUEsNEJBQUEsR0FBQSxDQUFBLEdBQUEsc0JBQUEsR0FBQSxDQUFBLEdBQUEseUJBQUEsR0FBQSxDQUFBLEdBQUEsK0JBQUEsR0FBQSxDQUFBLFFBQUEsVUFBQSxzQkFBQSxJQUFBLEdBQUEsc0JBQUEsR0FBQSxTQUFBLFVBQUEsR0FBQSxDQUFBLFdBQUEsMkJBQUEsR0FBQSxDQUFBLFFBQUEsVUFBQSxzQkFBQSxJQUFBLEdBQUEsb0JBQUEsR0FBQSxDQUFBLFFBQUEsVUFBQSxtQkFBQSxJQUFBLFNBQUEsV0FBQSxHQUFBLHNCQUFBLEdBQUEsU0FBQSxVQUFBLEdBQUEsQ0FBQSxRQUFBLFVBQUEsbUJBQUEsSUFBQSxTQUFBLFFBQUEsR0FBQSxzQkFBQSxHQUFBLFNBQUEsVUFBQSxHQUFBLENBQUEsUUFBQSxlQUFBLEdBQUEsQ0FBQSxHQUFBLHdCQUFBLEdBQUEsQ0FBQSxHQUFBLHNCQUFBLEdBQUEsQ0FBQSxHQUFBLGVBQUEsaUJBQUEsR0FBQSxDQUFBLEdBQUEsMEJBQUEsbUJBQUEseUJBQUEsR0FBQSxDQUFBLEdBQUEsa0JBQUEsR0FBQSxDQUFBLEdBQUEsMEJBQUEsR0FBQSxDQUFBLFFBQUEsVUFBQSxHQUFBLFNBQUEsU0FBQSxhQUFBLEdBQUEsQ0FBQSxRQUFBLFFBQUEsR0FBQSwwQkFBQSxHQUFBLFVBQUEsT0FBQSxHQUFBLENBQUEsR0FBQSw0QkFBQSxHQUFBLGVBQUEsT0FBQSxHQUFBLENBQUEsU0FBQSxLQUFBLEdBQUEsQ0FBQSxTQUFBLGlCQUFBLEdBQUEsQ0FBQSxTQUFBLGNBQUEsR0FBQSxDQUFBLFNBQUEsZUFBQSxHQUFBLENBQUEsU0FBQSxrQkFBQSxHQUFBLENBQUEsU0FBQSxnQkFBQSxHQUFBLENBQUEsU0FBQSxZQUFBLEdBQUEsQ0FBQSxRQUFBLFVBQUEsc0JBQUEsSUFBQSxHQUFBLE9BQUEsR0FBQSxDQUFBLEdBQUEsZ0NBQUEsbUJBQUEseUJBQUEsR0FBQSxDQUFBLEdBQUEscUJBQUEsR0FBQSxDQUFBLEdBQUEsMkJBQUEsR0FBQSxDQUFBLEdBQUEsZ0JBQUEsV0FBQSxjQUFBLFVBQUEsR0FBQSxDQUFBLFFBQUEsVUFBQSxzQkFBQSxJQUFBLEdBQUEsc0JBQUEsR0FBQSxPQUFBLEdBQUEsQ0FBQSxHQUFBLGdCQUFBLG1CQUFBLHdCQUFBLEdBQUEsQ0FBQSxHQUFBLFlBQUEsZ0JBQUEsR0FBQSxDQUFBLEdBQUEsWUFBQSxpQkFBQSxHQUFBLENBQUEsR0FBQSxZQUFBLGlCQUFBLEdBQUEsQ0FBQSxHQUFBLGdCQUFBLGlCQUFBLEdBQUEsQ0FBQSxHQUFBLHlCQUFBLEdBQUEsQ0FBQSxXQUFBLDZCQUFBLEdBQUEsb0JBQUEsR0FBQSxDQUFBLEdBQUEscUJBQUEsR0FBQSxDQUFBLEdBQUEscUJBQUEsR0FBQSxDQUFBLEdBQUEsZ0JBQUEsR0FBQSxDQUFBLEdBQUEscUJBQUEsR0FBQSxDQUFBLEdBQUEseUJBQUEsMkJBQUEsR0FBQSxDQUFBLEdBQUEseUJBQUEsNEJBQUEsR0FBQSxDQUFBLEdBQUEsdUJBQUEsR0FBQSxDQUFBLFdBQUEsS0FBQSxHQUFBLHVCQUFBLENBQUEsR0FBQSxVQUFBLFNBQUEsa0JBQUEsSUFBQSxLQUFBO0FBQUEsUUFBQSxLQUFBLEdBQUE7QUNoRXJCLE1BQUEsNkJBQUEsR0FBQSxPQUFBLENBQUEsRUFBd0MsR0FBQSxVQUFBLENBQUEsRUFDQSxHQUFBLE9BQUEsQ0FBQSxFQUNJLEdBQUEsTUFBQSxDQUFBO0FBQ0wsTUFBQSxxQkFBQSxDQUFBOztBQUFrQyxNQUFBLDJCQUFBO0FBQ25FLE1BQUEsNkJBQUEsR0FBQSxLQUFBLENBQUE7QUFBbUMsTUFBQSxxQkFBQSxDQUFBOztBQUFxQyxNQUFBLDJCQUFBLEVBQUk7QUFHOUUsTUFBQSw2QkFBQSxHQUFBLE9BQUEsQ0FBQSxFQUEyQyxJQUFBLFVBQUEsQ0FBQTtBQUMyQixNQUFBLHlCQUFBLFNBQUEsU0FBQSw2Q0FBQTtBQUFBLGVBQVMsSUFBQSxRQUFBO01BQVMsQ0FBQTtBQUNwRixNQUFBLDZCQUFBLElBQUEsWUFBQSxDQUFBO0FBQThDLE1BQUEscUJBQUEsSUFBQSxTQUFBO0FBQU8sTUFBQSwyQkFBQTtBQUNyRCxNQUFBLHFCQUFBLEVBQUE7O0FBQ0YsTUFBQSwyQkFBQTtBQUVBLE1BQUEsNkJBQUEsSUFBQSxVQUFBLENBQUE7QUFLRSxNQUFBLHlCQUFBLFNBQUEsU0FBQSw2Q0FBQTtBQUFBLGVBQVMsSUFBQSxZQUFBO01BQWEsQ0FBQTtBQUV0QixNQUFBLDZCQUFBLElBQUEsWUFBQSxDQUFBO0FBQThDLE1BQUEscUJBQUEsSUFBQSxZQUFBO0FBQVUsTUFBQSwyQkFBQTtBQUN4RCxNQUFBLHFCQUFBLEVBQUE7O0FBQ0YsTUFBQSwyQkFBQTtBQUVBLE1BQUEsNkJBQUEsSUFBQSxVQUFBLENBQUE7QUFLRSxNQUFBLHlCQUFBLFNBQUEsU0FBQSw2Q0FBQTtBQUFBLGVBQVMsSUFBQSxVQUFBO01BQVcsQ0FBQTtBQUVwQixNQUFBLDZCQUFBLElBQUEsWUFBQSxDQUFBO0FBQThDLE1BQUEscUJBQUEsSUFBQSxnQkFBQTtBQUFjLE1BQUEsMkJBQUE7QUFDNUQsTUFBQSxxQkFBQSxFQUFBOztBQUNGLE1BQUEsMkJBQUE7QUFFQSxNQUFBLGtDQUFBLElBQUEsa0NBQUEsR0FBQSxHQUFBLFVBQUEsQ0FBQTtBQU9BLE1BQUEsNkJBQUEsSUFBQSxVQUFBLENBQUE7QUFBaUYsTUFBQSx5QkFBQSxTQUFBLFNBQUEsNkNBQUE7QUFBQSxlQUFTLElBQUEsa0JBQUE7TUFBbUIsQ0FBQTtBQUMzRyxNQUFBLDZCQUFBLElBQUEsWUFBQSxDQUFBO0FBQThDLE1BQUEscUJBQUEsSUFBQSxZQUFBO0FBQVUsTUFBQSwyQkFBQTtBQUN4RCxNQUFBLHFCQUFBLEVBQUE7O0FBQ0YsTUFBQSwyQkFBQTtBQUVBLE1BQUEsNkJBQUEsSUFBQSxVQUFBLEVBQUE7QUFBOEUsTUFBQSx5QkFBQSxTQUFBLFNBQUEsNkNBQUE7QUFBQSxlQUFTLElBQUEscUJBQUE7TUFBc0IsQ0FBQTtBQUMzRyxNQUFBLDZCQUFBLElBQUEsWUFBQSxDQUFBO0FBQThDLE1BQUEscUJBQUEsSUFBQSxlQUFBO0FBQWEsTUFBQSwyQkFBQTtBQUMzRCxNQUFBLHFCQUFBLEVBQUE7O0FBQ0YsTUFBQSwyQkFBQSxFQUFTLEVBQ0w7QUFHUixNQUFBLGtDQUFBLElBQUEsa0NBQUEsR0FBQSxHQUFBLG9CQUFBLEVBQUE7QUFJQSxNQUFBLDZCQUFBLElBQUEsV0FBQSxFQUFBO0FBQ0UsTUFBQSxrQ0FBQSxJQUFBLGtDQUFBLEdBQUEsR0FBQSxPQUFBLEVBQUEsRUFBaUIsSUFBQSxrQ0FBQSxHQUFBLEdBQUEsT0FBQSxFQUFBLEVBVVMsSUFBQSxrQ0FBQSxHQUFBLEdBQUEsT0FBQSxFQUFBO0FBa0I1QixNQUFBLDJCQUFBO0FBRUEsTUFBQSw2QkFBQSxJQUFBLFdBQUEsRUFBQSxFQUFnRixJQUFBLE9BQUEsRUFBQSxFQUNoRCxJQUFBLFNBQUEsRUFBQSxFQUNZLElBQUEsWUFBQSxDQUFBO0FBQ1EsTUFBQSxxQkFBQSxJQUFBLFFBQUE7QUFBTSxNQUFBLDJCQUFBO0FBQ3BELE1BQUEsNkJBQUEsSUFBQSxTQUFBLEVBQUE7O0FBSUUsTUFBQSx5QkFBQSxTQUFBLFNBQUEsMENBQUEsUUFBQTtBQUFBLGVBQVMsSUFBQSxjQUFBLE9BQUEsT0FBQSxLQUFBO01BQXdDLENBQUE7QUFKbkQsTUFBQSwyQkFBQSxFQUtFO0FBR0osTUFBQSw2QkFBQSxJQUFBLFNBQUEsRUFBQTtBQUF1RSxNQUFBLHlCQUFBLFVBQUEsU0FBQSwyQ0FBQSxRQUFBO0FBQUEsZUFBVSxJQUFBLGlCQUFBLE9BQUEsT0FBQSxLQUFBO01BQTJDLENBQUE7QUFBNUgsTUFBQSwyQkFBQTtBQUNBLE1BQUEsNkJBQUEsSUFBQSxTQUFBLEVBQUE7QUFBcUUsTUFBQSx5QkFBQSxVQUFBLFNBQUEsMkNBQUEsUUFBQTtBQUFBLGVBQVUsSUFBQSxlQUFBLE9BQUEsT0FBQSxLQUFBO01BQXlDLENBQUE7QUFBeEgsTUFBQSwyQkFBQTtBQUVBLE1BQUEsNkJBQUEsSUFBQSxjQUFBLEVBQUE7QUFBb0UsTUFBQSx5QkFBQSxlQUFBLFNBQUEscURBQUEsUUFBQTtBQUFBLGVBQWUsSUFBQSxhQUFBLE1BQUE7TUFBb0IsQ0FBQTtBQUNyRyxNQUFBLDZCQUFBLElBQUEsY0FBQSxFQUFBO0FBQXdCLE1BQUEscUJBQUEsRUFBQTs7QUFBOEMsTUFBQSwyQkFBQTtBQUN0RSxNQUFBLDZCQUFBLElBQUEsY0FBQSxFQUFBO0FBQW9DLE1BQUEscUJBQUEsRUFBQTs7QUFBa0QsTUFBQSwyQkFBQTtBQUN0RixNQUFBLDZCQUFBLElBQUEsY0FBQSxFQUFBO0FBQWlDLE1BQUEscUJBQUEsRUFBQTs7QUFBK0MsTUFBQSwyQkFBQTtBQUNoRixNQUFBLDZCQUFBLElBQUEsY0FBQSxFQUFBO0FBQWtDLE1BQUEscUJBQUEsRUFBQTs7QUFBZ0QsTUFBQSwyQkFBQTtBQUNsRixNQUFBLDZCQUFBLElBQUEsY0FBQSxFQUFBO0FBQXFDLE1BQUEscUJBQUEsRUFBQTs7QUFBbUQsTUFBQSwyQkFBQTtBQUN4RixNQUFBLDZCQUFBLElBQUEsY0FBQSxFQUFBO0FBQW1DLE1BQUEscUJBQUEsRUFBQTs7QUFBaUQsTUFBQSwyQkFBQTtBQUNwRixNQUFBLDZCQUFBLElBQUEsY0FBQSxFQUFBO0FBQStCLE1BQUEscUJBQUEsRUFBQTs7QUFBNkMsTUFBQSwyQkFBQSxFQUFhO0FBRzNGLE1BQUEsNkJBQUEsSUFBQSxVQUFBLEVBQUE7QUFBeUMsTUFBQSx5QkFBQSxTQUFBLFNBQUEsNkNBQUE7QUFBQSxlQUFTLElBQUEsYUFBQTtNQUFjLENBQUE7QUFBRSxNQUFBLHFCQUFBLEVBQUE7O0FBQTBDLE1BQUEsMkJBQUEsRUFBUyxFQUNqSDtBQUdSLE1BQUEsNkJBQUEsSUFBQSxXQUFBLEVBQUE7QUFDRSxNQUFBLGtDQUFBLElBQUEsa0NBQUEsSUFBQSxJQUFBLE9BQUEsRUFBQTtBQTBDRixNQUFBLDJCQUFBO0FBRUEsTUFBQSw2QkFBQSxJQUFBLE9BQUEsRUFBQTtBQUNFLE1BQUEsa0NBQUEsSUFBQSxrQ0FBQSxHQUFBLEdBQUEsb0NBQUEsRUFBQTtBQVFGLE1BQUEsMkJBQUEsRUFBTTs7O0FBeksrQixNQUFBLHdCQUFBLENBQUE7QUFBQSxNQUFBLGdDQUFBLDBCQUFBLEdBQUEsSUFBQSxnQkFBQSxDQUFBO0FBQ0UsTUFBQSx3QkFBQSxDQUFBO0FBQUEsTUFBQSxnQ0FBQSwwQkFBQSxHQUFBLElBQUEsbUJBQUEsQ0FBQTtBQUlxRCxNQUFBLHdCQUFBLENBQUE7QUFBQSxNQUFBLHlCQUFBLFlBQUEsSUFBQSxRQUFBLENBQUE7QUFFdEYsTUFBQSx3QkFBQSxDQUFBO0FBQUEsTUFBQSxpQ0FBQSxLQUFBLDBCQUFBLElBQUEsSUFBQSwwQkFBQSxHQUFBLEdBQUE7QUFPQSxNQUFBLHdCQUFBLENBQUE7QUFBQSxNQUFBLHlCQUFBLFlBQUEsSUFBQSxRQUFBLEtBQUEsQ0FBQSxJQUFBLFFBQUEsQ0FBQTtBQUlBLE1BQUEsd0JBQUEsQ0FBQTtBQUFBLE1BQUEsaUNBQUEsS0FBQSwwQkFBQSxJQUFBLElBQUEsK0JBQUEsR0FBQSxHQUFBO0FBT0EsTUFBQSx3QkFBQSxDQUFBO0FBQUEsTUFBQSx5QkFBQSxZQUFBLElBQUEsUUFBQSxLQUFBLENBQUEsSUFBQSxRQUFBLENBQUE7QUFJQSxNQUFBLHdCQUFBLENBQUE7QUFBQSxNQUFBLGlDQUFBLEtBQUEsMEJBQUEsSUFBQSxJQUFBLDZCQUFBLEdBQUEsR0FBQTtBQUdGLE1BQUEsd0JBQUEsQ0FBQTtBQUFBLE1BQUEsNEJBQUEsSUFBQSxRQUFBLEtBQUEsQ0FBQSxJQUFBLFFBQUEsRUFBQSxvQkFBQSxLQUFBLEVBQUE7QUFPK0csTUFBQSx3QkFBQTtBQUFBLE1BQUEseUJBQUEsWUFBQSxJQUFBLFFBQUEsS0FBQSxDQUFBLElBQUEsUUFBQSxDQUFBO0FBRTdHLE1BQUEsd0JBQUEsQ0FBQTtBQUFBLE1BQUEsaUNBQUEsS0FBQSwwQkFBQSxJQUFBLElBQUEsOEJBQUEsR0FBQSxHQUFBO0FBRzZHLE1BQUEsd0JBQUEsQ0FBQTtBQUFBLE1BQUEseUJBQUEsWUFBQSxJQUFBLFFBQUEsS0FBQSxDQUFBLElBQUEsUUFBQSxDQUFBO0FBRTdHLE1BQUEsd0JBQUEsQ0FBQTtBQUFBLE1BQUEsaUNBQUEsS0FBQSwwQkFBQSxJQUFBLElBQUEsaUNBQUEsR0FBQSxHQUFBO0FBS04sTUFBQSx3QkFBQSxDQUFBO0FBQUEsTUFBQSw0QkFBQSxJQUFBLFFBQUEsSUFBQSxLQUFBLEVBQUE7QUFLRSxNQUFBLHdCQUFBLENBQUE7QUFBQSxNQUFBLDRCQUFBLElBQUEsUUFBQSxJQUFBLEtBQUEsSUFBQSxVQUFBLElBQUEsS0FBQSxFQUFBO0FBb0NNLE1BQUEsd0JBQUEsQ0FBQTtBQUFBLE1BQUEseUJBQUEsU0FBQSxJQUFBLFlBQUEsQ0FBQSxFQUF1QixlQUFBLDBCQUFBLElBQUEsSUFBQSx5QkFBQSxDQUFBO0FBTXVCLE1BQUEsd0JBQUEsQ0FBQTtBQUFBLE1BQUEseUJBQUEsU0FBQSxJQUFBLFNBQUEsQ0FBQTtBQUNBLE1BQUEsd0JBQUE7QUFBQSxNQUFBLHlCQUFBLFNBQUEsSUFBQSxPQUFBLENBQUE7QUFFTCxNQUFBLHdCQUFBO0FBQUEsTUFBQSx5QkFBQSxTQUFBLElBQUEsV0FBQSxDQUFBO0FBQ25CLE1BQUEsd0JBQUEsQ0FBQTtBQUFBLE1BQUEsZ0NBQUEsMEJBQUEsSUFBQSxJQUFBLDRCQUFBLENBQUE7QUFDWSxNQUFBLHdCQUFBLENBQUE7QUFBQSxNQUFBLGdDQUFBLDBCQUFBLElBQUEsSUFBQSxnQ0FBQSxDQUFBO0FBQ0gsTUFBQSx3QkFBQSxDQUFBO0FBQUEsTUFBQSxnQ0FBQSwwQkFBQSxJQUFBLElBQUEsNkJBQUEsQ0FBQTtBQUNDLE1BQUEsd0JBQUEsQ0FBQTtBQUFBLE1BQUEsZ0NBQUEsMEJBQUEsSUFBQSxJQUFBLDhCQUFBLENBQUE7QUFDRyxNQUFBLHdCQUFBLENBQUE7QUFBQSxNQUFBLGdDQUFBLDBCQUFBLElBQUEsSUFBQSxpQ0FBQSxDQUFBO0FBQ0YsTUFBQSx3QkFBQSxDQUFBO0FBQUEsTUFBQSxnQ0FBQSwwQkFBQSxJQUFBLElBQUEsK0JBQUEsQ0FBQTtBQUNKLE1BQUEsd0JBQUEsQ0FBQTtBQUFBLE1BQUEsZ0NBQUEsMEJBQUEsSUFBQSxJQUFBLDJCQUFBLENBQUE7QUFHaUMsTUFBQSx3QkFBQSxDQUFBO0FBQUEsTUFBQSxnQ0FBQSwwQkFBQSxJQUFBLElBQUEsd0JBQUEsQ0FBQTtBQUtwRSxNQUFBLHdCQUFBLENBQUE7QUFBQSxNQUFBLDRCQUFBLENBQUEsSUFBQSxRQUFBLEtBQUEsQ0FBQSxJQUFBLFVBQUEsSUFBQSxLQUFBLEVBQUE7QUE2Q0EsTUFBQSx3QkFBQSxDQUFBO0FBQUEsTUFBQSw0QkFBQSxJQUFBLFFBQUEsSUFBQSxLQUFBLEVBQUE7OztJRHBIQUU7SUFBVztJQUFBO0lBQUE7SUFBQTtJQUFBO0lBQUE7SUFBQTtJQUFBO0lBQUE7SUFBQTtJQUFBO0lBQUE7SUFBQTtJQUFBO0lBQUE7SUFBQTtJQUFBO0lBQUE7SUFBQTtJQUFBO0lBQUE7SUFBQTtJQUFBO0lBQ1hDO0lBQWU7SUFBQTtJQUFBO0lBQUE7SUFBQTtJQUNmO0lBQWU7SUFBQTtJQUFBO0lBQUE7SUFBQTtJQUNmO0lBQWE7SUFDYjtJQUFhO0lBQUE7SUFBQTtJQUFBO0lBQUE7SUFBQTtJQUNiO0lBQWU7SUFBQTtJQUNmO0lBQW9CO0lBQ3BCO0lBQWU7SUFBQTtJQUFBO0lBQUE7SUFBQTtJQUFBO0lBQUE7SUFBQTtJQUNmO0lBQWlCO0lBQUE7SUFBQTtJQUFBO0lBQ2pCO0lBQWdCO0lBQUE7SUFFaEI7SUFaQUM7SUFXQUM7RUFBYSxHQUFBLFFBQUEsQ0FBQSxrekhBQUEsRUFBQSxDQUFBOzs7Z0ZBTUosVUFBUSxDQUFBO1VBcEJwQkM7dUJBQ1csZ0JBQWMsU0FDZjtNQUNQRjtNQUNBRjtNQUNBQztNQUNBO01BQ0E7TUFDQTtNQUNBO01BQ0E7TUFDQTtNQUNBO01BQ0E7TUFDQUU7TUFDQTtPQUNELFVBQUE7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztHQUFBLFFBQUEsQ0FBQSxna0dBQUEsRUFBQSxDQUFBOzs7O2lGQUlVLFVBQVEsRUFBQSxXQUFBLFlBQUEsVUFBQSx5Q0FBQSxZQUFBLEdBQUEsQ0FBQTtBQUFBLEdBQUE7Ozs7Ozs7K0RBQVIsVUFBUSxFQUFBLFNBQUEsQ0FBQUUsS0FBQUMsS0FBQUMsS0FBQUMsS0FBQUMsS0FBQUMsS0FBQUMsS0FBQUMsS0FBQSxJQUFBLElBQUEsS0FBQSxLQUFBQyxNQUFBQyxJQUFBLEdBQUEsQ0FBQWQsY0FBQUMsa0JBQUEsaUJBQUEsZUFBQSxlQUFBLGlCQUFBLHNCQUFBLGlCQUFBLG1CQUFBLGtCQUFBLDRCQUFBQyxXQUFBQyxnQkFBQUMsVUFBQSxHQUFBLGFBQUEsRUFBQSxDQUFBO0VBQUE7QUFBQSxHQUFBLE9BQUEsY0FBQSxlQUFBLGNBQUEsaUJBQUEsS0FBQSxJQUFBLENBQUE7QUFBQSxHQUFBLE9BQUEsY0FBQSxlQUFBLGVBQUEsWUFBQSxPQUFBLFlBQUEsSUFBQSxHQUFBLDRCQUFBLE9BQUEsRUFBQSxPQUFBLE1BQUEsaUJBQUEsRUFBQSxTQUFBLENBQUE7QUFBQSxHQUFBOyIsIm5hbWVzIjpbIkRhdGVQaXBlIiwiQ29tcG9uZW50IiwiaW5qZWN0Iiwic2lnbmFsIiwiRm9ybXNNb2R1bGUiLCJNYXRCdXR0b25Nb2R1bGUiLCJUcmFuc2xhdGVQaXBlIiwiZmluYWxpemUiLCJ0YXAiLCJpbmplY3QiLCJpbmplY3QiLCJpMCIsIkNvbXBvbmVudCIsImluamVjdCIsInNpZ25hbCIsIkZvcm1zTW9kdWxlIiwiTWF0QnV0dG9uTW9kdWxlIiwiTUFUX0RJQUxPR19EQVRBIiwiTWF0RGlhbG9nUmVmIiwiTWF0Rm9ybUZpZWxkTW9kdWxlIiwiTWF0SW5wdXRNb2R1bGUiLCJNYXRQcm9ncmVzc1NwaW5uZXJNb2R1bGUiLCJUcmFuc2xhdGVQaXBlIiwiZmluYWxpemUiLCJpbmplY3QiLCJNYXREaWFsb2dSZWYiLCJNQVRfRElBTE9HX0RBVEEiLCJzaWduYWwiLCJmaW5hbGl6ZSIsIkZvcm1zTW9kdWxlIiwiTWF0QnV0dG9uTW9kdWxlIiwiTWF0Rm9ybUZpZWxkTW9kdWxlIiwiTWF0SW5wdXRNb2R1bGUiLCJNYXRQcm9ncmVzc1NwaW5uZXJNb2R1bGUiLCJUcmFuc2xhdGVQaXBlIiwiQ29tcG9uZW50IiwiaTAiLCJpMSIsImkyIiwiaTMiLCJpNCIsImk1IiwiaTYiLCJpNyIsIkNvbXBvbmVudCIsImluamVjdCIsInNpZ25hbCIsIkZvcm1zTW9kdWxlIiwiTWF0QnV0dG9uTW9kdWxlIiwiTUFUX0RJQUxPR19EQVRBIiwiTWF0RGlhbG9nUmVmIiwiTWF0Rm9ybUZpZWxkTW9kdWxlIiwiTWF0SW5wdXRNb2R1bGUiLCJNYXRQcm9ncmVzc1NwaW5uZXJNb2R1bGUiLCJUcmFuc2xhdGVQaXBlIiwiZmluYWxpemUiLCJpbmplY3QiLCJNYXREaWFsb2dSZWYiLCJNQVRfRElBTE9HX0RBVEEiLCJzaWduYWwiLCJmaW5hbGl6ZSIsIkZvcm1zTW9kdWxlIiwiTWF0QnV0dG9uTW9kdWxlIiwiTWF0Rm9ybUZpZWxkTW9kdWxlIiwiTWF0SW5wdXRNb2R1bGUiLCJNYXRQcm9ncmVzc1NwaW5uZXJNb2R1bGUiLCJUcmFuc2xhdGVQaXBlIiwiQ29tcG9uZW50IiwiaTAiLCJpMSIsImkyIiwiaTMiLCJpNCIsImk1IiwiaTYiLCJpNyIsIkNvbXBvbmVudCIsIlRyYW5zbGF0ZVBpcGUiLCJUcmFuc2xhdGVQaXBlIiwiQ29tcG9uZW50IiwiaTAiLCJDb21wb25lbnQiLCJpbmplY3QiLCJzaWduYWwiLCJGb3Jtc01vZHVsZSIsIk1hdEJ1dHRvbk1vZHVsZSIsIk1BVF9ESUFMT0dfREFUQSIsIk1hdERpYWxvZ1JlZiIsIk1hdEZvcm1GaWVsZE1vZHVsZSIsIk1hdElucHV0TW9kdWxlIiwiTWF0UHJvZ3Jlc3NTcGlubmVyTW9kdWxlIiwiVHJhbnNsYXRlUGlwZSIsImZpbmFsaXplIiwiaW5qZWN0IiwiTWF0RGlhbG9nUmVmIiwiTUFUX0RJQUxPR19EQVRBIiwic2lnbmFsIiwiZmluYWxpemUiLCJGb3Jtc01vZHVsZSIsIk1hdEJ1dHRvbk1vZHVsZSIsIk1hdEZvcm1GaWVsZE1vZHVsZSIsIk1hdElucHV0TW9kdWxlIiwiTWF0UHJvZ3Jlc3NTcGlubmVyTW9kdWxlIiwiVHJhbnNsYXRlUGlwZSIsIkNvbXBvbmVudCIsImkwIiwiaTEiLCJpMiIsImkzIiwiaTQiLCJpNSIsImk2IiwiaTciLCJfZm9yVHJhY2swIiwiaW5qZWN0Iiwic2lnbmFsIiwidGFwIiwiZmluYWxpemUiLCJGb3Jtc01vZHVsZSIsIk1hdEJ1dHRvbk1vZHVsZSIsIkRhdGVQaXBlIiwiVHJhbnNsYXRlUGlwZSIsIkNvbXBvbmVudCIsImkwIiwiaTEiLCJpMiIsImkzIiwiaTQiLCJpNSIsImk2IiwiaTciLCJpMTIiLCJpMTMiXX0=
