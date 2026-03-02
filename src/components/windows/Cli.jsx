import React from 'react'
import MacWindow from './MacWindow'
import Terminal from 'react-console-emulator'
import "./cli.scss"

const Cli = ({windowName, setWindowsState}) => {
  const commands = {
    echo: {
      description: 'Echo a passed string.',
      usage: 'echo <string>',
      fn: (...args) => args.join(' ')
    },
    about: {
      description: 'Show a short bio of the portfolio owner.',
      usage: 'about',
      fn: () =>
        'Hi, I\'m Shivam Prajapati, a full‑stack developer building things with React and Node.'
    },
    projects: {
      description: 'List some sample projects.',
      usage: 'projects',
      fn: () => 'project1\nproject2\nproject3'
    },
    contact: {
      description: 'Show contact information.',
      usage: 'contact',
      fn: () => 'Email: shivam@example.com\nGitHub: github.com/ShivamPrajapati'
    },
    skills: {
      description: 'List key technical skills.',
      usage: 'skills',
      fn: () => 'JavaScript, React, Node.js, Express, MongoDB, CSS'
    },
    experience: {
      description: 'Brief summary of work experience.',
      usage: 'experience',
      fn: () => '3 years as a full‑stack developer at Acme Corp; 2 years freelancing'
    }
  };

  // build welcome string with available commands and descriptions
  const baseLines = [
    'Welcome to the portfolio terminal!',
    'Available commands:'
  ];
  Object.entries(commands).forEach(([name, cmd]) => {
    baseLines.push(`  ${name} - ${cmd.description}`);
  });
  
  // calculate maximum line length for box width
  const maxLength = baseLines.reduce((max, line) => Math.max(max, line.length), 0);
  const horizontal = '─'.repeat(maxLength + 2);
  const welcomeLines = [
    `┌${horizontal}┐`,
    ...baseLines.map(line => `│ ${line.padEnd(maxLength)} │`),
    `└${horizontal}┘`
  ];
  const welcome = welcomeLines.join('\n');

  return (
    <MacWindow windowName={windowName} setWindowsState={setWindowsState}>
      <div className="cli-window">
        <Terminal
          commands={commands}
          welcomeMessage={welcome}
          promptLabel={'me@ShivamPrajapati:~$'}
          promptLabelStyle={{ color: 'green' }}
        />
      </div>
    </MacWindow>
  );
}

export default Cli