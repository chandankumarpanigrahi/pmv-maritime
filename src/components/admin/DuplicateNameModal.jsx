"use client";

import React from "react";
import { LuShieldAlert, LuX } from "react-icons/lu";

/**
 * Confirmation modal shown when an admin attempts to create or update a service
 * or project with a name/title that already exists.
 */
export default function DuplicateNameModal({
  isOpen,
  entityLabel = "Item",
  enteredName = "",
  existing = null,
  duplicateCount = 1,
  isEdit = false,
  isSubmitting = false,
  onCancel,
  onConfirm,
}) {
  if (!isOpen) return null;

  const statusText = existing?.archived ? "Archived" : "Published";
  const actionLabel = isEdit ? "Update Anyway" : "Publish Anyway";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fadeIn">
      <div className="relative w-full max-w-md bg-white border border-gray-200 shadow-2xl p-6">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 bg-amber-100 text-amber-700 border border-amber-200 flex items-center justify-center shrink-0">
            <LuShieldAlert className="text-xl" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-oswald text-lg font-bold text-secondary-dark uppercase tracking-wide">
              Duplicate {entityLabel} Name
            </h3>
            <p className="text-xs font-medium text-gray-600 mt-1.5 leading-relaxed">
              {duplicateCount > 1 ? (
                <>
                  {duplicateCount} {entityLabel.toLowerCase()}s named{" "}
                  <strong className="text-gray-900">&quot;{enteredName}&quot;</strong> already exist.
                </>
              ) : (
                <>
                  A {entityLabel.toLowerCase()} named{" "}
                  <strong className="text-gray-900">&quot;{existing?.name || enteredName}&quot;</strong>{" "}
                  already exists{" "}
                  <span
                    className={`inline-block px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider border ${
                      existing?.archived
                        ? "bg-amber-50 text-amber-700 border-amber-200"
                        : "bg-emerald-50 text-emerald-700 border-emerald-200"
                    }`}
                  >
                    {statusText}
                  </span>
                  .
                </>
              )}
            </p>
            <p className="text-xs text-gray-500 mt-2 leading-relaxed">
              If you continue, it will still be saved with its own unique ID-based URL. Do you want to proceed?
            </p>
          </div>
          <button
            type="button"
            onClick={onCancel}
            disabled={isSubmitting}
            className="text-gray-400 hover:text-gray-700 cursor-pointer p-1 disabled:opacity-50"
            aria-label="Close duplicate warning"
          >
            <LuX className="text-lg" />
          </button>
        </div>

        <div className="flex items-center justify-end gap-3 mt-6 pt-4 border-t border-gray-100">
          <button
            type="button"
            onClick={onCancel}
            disabled={isSubmitting}
            className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-gray-700 font-bold text-xs uppercase tracking-wider transition-all cursor-pointer disabled:opacity-50"
          >
            Change Name
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={isSubmitting}
            className="px-4 py-2 bg-primary hover:bg-primary-hover text-white font-bold text-xs uppercase tracking-wider transition-all cursor-pointer disabled:opacity-50"
          >
            {isSubmitting ? "Saving..." : actionLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
