import React from 'react';
import { render } from '@testing-library/react';
import * as rtl from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createInstance } from 'i18next';
import { I18nextProvider } from 'react-i18next';
import { ThemeProvider } from 'next-themes';
import { Router } from 'wouter';
import { memoryLocation } from 'wouter/memory-location';

const modules = import.meta.glob('../i18n/locales/{en,ar}/*.json', { eager: true, import: 'default' });
function resources() {
  const result: Record<string, Record<string, any>> = { en: {}, ar: {} };
  for (const [path, content] of Object.entries(modules)) {
    const match = path.match(/locales\/(en|ar)\/([^/]+)\.json$/);
    if (match) result[match[1]][match[2]] = content;
  }
  return result;
}
export function renderWithProviders(ui: React.ReactElement, options: any = {}) {
  const i18n = createInstance();
  void i18n.init({ lng: 'en', fallbackLng: 'en', resources: resources(), initImmediate: false,
    interpolation: { escapeValue: false }, react: { useSuspense: false } });
  const { hook } = memoryLocation({ path: '/' });
  const Wrapper = ({ children }: { children: React.ReactNode }) =>
    React.createElement(I18nextProvider, { i18n, children:
      React.createElement(ThemeProvider, { attribute: 'class', defaultTheme: 'light', children:
        React.createElement(Router, { hook, children }) }) });
  return render(ui, { wrapper: Wrapper, ...options });
}
export const screen = rtl.screen;
export const waitFor = rtl.waitFor;
export const fireEvent = rtl.fireEvent;
export { userEvent };
export default { renderWithProviders, screen, waitFor, fireEvent, userEvent };
