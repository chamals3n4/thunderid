// Copyright 2026 The ThunderID Authors
// SPDX-License-Identifier: Apache-2.0

import type {PropSidebarItem} from '@docusaurus/plugin-content-docs';
import type {ConnectType} from './connectType';

export type SidebarCategory = Extract<PropSidebarItem, {type: 'category'}>;

const CONNECT_TYPES: ConnectType[] = ['app', 'agent', 'mcp'];

export function connectTypeOf(item: PropSidebarItem): ConnectType | undefined {
  return CONNECT_TYPES.find(type => item.className?.includes(`connect-section--${type}`));
}

export function isConnectSection(item: PropSidebarItem): item is SidebarCategory {
  return item.type === 'category' && connectTypeOf(item) !== undefined;
}
