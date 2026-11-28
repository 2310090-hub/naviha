export function formatBDT(amount: number): string {
  const rounded = Math.round(amount);
  return `৳${rounded.toLocaleString('en-IN')}`;
}

export function validateBDPhone(raw: string): { valid: boolean; normalized: string; message?: string } {
  const digits = raw.replace(/[\s\-()]/g, '');
  let local = digits;
  if (digits.startsWith('+880')) {
    local = digits.slice(4);
  } else if (digits.startsWith('880')) {
    local = digits.slice(3);
  } else if (digits.startsWith('0')) {
    local = digits.slice(1);
  }

  // Bangladeshi mobile numbers: 10 digits starting with 1[3-9] after +880
  if (!/^1[3-9]\d{8}$/.test(local)) {
    return {
      valid: false,
      normalized: raw,
      message: 'Enter a valid Bangladesh mobile number (e.g. +880 1712-345678 or 01712345678)',
    };
  }

  const formatted = `+880 ${local.slice(0, 4)}-${local.slice(4)}`;
  return { valid: true, normalized: formatted };
}

export function getDeliveryEstimate(district: string): {
  zone: 'inside-dhaka' | 'outside-dhaka';
  fee: number;
  eta: string;
  etaBn: string;
} {
  if (district === 'Dhaka') {
    return {
      zone: 'inside-dhaka',
      fee: 70,
      eta: '1–2 business days',
      etaBn: '১–২ কর্মদিবস',
    };
  }
  return {
    zone: 'outside-dhaka',
    fee: 130,
    eta: '3–5 business days',
    etaBn: '৩–৫ কর্মদিবস',
  };
}
