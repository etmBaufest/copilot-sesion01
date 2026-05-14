import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext.jsx'

const CARD_SHADOW =
  'rgba(0,0,0,0) 0px 0px 0px 0px, rgba(0,0,0,0) 0px 0px 0px 0px, rgba(0,0,0,0.06) 0px 0px 0px 1px, rgba(0,0,0,0.06) 0px 1px 1px -0.5px, rgba(0,0,0,0.06) 0px 3px 3px -1.5px, rgba(0,0,0,0.06) 0px 6px 6px -3px, rgba(0,0,0,0.06) 0px 12px 12px -6px, rgba(0,0,0,0.06) 0px 24px 24px -12px'

const CERTIFICATIONS = [
  {
    exam: 'AI-901',
    title: 'Microsoft Azure AI Fundamentals',
    level: 'Fundamentals',
    levelColor: '#16A34A',
    levelBg: '#DCFCE7',
    description:
      'Validate foundational knowledge of AI concepts and practical skills using Microsoft Azure AI services and the Foundry platform. Covers responsible AI, generative AI, and AI workloads.',
    url: 'https://learn.microsoft.com/en-us/credentials/certifications/exams/AI-901',
    updated: 'April 2026',
  },
  {
    exam: 'SC-500',
    title: 'Cloud and AI Security Engineer Associate',
    level: 'Associate',
    levelColor: '#2563EB',
    levelBg: '#DBEAFE',
    description:
      'New certification replacing AZ-500 in 2026. Validates the ability to design and implement secure environments using modern security patterns for cloud and AI model protection in enterprise deployments.',
    url: 'https://learn.microsoft.com/en-us/credentials/certifications/cloud-ai-security-engineer-associate',
    updated: 'May 2026',
  },
  {
    exam: 'MS-721',
    title: 'Collaboration Communications Systems Engineer Associate',
    level: 'Associate',
    levelColor: '#2563EB',
    levelBg: '#DBEAFE',
    description:
      'Featured in April 2026 announcements as a skilling option for the Calling for Microsoft Teams specialization. Covers Teams voice, meetings, and collaboration infrastructure.',
    url: 'https://learn.microsoft.com/en-us/credentials/certifications/m365-collaboration-communications-systems-engineer',
    updated: 'April 2026',
  },
  {
    exam: 'AI-102',
    title: 'Azure AI Engineer Associate',
    level: 'Associate',
    levelColor: '#2563EB',
    levelBg: '#DBEAFE',
    description:
      'Design and implement AI solutions using Azure AI services, Azure AI Search, and Azure OpenAI. Covers building intelligent applications with vision, speech, language, and generative AI.',
    url: 'https://learn.microsoft.com/en-us/credentials/certifications/azure-ai-engineer',
    updated: '2026',
  },
  {
    exam: 'AZ-305',
    title: 'Azure Solutions Architect Expert',
    level: 'Expert',
    levelColor: '#7C3AED',
    levelBg: '#EDE9FE',
    description:
      'Design cloud and hybrid solutions on Microsoft Azure. Covers identity, governance, data storage, business continuity, and infrastructure with advanced Azure architecture patterns.',
    url: 'https://learn.microsoft.com/en-us/credentials/certifications/azure-solutions-architect',
    updated: '2026',
  },
  {
    exam: 'DP-700',
    title: 'Fabric Data Engineer Associate',
    level: 'Associate',
    levelColor: '#2563EB',
    levelBg: '#DBEAFE',
    description:
      'Implement and manage data engineering workloads on Microsoft Fabric. Covers data ingestion, transformation, and orchestration using lakehouses, pipelines, and Spark notebooks.',
    url: 'https://learn.microsoft.com/en-us/credentials/certifications/fabric-data-engineer-associate',
    updated: '2026',
  },
]

export default function WelcomePage() {
  const { logout } = useAuth()
  const navigate = useNavigate()
  const username = sessionStorage.getItem('username') || 'User'

  const handleLogout = () => {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Header */}
      <header className="bg-[#111827] px-6 py-4 flex items-center justify-between">
        <span className="text-white text-lg font-semibold tracking-tight">
          FlowOps
        </span>
        <button
          onClick={handleLogout}
          className="text-sm text-white/80 border border-white/20 rounded-full px-4 py-[6px] hover:bg-white/10 active:bg-white/20 transition-colors"
          style={{ letterSpacing: '0.35px' }}
        >
          Sign out
        </button>
      </header>

      {/* Main content */}
      <main
        className="flex-1 px-4 py-10"
        style={{
          background:
            'radial-gradient(circle at center, rgba(255,237,213,0.3) 0%, transparent 70%), #ffffff',
        }}
      >
        <div className="max-w-4xl mx-auto flex flex-col gap-10">
          {/* Welcome card */}
          <div className="flex justify-center">
            <div className="w-full max-w-sm">
              <div
                className="bg-white/90 backdrop-blur-md rounded-[32px] p-8"
                style={{ boxShadow: CARD_SHADOW }}
              >
                <div className="flex flex-col items-center text-center gap-4">
                  {/* Avatar placeholder */}
                  <div className="w-16 h-16 rounded-full bg-[#E0E7FF] flex items-center justify-center">
                    <span className="text-2xl font-semibold text-[#111827]">
                      {username.charAt(0).toUpperCase()}
                    </span>
                  </div>

                  <div>
                    <h2 className="text-xl font-semibold text-[#111827] tracking-tight">
                      Welcome back!
                    </h2>
                    <p className="mt-1 text-sm font-light text-[#6B7280]">
                      Signed in as
                    </p>
                    <p className="mt-1 text-base font-medium text-[#111827]">
                      {username}
                    </p>
                  </div>

                  <div className="w-full pt-4 border-t border-[#E5E7EB]">
                    <p className="text-xs font-light text-[#6B7280]">
                      Your session is active. Use the sign out button in the
                      header when you are done.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Microsoft Certifications section */}
          <section>
            <div className="mb-6 text-center">
              <h3 className="text-xl font-semibold text-[#111827] tracking-tight">
                Microsoft Certifications 2026
              </h3>
              <p className="mt-1 text-sm font-light text-[#6B7280]">
                Latest certifications and updates from Microsoft Learn
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.exam}
                  className="bg-white/90 backdrop-blur-md rounded-2xl p-6 flex flex-col gap-3"
                  style={{ boxShadow: CARD_SHADOW }}
                >
                  {/* Exam code + level badge */}
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#6B7280] tracking-widest uppercase">
                      {cert.exam}
                    </span>
                    <span
                      className="text-xs font-medium px-2 py-0.5 rounded-full"
                      style={{ color: cert.levelColor, background: cert.levelBg }}
                    >
                      {cert.level}
                    </span>
                  </div>

                  {/* Title */}
                  <h4 className="text-sm font-semibold text-[#111827] leading-snug">
                    {cert.title}
                  </h4>

                  {/* Description */}
                  <p className="text-xs font-light text-[#6B7280] leading-relaxed flex-1">
                    {cert.description}
                  </p>

                  {/* Footer */}
                  <div className="flex items-center justify-between pt-3 border-t border-[#E5E7EB]">
                    <span className="text-xs text-[#9CA3AF]">
                      Updated {cert.updated}
                    </span>
                    <a
                      href={cert.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-medium text-[#111827] hover:underline"
                    >
                      Learn more →
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}
