const AVAILABLE_PUBLIC_FILES = new Set<string>(
  typeof __PUBLIC_FILES__ !== 'undefined' ? __PUBLIC_FILES__ : [],
);

export function hasPublicAsset(urlPath: string): boolean {
  if (!urlPath) return false;
  if (/^https?:\/\//i.test(urlPath)) return true;
  const normalized = urlPath.startsWith('/') ? urlPath : `/${urlPath}`;
  return AVAILABLE_PUBLIC_FILES.has(normalized);
}

export function resolvePublicAsset(urlPath: string): string {
  if (!urlPath) return '';
  if (/^(https?:)?\/\//i.test(urlPath) || urlPath.startsWith('data:')) {
    return urlPath;
  }
  const base = import.meta.env.BASE_URL || '/';
  const cleanPath = urlPath.startsWith('/') ? urlPath.slice(1) : urlPath;
  return `${base}${cleanPath}`;
}

export function triggerFileDownload(urlPath: string, filename: string): void {
  const link = document.createElement('a');
  link.href = resolvePublicAsset(urlPath);
  link.download = filename;
  link.rel = 'noopener noreferrer';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export function getInitialTheme(): 'dark' | 'light' {
  if (typeof document === 'undefined') return 'dark';
  return document.documentElement.classList.contains('light') ? 'light' : 'dark';
}

export function applyTheme(theme: 'dark' | 'light'): void {
  const root = document.documentElement;
  if (theme === 'light') {
    root.classList.remove('dark');
    root.classList.add('light');
  } else {
    root.classList.add('dark');
    root.classList.remove('light');
  }
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute('content', theme === 'light' ? '#edf2f9' : '#040916');
  }
  try {
    localStorage.setItem('cml-theme', theme);
  } catch {
    // ignore storage restrictions
  }
}
