import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FileText, 
  Download, 
  Calendar, 
  Zap,
  Droplets,
  Trash2,
  Award
} from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { useApp } from '../context/AppContext';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { LoadingSpinner } from '../components/common/LoadingSpinner';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: 'spring',
      stiffness: 100,
    },
  },
};


function Reports() {
  const { state } = useApp();
  const [selectedMonth, setSelectedMonth] = useState(new Date().toISOString().slice(0, 7));
  const [downloadingPDF, setDownloadingPDF] = useState(false);

  // Prepare chart data
  const chartData = state.metrics
    .sort((a, b) => a.month.localeCompare(b.month))
    .map(metric => ({
      month: metric.month,
      energy: metric.energy,
      water: Math.round(metric.water / 100), // Scale down for better visualization
      waste: metric.waste,
      points: metric.points,
    }));

  // Calculate trends
  const calculateTrend = (data: number[]) => {
    if (data.length < 2) return 0;
    const recent = data.slice(-2);
    return ((recent[1] - recent[0]) / recent[0]) * 100;
  };

  const energyTrend = calculateTrend(chartData.map(d => d.energy));
  const waterTrend = calculateTrend(chartData.map(d => d.water));
  const wasteTrend = calculateTrend(chartData.map(d => d.waste));

  // Pie chart data for current month
  const currentMetrics = state.metrics.find(m => m.month === selectedMonth);
  const pieData = currentMetrics ? [
    { name: 'Energy', value: currentMetrics.energy, color: '#f59e0b' },
    { name: 'Water', value: Math.round(currentMetrics.water / 100), color: '#0ea5e9' },
    { name: 'Waste', value: currentMetrics.waste, color: '#16a34a' },
  ] : [];

  const generatePDF = async () => {
    setDownloadingPDF(true);
    try {
      const reportElement = document.getElementById('monthly-report');
      if (!reportElement) return;

      // Create canvas from the report element
      const canvas = await html2canvas(reportElement, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#ffffff',
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      
      const imgWidth = 210;
      const pageHeight = 297;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;

      let position = 0;

      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      pdf.save(`sustainability-report-${selectedMonth}.pdf`);
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Failed to generate PDF. Please try again.');
    } finally {
      setDownloadingPDF(false);
    }
  };

  if (state.loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <motion.div
      className="space-y-8"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Header */}
      <motion.div variants={itemVariants} className="text-center lg:text-left">
        <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2">
          Sustainability Reports 📊
        </h1>
        <p className="text-lg text-gray-600">
          Track your progress and download detailed reports
        </p>
      </motion.div>

      {/* Report Controls */}
      <motion.div variants={itemVariants}>
        <Card>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <Calendar className="w-5 h-5 text-gray-600" />
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Select Month
                </label>
                <select
                  value={selectedMonth}
                  onChange={(e) => setSelectedMonth(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                >
                  {state.metrics
                    .map(m => m.month)
                    .sort((a, b) => b.localeCompare(a))
                    .map(month => (
                      <option key={month} value={month}>
                        {new Date(month + '-01').toLocaleDateString('en-US', { 
                          year: 'numeric', 
                          month: 'long' 
                        })}
                      </option>
                    ))}
                </select>
              </div>
            </div>
            
            <Button
              variant="primary"
              onClick={generatePDF}
              loading={downloadingPDF}
              icon={Download}
            >
              Download PDF
            </Button>
          </div>
        </Card>
      </motion.div>

      {/* Report Content */}
      <div id="monthly-report" className="space-y-8 bg-white p-8 rounded-xl">
        {/* Summary Stats */}
        <motion.div variants={itemVariants}>
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Monthly Sustainability Report
            </h2>
            <p className="text-gray-600">
              {selectedMonth ? new Date(selectedMonth + '-01').toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'long' 
              }) : 'Select a month'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card className="text-center">
              <div className="flex items-center justify-center w-12 h-12 bg-yellow-100 rounded-xl mx-auto mb-4">
                <Zap className="w-6 h-6 text-yellow-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-1">
                {currentMetrics?.energy || 0} kWh
              </h3>
              <p className="text-gray-600 mb-2">Energy Usage</p>
              <div className={`text-sm font-medium ${energyTrend > 0 ? 'text-error-600' : 'text-success-600'}`}>
                {energyTrend > 0 ? '↑' : '↓'} {Math.abs(energyTrend).toFixed(1)}%
              </div>
            </Card>

            <Card className="text-center">
              <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-xl mx-auto mb-4">
                <Droplets className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-1">
                {currentMetrics?.water || 0} L
              </h3>
              <p className="text-gray-600 mb-2">Water Usage</p>
              <div className={`text-sm font-medium ${waterTrend > 0 ? 'text-error-600' : 'text-success-600'}`}>
                {waterTrend > 0 ? '↑' : '↓'} {Math.abs(waterTrend).toFixed(1)}%
              </div>
            </Card>

            <Card className="text-center">
              <div className="flex items-center justify-center w-12 h-12 bg-green-100 rounded-xl mx-auto mb-4">
                <Trash2 className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-1">
                {currentMetrics?.waste || 0} kg
              </h3>
              <p className="text-gray-600 mb-2">Waste Generated</p>
              <div className={`text-sm font-medium ${wasteTrend > 0 ? 'text-error-600' : 'text-success-600'}`}>
                {wasteTrend > 0 ? '↑' : '↓'} {Math.abs(wasteTrend).toFixed(1)}%
              </div>
            </Card>

            <Card className="text-center">
              <div className="flex items-center justify-center w-12 h-12 bg-primary-100 rounded-xl mx-auto mb-4">
                <Award className="w-6 h-6 text-primary-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-1">
                {currentMetrics?.points || 0}
              </h3>
              <p className="text-gray-600 mb-2">Points Earned</p>
              <div className="text-sm font-medium text-primary-600">
                This Month
              </div>
            </Card>
          </div>
        </motion.div>

        {/* Charts Section */}
        {chartData.length > 0 && (
          <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Usage Trends */}
            <Card>
              <h3 className="text-lg font-bold text-gray-900 mb-4">Usage Trends</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line 
                    type="monotone" 
                    dataKey="energy" 
                    stroke="#f59e0b" 
                    strokeWidth={2}
                    name="Energy (kWh)"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="water" 
                    stroke="#0ea5e9" 
                    strokeWidth={2}
                    name="Water (100L)"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="waste" 
                    stroke="#16a34a" 
                    strokeWidth={2}
                    name="Waste (kg)"
                  />
                </LineChart>
              </ResponsiveContainer>
            </Card>

            {/* Points Progress */}
            <Card>
              <h3 className="text-lg font-bold text-gray-900 mb-4">Points Progress</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="points" fill="#16a34a" />
                </BarChart>
              </ResponsiveContainer>
            </Card>
          </motion.div>
        )}

        {/* Current Month Breakdown */}
        {pieData.length > 0 && (
          <motion.div variants={itemVariants}>
            <Card>
              <h3 className="text-lg font-bold text-gray-900 mb-4">
                Current Month Breakdown
              </h3>
              <div className="flex items-center justify-center">
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                      label={({ name, value }) => `${name}: ${value}`}
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </Card>
          </motion.div>
        )}

        {/* Insights */}
        <motion.div variants={itemVariants}>
          <Card>
            <h3 className="text-lg font-bold text-gray-900 mb-4">Key Insights</h3>
            <div className="space-y-3">
              {energyTrend < -5 && (
                <div className="p-3 bg-success-50 border border-success-200 rounded-xl">
                  <p className="text-success-800">
                    🎉 Great job! Your energy usage decreased by {Math.abs(energyTrend).toFixed(1)}% this month.
                  </p>
                </div>
              )}
              {waterTrend < -5 && (
                <div className="p-3 bg-success-50 border border-success-200 rounded-xl">
                  <p className="text-success-800">
                    💧 Excellent water conservation! Usage down {Math.abs(waterTrend).toFixed(1)}%.
                  </p>
                </div>
              )}
              {wasteTrend < -5 && (
                <div className="p-3 bg-success-50 border border-success-200 rounded-xl">
                  <p className="text-success-800">
                    ♻️ Impressive waste reduction of {Math.abs(wasteTrend).toFixed(1)}%!
                  </p>
                </div>
              )}
              {energyTrend > 5 && (
                <div className="p-3 bg-warning-50 border border-warning-200 rounded-xl">
                  <p className="text-warning-800">
                    ⚡ Energy usage increased by {energyTrend.toFixed(1)}%. Consider energy-saving tips.
                  </p>
                </div>
              )}
              {state.metrics.length >= 3 && (
                <div className="p-3 bg-primary-50 border border-primary-200 rounded-xl">
                  <p className="text-primary-800">
                    📈 You've been consistently tracking for {state.metrics.length} months. Keep up the great work!
                  </p>
                </div>
              )}
            </div>
          </Card>
        </motion.div>
      </div>

      {state.metrics.length === 0 && (
        <motion.div variants={itemVariants}>
          <Card>
            <div className="text-center py-12">
              <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">No data available</h3>
              <p className="text-gray-600 mb-6">
                Start logging your usage data to generate reports.
              </p>
              <Button variant="primary" onClick={() => window.location.href = '/report'}>
                Log Usage Data
              </Button>
            </div>
          </Card>
        </motion.div>
      )}
    </motion.div>
  );
}

export default Reports;