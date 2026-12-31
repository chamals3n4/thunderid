// Copyright 2026 The ThunderID Authors
// SPDX-License-Identifier: Apache-2.0

import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import React from 'react';
import styles from './styles.module.css';
import type {DocusaurusProductConfig} from '@site/docusaurus.product.config';

/** One-row footer for pages with a docs sidebar, short enough not to push the sidebar out of view. */
export default function DocsFooter(): React.ReactElement {
  const {siteConfig} = useDocusaurusContext();
  const {community, source} = (siteConfig.customFields?.product as DocusaurusProductConfig).project;

  return (
    <footer className={styles.footer}>
      <p className={styles.legal}>
        &copy; Copyright Linux Foundation Europe. For web site terms of use, trademark policy and other project
        policies please see{' '}
        <Link href="https://linuxfoundation.eu/en/policies">https://linuxfoundation.eu/en/policies</Link>.
      </p>
      <nav className={styles.links} aria-label="Footer">
        <Link href={source.github.url}>GitHub</Link>
        <Link href={community.discord.channelUrl}>Discord</Link>
        <Link href={source.github.discussionsUrl}>Discussions</Link>
        <Link href={source.github.issuesUrl}>Report an issue</Link>
        <Link to="/brand">Brand</Link>
      </nav>
    </footer>
  );
}
