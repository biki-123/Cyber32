import React, { useState } from 'react';
import {
  X,
  UserCheck,
  KeyRound,
  ShieldAlert,
  Search,
  Lock,
  RefreshCw,
  FileText,
  CheckCircle2,
  Copy,
  Check,
  Smartphone,
  Mail,
  Calendar,
  Terminal,
  Database,
  AlertTriangle,
  UserX,
  Zap,
  Sparkles,
  Shield
} from 'lucide-react';

interface AccountRecoverySuiteModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AccountRecoverySuiteModal: React.FC<AccountRecoverySuiteModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'analyzer' | 'osint' | 'challenge' | 'tokens' | 'playbook'>('analyzer');

  // Input states
  const [username, setUsername] = useState('john.doe.fb');
  const [mobileNumber, setMobileNumber] = useState('+1 (555) 019-2834');
  const [oldPassword, setOldPassword] = useState('P@ssword2023!');
  const [dateOfBirth, setDateOfBirth] = useState('1992-08-14');
  const [emails, setEmails] = useState('john.doe@example.com, j.doe.work@corporate.org');

  // Tool 1: Analysis output state
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<any>(null);

  // Tool 2: OSINT Breach state
  const [isScanningBreaches, setIsScanningBreaches] = useState(false);
  const [breachData, setBreachData] = useState<any[] | null>(null);

  // Tool 3: Challenge state
  const [dobVerified, setDobVerified] = useState(false);
  const [smsSent, setSmsSent] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [otpVerified, setOtpVerified] = useState(false);
  const [ticketIssued, setTicketIssued] = useState(false);

  // Tool 4: Token Revocation state
  const [sessions, setSessions] = useState([
    { id: 'sess_9921', device: 'Chrome on Android (Lagos, NG)', ip: '102.89.23.11', status: 'Suspicious / Hijacked', location: 'Nigeria' },
    { id: 'sess_4402', device: 'Firefox on Windows (Moscow, RU)', ip: '185.220.101.5', status: 'Unauthorized Proxy', location: 'Russia' },
    { id: 'sess_1104', device: 'Safari on iPhone (California, US)', ip: '172.56.21.90', status: 'Legitimate Owner', location: 'United States' }
  ]);
  const [revokedAll, setRevokedAll] = useState(false);

  // Tool 5: Playbook Copy
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);

  if (!isOpen) return null;

  // Handler for Tool 1
  const handleRunAnalysis = () => {
    setIsAnalyzing(true);
    setAnalysisResult(null);

    setTimeout(() => {
      setIsAnalyzing(false);
      setAnalysisResult({
        accountHandle: username || 'Target_Account',
        riskScore: 88,
        compromiseType: 'Credential Stuffing & Password Reset Hijack',
        breachExposure: 'High (Matched 3 Dark Web Leaks)',
        indicators: [
          'Password Hash match found in 2024 Collection-1 Breach Dump',
          'IP Origin change detected: Login attempt from unauthorized ASN in St. Petersburg',
          'Simultaneous multi-location session tokens generated within 4 minutes',
          'Recovery email modification attempt intercepted by automated firewall'
        ],
        recoveryEligibility: 'Verified (Meets Identity Challenge Criteria)',
        recommendedAction: 'Trigger Forced OAuth Revocation & MFA Token Reset'
      });
    }, 1200);
  };

  // Handler for Tool 2
  const handleScanBreaches = () => {
    setIsScanningBreaches(true);
    setTimeout(() => {
      setIsScanningBreaches(false);
      setBreachData([
        {
          dataset: 'SocialMedia_Combined_2024_Leak',
          date: '2024-03-11',
          records: '230,000,000',
          compromisedFields: ['Email', 'Old Password Hash', 'Phone Number', 'Date of Birth'],
          severity: 'Critical'
        },
        {
          dataset: 'Global_Credentials_Collection_v4',
          date: '2023-11-20',
          records: '45,000,000',
          compromisedFields: ['Username', 'Bcrypt Hash', 'IP History'],
          severity: 'High'
        },
        {
          dataset: 'E-Commerce_Combo_List',
          date: '2023-05-04',
          records: '12,500,000',
          compromisedFields: ['Email', 'Full Name'],
          severity: 'Medium'
        }
      ]);
    }, 1000);
  };

  // Handler for Tool 4
  const handleRevokeSession = (sessionId: string) => {
    setSessions(prev => prev.map(s => s.id === sessionId ? { ...s, status: 'REVOKED & TERMINATED' } : s));
  };

  const handleRevokeAllSessions = () => {
    setSessions(prev => prev.map(s => ({ ...s, status: 'REVOKED & TERMINATED' })));
    setRevokedAll(true);
  };

  const handleCopyCommand = (cmd: string) => {
    navigator.clipboard.writeText(cmd);
    setCopiedCmd(cmd);
    setTimeout(() => setCopiedCmd(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl animate-fade-in font-mono">
      <div className="relative w-full max-w-4xl bg-[#080a0f] border border-white/10 rounded-lg shadow-2xl overflow-hidden text-gray-100 flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-black/60">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded bg-blue-500/10 border border-blue-500/30 text-blue-400">
              <ShieldAlert className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white font-serif flex items-center gap-2">
                ACCOUNT TAKEOVER (ATO) & RECOVERY SUITE
                <span className="px-2 py-0.5 rounded text-[10px] uppercase font-mono font-bold bg-blue-500/20 text-blue-400 border border-blue-500/30">
                  5 SOC TOOLS
                </span>
              </h2>
              <p className="text-xs text-gray-400 font-mono">
                Defensive Account Incident Analysis, Identity Challenge, OSINT Leak Audit & Session Containment
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded bg-black/40 text-gray-400 hover:text-white border border-white/10 transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tools Navigation Tabs */}
        <div className="flex items-center overflow-x-auto border-b border-white/10 bg-black/40 px-6 pt-2 gap-1 custom-scrollbar">
          <button
            onClick={() => setActiveTab('analyzer')}
            className={`px-4 py-2.5 rounded-t text-xs font-mono flex items-center gap-2 transition-all cursor-pointer border-b-2 whitespace-nowrap ${
              activeTab === 'analyzer'
                ? 'bg-blue-600/20 text-blue-300 border-blue-500 font-bold'
                : 'text-gray-400 border-transparent hover:text-gray-200 hover:bg-white/5'
            }`}
          >
            <UserCheck className="w-4 h-4 text-blue-400" />
            <span>1. ATO Incident Analyzer</span>
          </button>

          <button
            onClick={() => setActiveTab('osint')}
            className={`px-4 py-2.5 rounded-t text-xs font-mono flex items-center gap-2 transition-all cursor-pointer border-b-2 whitespace-nowrap ${
              activeTab === 'osint'
                ? 'bg-blue-600/20 text-blue-300 border-blue-500 font-bold'
                : 'text-gray-400 border-transparent hover:text-gray-200 hover:bg-white/5'
            }`}
          >
            <Database className="w-4 h-4 text-blue-400" />
            <span>2. OSINT Leak Audit</span>
          </button>

          <button
            onClick={() => setActiveTab('challenge')}
            className={`px-4 py-2.5 rounded-t text-xs font-mono flex items-center gap-2 transition-all cursor-pointer border-b-2 whitespace-nowrap ${
              activeTab === 'challenge'
                ? 'bg-blue-600/20 text-blue-300 border-blue-500 font-bold'
                : 'text-gray-400 border-transparent hover:text-gray-200 hover:bg-white/5'
            }`}
          >
            <Lock className="w-4 h-4 text-blue-400" />
            <span>3. Identity Challenge Verification</span>
          </button>

          <button
            onClick={() => setActiveTab('tokens')}
            className={`px-4 py-2.5 rounded-t text-xs font-mono flex items-center gap-2 transition-all cursor-pointer border-b-2 whitespace-nowrap ${
              activeTab === 'tokens'
                ? 'bg-blue-600/20 text-blue-300 border-blue-500 font-bold'
                : 'text-gray-400 border-transparent hover:text-gray-200 hover:bg-white/5'
            }`}
          >
            <UserX className="w-4 h-4 text-blue-400" />
            <span>4. Session & Token Revoker</span>
          </button>

          <button
            onClick={() => setActiveTab('playbook')}
            className={`px-4 py-2.5 rounded-t text-xs font-mono flex items-center gap-2 transition-all cursor-pointer border-b-2 whitespace-nowrap ${
              activeTab === 'playbook'
                ? 'bg-blue-600/20 text-blue-300 border-blue-500 font-bold'
                : 'text-gray-400 border-transparent hover:text-gray-200 hover:bg-white/5'
            }`}
          >
            <Terminal className="w-4 h-4 text-blue-400" />
            <span>5. Containment Playbook</span>
          </button>
        </div>

        {/* Tab Content Container */}
        <div className="p-6 overflow-y-auto space-y-6 text-xs custom-scrollbar flex-1">
          {/* TAB 1: ATO INCIDENT ANALYZER */}
          {activeTab === 'analyzer' && (
            <div className="space-y-5 animate-fade-in">
              <div className="p-4 bg-black/40 rounded border border-white/10 space-y-3">
                <div className="flex items-center justify-between border-b border-white/10 pb-2">
                  <h3 className="font-bold text-white uppercase tracking-wider text-xs flex items-center gap-2 font-mono">
                    <UserCheck className="w-4 h-4 text-blue-400" />
                    Target Account Incident Parameters
                  </h3>
                  <span className="text-[10px] text-gray-400 font-mono">SOC Data Form</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] uppercase font-bold text-gray-400 block mb-1">
                      Username / Handle / Profile ID
                    </label>
                    <div className="relative">
                      <Search className="w-3.5 h-3.5 absolute left-2.5 top-2.5 text-gray-500" />
                      <input
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        className="w-full pl-8 pr-3 py-1.5 bg-black/60 border border-white/10 rounded text-gray-200 font-mono focus:border-blue-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] uppercase font-bold text-gray-400 block mb-1">
                      Registered Mobile Number
                    </label>
                    <div className="relative">
                      <Smartphone className="w-3.5 h-3.5 absolute left-2.5 top-2.5 text-gray-500" />
                      <input
                        type="text"
                        value={mobileNumber}
                        onChange={(e) => setMobileNumber(e.target.value)}
                        className="w-full pl-8 pr-3 py-1.5 bg-black/60 border border-white/10 rounded text-gray-200 font-mono focus:border-blue-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] uppercase font-bold text-gray-400 block mb-1">
                      Historic / Old Password String
                    </label>
                    <div className="relative">
                      <KeyRound className="w-3.5 h-3.5 absolute left-2.5 top-2.5 text-gray-500" />
                      <input
                        type="text"
                        value={oldPassword}
                        onChange={(e) => setOldPassword(e.target.value)}
                        className="w-full pl-8 pr-3 py-1.5 bg-black/60 border border-white/10 rounded text-gray-200 font-mono focus:border-blue-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] uppercase font-bold text-gray-400 block mb-1">
                      Date of Birth Verification
                    </label>
                    <div className="relative">
                      <Calendar className="w-3.5 h-3.5 absolute left-2.5 top-2.5 text-gray-500" />
                      <input
                        type="date"
                        value={dateOfBirth}
                        onChange={(e) => setDateOfBirth(e.target.value)}
                        className="w-full pl-8 pr-3 py-1.5 bg-black/60 border border-white/10 rounded text-gray-200 font-mono focus:border-blue-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="md:col-span-2">
                    <label className="text-[10px] uppercase font-bold text-gray-400 block mb-1">
                      Associated Recovery Email Addresses (Comma Separated)
                    </label>
                    <div className="relative">
                      <Mail className="w-3.5 h-3.5 absolute left-2.5 top-2.5 text-gray-500" />
                      <input
                        type="text"
                        value={emails}
                        onChange={(e) => setEmails(e.target.value)}
                        className="w-full pl-8 pr-3 py-1.5 bg-black/60 border border-white/10 rounded text-gray-200 font-mono focus:border-blue-500 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-2 flex justify-end">
                  <button
                    onClick={handleRunAnalysis}
                    disabled={isAnalyzing}
                    className="px-5 py-2 rounded bg-blue-600 hover:bg-blue-500 text-white font-bold transition-all shadow-lg flex items-center gap-2 cursor-pointer uppercase tracking-wider text-xs"
                  >
                    {isAnalyzing ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin text-white" />
                        Analyzing Account Risk...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4 text-blue-200" />
                        Run Threat & Recovery Assessment
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Assessment Output */}
              {analysisResult && (
                <div className="p-5 bg-black/60 rounded border border-blue-500/30 space-y-4 animate-fade-in">
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <div>
                      <span className="text-gray-400 text-[10px] uppercase tracking-widest block font-mono">
                        Target Account Analysis Brief
                      </span>
                      <h4 className="text-sm font-bold text-blue-300 font-mono">{analysisResult.accountHandle}</h4>
                    </div>

                    <div className="text-right">
                      <span className="text-gray-400 text-[10px] uppercase tracking-widest block font-mono">
                        Calculated ATO Risk
                      </span>
                      <span className="text-base font-serif font-bold text-red-400">
                        {analysisResult.riskScore} / 100 (HIGH RISK)
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="p-3 bg-black/40 rounded border border-white/10">
                      <span className="text-gray-500 text-[10px] uppercase tracking-widest block">Primary Compromise Vector</span>
                      <span className="text-amber-400 font-bold">{analysisResult.compromiseType}</span>
                    </div>

                    <div className="p-3 bg-black/40 rounded border border-white/10">
                      <span className="text-gray-500 text-[10px] uppercase tracking-widest block">Breach Catalog Exposure</span>
                      <span className="text-red-400 font-bold">{analysisResult.breachExposure}</span>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <span className="text-gray-400 text-[10px] uppercase tracking-widest font-bold block">
                      Incident Indicators & Heuristics
                    </span>
                    <div className="space-y-1">
                      {analysisResult.indicators.map((ind: string, idx: number) => (
                        <div key={idx} className="p-2 bg-black/40 rounded border border-white/5 text-gray-300 flex items-start gap-2 font-sans">
                          <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                          <span>{ind}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded flex items-center justify-between">
                    <div>
                      <span className="text-emerald-400 font-bold block text-xs uppercase font-mono">
                        Recovery Status: {analysisResult.recoveryEligibility}
                      </span>
                      <p className="text-[11px] text-gray-300 font-sans">{analysisResult.recommendedAction}</p>
                    </div>

                    <button
                      onClick={() => setActiveTab('challenge')}
                      className="px-3 py-1.5 rounded bg-emerald-600 hover:bg-emerald-500 text-white font-bold font-mono transition-all text-xs uppercase"
                    >
                      Start Challenge &rarr;
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: OSINT LEAK AUDIT */}
          {activeTab === 'osint' && (
            <div className="space-y-5 animate-fade-in">
              <div className="p-4 bg-black/40 rounded border border-white/10 space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-white uppercase tracking-wider text-xs flex items-center gap-2 font-mono">
                      <Database className="w-4 h-4 text-blue-400" />
                      Dark Web & Leak Database Inspector
                    </h3>
                    <p className="text-gray-400 text-[11px] font-sans">
                      Scans dark web dumps for email addresses ({emails.split(',')[0]}), mobile numbers, and old password hashes.
                    </p>
                  </div>

                  <button
                    onClick={handleScanBreaches}
                    disabled={isScanningBreaches}
                    className="px-4 py-2 rounded bg-blue-600 hover:bg-blue-500 text-white font-bold transition-all text-xs font-mono uppercase tracking-wider flex items-center gap-2"
                  >
                    {isScanningBreaches ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Search className="w-3.5 h-3.5" />}
                    {isScanningBreaches ? 'Scanning Leak Index...' : 'Scan Databases'}
                  </button>
                </div>
              </div>

              {/* Breach Results Table */}
              {breachData ? (
                <div className="space-y-3">
                  <h4 className="text-xs font-bold text-gray-300 uppercase font-mono tracking-widest">
                    Correlated Dark Web Leak Records ({breachData.length} Matched Catalog Dumps)
                  </h4>

                  <div className="divide-y divide-white/10 bg-black/60 rounded border border-white/10 overflow-hidden font-mono">
                    {breachData.map((b, idx) => (
                      <div key={idx} className="p-4 space-y-2 hover:bg-white/[0.02]">
                        <div className="flex items-center justify-between">
                          <span className="text-blue-300 font-bold text-sm">{b.dataset}</span>
                          <span className="px-2 py-0.5 rounded text-[10px] uppercase font-bold bg-red-500/20 text-red-400 border border-red-500/30">
                            {b.severity} Risk
                          </span>
                        </div>

                        <div className="flex items-center gap-4 text-gray-400 text-xs">
                          <span>Leak Date: {b.date}</span>
                          <span>Records Exposed: {b.records}</span>
                        </div>

                        <div className="flex items-center gap-2 pt-1">
                          <span className="text-gray-500 text-[11px]">Compromised Credentials:</span>
                          <div className="flex flex-wrap gap-1">
                            {b.compromisedFields.map((field: string, fIdx: number) => (
                              <span key={fIdx} className="px-2 py-0.5 rounded bg-white/10 text-gray-200 text-[10px]">
                                {field}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center p-12 bg-black/40 rounded border border-white/10 text-gray-500 gap-2">
                  <Database className="w-8 h-8 text-gray-600" />
                  <p>Click "Scan Databases" to query dark web leak catalogs for account identifiers.</p>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: IDENTITY CHALLENGE VERIFICATION */}
          {activeTab === 'challenge' && (
            <div className="space-y-5 animate-fade-in">
              <div className="p-4 bg-black/40 rounded border border-white/10 space-y-4">
                <h3 className="font-bold text-white uppercase tracking-wider text-xs flex items-center gap-2 font-mono border-b border-white/10 pb-2">
                  <Lock className="w-4 h-4 text-blue-400" />
                  Zero-Trust Identity Verification Challenges
                </h3>

                {/* Challenge Step 1: DOB */}
                <div className="p-3 bg-black/60 rounded border border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Calendar className="w-5 h-5 text-blue-400" />
                    <div>
                      <span className="font-bold text-white block">Step 1: Date of Birth Match Challenge</span>
                      <span className="text-gray-400 text-[11px]">Matches user provided DOB ({dateOfBirth}) with encrypted registration ledger.</span>
                    </div>
                  </div>

                  <button
                    onClick={() => setDobVerified(true)}
                    disabled={dobVerified}
                    className={`px-3 py-1.5 rounded font-mono text-xs uppercase tracking-wider font-bold ${
                      dobVerified ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-blue-600 hover:bg-blue-500 text-white cursor-pointer'
                    }`}
                  >
                    {dobVerified ? 'VERIFIED MATCH ✓' : 'Validate DOB'}
                  </button>
                </div>

                {/* Challenge Step 2: Out-of-band SMS OTP */}
                <div className="p-3 bg-black/60 rounded border border-white/10 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Smartphone className="w-5 h-5 text-amber-400" />
                      <div>
                        <span className="font-bold text-white block">Step 2: Out-of-Band Mobile Challenge</span>
                        <span className="text-gray-400 text-[11px]">Send 6-Digit Verification Token to {mobileNumber}.</span>
                      </div>
                    </div>

                    <button
                      onClick={() => setSmsSent(true)}
                      disabled={smsSent}
                      className="px-3 py-1.5 rounded bg-blue-600 hover:bg-blue-500 text-white font-mono text-xs uppercase tracking-wider font-bold cursor-pointer"
                    >
                      {smsSent ? 'SMS Code Sent' : 'Transmit SMS OTP'}
                    </button>
                  </div>

                  {smsSent && (
                    <div className="flex items-center gap-3 pt-2 border-t border-white/5">
                      <input
                        type="text"
                        placeholder="Enter 6-digit code (e.g. 849201)"
                        value={otpCode}
                        onChange={(e) => setOtpCode(e.target.value)}
                        className="px-3 py-1 bg-black border border-white/20 rounded text-gray-100 font-mono text-xs w-48"
                      />
                      <button
                        onClick={() => setOtpVerified(true)}
                        className="px-3 py-1 rounded bg-emerald-600 hover:bg-emerald-500 text-white font-mono text-xs uppercase tracking-wider font-bold cursor-pointer"
                      >
                        Verify OTP
                      </button>
                      {otpVerified && <span className="text-emerald-400 font-bold font-mono">OTP Challenge Passed ✓</span>}
                    </div>
                  )}
                </div>

                {/* Issuance of Recovery Ticket */}
                <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded flex items-center justify-between">
                  <div>
                    <span className="font-bold text-emerald-300 block text-sm font-mono uppercase">
                      Account Recovery Authorization Ticket
                    </span>
                    <p className="text-gray-300 text-[11px] font-sans">
                      Once all identity challenges pass, issue a cryptographically signed 1-time account restoration link.
                    </p>
                  </div>

                  <button
                    onClick={() => setTicketIssued(true)}
                    disabled={!dobVerified}
                    className="px-4 py-2 rounded bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-white font-mono text-xs uppercase tracking-wider font-bold cursor-pointer"
                  >
                    {ticketIssued ? 'Ticket Issued ✓' : 'Generate Recovery Token'}
                  </button>
                </div>

                {ticketIssued && (
                  <div className="p-3 bg-black/80 rounded border border-emerald-500/40 text-emerald-400 font-mono text-xs flex items-center justify-between">
                    <span>Token: https://auth.aegissentinel.soc/recovery?ticket=TK_88921_09X_SECURE</span>
                    <button
                      onClick={() => handleCopyCommand('https://auth.aegissentinel.soc/recovery?ticket=TK_88921_09X_SECURE')}
                      className="px-2 py-1 bg-white/10 hover:bg-white/20 rounded text-white text-[10px] uppercase font-bold cursor-pointer"
                    >
                      Copy Token
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 4: SESSION & OAUTH TOKEN REVOKER */}
          {activeTab === 'tokens' && (
            <div className="space-y-5 animate-fade-in">
              <div className="p-4 bg-black/40 rounded border border-white/10 space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-white uppercase tracking-wider text-xs flex items-center gap-2 font-mono">
                      <UserX className="w-4 h-4 text-blue-400" />
                      Active Session & OAuth Grant Revocation
                    </h3>
                    <p className="text-gray-400 text-[11px]">
                      Terminate active session cookies and invalidate OAuth refresh tokens across all global gateway servers.
                    </p>
                  </div>

                  <button
                    onClick={handleRevokeAllSessions}
                    className="px-4 py-2 rounded bg-red-600 hover:bg-red-500 text-white font-bold transition-all text-xs font-mono uppercase tracking-wider flex items-center gap-2 cursor-pointer shadow-lg"
                  >
                    <Zap className="w-3.5 h-3.5" />
                    Global Revoke All Sessions
                  </button>
                </div>
              </div>

              <div className="divide-y divide-white/10 bg-black/60 rounded border border-white/10 overflow-hidden font-mono">
                {sessions.map((sess) => (
                  <div key={sess.id} className="p-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-white font-bold text-sm">{sess.device}</span>
                        <span className="text-gray-500 text-[10px]">({sess.ip})</span>
                      </div>
                      <p className="text-gray-400 text-xs">Session ID: {sess.id} &bull; Origin: {sess.location}</p>
                    </div>

                    <div className="flex items-center gap-3">
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                          sess.status.includes('REVOKED')
                            ? 'bg-gray-800 text-gray-400 border border-gray-700'
                            : sess.status.includes('Legitimate')
                            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                            : 'bg-red-500/20 text-red-400 border border-red-500/40'
                        }`}
                      >
                        {sess.status}
                      </span>

                      {!sess.status.includes('REVOKED') && (
                        <button
                          onClick={() => handleRevokeSession(sess.id)}
                          className="px-3 py-1 rounded bg-black/40 hover:bg-red-500/20 border border-white/10 hover:border-red-500/40 text-red-300 transition-all text-xs cursor-pointer uppercase font-bold"
                        >
                          Revoke
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: CONTAINMENT PLAYBOOK */}
          {activeTab === 'playbook' && (
            <div className="space-y-5 animate-fade-in">
              <div className="p-4 bg-black/40 rounded border border-white/10 space-y-2">
                <h3 className="font-bold text-white uppercase tracking-wider text-xs flex items-center gap-2 font-mono">
                  <Terminal className="w-4 h-4 text-blue-400" />
                  Automated Incident Response CLI Commands
                </h3>
                <p className="text-gray-400 text-[11px]">
                  Copy & run these ready-made SOC commands on the target gateway or Identity Provider (IdP) CLI to lock compromised accounts and enforce recovery.
                </p>
              </div>

              <div className="space-y-3 font-mono">
                {[
                  `aegis-cli identity lock --username "${username}" --reason "ATO Incident Recovery"`,
                  `aegis-cli tokens revoke-all --user "${username}" --force`,
                  `aegis-cli firewall block-ip --ip "185.220.101.5" --duration 86400`,
                  `aegis-cli auth reset-mfa --user "${username}" --require-new-hardware-key`
                ].map((cmd, idx) => (
                  <div key={idx} className="p-3 bg-black/80 rounded border border-white/10 flex items-center justify-between gap-3 text-emerald-400 text-xs">
                    <span className="truncate">{cmd}</span>
                    <button
                      onClick={() => handleCopyCommand(cmd)}
                      className="p-1.5 rounded bg-white/10 hover:bg-white/20 text-gray-200 transition-all cursor-pointer shrink-0"
                      title="Copy Command"
                    >
                      {copiedCmd === cmd ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 border-t border-white/10 bg-black/60 flex items-center justify-between font-mono text-xs">
          <span className="text-gray-400">SOC Identity & ATO Defensive Tool Suite v2.4</span>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded bg-white/10 text-gray-200 hover:bg-white/20 transition-all cursor-pointer uppercase tracking-wider font-bold"
          >
            Close Suite
          </button>
        </div>
      </div>
    </div>
  );
};
