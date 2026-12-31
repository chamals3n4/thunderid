// Copyright 2026 The ThunderID Authors
// SPDX-License-Identifier: Apache-2.0

import {useActiveVersion, useDocsPreferredVersion, useLatestVersion} from '@docusaurus/plugin-content-docs/client';
import {useBaseUrlUtils} from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {styled} from '@wso2/oxygen-ui';
import {Check, Copy, DownloadIcon} from '@wso2/oxygen-ui-icons-react';
import React, {useEffect, useState} from 'react';
import type {ReactNode} from 'react';
import type {DocusaurusProductConfig} from '@site/docusaurus.product.config';

interface SdkReleaseAsset {
  downloadUrl: string;
  sizeLabel: string;
}

interface EcosystemReleaseEntry {
  assets: SdkReleaseAsset[];
  packageId: string;
  packageName: string | null;
  type: 'sdk' | 'sample';
}

interface EcosystemReleasesData {
  releases: EcosystemReleaseEntry[];
}

/**
 * Props for the SdkQuickstartDownload component.
 */
interface SdkQuickstartDownloadProps {
  /**
   * The `packageId` of the release, as tracked in `ecosystem-releases.json`: an SDK package (e.g. `react`,
   * `nextjs`, `express`) or, with `type="sample"`, a sample (e.g. `integrations/app-auth-flutter`).
   */
  packageId: string;
  /**
   * Which kind of release `packageId` names. Defaults to `sdk`.
   */
  type?: 'sdk' | 'sample';
  /**
   * The samples-repo sample whose released archive to offer (e.g. `quickstarts/quickstart-react`), for an SDK
   * `packageId` whose quickstart lives in the samples repo. `packageId` still selects the prompt.
   */
  sample?: string;
  /**
   * The package the sample is wired with, shown as "uses ...". Defaults to the release's package
   * name, which suits SDK releases; a sample's release name is not a package, so pass one for samples.
   */
  prewiredWith?: string;
  /**
   * The framework logo to show beside the sample, e.g. `<ReactLogo size={22} />`.
   */
  icon?: ReactNode;
  /**
   * Which prewritten LLM prompt to offer for copying, matching a file under
   * `content/getting-started/<promptSection>/prompts/<packageId>/<promptFlow>.txt`.
   * Omit for quickstarts with no matching prompt.
   */
  promptFlow?: 'redirect-based' | 'embedded';
  /**
   * The getting-started section whose `prompts/` directory holds the prompt. Defaults to
   * `connect-your-application`.
   */
  promptSection?: 'connect-your-application' | 'connect-your-b2b-application';
  /**
   * The value that fills the prompt's `{{clientId}}`, for a quickstart whose import creates the application with a
   * known client ID. Defaults to `<your-client-id>`.
   */
  promptClientId?: string;
}

const Callouts = styled('div')({
  display: 'flex',
  flexDirection: 'column',
  gap: '0.75rem',
  marginBottom: '1.75rem',
});

const Callout = styled('div')({
  alignItems: 'center',
  background: 'var(--oxygen-palette-background-default)',
  border: '1px solid var(--docs-card-border)',
  borderRadius: '10px',
  display: 'flex',
  flexWrap: 'wrap',
  gap: '0.875rem 1rem',
  padding: '1rem 1.25rem',
});

const Logo = styled('span')({
  display: 'inline-flex',
  flexShrink: 0,
});

const CardBody = styled('div')({
  display: 'flex',
  flex: '1 1 14rem',
  flexDirection: 'column',
  minWidth: 0,
});

const CardTitle = styled('div')({
  color: 'var(--ifm-font-color-base)',
  fontSize: '0.9375rem',
  fontWeight: 600,
  lineHeight: '1.5rem',
});

const CardMeta = styled('div')({
  alignItems: 'center',
  color: 'color-mix(in srgb, var(--ifm-font-color-base) 72%, transparent)',
  display: 'flex',
  flexWrap: 'wrap',
  fontSize: '0.875rem',
  gap: '0 0.5rem',
  lineHeight: '1.375rem',
});

const actionStyles = {
  alignItems: 'center',
  border: '1px solid transparent',
  borderRadius: '8px',
  cursor: 'pointer',
  display: 'inline-flex',
  flexShrink: 0,
  fontFamily: 'inherit',
  fontSize: '0.875rem',
  fontWeight: 600,
  gap: '0.5rem',
  lineHeight: '1.25rem',
  padding: '0.4375rem 0.875rem',
  whiteSpace: 'nowrap',
} as const;

const CopyButton = styled('button')({
  ...actionStyles,
  background: 'var(--ifm-font-color-base)',
  color: 'var(--oxygen-palette-background-default)',
  '&:hover': {opacity: 0.86},
});

const DownloadLink = styled('a')({
  ...actionStyles,
  borderColor: 'var(--docs-card-border)',
  '&, &:hover': {color: 'var(--ifm-font-color-base)', textDecoration: 'none'},
  '&:hover': {borderColor: 'color-mix(in srgb, var(--ifm-font-color-base) 34%, transparent)'},
});

/**
 * Renders up to two callouts above a quickstart: one offering the prewritten LLM prompt for the package,
 * and one linking to the latest quickstart sample archive, sourced from `/data/ecosystem-releases.json`. Each
 * callout is omitted when its source is missing, and nothing renders when neither is available.
 */
export default function SdkQuickstartDownload({
  packageId,
  type = 'sdk',
  sample = undefined,
  prewiredWith = undefined,
  icon = undefined,
  promptFlow = undefined,
  promptSection = 'connect-your-application',
  promptClientId = '<your-client-id>',
}: SdkQuickstartDownloadProps): React.ReactElement | null {
  const {withBaseUrl} = useBaseUrlUtils();
  // Resolved the way a version-less page resolves it, rather than read from the
  // docs context, so the callout also works on the standalone `/sdks-and-tools` routes.
  const active = useActiveVersion(undefined);
  const {preferredVersion} = useDocsPreferredVersion(undefined);
  const latest = useLatestVersion(undefined);
  const {name: version} = active ?? preferredVersion ?? latest;
  const {siteConfig} = useDocusaurusContext();
  const [asset, setAsset] = useState<SdkReleaseAsset | null>(null);
  const [packageName, setPackageName] = useState('');
  const [copyState, setCopyState] = useState<'idle' | 'copying' | 'copied'>('idle');

  useEffect(() => {
    const controller = new AbortController();
    fetch(withBaseUrl('/data/ecosystem-releases.json'), {signal: controller.signal})
      .then((r) => r.json() as Promise<EcosystemReleasesData>)
      .then((data) => {
        const entry = data.releases?.find((release) =>
          sample
            ? release.type === 'sample' && release.packageId === sample
            : release.type === type && release.packageId === packageId,
        );
        const match = entry?.assets.find((a) => a.downloadUrl.endsWith('.zip'));
        if (!entry || !match) return;
        // A sample's release name is not a package, so fall back to the SDK's own package name.
        const sdkPackageName = sample
          ? data.releases.find((release) => release.type === 'sdk' && release.packageId === packageId)?.packageName
          : entry.packageName;
        setPackageName(prewiredWith ?? sdkPackageName ?? '');
        setAsset(match);
      })
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === 'AbortError') return;
      });
    return () => controller.abort();
  }, [withBaseUrl, packageId, type, sample, prewiredWith]);

  const handleCopyPrompt = async (): Promise<void> => {
    if (!promptFlow || copyState === 'copying') return;
    setCopyState('copying');
    try {
      // Docusaurus "current" version (labeled "Next") -> 'next', matching the directory
      // convention generate-prompts.mjs mirrors these files under (static/docs/<versionPath>/...).
      const versionPath = version === 'current' ? 'next' : version;
      const res = await fetch(
        withBaseUrl(
          `/docs/${versionPath}/getting-started/${promptSection}/prompts/${packageId}/${promptFlow}.txt`,
        ),
      );
      const text = await res.text();
      const config = siteConfig.customFields?.product as DocusaurusProductConfig;
      const filled = text
        .replace(/\{\{productName\}\}/g, config.project.name)
        .replace(/\{\{baseUrl\}\}/g, `https://localhost:8090 (or your ${config.project.name} instance URL)`)
        .replace(/\{\{clientId\}\}/g, promptClientId);
      await navigator.clipboard.writeText(filled);
      setCopyState('copied');
      setTimeout(() => setCopyState('idle'), 1800);
    } catch {
      setCopyState('idle');
    }
  };

  if (!asset && !promptFlow) return null;

  return (
    <Callouts>
      {promptFlow && (
        <Callout>
          <CardBody>
            <CardTitle>Set this up with your AI coding agent</CardTitle>
            <CardMeta>Copy a ready-made prompt for Claude Code, Cursor, Copilot, and others.</CardMeta>
          </CardBody>
          <CopyButton type="button" onClick={() => void handleCopyPrompt()} disabled={copyState === 'copying'}>
            {copyState === 'copied' ? <Check size={16} /> : <Copy size={16} />}
            {copyState === 'copied' ? 'Copied' : 'Copy prompt'}
          </CopyButton>
        </Callout>
      )}
      {asset && (
        <Callout>
          {icon && <Logo aria-hidden="true">{icon}</Logo>}
          <CardBody>
            <CardTitle>{promptFlow ? 'Or run the finished sample app' : 'Run the finished sample app'}</CardTitle>
            <CardMeta>
              <span>{asset.sizeLabel}</span>
              {packageName && (
                <>
                  <span aria-hidden="true">&middot;</span>
                  <span>
                    uses <code>{packageName}</code>
                  </span>
                </>
              )}
            </CardMeta>
          </CardBody>
          <DownloadLink href={asset.downloadUrl} target="_blank" rel="noreferrer">
            <DownloadIcon size={16} />
            Download sample
          </DownloadLink>
        </Callout>
      )}
    </Callouts>
  );
}
