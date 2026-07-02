import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";

export function SmartProjects() {
  const smartProjects = useQuery(api.smartCity.getSmartProjects);

  if (!smartProjects) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-400"></div>
      </div>
    );
  }

  const completedProjects = smartProjects.filter(p => p.category === "completed");
  const ongoingProjects = smartProjects.filter(p => p.category === "ongoing");
  const plannedProjects = smartProjects.filter(p => p.category === "planned");

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "completed": return "text-green-400 bg-green-500/20 border-green-400/30";
      case "ongoing": return "text-blue-400 bg-blue-500/20 border-blue-400/30";
      case "planned": return "text-purple-400 bg-purple-500/20 border-purple-400/30";
      default: return "text-gray-400 bg-gray-500/20 border-gray-400/30";
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-black/20 backdrop-blur-sm rounded-xl p-6 border border-yellow-400/20">
        <h2 className="text-2xl font-bold text-yellow-400 mb-2">🏗️ Coimbatore Smart City Projects</h2>
        <p className="text-blue-200">Transforming Coimbatore into a world-class smart city through innovative technology</p>
        
        {/* Project Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
          <div className="bg-green-500/20 rounded-lg p-4 border border-green-400/30">
            <div className="text-2xl font-bold text-green-400">{completedProjects.length}</div>
            <div className="text-sm text-green-300">Completed Projects</div>
          </div>
          <div className="bg-blue-500/20 rounded-lg p-4 border border-blue-400/30">
            <div className="text-2xl font-bold text-blue-400">{ongoingProjects.length}</div>
            <div className="text-sm text-blue-300">Ongoing Projects</div>
          </div>
          <div className="bg-purple-500/20 rounded-lg p-4 border border-purple-400/30">
            <div className="text-2xl font-bold text-purple-400">{plannedProjects.length}</div>
            <div className="text-sm text-purple-300">Planned Projects</div>
          </div>
        </div>
      </div>

      {/* Completed Projects */}
      <div className="space-y-4">
        <h3 className="text-xl font-semibold text-green-400">✅ Completed Projects</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {completedProjects.map((project) => (
            <ProjectCard key={project._id} project={project} getCategoryColor={getCategoryColor} formatCurrency={formatCurrency} formatDate={formatDate} />
          ))}
        </div>
      </div>

      {/* Ongoing Projects */}
      <div className="space-y-4">
        <h3 className="text-xl font-semibold text-blue-400">🔄 Ongoing Projects</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {ongoingProjects.map((project) => (
            <ProjectCard key={project._id} project={project} getCategoryColor={getCategoryColor} formatCurrency={formatCurrency} formatDate={formatDate} />
          ))}
        </div>
      </div>

      {/* Planned Projects */}
      <div className="space-y-4">
        <h3 className="text-xl font-semibold text-purple-400">📋 Planned Projects</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {plannedProjects.map((project) => (
            <ProjectCard key={project._id} project={project} getCategoryColor={getCategoryColor} formatCurrency={formatCurrency} formatDate={formatDate} />
          ))}
        </div>
      </div>

      {/* Smart City Vision 2040 */}
      <div className="bg-gradient-to-r from-purple-800/50 to-blue-800/50 rounded-2xl p-8 border border-yellow-400/20">
        <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500 mb-4">
          🌟 Smart Coimbatore 2040 Vision
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h4 className="text-xl font-semibold text-yellow-400 mb-3">Our Mission</h4>
            <p className="text-blue-200 leading-relaxed">
              To transform Coimbatore into a sustainable, technology-driven smart city that enhances quality of life 
              for all citizens while preserving our rich cultural heritage and promoting economic growth.
            </p>
          </div>
          <div>
            <h4 className="text-xl font-semibold text-yellow-400 mb-3">Key Focus Areas</h4>
            <div className="grid grid-cols-2 gap-3">
              <div className="flex items-center space-x-2">
                <span className="text-green-400">🌱</span>
                <span className="text-blue-200 text-sm">Sustainability</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-blue-400">🤖</span>
                <span className="text-blue-200 text-sm">AI Integration</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-purple-400">🏛️</span>
                <span className="text-blue-200 text-sm">Digital Governance</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-yellow-400">👥</span>
                <span className="text-blue-200 text-sm">Citizen Services</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProjectCard({ project, getCategoryColor, formatCurrency, formatDate }: any) {
  return (
    <div className={`bg-black/20 backdrop-blur-sm rounded-xl p-6 border ${getCategoryColor(project.category)}`}>
      <div className="flex items-start justify-between mb-4">
        <h4 className="text-lg font-semibold text-white">{project.name}</h4>
        <div className={`px-3 py-1 rounded-full text-sm ${getCategoryColor(project.category)}`}>
          {project.category.toUpperCase()}
        </div>
      </div>

      <p className="text-blue-200 text-sm mb-4 leading-relaxed">{project.description}</p>

      {/* Progress Bar */}
      <div className="mb-4">
        <div className="flex justify-between text-sm mb-1">
          <span className="text-blue-200">Progress</span>
          <span className="text-white">{project.progress}%</span>
        </div>
        <div className="w-full bg-gray-700 rounded-full h-2">
          <div 
            className={`h-2 rounded-full ${
              project.category === "completed" ? "bg-green-500" :
              project.category === "ongoing" ? "bg-blue-500" : "bg-purple-500"
            }`}
            style={{ width: `${project.progress}%` }}
          ></div>
        </div>
      </div>

      <div className="space-y-2 mb-4">
        <div className="flex justify-between">
          <span className="text-blue-200">Budget:</span>
          <span className="text-white font-semibold">{formatCurrency(project.budget)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-blue-200">Location:</span>
          <span className="text-white">{project.location}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-blue-200">Timeline:</span>
          <span className="text-white text-sm">
            {formatDate(project.timeline.startDate)} - {formatDate(project.timeline.endDate)}
          </span>
        </div>
      </div>

      {/* Benefits */}
      <div className="bg-gray-800/50 rounded-lg p-3">
        <h5 className="text-sm font-semibold text-yellow-400 mb-2">Key Benefits</h5>
        <div className="flex flex-wrap gap-1">
          {project.benefits.map((benefit: string, index: number) => (
            <span key={index} className="px-2 py-1 bg-blue-900/30 text-blue-300 text-xs rounded">
              {benefit}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
