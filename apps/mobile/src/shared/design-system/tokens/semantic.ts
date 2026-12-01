export const semantic = {
  destructive: {
    bg: 'bg-red-600',
    bgPressed: 'bg-red-700',
    fg: 'text-white',
    text: 'text-red-600',
    bgSoft: 'bg-red-50',
    border: 'border-red-600',
  },
  error: {
    text: 'text-red-600',
    border: 'border-red-600',
    ring: 'ring-red-600',
  },
  success: {
    bg: 'bg-green-600',
    bgSoft: 'bg-green-50',
    fg: 'text-white',
    text: 'text-green-600',
    border: 'border-green-600',
  },
  warning: {
    bg: 'bg-amber-600',
    bgSoft: 'bg-amber-50',
    fg: 'text-white',
    text: 'text-amber-600',
    border: 'border-amber-600',
  },
  info: {
    bg: 'bg-sky-600',
    bgSoft: 'bg-sky-50',
    fg: 'text-white',
    text: 'text-sky-600',
    border: 'border-sky-600',
  },
} as const;
