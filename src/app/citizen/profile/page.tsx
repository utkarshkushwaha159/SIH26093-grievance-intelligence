'use client';

import React from 'react';
import { User, Phone, MapPin, Shield, Bell, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export default function CitizenProfilePage() {
  return (
    <div className="px-4 sm:px-6 lg:px-8 py-8 pb-24 md:pb-8">
      <div className="container-narrow">
        <div className="max-w-2xl mx-auto">
          <div className="mb-8">
            <h1 className="text-heading-1 text-text-primary mb-2">Citizen Profile</h1>
            <p className="text-body text-text-secondary">
              Manage your personal details, contact preferences, and confidentiality settings.
            </p>
          </div>

          {/* Profile Card */}
          <div className="bg-surface-white rounded-xl border border-border-light p-6 mb-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-full bg-brand-100 flex items-center justify-center text-brand-700 font-bold text-xl">
                CIT
              </div>
              <div>
                <h2 className="text-heading-3 text-text-primary">Ananya Sen</h2>
                <p className="text-sm text-text-secondary">Citizen ID: CIT-001</p>
                <div className="flex items-center gap-1.5 mt-1 text-xs text-sage-600 font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Identity Verified (Aadhaar OTP Demo)
                </div>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 pt-4 border-t border-border-light">
              <div>
                <span className="text-xs text-text-tertiary block mb-1">Phone Number</span>
                <span className="text-sm font-medium text-text-primary">+91 98765 43210</span>
              </div>
              <div>
                <span className="text-xs text-text-tertiary block mb-1">Email Address</span>
                <span className="text-sm font-medium text-text-primary">ananya.sen@example.com</span>
              </div>
              <div>
                <span className="text-xs text-text-tertiary block mb-1">Primary Region</span>
                <span className="text-sm font-medium text-text-primary">Delhi NCR (Central Delhi)</span>
              </div>
              <div>
                <span className="text-xs text-text-tertiary block mb-1">Preferred Language</span>
                <span className="text-sm font-medium text-text-primary">Hindi & English</span>
              </div>
            </div>
          </div>

          {/* Confidentiality & Security */}
          <div className="bg-surface-white rounded-xl border border-border-light p-6 mb-6">
            <div className="flex items-center gap-2 mb-4">
              <Shield className="w-5 h-5 text-brand-600" />
              <h2 className="text-sm font-semibold text-text-primary">Privacy & Confidentiality Controls</h2>
            </div>
            <div className="space-y-4 text-sm text-text-secondary">
              <div className="flex items-center justify-between p-3 bg-surface-primary rounded-lg">
                <div>
                  <p className="font-medium text-text-primary">Pseudonymize Name in Public Analytics</p>
                  <p className="text-xs text-text-tertiary mt-0.5">Your name is masked in aggregate intelligence summaries.</p>
                </div>
                <span className="px-2.5 py-1 bg-sage-50 text-sage-600 text-xs font-semibold rounded">Active</span>
              </div>

              <div className="flex items-center justify-between p-3 bg-surface-primary rounded-lg">
                <div>
                  <p className="font-medium text-text-primary">Silent Mode Auto-Wipe Local Cache</p>
                  <p className="text-xs text-text-tertiary mt-0.5">Clears discreet session traces from browser storage automatically on exit.</p>
                </div>
                <span className="px-2.5 py-1 bg-sage-50 text-sage-600 text-xs font-semibold rounded">Active</span>
              </div>
            </div>
          </div>

          {/* Communication Preferences */}
          <div className="bg-surface-white rounded-xl border border-border-light p-6 mb-8">
            <div className="flex items-center gap-2 mb-4">
              <Bell className="w-5 h-5 text-brand-600" />
              <h2 className="text-sm font-semibold text-text-primary">Notification Channels</h2>
            </div>
            <div className="space-y-3">
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" defaultChecked className="rounded border-border-medium text-brand-600 focus:ring-brand-500" />
                <span className="text-sm text-text-secondary">SMS Updates for critical case status changes</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" defaultChecked className="rounded border-border-medium text-brand-600 focus:ring-brand-500" />
                <span className="text-sm text-text-secondary">Email notifications when an officer is assigned or requests info</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" className="rounded border-border-medium text-brand-600 focus:ring-brand-500" />
                <span className="text-sm text-text-secondary">WhatsApp alerts for hearing or resolution schedules</span>
              </label>
            </div>
          </div>

          <div className="flex gap-3">
            <Button size="md">Save Preferences</Button>
            <Button variant="secondary" size="md">Download Case History (PDF)</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
