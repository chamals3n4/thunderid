// Copyright 2026 The ThunderID Authors
// SPDX-License-Identifier: Apache-2.0

import {isActiveSidebarItem} from '@docusaurus/plugin-content-docs/client';
import type {Props as DocSidebarItemsProps} from '@theme/DocSidebarItems';
import DocSidebarItems from '@theme-original/DocSidebarItems';
import clsx from 'clsx';
import React, {useEffect, useId, useRef} from 'react';
import styles from './styles.module.css';
import {applyConnectType, useConnectType} from '@site/src/utils/connectType';
import {type SidebarCategory, connectTypeOf} from '@site/src/utils/sidebarConnectSections';

interface QuickstartPickerProps extends Omit<DocSidebarItemsProps, 'items'> {
  sections: SidebarCategory[];
}

export default function QuickstartPicker({sections, ...rest}: QuickstartPickerProps): React.ReactElement {
  const id = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const selected = useConnectType();
  const activeSection = sections.find(section => isActiveSidebarItem(section, rest.activePath));
  const activeType = activeSection && connectTypeOf(activeSection);

  // Opening a quickstart selects the tab that lists it.
  useEffect(() => {
    if (activeType) applyConnectType(activeType);
  }, [activeType, rest.activePath]);

  const onKeyDown = (event: React.KeyboardEvent, index: number): void => {
    const last = sections.length - 1;
    const next = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    applyConnectType(connectTypeOf(sections[next])!);
    tabRefs.current[next]?.focus();
  };

  return (
    <li className={clsx('menu__list-item', styles.picker)}>
      <div className={styles.title} id={`${id}-title`}>What are you building?</div>
      <div className={styles.tabs} role="tablist" aria-labelledby={`${id}-title`}>
        {sections.map((section, index) => {
          const type = connectTypeOf(section)!;
          return (
            <button
              key={type}
              ref={element => {
                tabRefs.current[index] = element;
              }}
              id={`${id}-tab-${type}`}
              className={styles.tab}
              type="button"
              role="tab"
              aria-selected={type === selected}
              aria-controls={type === selected ? `${id}-panel-${type}` : undefined}
              tabIndex={type === selected ? 0 : -1}
              onClick={() => applyConnectType(type)}
              onKeyDown={event => onKeyDown(event, index)}
            >
              {section.label}
            </button>
          );
        })}
      </div>
      {sections.filter(section => connectTypeOf(section) === selected).map(section => {
        const type = connectTypeOf(section)!;
        const groups = section.items.filter((item): item is SidebarCategory => item.type === 'category');
        const links = section.items.filter(item => item.type !== 'category');
        return (
          <div
            key={type}
            id={`${id}-panel-${type}`}
            role="tabpanel"
            aria-labelledby={`${id}-tab-${type}`}
          >
            {section.href && (
              <ul className={clsx('menu__list', styles.overview)}>
                <DocSidebarItems {...rest} items={[{type: 'link', label: 'Overview', href: section.href}]} />
              </ul>
            )}
            {links.length > 0 && (
              <ul className={clsx('menu__list', styles.grid, type === 'app' && styles.columns)}>
                <DocSidebarItems {...rest} items={links} />
              </ul>
            )}
            {groups.map(group => (
              <React.Fragment key={group.label}>
                <div className={styles.groupLabel}>{group.label}</div>
                <ul className={clsx('menu__list', styles.grid, type === 'app' && styles.columns)} aria-label={group.label}>
                  <DocSidebarItems {...rest} items={group.items} />
                </ul>
              </React.Fragment>
            ))}
          </div>
        );
      })}
    </li>
  );
}
