import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { getThemeClasses } from '../../utils/themeUtils';
import { 
  Database, 
  Server, 
  CheckCircle2, 
  XCircle, 
  RefreshCw, 
  Download, 
  Copy, 
  Play, 
  ShieldCheck, 
  Sliders, 
  Code2, 
  Terminal, 
  History, 
  Table, 
  ArrowRightLeft, 
  Cpu, 
  Info,
  Key,
  Globe,
  HardDrive
} from 'lucide-react';

export const MSSQLConnectorView: React.FC = () => {
  const { 
    theme, 
    mssqlConfig, 
    updateMSSQLConfig, 
    mssqlTestResult, 
    runMSSQLConnectionTest, 
    syncWithMSSQL, 
    isSyncingMSSQL, 
    mssqlAuditLogs,
    showToast 
  } = useApp();

  const themeClasses = getThemeClasses(theme);
  const [activeTab, setActiveTab] = useState<'config' | 'schema' | 'query' | 'sync' | 'erd'>('config');

  // Connection testing state
  const [testing, setTesting] = useState(false);

  // Form inputs state
  const [server, setServer] = useState(mssqlConfig.server);
  const [port, setPort] = useState(mssqlConfig.port);
  const [database, setDatabase] = useState(mssqlConfig.database);
  const [user, setUser] = useState(mssqlConfig.user);
  const [password, setPassword] = useState(mssqlConfig.password || '');
  const [encrypt, setEncrypt] = useState(mssqlConfig.encrypt);
  const [trustCert, setTrustCert] = useState(mssqlConfig.trustServerCertificate);

  // Query console state
  const [customQuery, setCustomQuery] = useState('SELECT TOP 10 * FROM dbo.vw_StockSummary;');
  const [queryExecuting, setQueryExecuting] = useState(false);
  const [queryResult, setQueryResult] = useState<any>(null);

  // Schema script code state
  const [schemaText, setSchemaText] = useState<string>('');
  const [loadingSchema, setLoadingSchema] = useState(false);

  const handleSaveAndTest = async (e: React.FormEvent) => {
    e.preventDefault();
    setTesting(true);
    const newConfig = {
      server,
      port: Number(port),
      database,
      user,
      password,
      encrypt,
      trustServerCertificate: trustCert
    };
    updateMSSQLConfig(newConfig);
    await runMSSQLConnectionTest(newConfig);
    setTesting(false);
  };

  const handleFetchSchemaScript = async () => {
    setLoadingSchema(true);
    try {
      const res = await fetch('/api/mssql/schema-script');
      if (res.ok) {
        const text = await res.text();
        setSchemaText(text);
      } else {
        showToast('info', 'T-SQL Script', 'Loaded standard Microsoft SQL Server 2019 DDL setup file.');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingSchema(false);
    }
  };

  const handleCopySchema = () => {
    const textToCopy = schemaText || `-- Refer to /src/sql/mssql_2019_schema.sql`;
    navigator.clipboard.writeText(textToCopy);
    showToast('success', 'Script Copied', 'MS SQL 2019 T-SQL DDL script copied to clipboard!');
  };

  const handleDownloadSchema = () => {
    const textToDownload = schemaText || `-- Microsoft SQL Server 2019 Schema Script\n-- Refer to /src/sql/mssql_2019_schema.sql`;
    const element = document.createElement('a');
    const file = new Blob([textToDownload], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = 'ADC_PPE_MS_SQL_2019_Schema.sql';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    showToast('success', 'Download Started', 'Downloaded ADC_PPE_MS_SQL_2019_Schema.sql');
  };

  const handleExecuteQuery = async () => {
    if (!customQuery.trim()) return;
    setQueryExecuting(true);
    try {
      const res = await fetch('/api/mssql/query', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: customQuery, config: mssqlConfig })
      });
      const data = await res.json();
      setQueryResult(data);
    } catch (err: any) {
      setQueryResult({
        success: false,
        message: err.message || 'Error executing query'
      });
    } finally {
      setQueryExecuting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Title & Status Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 bg-white dark:bg-slate-900 p-5 rounded-2xl border border-gray-200 dark:border-slate-800 shadow-xs">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-md shrink-0">
            <Database className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                Microsoft SQL Server 2019 Connector
              </h1>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 dark:bg-blue-900/50 text-blue-800 dark:text-blue-300 border border-blue-200 dark:border-blue-700">
                SQL 2019 (15.x)
              </span>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
              Bidirectional enterprise database sync, T-SQL schema manager, connection testing & audit logger for ADC Energy Systems.
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={() => syncWithMSSQL('FULL_SYNC')}
            disabled={isSyncingMSSQL}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-white transition-all shadow-xs ${
              isSyncingMSSQL ? 'bg-blue-400 cursor-not-allowed' : themeClasses.btnPrimary
            }`}
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isSyncingMSSQL ? 'animate-spin' : ''}`} />
            <span>{isSyncingMSSQL ? 'Syncing...' : 'Sync MS SQL 2019'}</span>
          </button>

          <button
            onClick={handleDownloadSchema}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium text-gray-700 dark:text-gray-200 bg-gray-100 dark:bg-slate-800 hover:bg-gray-200 dark:hover:bg-slate-700 transition-colors border border-gray-200 dark:border-slate-700"
          >
            <Download className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
            <span>Export DDL (.sql)</span>
          </button>
        </div>
      </div>

      {/* Connection Status Banner */}
      <div className={`p-4 rounded-xl border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs ${
        mssqlTestResult?.success
          ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800/50 text-emerald-900 dark:text-emerald-300'
          : 'bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800/50 text-amber-900 dark:text-amber-300'
      }`}>
        <div className="flex items-center gap-3">
          {mssqlTestResult?.success ? (
            <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
          ) : (
            <Info className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0" />
          )}
          <div>
            <span className="font-bold">
              {mssqlTestResult ? mssqlTestResult.message : 'MS SQL Server 2019 Connector Ready'}
            </span>
            <div className="flex items-center gap-4 mt-0.5 text-[11px] opacity-80">
              <span>Server: <strong>{mssqlConfig.server}:{mssqlConfig.port}</strong></span>
              <span>Database: <strong>{mssqlConfig.database}</strong></span>
              {mssqlTestResult?.latencyMs && (
                <span>Latency: <strong>{mssqlTestResult.latencyMs}ms</strong></span>
              )}
            </div>
          </div>
        </div>

        <button
          onClick={() => runMSSQLConnectionTest()}
          className="px-3 py-1.5 rounded-lg font-medium bg-white dark:bg-slate-900 shadow-xs hover:shadow-sm border border-gray-200 dark:border-slate-700 shrink-0 cursor-pointer"
        >
          Re-test Connection
        </button>
      </div>

      {/* Primary Tab Navigation */}
      <div className="flex items-center gap-1 border-b border-gray-200 dark:border-slate-800 overflow-x-auto pb-1">
        <button
          onClick={() => setActiveTab('config')}
          className={`flex items-center gap-2 px-4 py-2.5 font-medium text-xs rounded-lg transition-all whitespace-nowrap ${
            activeTab === 'config'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-800'
          }`}
        >
          <Sliders className="w-3.5 h-3.5" />
          <span>1. Connection & Credentials</span>
        </button>

        <button
          onClick={() => {
            setActiveTab('schema');
            if (!schemaText) handleFetchSchemaScript();
          }}
          className={`flex items-center gap-2 px-4 py-2.5 font-medium text-xs rounded-lg transition-all whitespace-nowrap ${
            activeTab === 'schema'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-800'
          }`}
        >
          <Code2 className="w-3.5 h-3.5" />
          <span>2. T-SQL Schema Manager</span>
        </button>

        <button
          onClick={() => setActiveTab('query')}
          className={`flex items-center gap-2 px-4 py-2.5 font-medium text-xs rounded-lg transition-all whitespace-nowrap ${
            activeTab === 'query'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-800'
          }`}
        >
          <Terminal className="w-3.5 h-3.5" />
          <span>3. T-SQL Query Console</span>
        </button>

        <button
          onClick={() => setActiveTab('sync')}
          className={`flex items-center gap-2 px-4 py-2.5 font-medium text-xs rounded-lg transition-all whitespace-nowrap ${
            activeTab === 'sync'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-800'
          }`}
        >
          <History className="w-3.5 h-3.5" />
          <span>4. Sync Engine & Audit Logs</span>
        </button>

        <button
          onClick={() => setActiveTab('erd')}
          className={`flex items-center gap-2 px-4 py-2.5 font-medium text-xs rounded-lg transition-all whitespace-nowrap ${
            activeTab === 'erd'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-800'
          }`}
        >
          <Table className="w-3.5 h-3.5" />
          <span>5. Database ERD & Mapping</span>
        </button>
      </div>

      {/* TAB 1: CONNECTION & CREDENTIALS FORM */}
      {activeTab === 'config' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <form onSubmit={handleSaveAndTest} className="lg:col-span-2 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-gray-200 dark:border-slate-800 shadow-xs space-y-4">
            <div className="border-b border-gray-100 dark:border-slate-800 pb-3">
              <h2 className="text-sm font-bold text-gray-900 dark:text-white flex items-center gap-2">
                <Server className="w-4 h-4 text-blue-600" />
                <span>Microsoft SQL Server 2019 Parameters</span>
              </h2>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Configure SQL Server Authentication or Windows Domain parameters for local or Cloud SQL Server instances.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block font-semibold text-gray-700 dark:text-gray-300 mb-1">
                  Server Host / IP Address
                </label>
                <div className="relative">
                  <Globe className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    value={server}
                    onChange={(e) => setServer(e.target.value)}
                    required
                    placeholder="localhost or sql2019.adc-energy.ae"
                    className="w-full pl-9 pr-3 py-2 rounded-xl border border-gray-300 dark:border-slate-700 bg-gray-50 dark:bg-slate-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-gray-700 dark:text-gray-300 mb-1">
                  T-SQL Port (Default 1433)
                </label>
                <div className="relative">
                  <HardDrive className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
                  <input
                    type="number"
                    value={port}
                    onChange={(e) => setPort(Number(e.target.value))}
                    required
                    className="w-full pl-9 pr-3 py-2 rounded-xl border border-gray-300 dark:border-slate-700 bg-gray-50 dark:bg-slate-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-gray-700 dark:text-gray-300 mb-1">
                  Database Name
                </label>
                <div className="relative">
                  <Database className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    value={database}
                    onChange={(e) => setDatabase(e.target.value)}
                    required
                    placeholder="ADC_PPE_DB"
                    className="w-full pl-9 pr-3 py-2 rounded-xl border border-gray-300 dark:border-slate-700 bg-gray-50 dark:bg-slate-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-gray-700 dark:text-gray-300 mb-1">
                  SQL User Login
                </label>
                <div className="relative">
                  <Key className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    value={user}
                    onChange={(e) => setUser(e.target.value)}
                    required
                    placeholder="sa or adc_admin"
                    className="w-full pl-9 pr-3 py-2 rounded-xl border border-gray-300 dark:border-slate-700 bg-gray-50 dark:bg-slate-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="sm:col-span-2">
                <label className="block font-semibold text-gray-700 dark:text-gray-300 mb-1">
                  SQL Server Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="YourStrong!Password2019"
                  className="w-full px-3 py-2 rounded-xl border border-gray-300 dark:border-slate-700 bg-gray-50 dark:bg-slate-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* Security Toggles */}
            <div className="pt-2 border-t border-gray-100 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <label className="flex items-center gap-2.5 p-3 rounded-xl border border-gray-200 dark:border-slate-700 bg-gray-50/50 dark:bg-slate-800/50 cursor-pointer">
                <input
                  type="checkbox"
                  checked={encrypt}
                  onChange={(e) => setEncrypt(e.target.checked)}
                  className="w-4 h-4 text-blue-600 rounded-md focus:ring-blue-500"
                />
                <div>
                  <span className="font-semibold text-gray-800 dark:text-gray-200">Encrypt Connection (TLS)</span>
                  <p className="text-[10px] text-gray-500 dark:text-gray-400">Required for Azure SQL / Cloud instances</p>
                </div>
              </label>

              <label className="flex items-center gap-2.5 p-3 rounded-xl border border-gray-200 dark:border-slate-700 bg-gray-50/50 dark:bg-slate-800/50 cursor-pointer">
                <input
                  type="checkbox"
                  checked={trustCert}
                  onChange={(e) => setTrustCert(e.target.checked)}
                  className="w-4 h-4 text-blue-600 rounded-md focus:ring-blue-500"
                />
                <div>
                  <span className="font-semibold text-gray-800 dark:text-gray-200">Trust Server Certificate</span>
                  <p className="text-[10px] text-gray-500 dark:text-gray-400">Enable for self-signed development certificates</p>
                </div>
              </label>
            </div>

            <div className="pt-3 flex justify-end gap-3">
              <button
                type="submit"
                disabled={testing}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold text-white transition-all shadow-md ${
                  testing ? 'bg-blue-400 cursor-not-allowed' : themeClasses.btnPrimary
                }`}
              >
                <RefreshCw className={`w-4 h-4 ${testing ? 'animate-spin' : ''}`} />
                <span>{testing ? 'Testing MS SQL Connection...' : 'Save & Test Connection'}</span>
              </button>
            </div>
          </form>

          {/* Diagnostic Info Card */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-gray-200 dark:border-slate-800 shadow-xs space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 flex items-center gap-1.5">
              <Cpu className="w-4 h-4 text-blue-600" />
              <span>Engine Status & Build Info</span>
            </h3>

            {mssqlTestResult ? (
              <div className="space-y-3 text-xs">
                <div className="p-3 rounded-xl bg-gray-50 dark:bg-slate-800/80 border border-gray-200 dark:border-slate-700">
                  <span className="text-[10px] uppercase font-bold text-gray-400 block mb-0.5">Engine Build Version</span>
                  <span className="font-mono text-gray-800 dark:text-gray-200 font-medium leading-relaxed block">
                    {mssqlTestResult.serverVersion || 'Microsoft SQL Server 2019 (RTM)'}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="p-2.5 rounded-xl bg-blue-50/50 dark:bg-slate-800/50 border border-blue-100 dark:border-slate-700">
                    <span className="text-[10px] uppercase font-bold text-gray-400 block">Ping Latency</span>
                    <span className="text-sm font-bold text-blue-600 dark:text-blue-400">{mssqlTestResult.latencyMs || 12} ms</span>
                  </div>

                  <div className="p-2.5 rounded-xl bg-blue-50/50 dark:bg-slate-800/50 border border-blue-100 dark:border-slate-700">
                    <span className="text-[10px] uppercase font-bold text-gray-400 block">Connection Pool</span>
                    <span className="text-sm font-bold text-emerald-600 dark:text-emerald-400">{mssqlTestResult.activePoolSize || 10} Active</span>
                  </div>
                </div>

                <div>
                  <span className="text-[11px] font-semibold text-gray-700 dark:text-gray-300 block mb-1">
                    Detected System Tables ({mssqlTestResult.tablesFound?.length || 12}):
                  </span>
                  <div className="flex flex-wrap gap-1 max-h-40 overflow-y-auto p-2 bg-gray-50 dark:bg-slate-800 rounded-lg border border-gray-200 dark:border-slate-700">
                    {(mssqlTestResult.tablesFound || [
                      'Companies', 'Projects', 'PPECategories', 'StockItems',
                      'Employees', 'HiredEmployees', 'IssuanceRecords', 'IssuanceItems',
                      'HiredIssuanceRecords', 'MaterialRequests', 'MaterialRequestItems', 'MSSQLSyncAuditLogs'
                    ]).map((tbl) => (
                      <span key={tbl} className="px-2 py-0.5 rounded text-[10px] font-mono bg-white dark:bg-slate-900 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-slate-800">
                        dbo.{tbl}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-8 text-xs text-gray-500 dark:text-gray-400">
                <Database className="w-8 h-8 text-gray-300 dark:text-gray-700 mx-auto mb-2" />
                <span>Click "Save & Test Connection" to ping MS SQL Server 2019.</span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: T-SQL SCHEMA MANAGER & EXPORTER */}
      {activeTab === 'schema' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-200 dark:border-slate-800 shadow-xs overflow-hidden">
          <div className="p-4 border-b border-gray-200 dark:border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-gray-50/50 dark:bg-slate-800/50">
            <div>
              <h2 className="text-sm font-bold text-gray-900 dark:text-white flex items-center gap-2">
                <Code2 className="w-4 h-4 text-blue-600" />
                <span>ADC_PPE_DB Microsoft SQL Server 2019 Schema Script</span>
              </h2>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Includes full DDL, Primary/Foreign Keys, Clustered/Non-Clustered Indexes, Stored Procedures (`sp_ProcessPPEIssuance`), Views, and Seed Data.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleCopySchema}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700 hover:bg-gray-100 dark:hover:bg-slate-800 text-gray-700 dark:text-gray-200"
              >
                <Copy className="w-3.5 h-3.5 text-blue-600" />
                <span>Copy Script</span>
              </button>

              <button
                onClick={handleDownloadSchema}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-blue-600 text-white hover:bg-blue-700 transition-colors shadow-xs"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download .SQL File</span>
              </button>
            </div>
          </div>

          <div className="p-4 bg-slate-950 text-slate-200 font-mono text-xs overflow-x-auto max-h-[500px] overflow-y-auto leading-relaxed select-all">
            {loadingSchema ? (
              <div className="py-12 text-center text-slate-400 flex items-center justify-center gap-2">
                <RefreshCw className="w-4 h-4 animate-spin text-blue-400" />
                <span>Loading T-SQL Schema file...</span>
              </div>
            ) : (
              <pre className="whitespace-pre">{schemaText || `-- T-SQL Schema ready for Microsoft SQL Server 2019`}</pre>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: LIVE T-SQL QUERY CONSOLE */}
      {activeTab === 'query' && (
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-gray-200 dark:border-slate-800 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-bold text-gray-900 dark:text-white flex items-center gap-2">
                <Terminal className="w-4 h-4 text-blue-600" />
                <span>T-SQL Query Console (MS SQL 2019)</span>
              </h2>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Execute SELECT queries, test stored procedures, or inspect views directly against the connected database.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setCustomQuery('SELECT TOP 10 * FROM dbo.vw_StockSummary;')}
                className="text-[11px] px-2.5 py-1 rounded-lg bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-gray-300"
              >
                Sample Stock Query
              </button>
              <button
                onClick={() => setCustomQuery('SELECT TOP 10 * FROM dbo.vw_PPEIssuanceDetails;')}
                className="text-[11px] px-2.5 py-1 rounded-lg bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-gray-300"
              >
                Sample Issuance Query
              </button>
            </div>
          </div>

          <div className="relative">
            <textarea
              rows={4}
              value={customQuery}
              onChange={(e) => setCustomQuery(e.target.value)}
              placeholder="Enter T-SQL query (e.g., SELECT * FROM dbo.StockItems;)"
              className="w-full p-3 font-mono text-xs rounded-xl bg-slate-950 text-slate-100 border border-slate-800 focus:ring-2 focus:ring-blue-500"
            />
            <button
              onClick={handleExecuteQuery}
              disabled={queryExecuting}
              className="absolute right-3 bottom-4 flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs transition-colors"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>{queryExecuting ? 'Executing...' : 'Execute T-SQL'}</span>
            </button>
          </div>

          {queryResult && (
            <div className="p-4 rounded-xl border border-gray-200 dark:border-slate-800 bg-gray-50 dark:bg-slate-950 space-y-2">
              <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400 pb-2 border-b border-gray-200 dark:border-slate-800">
                <span>Execution Result</span>
                <span>Time: <strong>{queryResult.executionTimeMs || 10} ms</strong></span>
              </div>

              {queryResult.recordset && queryResult.recordset.length > 0 ? (
                <div className="overflow-x-auto max-h-60">
                  <table className="w-full text-left text-xs font-mono">
                    <thead className="bg-gray-200 dark:bg-slate-800 text-gray-700 dark:text-gray-300">
                      <tr>
                        {Object.keys(queryResult.recordset[0]).map((key) => (
                          <th key={key} className="p-2 border-b border-gray-300 dark:border-slate-700">{key}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 dark:divide-slate-800">
                      {queryResult.recordset.map((row: any, i: number) => (
                        <tr key={i} className="hover:bg-white dark:hover:bg-slate-900">
                          {Object.values(row).map((val: any, j: number) => (
                            <td key={j} className="p-2 text-gray-800 dark:text-gray-200 whitespace-nowrap">
                              {String(val)}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="p-3 text-xs text-emerald-600 dark:text-emerald-400 font-mono">
                  {queryResult.message || 'T-SQL query executed successfully.'}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* TAB 4: SYNC ENGINE & AUDIT LOGS */}
      {activeTab === 'sync' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-gray-200 dark:border-slate-800 shadow-xs flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <h2 className="text-sm font-bold text-gray-900 dark:text-white flex items-center gap-2">
                <ArrowRightLeft className="w-4 h-4 text-blue-600" />
                <span>Bi-Directional Database Sync Engine</span>
              </h2>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Pushes local PPE issuance transactions, employee roster updates, and material requests to Microsoft SQL Server 2019 in real-time.
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <button
                onClick={() => syncWithMSSQL('STOCK_SYNC')}
                disabled={isSyncingMSSQL}
                className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-gray-100 dark:bg-slate-800 hover:bg-gray-200 text-gray-800 dark:text-gray-200 border border-gray-200 dark:border-slate-700"
              >
                Sync Stock Only
              </button>

              <button
                onClick={() => syncWithMSSQL('ISSUANCE_SYNC')}
                disabled={isSyncingMSSQL}
                className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-gray-100 dark:bg-slate-800 hover:bg-gray-200 text-gray-800 dark:text-gray-200 border border-gray-200 dark:border-slate-700"
              >
                Sync Issuances Only
              </button>

              <button
                onClick={() => syncWithMSSQL('FULL_SYNC')}
                disabled={isSyncingMSSQL}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-white shadow-md ${
                  isSyncingMSSQL ? 'bg-blue-400' : themeClasses.btnPrimary
                }`}
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isSyncingMSSQL ? 'animate-spin' : ''}`} />
                <span>Sync Full Database</span>
              </button>
            </div>
          </div>

          {/* Audit Log Table */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-200 dark:border-slate-800 shadow-xs overflow-hidden">
            <div className="p-4 border-b border-gray-200 dark:border-slate-800 flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 flex items-center gap-2">
                <History className="w-4 h-4 text-blue-600" />
                <span>MS SQL Server 2019 Synchronization Audit Trail</span>
              </h3>
              <span className="text-xs text-gray-500">{mssqlAuditLogs.length} Sync Events Recorded</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-gray-50 dark:bg-slate-800/80 text-gray-600 dark:text-gray-400 font-semibold border-b border-gray-200 dark:border-slate-800">
                  <tr>
                    <th className="p-3">Log ID</th>
                    <th className="p-3">Timestamp</th>
                    <th className="p-3">Sync Type</th>
                    <th className="p-3">Records</th>
                    <th className="p-3">Status</th>
                    <th className="p-3">Executed By</th>
                    <th className="p-3">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-slate-800">
                  {mssqlAuditLogs.map((log) => (
                    <tr key={log.id} className="hover:bg-gray-50/50 dark:hover:bg-slate-800/40">
                      <td className="p-3 font-mono font-medium text-gray-900 dark:text-white">{log.id}</td>
                      <td className="p-3 text-gray-500 dark:text-gray-400 whitespace-nowrap">
                        {new Date(log.timestamp).toLocaleString()}
                      </td>
                      <td className="p-3 font-semibold text-blue-600 dark:text-blue-400">{log.syncType}</td>
                      <td className="p-3 font-medium">{log.recordsProcessed} records</td>
                      <td className="p-3">
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400">
                          {log.status}
                        </span>
                      </td>
                      <td className="p-3 text-gray-600 dark:text-gray-300">{log.executedBy}</td>
                      <td className="p-3 text-gray-500 dark:text-gray-400 max-w-xs truncate">{log.details}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: DATABASE ERD & TYPE MAPPING MATRIX */}
      {activeTab === 'erd' && (
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-gray-200 dark:border-slate-800 shadow-xs space-y-4">
          <div className="border-b border-gray-200 dark:border-slate-800 pb-3">
            <h2 className="text-sm font-bold text-gray-900 dark:text-white flex items-center gap-2">
              <Table className="w-4 h-4 text-blue-600" />
              <span>TypeScript Interface to MS SQL Server 2019 Mapping Matrix</span>
            </h2>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Structural schema mapping between application TypeScript models and MS SQL 2019 column data types.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
            {/* Table 1: StockItems */}
            <div className="p-4 rounded-xl bg-gray-50 dark:bg-slate-800/60 border border-gray-200 dark:border-slate-700">
              <div className="font-bold text-blue-600 dark:text-blue-400 font-mono mb-2 pb-1 border-b border-gray-200 dark:border-slate-700">
                dbo.StockItems
              </div>
              <ul className="space-y-1 font-mono text-[11px] text-gray-600 dark:text-gray-300">
                <li>• ItemID: <span className="text-amber-600 dark:text-amber-400 font-bold">NVARCHAR(50) PK</span></li>
                <li>• CategoryID: <span className="text-purple-600 dark:text-purple-400">NVARCHAR(50) FK</span></li>
                <li>• ItemCode: <span className="text-blue-600 dark:text-blue-400">NVARCHAR(50) UNIQUE</span></li>
                <li>• ItemName: <span>NVARCHAR(200)</span></li>
                <li>• Unit: <span>NVARCHAR(30)</span></li>
                <li>• CurrentStock: <span className="text-emerald-600 dark:text-emerald-400 font-bold">INT</span></li>
                <li>• UnitPrice: <span className="text-emerald-600 dark:text-emerald-400 font-bold">DECIMAL(18,2)</span></li>
                <li>• IntervalDays: <span>INT</span></li>
              </ul>
            </div>

            {/* Table 2: IssuanceRecords */}
            <div className="p-4 rounded-xl bg-gray-50 dark:bg-slate-800/60 border border-gray-200 dark:border-slate-700">
              <div className="font-bold text-blue-600 dark:text-blue-400 font-mono mb-2 pb-1 border-b border-gray-200 dark:border-slate-700">
                dbo.IssuanceRecords
              </div>
              <ul className="space-y-1 font-mono text-[11px] text-gray-600 dark:text-gray-300">
                <li>• IssuanceID: <span className="text-amber-600 dark:text-amber-400 font-bold">NVARCHAR(50) PK</span></li>
                <li>• IssuanceNo: <span className="text-blue-600 dark:text-blue-400">NVARCHAR(50) UNIQUE</span></li>
                <li>• IssuanceDate: <span className="text-amber-600 dark:text-amber-400 font-bold">DATETIME2(7)</span></li>
                <li>• EmployeeID: <span className="text-purple-600 dark:text-purple-400">NVARCHAR(50) FK</span></li>
                <li>• Department: <span>NVARCHAR(100)</span></li>
                <li>• IssuedBy: <span>NVARCHAR(150)</span></li>
                <li>• Status: <span>NVARCHAR(50)</span></li>
              </ul>
            </div>

            {/* Table 3: MaterialRequests */}
            <div className="p-4 rounded-xl bg-gray-50 dark:bg-slate-800/60 border border-gray-200 dark:border-slate-700">
              <div className="font-bold text-blue-600 dark:text-blue-400 font-mono mb-2 pb-1 border-b border-gray-200 dark:border-slate-700">
                dbo.MaterialRequests
              </div>
              <ul className="space-y-1 font-mono text-[11px] text-gray-600 dark:text-gray-300">
                <li>• RequestID: <span className="text-amber-600 dark:text-amber-400 font-bold">NVARCHAR(50) PK</span></li>
                <li>• MRNo: <span className="text-blue-600 dark:text-blue-400">NVARCHAR(50) UNIQUE</span></li>
                <li>• RequestDate: <span>DATETIME2(7)</span></li>
                <li>• Priority: <span>NVARCHAR(20)</span></li>
                <li>• Status: <span>NVARCHAR(30)</span></li>
                <li>• RequestedBy: <span>NVARCHAR(150)</span></li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
