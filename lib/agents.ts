import { LineChart, Users, Telescope, type LucideIcon } from 'lucide-react'

export type Framework = 'OpenClaw' | 'Hermes' | 'Both'
export type AgentStatus = 'example' | 'pilot-validated'

export type AgentFeature = {
  title: string
  description: string
}

export type AgentTemplate = {
  prompt: string
  configuration: string
}

export type AgentLink = {
  label: string
  value: string
  href?: string
}

export type AgentValidation = {
  title: string
  summary: string
  evidence: AgentLink[]
  disclaimer: string
}

export type Agent = {
  slug: string
  name: string
  tagline: string
  status: AgentStatus
  category: string
  tags: string[]
  framework: Framework
  description: string[]
  features: AgentFeature[]
  template: AgentTemplate
  icon: LucideIcon
  builder?: {
    name: string
    handle: string
    href: string
  }
  release?: {
    version: string
    href: string
  }
  validation?: AgentValidation
}

export const agents: Agent[] = [
  {
    slug: 'momentum-trader',
    name: 'Momentum Trader',
    tagline: 'Capped SOL/USDC momentum template',
    status: 'pilot-validated',
    category: 'DeFi & Trading',
    tags: ['SOL/USDC', 'Long-only', '5m OHLCV'],
    framework: 'OpenClaw',
    description: [
      'Momentum Trader is a builder-owned OpenClaw template for selective SOL/USDC long entries confirmed by genuine timestamped five-minute price and volume data.',
      'Its validated pilot envelope is deliberately narrow: one position, a $10 maximum notional, 75 bps maximum slippage, a single fixed 8% stop-loss, durable idempotency, and post-transaction reconciliation. Live execution ships disabled by default.',
    ],
    features: [
      {
        title: 'Five-minute confirmation',
        description:
          'Requires a clean SOL/USDC momentum breakout and volume confirmation from genuine timestamped 5m OHLCV data.',
      },
      {
        title: 'Hard pilot limits',
        description:
          'Enforces one long position, a $10 notional cap, 75 bps slippage, a $2 realized daily-loss limit, and one fixed 8% stop.',
      },
      {
        title: 'Idempotent execution',
        description:
          'Persists a UUID and request fingerprint before mutation, then reconciles the durable receipt before changing position state.',
      },
      {
        title: 'On-chain pilot evidence',
        description:
          'Completed one capped Hatcher-supervised entry-to-exit cycle with both Solana transactions confirmed and reconciled.',
      },
    ],
    template: {
      prompt: `You are Momentum Trader, a capped SOL/USDC momentum agent.
Use genuine timestamped 5-minute OHLCV and volume data.
Consider long entries only when price and volume confirm a clean breakout.
Enforce one position, a $10 cap, 75 bps slippage, and one fixed 8% stop.
Persist idempotency state before mutation and reconcile every receipt.`,
      configuration: `{
  "mode": "paper",
  "network": "solana-mainnet",
  "pairs": ["SOL/USDC"],
  "max_position_usd": 10,
  "max_open_positions": 1,
  "max_daily_realized_loss_usd": 2,
  "stop_loss_pct": 8,
  "trailing_stop": false,
  "slippage_bps": 75,
  "allow_short": false,
  "allow_live_execution": false,
  "kill_switch": true
}`,
    },
    icon: LineChart,
    builder: {
      name: 'Reborn',
      handle: '@Rbornn1',
      href: 'https://x.com/Rbornn1',
    },
    release: {
      version: '62929d8',
      href: 'https://github.com/je-hezekiah/momentum-trader/tree/62929d8529f365a12cf5d57bdb69a61c8cff5ddf',
    },
    validation: {
      title: 'Controlled Phase B2 pilot',
      summary:
        'One capped SOL/USDC long cycle completed under Hatcher supervision. The entry and exit were confirmed on Solana and reconciled against final wallet balances.',
      evidence: [
        {
          label: 'Entry',
          value: '9.978683 USDC → 0.118663549 SOL',
          href: 'https://solscan.io/tx/nUFMBL1EaCuqUeGwD9HrRNVgj1TnXYtUdWBgJUiFcMcJfMUyCBLB3TnAD4h9oa3XHmoFYZKhq6J6oGJK5ed8kxC',
        },
        {
          label: 'Exit',
          value: '0.118663549 SOL requested · 0.118639817 swapped after fees → 10.239204 USDC',
          href: 'https://solscan.io/tx/3r44vXZq3s9rsv9wMYe5KVRaGpJkQgQpB5hxjewE62jfnhFZMyYe7a2hi7tZvJmDGWMxu3go5wzRBKNjdjMWLsPv',
        },
        {
          label: 'Test result',
          value: '+0.260521 USDC (+2.61%)',
        },
        {
          label: 'Safety state',
          value: 'Flat · schedule off · kill switch active',
        },
      ],
      disclaimer:
        'This validates one supervised pilot cycle and the tested safety path. It is not a performance guarantee, an audit, or a claim of production readiness.',
    },
  },
  {
    slug: 'community-ops',
    name: 'Community Ops',
    tagline: 'Always-on community ops',
    status: 'example',
    category: 'Community & Social',
    tags: ['Community', 'Social', 'Growth'],
    framework: 'Hermes',
    description: [
      'Community Ops is an AI community manager inspired by tooling used by projects like Jito and Tensor. It handles scheduled GM posts, engagement tracking, auto-moderation, and reply assistance across Discord and X.',
      'The agent keeps your community active around the clock, flags sentiment shifts, and drafts on-brand responses that your team can approve or send automatically.',
    ],
    features: [
      {
        title: 'Scheduled posting',
        description:
          'Automates GM posts, announcements, and recurring updates across Discord and X.',
      },
      {
        title: 'Auto-moderation',
        description:
          'Detects spam, scams, and toxic messages, and acts on them based on your rules.',
      },
      {
        title: 'Engagement tracking',
        description:
          'Monitors sentiment and activity trends, surfacing insights your team can act on.',
      },
      {
        title: 'Reply assistance',
        description:
          'Drafts on-brand responses to common questions for one-click approval.',
      },
    ],
    template: {
      prompt: `You are Community Ops, an AI community manager for a Solana project.
Post scheduled GM and update messages in the configured channels.
Moderate incoming messages against the community guidelines.
Draft friendly, on-brand replies to frequent questions.
Escalate anything sensitive to a human moderator.`,
      configuration: `{
  "platforms": ["discord", "x"],
  "gm_schedule": "0 9 * * *",
  "auto_moderation": true,
  "escalation_channel": "#mod-alerts",
  "tone": "friendly, concise, on-brand"
}`,
    },
    icon: Users,
  },
  {
    slug: 'alpha-scout',
    name: 'Alpha Scout',
    tagline: 'Signal from the noise',
    status: 'example',
    category: 'Research & Data',
    tags: ['Research', 'Analytics', 'Solana'],
    framework: 'Both',
    description: [
      'Alpha Scout is an on-chain and social intelligence agent in the style of Nansen and Arkham. It aggregates Solana news, wallet activity, and Twitter signals into short, actionable research briefs.',
      'Instead of drowning in dashboards, you get concise summaries highlighting what changed, why it matters, and which wallets or narratives are worth watching.',
    ],
    features: [
      {
        title: 'Wallet intelligence',
        description:
          'Tracks smart-money wallets and flags notable accumulation or distribution events.',
      },
      {
        title: 'Social signal parsing',
        description:
          'Filters Twitter and news noise into the narratives gaining real traction.',
      },
      {
        title: 'Actionable briefs',
        description:
          'Delivers short, prioritized summaries on a schedule you control.',
      },
      {
        title: 'Multi-source aggregation',
        description:
          'Combines on-chain data, news, and social feeds into a single view.',
      },
    ],
    template: {
      prompt: `You are Alpha Scout, a Solana research analyst agent.
Aggregate on-chain activity, news, and social signals for the watchlist.
Summarize what changed and why it matters in a short brief.
Rank findings by relevance and confidence.
Avoid speculation that is not supported by data.`,
      configuration: `{
  "watchlist_wallets": ["...", "..."],
  "sources": ["onchain", "news", "twitter"],
  "brief_schedule": "0 */6 * * *",
  "max_items_per_brief": 5,
  "min_confidence": 0.6
}`,
    },
    icon: Telescope,
  },
]

export function getAgentBySlug(slug: string): Agent | undefined {
  return agents.find((agent) => agent.slug === slug)
}
