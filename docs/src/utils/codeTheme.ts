// Copyright 2026 The ThunderID Authors
// SPDX-License-Identifier: Apache-2.0

import {themes, type PrismTheme} from 'prism-react-renderer';

// Night Owl Light leaves class names black and comments barely visible. These overrides give
// each token the same role it has in the dark theme: green strings, blue functions, orange types.
const light: PrismTheme = {
  ...themes.nightOwlLight,
  styles: [
    ...themes.nightOwlLight.styles,
    {types: ['comment'], style: {color: '#6b7280'}},
    {types: ['string', 'char', 'attr-value'], style: {color: '#3f7a12'}},
    {types: ['function'], style: {color: '#2f5fd0'}},
    {types: ['class-name'], style: {color: '#b45309'}},
    {types: ['operator', 'property', 'keyword', 'namespace'], style: {color: '#0b7a80'}},
  ],
};

/** Prism themes for every code block on the site. */
export const CODE_THEME = {light, dark: themes.nightOwl};
