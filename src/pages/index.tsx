import type { ReactNode } from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import styles from './index.module.css';

type Category = {
  number: string;
  path: string;
  title: string;
  english: string;
  description: string;
};

const categories: Category[] = [
  {
    number: '01',
    path: '/docs/computer-science',
    title: '计算机科学',
    english: 'Computer Science',
    description:
      '数学基础、计算机组成原理、操作系统、计算机网络、数据结构与算法。',
  },
  {
    number: '02',
    path: '/docs/frontend',
    title: '前端开发',
    english: 'Frontend Development',
    description:
      'JavaScript、TypeScript、React、Vue、浏览器原理与前端工程化。',
  },
  {
    number: '03',
    path: '/docs/backend',
    title: '后端开发',
    english: 'Backend Development',
    description:
      'Node.js、数据库、接口设计、缓存机制、并发处理与服务端开发。',
  },
  {
    number: '04',
    path: '/docs/software-engineering',
    title: '软件工程',
    english: 'Software Engineering',
    description:
      '设计模式、软件测试、Git、Linux、Docker、自动化部署与系统设计。',
  },
  {
    number: '05',
    path: '/docs/ai',
    title: '人工智能',
    english: 'Artificial Intelligence',
    description:
      '大语言模型、AI 应用开发、RAG、Agent、MCP 与智能工作流。',
  },
  {
    number: '06',
    path: '/docs/projects',
    title: '项目实践',
    english: 'Projects & Practice',
    description:
      '记录从需求分析、技术选型、编码实现到部署上线的完整过程。',
  },
];

function HeroSection(): ReactNode {
  return (
    <header className={styles.hero}>
      <div className={styles.heroContent}>
        <div className={styles.badge}>
          <span className={styles.statusDot} />
          持续学习中
        </div>

        <h1 className={styles.title}>
          你好，我是
          <span className={styles.highlight}> CYL</span>
          <span className={styles.cursor}>.</span>
        </h1>

        <p className={styles.subtitle}>
          Frontend Developer · Full-Stack Learner
        </p>

        <p className={styles.description}>
          一名前端开发工程师，正在系统学习计算机科学，
          <br />
          探索全栈开发与人工智能应用。
        </p>

        <div className={styles.skills}>
          {[
            'JavaScript',
            'TypeScript',
            'React',
            'Vue',
            'Node.js',
            'AI',
          ].map((skill) => (
            <span key={skill} className={styles.skill}>
              {skill}
            </span>
          ))}
        </div>

        <div className={styles.actions}>
          <Link
            className={styles.primaryButton}
            to="/docs/intro">
            进入知识库 →
          </Link>

          <Link
            className={styles.secondaryButton}
            to="/blog">
            学习日志
          </Link>

          <Link
            className={styles.secondaryButton}
            href="https://github.com/cyldstore">
            GitHub ↗
          </Link>
        </div>
      </div>
    </header>
  );
}

function CategorySection(): ReactNode {
  return (
    <section className={styles.categorySection}>
      <div className={styles.sectionHeader}>
        <span className={styles.sectionLabel}>
          KNOWLEDGE BASE
        </span>

        <h2>学习与探索</h2>

        <p>从计算机基础到实际工程，逐步构建完整的知识体系。</p>
      </div>

      <div className={styles.grid}>
        {categories.map((item) => (
          <Link
            to={item.path}
            key={item.number}
            className={styles.card}>
            <span className={styles.number}>
              {item.number}<span aria-hidden="true" style={{float: "right"}}>→</span>
            </span>

            <h3>{item.title}</h3>

            <div className={styles.english}>
              {item.english}
            </div>

            <p>{item.description}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}

function QuoteSection(): ReactNode {
  return (
    <section className={styles.quoteSection}>
      <p>允许自己走得慢一点，但希望这一次能够一直走下去。</p>
      <span>始于 2026 年 12 月 19 日</span>
    </section>
  );
}

export default function Home(): ReactNode {
  return (
    <Layout
      title="首页"
      description="CYL 的个人技术博客，记录计算机科学、全栈开发与人工智能应用的学习历程。">
      <main>
        <HeroSection />
        <CategorySection />
        <QuoteSection />
      </main>
    </Layout>
  );
}