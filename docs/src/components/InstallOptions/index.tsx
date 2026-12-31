// Copyright 2026 The ThunderID Authors
// SPDX-License-Identifier: Apache-2.0

import {Package, ShipWheel} from '@wso2/oxygen-ui-icons-react';
import React, {cloneElement, isValidElement, useId, useRef, useState, type ReactElement, type ReactNode} from 'react';
import styles from './styles.module.css';
import ClaudeLogo from '@site/src/components/icons/ClaudeLogo';
import CliLogo from '@site/src/components/icons/CliLogo';
import CodexLogo from '@site/src/components/icons/CodexLogo';
import DockerLogo from '@site/src/components/icons/DockerLogo';
import SkillsLogo from '@site/src/components/icons/SkillsLogo';

interface OptionProps {
  value: string;
  label: string;
  hidden?: boolean;
}

const GROUPS: {title: string; values: string[]}[] = [
  {title: 'Run the server', values: ['cli', 'docker', 'helm', 'release']},
  {title: 'Use a coding agent', values: ['claude', 'codex', 'skills']},
];

const ICONS: Record<string, ReactElement> = {
  cli: <CliLogo size={14} />,
  docker: <DockerLogo size={14} />,
  helm: <ShipWheel size={14} />,
  release: <Package size={14} />,
  claude: <ClaudeLogo size={14} />,
  codex: <CodexLogo size={14} />,
  skills: <SkillsLogo size={14} />,
};

/** Shows every way to get the server in two labelled groups. Takes `TabItem` children, matched by `value`. */
export default function InstallOptions({children}: {children: ReactNode}): ReactElement {
  const id = useId();
  const options = React.Children.toArray(children).filter((child): child is ReactElement<OptionProps> =>
    isValidElement<OptionProps>(child),
  );
  const [selected, setSelected] = useState(options[0]?.props.value);
  const rootRef = useRef<HTMLDivElement>(null);

  // Bring the options to the top of the page, so the chosen instructions are in view below them.
  const select = (value: string): void => {
    setSelected(value);
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    rootRef.current?.scrollIntoView({behavior: reduceMotion ? 'auto' : 'smooth', block: 'start'});
  };

  return (
    <div ref={rootRef} className={styles.root}>
      <div className={styles.groups}>
        {GROUPS.map((group, index) => (
          <div key={group.title} role="group" aria-labelledby={`${id}-${index}`}>
            <p id={`${id}-${index}`} className={styles.groupTitle}>{group.title}</p>
            <div className={styles.options}>
              {options.filter(option => group.values.includes(option.props.value)).map(option => (
                <button
                  key={option.props.value}
                  type="button"
                  className={styles.option}
                  aria-pressed={option.props.value === selected}
                  onClick={() => select(option.props.value)}
                >
                  {ICONS[option.props.value]}
                  {option.props.label}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      {options.map(option => cloneElement(option, {key: option.props.value, hidden: option.props.value !== selected}))}
    </div>
  );
}
