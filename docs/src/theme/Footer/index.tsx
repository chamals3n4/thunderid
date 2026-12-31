// Copyright 2026 The ThunderID Authors
// SPDX-License-Identifier: Apache-2.0

import {useActivePlugin} from '@docusaurus/plugin-content-docs/client';
import type {WrapperProps} from '@docusaurus/types';
import type FooterType from '@theme/Footer';
import {type ReactNode} from 'react';
import DocsFooter from '@site/src/components/DocsFooter';
import Footer from '@site/src/components/Footer';

type Props = WrapperProps<typeof FooterType>;

export default function FooterWrapper(props: Props): ReactNode {
  const isDocsPage = useActivePlugin() !== undefined;
  return isDocsPage ? <DocsFooter /> : <Footer {...props} />;
}
