// Copyright 2026 The ThunderID Authors
// SPDX-License-Identifier: Apache-2.0

import Link from '@docusaurus/Link';
import React from 'react';
import styles from './styles.module.css';

interface DeveloperShortcutProps {
  title: string;
  subtitle?: string;
  href?: string;
  cta?: string;
}

/** Banner that points readers to the page they most likely need next. */
export default function DeveloperShortcut({
  title,
  subtitle = undefined,
  href = undefined,
  cta = undefined,
}: DeveloperShortcutProps): React.ReactElement {
  return (
    <div className={styles.banner}>
      <div className={styles.text}>
        <p className={styles.title}>{title}</p>
        {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
      </div>
      {href && cta && <Link className={styles.cta} to={href}>{cta}</Link>}
    </div>
  );
}
