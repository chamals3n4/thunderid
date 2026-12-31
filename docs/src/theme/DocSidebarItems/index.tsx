// Copyright 2026 The ThunderID Authors
// SPDX-License-Identifier: Apache-2.0

import type {Props} from '@theme/DocSidebarItems';
import OriginalDocSidebarItems from '@theme-original/DocSidebarItems';
import React from 'react';
import QuickstartPicker from '@site/src/components/QuickstartPicker';
import {isConnectSection} from '@site/src/utils/sidebarConnectSections';

// The "What are you building?" prompt and the connect sections that follow it render together as
// one picker. Matching on class names keeps this working for the versioned sidebars too.
export default function DocSidebarItems({items, ...rest}: Props): React.ReactElement {
  const sections = items.filter(isConnectSection);
  if (sections.length === 0) {
    return <OriginalDocSidebarItems items={items} {...rest} />;
  }

  const start = items.indexOf(sections[0]);
  const others = (part: Props['items']) =>
    part.filter(item => !isConnectSection(item) && !item.className?.includes('sidebar-connect-label'));

  return (
    <>
      <OriginalDocSidebarItems items={others(items.slice(0, start))} {...rest} />
      <QuickstartPicker sections={sections} {...rest} />
      <OriginalDocSidebarItems items={others(items.slice(start))} {...rest} />
    </>
  );
}
