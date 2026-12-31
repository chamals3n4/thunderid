// Copyright 2026 The ThunderID Authors
// SPDX-License-Identifier: Apache-2.0

import Link from '@docusaurus/Link';
import {usePluginData} from '@docusaurus/useGlobalData';
import OriginalDocSidebarItemLink from '@theme-original/DocSidebarItem/Link';
import React from 'react';
import useTechLogo from '@site/src/hooks/useTechLogo';

interface PersonaPluginData {
  personaMap: Record<string, string>;
}

interface SidebarItem {
  docId?: string;
  href?: string;
  label?: string;
  className?: string;
  customProps?: {icon?: string};
  [key: string]: unknown;
}

type OriginalProps = Omit<React.ComponentProps<typeof OriginalDocSidebarItemLink>, 'item'> & {
  item: SidebarItem;
};

export default function DocSidebarItemLink({item, ...rest}: OriginalProps): React.ReactElement {
  const {personaMap} = usePluginData('product-persona-plugin') as PersonaPluginData;
  const persona = item.docId ? personaMap[item.docId] : undefined;

  const logo = useTechLogo(item.customProps?.icon);

  // For icon items render our own structure so item.label stays a plain string.
  if (logo) {
    const level = (rest as {level?: number}).level ?? 1;
    const activePath = (rest as {activePath?: string}).activePath ?? '';
    const href = item.href ?? '#';
    const isActive = activePath === href || activePath.startsWith(`${href}/`);
    const className = [
      'theme-doc-sidebar-item-link',
      `theme-doc-sidebar-item-link-level-${level}`,
      'menu__list-item',
      item.className,
      persona ? `sidebar-persona-${persona}` : '',
    ].filter(Boolean).join(' ');

    return (
      <li className={className}>
        <Link
          to={href}
          className={`menu__link${isActive ? ' menu__link--active' : ''}`}
          aria-current={isActive ? 'page' : undefined}
        >
          <span className="sidebar-tech-label">
            <span className="sidebar-tech-icon" aria-hidden="true">{logo}</span>
            {item.label}
          </span>
        </Link>
      </li>
    );
  }

  let enrichedItem: SidebarItem = {...item};

  if (persona) {
    enrichedItem = {
      ...enrichedItem,
      className: `${enrichedItem.className ?? ''} sidebar-persona-${persona}`.trim(),
    };
  }

  return <OriginalDocSidebarItemLink {...rest} item={enrichedItem} />;
}
