// Copyright 2026 The ThunderID Authors
// SPDX-License-Identifier: Apache-2.0

import useBaseUrl from '@docusaurus/useBaseUrl';
import {AndroidLogo, FlutterLogo, LangChainLogo} from '@thunderid/components';
import React from 'react';
import ExpressLogo from '@site/src/components/icons/ExpressLogo';
import IOSLogo from '@site/src/components/icons/IOSLogo';
import JavaScriptLogo from '@site/src/components/icons/JavaScriptLogo';
import NextLogo from '@site/src/components/icons/NextLogo';
import NodeLogo from '@site/src/components/icons/NodeLogo';
import NuxtLogo from '@site/src/components/icons/NuxtLogo';
import PythonLogo from '@site/src/components/icons/PythonLogo';
import ReactLogo from '@site/src/components/icons/ReactLogo';
import VueLogo from '@site/src/components/icons/VueLogo';

const TECH_LOGOS: Record<string, React.ReactElement> = {
  android: <AndroidLogo size={20} />,
  express: <ExpressLogo size={20} />,
  flutter: <FlutterLogo size={20} />,
  ios: <IOSLogo size={20} />,
  javascript: <JavaScriptLogo size={20} />,
  next: <NextLogo size={20} />,
  node: <NodeLogo size={20} />,
  nuxt: <NuxtLogo size={20} />,
  python: <PythonLogo size={20} />,
  react: <ReactLogo size={20} />,
  vue: <VueLogo size={20} />,
  langchain: <LangChainLogo size={20} />,
};

/** Resolves the `customProps.icon` key of a quickstart sidebar item to its logo. */
export default function useTechLogo(name: string | undefined): React.ReactElement | undefined {
  const googleAdkLogo = useBaseUrl('/assets/images/agent/google-adk.svg');
  const crewaiLogo = useBaseUrl('/assets/images/agent/crewai.svg');
  if (!name) return undefined;
  const logos: Record<string, React.ReactElement> = {
    ...TECH_LOGOS,
    'google-adk': <img src={googleAdkLogo} alt="" width={20} height={20} />,
    crewai: <img src={crewaiLogo} alt="" width={20} height={20} />,
    vercel: <svg viewBox="0 0 512 512" fill="currentColor" width={20} height={20} aria-hidden="true"><path d="M256 48 496 464H16Z" /></svg>,
  };
  return logos[name];
}
