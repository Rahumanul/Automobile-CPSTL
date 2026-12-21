export function exportFeedbackToCsv(records, filename = 'cpstl-automobile-feedback.csv') {
  const headers = [
    'Reference ID',
    'Customer Type',
    'Anonymous',
    'Name',
    'EPF / Category',
    'Department / Organization',
    'Email',
    'Phone',
    'Terminal / Location',
    'Vehicle No',
    'Service Type',
    'Service Date',
    'Job Card / Invoice No',
    'Feedback Type',
    'Quality Rating',
    'Timeliness Rating',
    'Courtesy Rating',
    'Technical Rating',
    'Communication Rating',
    'Safety Rating',
    'Overall Rating',
    'NPS',
    'Would Recommend',
    'Follow-up Requested',
    'Status',
    'Comments',
    'Suggestions',
    'Resolution Note',
    'Submitted At',
  ];

  const escapeCsv = (val) => {
    const str = val === null || val === undefined ? '' : String(val);
    if (/[",\n\r]/.test(str)) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };

  const rows = records.map((r) => [
    r.id,
    r.type,
    r.anonymous ? 'Yes' : 'No',
    r.name,
    r.epfOrCompany,
    r.source,
    r.email,
    r.phone,
    r.terminal,
    r.vehicleNo,
    r.serviceType,
    r.serviceDate,
    r.jobCardNo,
    r.feedbackType,
    r.ratings?.quality ?? '',
    r.ratings?.timeliness ?? '',
    r.ratings?.courtesy ?? '',
    r.ratings?.technical ?? '',
    r.ratings?.communication ?? '',
    r.ratings?.safety ?? '',
    r.ratings?.overall ?? '',
    r.nps ?? '',
    r.wouldRecommend ? 'Yes' : 'No',
    r.followUpRequested ? 'Yes' : 'No',
    r.status,
    r.comments,
    r.suggestions,
    r.resolutionNote,
    r.createdAt,
  ]);

  // Prefix UTF-8 BOM so Sinhala Unicode renders properly in Excel
  const csvContent =
    '\uFEFF' + [headers, ...rows].map((row) => row.map(escapeCsv).join(',')).join('\r\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function exportToJson(data, filename = 'cpstl-automobile-feedback.json') {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function formatDate(dateStr, lang = 'en') {
  if (!dateStr) return '—';
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString(lang === 'si' ? 'si-LK' : 'en-GB', {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
  });
}

export function calculateMetrics(records) {
  const total = records.length;
  if (total === 0) {
    return {
      total: 0,
      avgOverall: 0,
      positiveCount: 0,
      positiveRate: 0,
      avgNps: 0,
      internalCount: 0,
      externalCount: 0,
      openCount: 0,
      inReviewCount: 0,
      resolvedCount: 0,
      resolutionRate: 0,
      lowRatingCount: 0,
    };
  }

  const sumOverall = records.reduce((acc, r) => acc + (r.ratings?.overall || 0), 0);
  const positiveCount = records.filter((r) => (r.ratings?.overall || 0) >= 4).length;
  const npsRecords = records.filter((r) => typeof r.nps === 'number');
  const sumNps = npsRecords.reduce((acc, r) => acc + r.nps, 0);
  const internalCount = records.filter((r) => r.type === 'Internal').length;
  const externalCount = records.filter((r) => r.type === 'External').length;
  const openCount = records.filter((r) => r.status === 'Open').length;
  const inReviewCount = records.filter((r) => r.status === 'In Review').length;
  const resolvedCount = records.filter((r) => r.status === 'Resolved').length;
  const lowRatingCount = records.filter((r) => (r.ratings?.overall || 0) <= 3).length;

  return {
    total,
    avgOverall: sumOverall / total,
    positiveCount,
    positiveRate: (positiveCount / total) * 100,
    avgNps: npsRecords.length ? sumNps / npsRecords.length : 0,
    internalCount,
    externalCount,
    openCount,
    inReviewCount,
    resolvedCount,
    resolutionRate: (resolvedCount / total) * 100,
    lowRatingCount,
  };
}
