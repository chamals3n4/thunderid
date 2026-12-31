// Copyright 2026 The ThunderID Authors
// SPDX-License-Identifier: Apache-2.0

import {processAdmonitionProps} from '@docusaurus/theme-common';
import type {Props} from '@theme/Admonition';
import {Alert, AlertTitle} from '@wso2/oxygen-ui';
import {JSX} from 'react';

// Docusaurus's own admonition types (note/tip/info/warning/danger, plus the
// undocumented legacy aliases secondary/important/success/caution) collapsed onto
// MUI Alert's four severities, so every `:::type` block in the docs renders as an
// Oxygen UI Alert instead of Infima's default admonition styling.
const SEVERITY: Record<string, 'success' | 'info' | 'warning' | 'error'> = {
  note: 'info',
  tip: 'success',
  info: 'info',
  warning: 'warning',
  danger: 'error',
  secondary: 'info',
  important: 'info',
  success: 'success',
  caution: 'warning',
};

// `props.title` is only set when the author writes a custom title (`:::tip Custom`).
// Docusaurus's own per-type components supply this same default label otherwise, the legacy
// aliases included; replicated here since this file replaces that dispatch entirely.
const DEFAULT_TITLES: Record<string, string> = {
  note: 'Note',
  tip: 'Tip',
  info: 'Info',
  warning: 'Warning',
  danger: 'Danger',
  secondary: 'Secondary',
  important: 'Important',
  success: 'Success',
  caution: 'Caution',
};

export default function Admonition(unprocessedProps: Props): JSX.Element {
  const {type, title, children} = processAdmonitionProps(unprocessedProps);
  const severity = SEVERITY[type] ?? 'info';
  const heading = title ?? DEFAULT_TITLES[type] ?? type;
  // The info palette is too pale to tint the border and dark background.
  const palette = severity === 'info' ? 'primary' : severity;

  return (
    // Admonitions are static page content, not urgent messages, so they use `note` instead of Alert's `alert` role.
    <Alert
      role="note"
      severity={severity}
      sx={{
        my: '1.5rem',
        px: '1rem',
        py: '0.75rem',
        border: '1px solid',
        borderColor: `color-mix(in srgb, var(--oxygen-palette-${palette}-main) 65%, transparent)`,
        borderRadius: '10px',
        ...(severity === 'info' && {color: 'var(--ifm-color-primary-dark)'}),
        // The dark theme gives every severity the same navy background.
        '[data-theme="dark"] &': {
          bgcolor: `color-mix(in srgb, var(--oxygen-palette-${palette}-main) 16%, var(--oxygen-palette-background-default))`,
          ...(severity === 'info' && {color: 'var(--ifm-color-primary-light)'}),
        },
        '& .MuiAlert-icon': {
          ...(severity === 'info' && {color: 'var(--ifm-color-primary)'}),
          fontSize: '1.25rem',
          mr: '0.75rem',
          p: '0.125rem 0',
        },
        '& .MuiAlert-message': {flex: 1, fontSize: '0.9375rem', lineHeight: 1.6, minWidth: 0, p: 0},
        '& .MuiAlert-message > :last-child': {mb: 0},
      }}
    >
      {heading && (
        <AlertTitle sx={{color: 'inherit', fontSize: '0.9375rem', fontWeight: 600, lineHeight: 1.6, mb: '0.125rem', mt: 0}}>
          {heading}
        </AlertTitle>
      )}
      {children}
    </Alert>
  );
}
