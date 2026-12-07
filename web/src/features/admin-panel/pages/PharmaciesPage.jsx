import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { isFirebaseConfigured } from '../../../core/firebase';
import { approvePharmacy, fetchPharmaciesByStatus, rejectPharmacy, setPharmacyStatus } from '../../../core/data/pharmacyService';
import { Notice } from '../../../shared/components/Notice';
import { Skeleton } from '../../../shared/components/Skeleton';
import { PharmacyReviewCard } from '../components/PharmacyReviewCard';
import './PharmaciesPage.css';

const TABS = [
  { id: 'pending', label: 'طلبات جديدة' },
  { id: 'approved', label: 'معتمدة' },
  { id: 'suspended', label: 'موقوفة' },
  { id: 'rejected', label: 'مرفوضة' },
];

/** فحص طلبات الصيدليات: عرض البيانات والرخصة والموقع ثم اعتماد أو رفض أو إيقاف. */
export default function PharmaciesPage() {
  const [tab, setTab] = useState('pending');
  const qc = useQueryClient();
  const list = useQuery({ queryKey: ['admin-pharmacies', tab], queryFn: () => fetchPharmaciesByStatus(tab), enabled: isFirebaseConfigured });

  const act = useMutation({
    mutationFn: ({ kind, id, reason }) => {
      if (kind === 'approve') return approvePharmacy(id);
      if (kind === 'reject') return rejectPharmacy(id, reason);
      return setPharmacyStatus(id, kind); // suspend | reactivate
    },
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['admin-pharmacies'] }); qc.invalidateQueries({ queryKey: ['pharmacies'] }); },
  });

  return (
    <>
      <h1>الصيدليات</h1>
      {!isFirebaseConfigured && <Notice tone="info" style={{ marginBlockStart: 12 }}>اربط Firebase لعرض طلبات الصيدليات الحقيقية.</Notice>}

      <div className="ph-tabs" role="tablist">
        {TABS.map((t) => (
          <button key={t.id} role="tab" aria-selected={tab === t.id} className={`ph-tab ${tab === t.id ? 'is-on' : ''}`} onClick={() => setTab(t.id)}>{t.label}</button>
        ))}
      </div>

      {act.error && <Notice icon="alert" style={{ marginBlockEnd: 12 }}>{act.error.message || 'فشل تنفيذ الإجراء.'}</Notice>}

      {list.isLoading ? <Skeleton style={{ height: 160 }} /> : (
        <div className="grid">
          {(list.data || []).map((p) => (
            <PharmacyReviewCard key={p.id} pharmacy={p} tab={tab} busy={act.isPending} onAction={(kind, reason) => act.mutate({ kind, id: p.id, reason })} />
          ))}
          {!list.isLoading && !list.data?.length && isFirebaseConfigured && <p className="muted" style={{ padding: 24, textAlign: 'center' }}>لا توجد صيدليات في هذه الحالة.</p>}
        </div>
      )}
    </>
  );
}
