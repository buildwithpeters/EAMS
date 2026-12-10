import {
    ClipboardList,
    Wrench,
    MapPin,
    ClipboardCheck,
    Activity,
    
} from 'lucide-react'
import "./DashboardBottomRow.css"

// Types
interface CompletenessMetric {
    id: number;
    title: string;
    value: string;
    percentage: string;
    icon: React.ElementType;
    color: string;
    background: string;
}

// Data
const completenessMetrics: CompletenessMetric[] = [
    {
        id: 1,
        title: "Missing Descriptions",
        value: "128",
        percentage: "10% of total",
        icon: Wrench,
        color: "#ef4444",
        background: "#fee2e2",
    },
    {
        id: 2,
        title: "Missing Locations",
        value: "96",
        percentage: "8% of total",
        icon: MapPin,
        color: "#f59e0b",
        background: "#fef3c7",
    },
    {
        id: 3,
        title: "No Condition Assessment",
        value: "604",
        percentage: "48% of total",
        icon: ClipboardCheck,
        color: "#eab308",
        background: "#fef3c7",
    },
    {
        id: 4,
        title: "Unknown Operational Status",
        value: "210",
        percentage: "17% of total",
        icon: Activity,
        color: "#3b82f6",
        background: "#dbeafe",
    },
];

// Assessment Coverage
const assessmentCoverage = {
    percentage: 72,
    assessed: "892",
    total: "1,248",
};

// Component
function RegisterCompleteness() {
    return (
        <section className="register-completeness">

            {/* Header */}
            <div className="dashboard-bottom__header">
                <div className="dashboard-bottom__heading">
                    <div className="dashboard-bottom__header-icon">
                        <ClipboardList size={18} strokeWidth={2.2} />
                    </div>

                    <div>
                        <h3>Register Completeness</h3>
                        <p>How complete and reliable your asset data is</p>
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="register-completeness__content">

                {/* Metric Cards */}
                <div className="register-completeness__metrics">
                    {completenessMetrics.map((metric) => {
                        const Icon = metric.icon;

                        return (
                            <div
                                className="register-completeness__metric-card"
                                key={metric.id}
                            >
                                <div
                                    className="register-completeness__metric-icon"
                                    style={{
                                        color: metric.color,
                                        background: metric.background,
                                    }}
                                >
                                    <Icon size={15} strokeWidth={2.2} />
                                </div>

                                <div className="register-completeness__metric-info">
                                    <p>{metric.title}</p>
                                    <h4>{metric.value}</h4>
                                    <span>{metric.percentage}</span>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Assessment Coverage */}
                <div className="register-completeness__coverage">

                    {/* Circular Gauge */}
                    <div
                        className="register-completeness__gauge"
                        style={{
                            "--coverage": `${assessmentCoverage.percentage}%`,
                        } as React.CSSProperties}
                    >
                        <div className="register-completeness__gauge-inner">
                            <strong>{assessmentCoverage.percentage}%</strong>
                        </div>
                    </div>

                    {/* Coverage Details */}
                    <div className="register-completeness__coverage-info">
                        <h4>Assessment Coverage</h4>

                        <p>
                            {assessmentCoverage.assessed} of{" "}
                            {assessmentCoverage.total} assets
                        </p>

                    </div>
                </div>
            </div>
        </section>
    );
}

export default RegisterCompleteness