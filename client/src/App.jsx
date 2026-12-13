import { useEffect } from "react";
import { useState } from "react";
import {
  LayoutDashboard,
  Database,
  Upload,
  BrainCircuit,
  Settings,
  Bell,
  Search,
  FileSpreadsheet,
  TrendingUp,
  BarChart3,
  Sparkles,
  ArrowUpRight,
  Menu,
  LoaderCircle,
} from "lucide-react";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

import Papa from "papaparse";
import "./App.css";
import ReactMarkdown from "react-markdown";

const sampleData = [
  { month: "Jan", sales: 12000 },
  { month: "Feb", sales: 15000 },
  { month: "Mar", sales: 11000 },
  { month: "Apr", sales: 18000 },
  { month: "May", sales: 22000 },
  { month: "Jun", sales: 26000 },
];

function App() {
  const [data, setData] = useState(sampleData);
  const [fileName, setFileName] = useState("Sample sales data");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [backendStatus, setBackendStatus] = useState("Checking...");
  const [analysis, setAnalysis] = useState(null);
  const [analysisError, setAnalysisError] = useState("");
  const [aiInsights, setAiInsights] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  useEffect(() => {
    fetch("https://insightai-backend-bpyz.onrender.com/api/health")
      .then((response) => response.json())
      .then((result) => {
        setBackendStatus(result.message);
      })
      .catch((error) => {
        console.error("Backend connection failed:", error);
        setBackendStatus("Backend connection failed");
      });
  }, []);

  const handleUpload = (event) => {
    const file = event.target.files[0];

    if (!file) return;

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,

      // Clean up CSV column names
      transformHeader: (header) =>
        header
          .replace(/^\uFEFF/, "")
          .trim()
          .toLowerCase(),

      complete: (results) => {
        console.log("CSV results:", results.data);

        const parsedData = results.data
          .map((row) => ({
            month: row.month?.trim(),
            sales: Number(row.sales),
          }))
          .filter((row) => row.month && Number.isFinite(row.sales));

        if (parsedData.length === 0) {
          alert("Please upload a CSV with Month and Sales columns.");
          return;
        }

        setData(parsedData);
        setFileName(file.name);
      },

      error: (error) => {
        console.error("CSV parsing error:", error);
        alert("Unable to read this CSV file.");
      },
    });

    event.target.value = "";
  };

  const handleAnalyze = async () => {
    setIsAnalyzing(true);
    setAnalysisError("");
    setAnalysis(null);
    setAiInsights("");

    try {
      // Step 1: Calculate basic statistics
      const analysisResponse = await fetch(
        "https://insightai-backend-bpyz.onrender.com/api/analyze",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ data }),
        },
      );

      const analysisResult = await analysisResponse.json();

      if (!analysisResponse.ok) {
        throw new Error(analysisResult.message || "Analysis failed.");
      }

      setAnalysis(analysisResult.analysis);

      // Step 2: Generate AI insights using Gemini
      const insightsResponse = await fetch(
        "https://insightai-backend-bpyz.onrender.com/api/insights",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ data }),
        },
      );

      const insightsResult = await insightsResponse.json();

      if (!insightsResponse.ok) {
        throw new Error(
          insightsResult.message || "AI insights generation failed.",
        );
      }

      setAiInsights(insightsResult.insights);
    } catch (error) {
      setAnalysisError(error.message);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const totalSales = data.reduce((total, item) => total + item.sales, 0);

  const averageSales = data.length ? totalSales / data.length : 0;

  const highestSales = data.length
    ? Math.max(...data.map((item) => item.sales))
    : 0;

  const formatCurrency = (value) =>
    new Intl.NumberFormat("en-AU", {
      style: "currency",
      currency: "AUD",
      maximumFractionDigits: 0,
    }).format(value);

  return (
    <div className="app-container">
      {/* Sidebar */}
      <aside className={`sidebar ${mobileMenu ? "open" : ""}`}>
        <div className="brand">
          <div className="brand-icon">
            <BrainCircuit size={24} />
          </div>
          <span>InsightAI</span>
        </div>

        <div className="nav-section">
          <p className="nav-label">WORKSPACE</p>

          <div className="nav-item active">
            <LayoutDashboard size={19} />
            <span>Dashboard</span>
          </div>

          <div className="nav-item">
            <Database size={19} />
            <span>My Datasets</span>
          </div>

          <div className="nav-item">
            <BarChart3 size={19} />
            <span>Analytics</span>
          </div>
        </div>

        <div className="nav-section">
          <p className="nav-label">PREFERENCES</p>

          <div className="nav-item">
            <Settings size={19} />
            <span>Settings</span>
          </div>
        </div>

        <div className="sidebar-bottom">
          <div className="profile">
            <div className="avatar">RV</div>
            <div>
              <strong>My Workspace</strong>
              <p>Personal account</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <header className="topbar">
          <button
            className="mobile-menu"
            onClick={() => setMobileMenu(!mobileMenu)}
          >
            <Menu size={22} />
          </button>

          <div className="breadcrumb">
            Workspace <span>/</span> Dashboard
          </div>

          <div className="topbar-right">
            <button className="icon-button">
              <Search size={19} />
            </button>
            <button className="icon-button">
              <Bell size={19} />
            </button>
            <div className="avatar small">RV</div>
          </div>
        </header>

        <div className="dashboard">
          <section className="welcome-section">
            <div>
              <p className="eyebrow">YOUR ANALYTICS WORKSPACE</p>
              <h1>Good day, Ronald 👋</h1>
              <p className="welcome-description">
                Understand your data and discover insights with the power of AI.
              </p>
            </div>

            <label className="upload-button">
              <Upload size={18} />
              Upload dataset
              <input type="file" accept=".csv" onChange={handleUpload} hidden />
            </label>
          </section>

          {/* Backend Connection Status */}
          <p className="backend-status">Backend status: {backendStatus}</p>

          {/* Statistics */}
          <section className="stats-grid">
            <div className="stat-card">
              <div className="stat-top">
                <span>Total Sales</span>
                <div className="stat-icon purple">
                  <TrendingUp size={20} />
                </div>
              </div>
              <h2>{formatCurrency(totalSales)}</h2>
              <p className="stat-note">Across uploaded dataset</p>
            </div>

            <div className="stat-card">
              <div className="stat-top">
                <span>Average Sales</span>
                <div className="stat-icon blue">
                  <BarChart3 size={20} />
                </div>
              </div>
              <h2>{formatCurrency(averageSales)}</h2>
              <p className="stat-note">Average per record</p>
            </div>

            <div className="stat-card">
              <div className="stat-top">
                <span>Highest Sales</span>
                <div className="stat-icon green">
                  <ArrowUpRight size={20} />
                </div>
              </div>
              <h2>{formatCurrency(highestSales)}</h2>
              <p className="stat-note">Highest recorded value</p>
            </div>

            <div className="stat-card">
              <div className="stat-top">
                <span>Data Records</span>
                <div className="stat-icon orange">
                  <Database size={20} />
                </div>
              </div>
              <h2>{data.length}</h2>
              <p className="stat-note">Records currently loaded</p>
            </div>
          </section>

          {/* Chart */}
          <section className="content-card chart-card">
            <div className="card-heading">
              <div>
                <h3>Sales Overview</h3>
                <p>Visualise your dataset performance</p>
              </div>
              <span className="dataset-tag">
                <FileSpreadsheet size={15} />
                {fileName}
              </span>
            </div>

            <div className="chart-container">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient
                      id="salesGradient"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="0%"
                        stopColor="#7667e8"
                        stopOpacity={0.25}
                      />
                      <stop offset="100%" stopColor="#7667e8" stopOpacity={0} />
                    </linearGradient>
                  </defs>

                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="#eeeeF4"
                  />

                  <XAxis dataKey="month" axisLine={false} tickLine={false} />

                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(value) => `$${value / 1000}k`}
                  />

                  <Tooltip formatter={(value) => formatCurrency(value)} />

                  <Area
                    type="monotone"
                    dataKey="sales"
                    stroke="#7667e8"
                    strokeWidth={3}
                    fill="url(#salesGradient)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </section>

          {/* Data Preview */}
          <section className="content-card data-preview-card">
            <div className="card-heading">
              <div>
                <h3>Data Preview</h3>
                <p>Review the data from your uploaded dataset</p>
              </div>

              <span className="dataset-tag">{data.length} records</span>
            </div>

            <div className="table-container">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Month</th>
                    <th>Sales</th>
                  </tr>
                </thead>

                <tbody>
                  {data.map((item, index) => (
                    <tr key={index}>
                      <td>{item.month}</td>
                      <td>{formatCurrency(item.sales)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* AI Insights */}
          <section className="content-card ai-card">
            <div className="ai-heading">
              <div className="ai-icon">
                <Sparkles size={22} />
              </div>
              <div>
                <h3>AI Insights</h3>
                <p>Your intelligent data assistant</p>
              </div>
            </div>

            <div className="ai-placeholder">
              <BrainCircuit size={32} />

              <h4>Ready to analyse your dataset?</h4>

              <p>
                Analyse your uploaded sales data and calculate important
                statistics.
              </p>

              <button
                className="analyse-button"
                onClick={handleAnalyze}
                disabled={isAnalyzing || data.length === 0}
              >
                {isAnalyzing ? (
                  <>
                    <LoaderCircle className="loading-spinner" size={17} />
                    Analysing...
                  </>
                ) : (
                  "Analyse Dataset"
                )}
              </button>

              {analysisError && (
                <p className="error-message">{analysisError}</p>
              )}

              {isAnalyzing && (
                <div className="analysis-loading">
                  <LoaderCircle className="loading-spinner" size={24} />
                  <div>
                    <strong>Generating business insights...</strong>
                    <p>Analysing your dataset and identifying key trends.</p>
                  </div>
                </div>
              )}

              {analysis && (
                <div className="analysis-results">
                  <h4>Analysis Results</h4>

                  <div className="analysis-grid">
                    <div className="analysis-card">
                      <span>Records Analysed</span>
                      <h3>{analysis.recordCount}</h3>
                      <p>Total data entries</p>
                    </div>

                    <div className="analysis-card">
                      <span>Total Sales</span>
                      <h3>{formatCurrency(analysis.totalSales)}</h3>
                      <p>Combined sales revenue</p>
                    </div>

                    <div className="analysis-card">
                      <span>Average Sales</span>
                      <h3>{formatCurrency(analysis.averageSales)}</h3>
                      <p>Sales per record</p>
                    </div>

                    <div className="analysis-card">
                      <span>Highest Sales</span>
                      <h3>{formatCurrency(analysis.highestSales)}</h3>
                      <p>Highest recorded value</p>
                    </div>
                  </div>
                </div>
              )}
              {aiInsights && (
                <div className="ai-insights-result">
                  <h4>
                    <Sparkles size={18} />
                    Gemini AI Analysis
                  </h4>

                  <div className="ai-markdown">
                    <ReactMarkdown>{aiInsights}</ReactMarkdown>
                  </div>
                </div>
              )}
            </div>
          </section>

          <footer>InsightAI © 2026 · AI-powered data analytics</footer>
        </div>
      </main>
    </div>
  );
}

export default App;
