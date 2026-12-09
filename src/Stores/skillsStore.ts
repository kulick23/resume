import { makeAutoObservable } from 'mobx';

class SkillsStore {
  skills = {
    aiEngineering: [
      'OpenAI Codex',
      'Claude Code',
      'AI-assisted development',
      'Multi-agent workflows',
      'Prompt design',
      'Agent testing',
    ],
    frontend: [
      'React',
      'TypeScript',
      'JavaScript',
      'Vite',
      'SCSS',
      'Redux Toolkit',
      'RTK Query',
      'MobX',
      'MUI',
      'Responsive UI',
    ],
    language: [
      'skills.languages.english',
      'skills.languages.russian',
      'skills.languages.polish',
      'skills.languages.belarusian',
    ],
  };

  constructor() {
    makeAutoObservable(this);
  }
}

const skillsStore = new SkillsStore();

export default skillsStore;
