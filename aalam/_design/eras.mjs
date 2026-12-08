// تقسيم «العصور اللاحقة» إلى عصور فرعية من بيانات الصفحة نفسها (سنة الوفاة الهجرية + مكان الوفاة)
// قاعدة صارمة: ما تتنقل صفحة لعصر جديد إلا لو سنة الوفاة مؤكدة (مفيش «نحو» ولا «غير محدد»).

const AR = '٠١٢٣٤٥٦٧٨٩';
const toNum = (s) => [...s].map((c) => (AR.includes(c) ? AR.indexOf(c) : c)).join('');

const ANDALUS = ['أندلس', 'الأندلس', 'قرطبة', 'إشبيلية', 'غرناطة', 'بلنسية', 'طليطلة', 'مالقة', 'سرقسطة',
  'مرسية', 'جيان', 'لوشة', 'بطليوس', 'دانية', 'ألمرية', 'ماردة', 'بياسة', 'وادي الحجارة', 'لبلة', 'شلب'];

export const SUB_ERAS = {
  umayyad: { label: 'العصر الأموي', from: 41, to: 132 },
  abbasid: { label: 'العصر العباسي', from: 133, to: 656 },
  mamluk: { label: 'عصر المماليك والأيوبيين', from: 657, to: 923 },
  ottoman: { label: 'العصر العثماني', from: 924, to: 1341 },
  modern: { label: 'العصر الحديث', from: 1342, to: 9999 },
};

// يرجع {key,label,year,why} أو null لو الصفحة ما ينفعش تتنقل
export function classify({ dates = '', place = '', eraLabel = '' }) {
  if (eraLabel !== 'العصور اللاحقة') return null;
  const d = toNum(dates || '');
  if (!d || d.includes('غير محدد')) return null;
  if (d.includes('نحو') || d.includes('حوالي') || d.includes('قبل')) return null;
  const years = [...d.matchAll(/([0-9]{1,4})\s*هـ/g)].map((m) => Number(m[1])).filter((n) => n > 0);
  if (!years.length) return null;
  const y = years[years.length - 1];
  const p = place || '';
  if (ANDALUS.some((w) => p.includes(w))) return { key: 'andalus', label: 'العصر الأندلسي', year: y, why: 'place' };
  for (const [k, r] of Object.entries(SUB_ERAS)) {
    if (y >= r.from && y <= r.to) return { key: k, label: r.label, year: y, why: 'year' };
  }
  return null;
}
