// Copyright 2026 The ThunderID Authors
// SPDX-License-Identifier: Apache-2.0

import Link from '@docusaurus/Link';
import type {PropSidebarItem} from '@docusaurus/plugin-content-docs';
import {useActiveVersion, useDocsSidebar} from '@docusaurus/plugin-content-docs/client';
import useBrokenLinks from '@docusaurus/useBrokenLinks';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import React from 'react';
import styles from './styles.module.css';
import type {DocusaurusProductConfig} from '@site/docusaurus.product.config';
import DeveloperShortcut from '@site/src/components/DeveloperShortcut';
import {useDocsUrl} from '@site/src/hooks/useDocsUrl';
import useTechLogo from '@site/src/hooks/useTechLogo';
import type {ConnectType} from '@site/src/utils/connectType';
import {connectTypeOf, type SidebarCategory} from '@site/src/utils/sidebarConnectSections';

type SidebarLink = Extract<PropSidebarItem, {type: 'link'}>;

interface QuickstartRow {
  title: string;
  description: string;
  links: SidebarLink[];
}

const SECTION_COPY: Record<ConnectType, {title: string; description: string}> = {
  app: {title: 'Applications', description: 'Add sign-in to a web or mobile app.'},
  agent: {title: 'AI agents', description: 'Give an agent its own identity.'},
  mcp: {title: 'MCP servers', description: 'Control who can call your tools.'},
};

const B2B_COPY = {title: 'B2B applications', description: 'Sign in members of customer organizations.'};

function findConnectSections(items: PropSidebarItem[]): SidebarCategory[] {
  return items.flatMap(item => {
    if (item.type !== 'category') return [];
    return connectTypeOf(item) ? [item] : findConnectSections(item.items);
  });
}

function linksOf(items: PropSidebarItem[]): SidebarLink[] {
  return items.filter((item): item is SidebarLink => item.type === 'link');
}

// Built from the sidebar, so every docs version lists exactly the quickstarts it ships.
function quickstartRows(items: PropSidebarItem[]): QuickstartRow[] {
  return findConnectSections(items)
    .flatMap(section => {
      const copy = SECTION_COPY[connectTypeOf(section)!];
      const groups = section.items.filter((item): item is SidebarCategory => item.type === 'category');
      return [
        {...copy, links: linksOf(section.items)},
        ...groups.map(group => ({...(group.label === 'B2B' ? B2B_COPY : copy), links: linksOf(group.items)})),
      ];
    })
    .filter(row => row.links.length > 0);
}

function QuickstartLink({item}: {item: SidebarLink}): React.ReactElement {
  const logo = useTechLogo(item.customProps?.icon as string | undefined);
  return (
    <li>
      <Link className={styles.quickstart} to={item.href}>
        <span className={styles.logo} aria-hidden="true">{logo}</span>
        {item.label}
      </Link>
    </li>
  );
}

interface Destination {
  title: string;
  description: string;
  href?: string;
}

function DestinationList({heading, items}: {heading: string; items: Destination[]}): React.ReactElement {
  return (
    <section>
      <h2 className={styles.heading}>{heading}</h2>
      <ul className={styles.destinations}>
        {items.filter(item => item.href).map(item => (
          <li key={item.title}>
            <Link className={styles.destination} to={item.href}>
              <span className={styles.destinationTitle}>{item.title}</span>
              <span className={styles.description}>{item.description}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function DocsGetStarted(): React.ReactElement {
  const {siteConfig} = useDocusaurusContext();
  const {name} = (siteConfig.customFields?.product as DocusaurusProductConfig).project;
  const sidebar = useDocsSidebar();
  const version = useActiveVersion(undefined);
  const docsUrl = useDocsUrl();
  useBrokenLinks().collectAnchor('quickstarts');
  // Undefined when the current docs version does not have the page, which hides the entry.
  const pathOf = (id: string): string | undefined => version?.docs.find(doc => doc.id === id)?.path;

  return (
    <div className={`docs-home-page ${styles.page}`}>
      <header>
        <h1 className={styles.title}>{name} documentation</h1>
        <p className={styles.lead}>
          Add sign-in to your apps, secure your APIs, and give AI agents their own identity.
        </p>
        <DeveloperShortcut
          title={`New to ${name}?`}
          subtitle="Get it running first, then connect your app with a quickstart."
          href={pathOf('getting-started/get-thunderid')}
          cta={`Get ${name}`}
        />
      </header>

      <section>
        <h2 id="quickstarts" className={styles.heading}>Quickstarts</h2>
        <div className={styles.rows}>
          {quickstartRows(sidebar?.items ?? []).map(row => (
            <div key={row.title} className={styles.row}>
              <div>
                <h3 className={styles.rowTitle}>{row.title}</h3>
                <p className={styles.description}>{row.description}</p>
              </div>
              <ul className={styles.quickstarts}>
                {row.links.map(item => <QuickstartLink key={item.href} item={item} />)}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <div className={styles.columns}>
        <DestinationList
          heading="Use cases"
          items={[
            {
              title: 'Consumer apps',
              description: 'Self sign-up, social login, passkeys, and account recovery.',
              href: pathOf('use-cases/b2c/index'),
            },
            {
              title: 'B2B SaaS',
              description: 'Organizations, invitations, enterprise SSO, and delegated admin.',
              // Versions up to v1.1.x have a single page instead of a section.
              href: pathOf('use-cases/b2b/index') ?? pathOf('use-cases/b2b/multi-tenant-saas'),
            },
            {
              title: 'AI agents',
              description: 'Agent identity, acting for a user, and MCP authorization.',
              href: pathOf('use-cases/ai-agents/overview'),
            },
            {
              title: 'All use cases',
              description: 'Compare them and pick the one that fits.',
              href: pathOf('use-cases/overview'),
            },
          ]}
        />
        <DestinationList
          heading="Guides and reference"
          items={[
            {
              title: 'Flows',
              description: 'Design sign-in, sign-up, and recovery steps.',
              href: pathOf('guides/flows/what-are-flows'),
            },
            {
              title: 'Deployment',
              description: 'Docker, Kubernetes, and production guidance.',
              href: pathOf('deployment/deployment-paths/index'),
            },
            {title: 'REST APIs', description: 'Every endpoint, with examples.', href: docsUrl('/docs/next/apis')},
            {title: 'SDKs and tools', description: 'Client libraries for each platform.', href: '/sdks-and-tools'},
          ]}
        />
      </div>
    </div>
  );
}
